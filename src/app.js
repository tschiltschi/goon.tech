'use strict';
const path = require('node:path');
const express = require('express');
const { hashPassword, verifyPassword, newToken, sha256, rateLimiter } = require('./security');
const { dayInTz, addDays, isValidTimezone } = require('./dates');
const content = require('./content');

const SESSION_COOKIE = 'gooni_sid';
const SESSION_DAYS = 30;
const AVATARS = ['🦊', '🐼', '🐸', '🦉', '🐙', '🐯', '🐨', '🦄', '🐧', '🐝', '🤖', '👾'];
const XP_FIRST = 10;
const XP_PERFECT_BONUS = 5;
const XP_REPEAT = 5;

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function parseCookies(header) {
  const out = {};
  for (const part of String(header || '').split(';')) {
    const i = part.indexOf('=');
    if (i < 0) continue;
    const k = part.slice(0, i).trim();
    if (k) out[k] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

function createApp({ db, staticDir = path.join(__dirname, '..', 'public') } = {}) {
  const app = express();
  app.disable('x-powered-by');
  if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || 1);

  const loginLimited = rateLimiter({ windowMs: 15 * 60 * 1000, max: 20 });
  const registerLimited = rateLimiter({ windowMs: 60 * 60 * 1000, max: 20 });

  // ---------- prepared statements ----------
  const q = {
    userById: db.prepare('SELECT * FROM users WHERE id = ?'),
    userByLogin: db.prepare('SELECT * FROM users WHERE username = ? OR email = ?'),
    userByName: db.prepare('SELECT id FROM users WHERE username = ?'),
    userByEmail: db.prepare('SELECT id FROM users WHERE email = ?'),
    insertUser: db.prepare(`INSERT INTO users (username, email, password_hash, display_name, avatar, timezone)
                            VALUES (?, ?, ?, ?, ?, ?)`),
    insertSession: db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)'),
    sessionUser: db.prepare(`SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
                             WHERE s.token_hash = ? AND s.expires_at > ?`),
    deleteSession: db.prepare('DELETE FROM sessions WHERE token_hash = ?'),
    deleteOtherSessions: db.prepare('DELETE FROM sessions WHERE user_id = ? AND token_hash != ?'),
    purgeSessions: db.prepare('DELETE FROM sessions WHERE expires_at <= ?'),
    enrollments: db.prepare('SELECT course_id, started_at, last_used_at FROM enrollments WHERE user_id = ? ORDER BY last_used_at DESC'),
    enroll: db.prepare(`INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)
                        ON CONFLICT(user_id, course_id) DO UPDATE SET last_used_at = datetime('now')`),
    touchEnrollment: db.prepare("UPDATE enrollments SET last_used_at = datetime('now') WHERE user_id = ? AND course_id = ?"),
    progressForUser: db.prepare('SELECT lesson_id, course_id, times_completed, best_mistakes FROM lesson_progress WHERE user_id = ?'),
    progressOne: db.prepare('SELECT * FROM lesson_progress WHERE user_id = ? AND lesson_id = ?'),
    insertProgress: db.prepare(`INSERT INTO lesson_progress (user_id, lesson_id, course_id, times_completed, best_mistakes)
                                VALUES (?, ?, ?, 1, ?)`),
    updateProgress: db.prepare(`UPDATE lesson_progress SET times_completed = times_completed + 1,
                                best_mistakes = MIN(best_mistakes, ?), last_completed_at = datetime('now')
                                WHERE user_id = ? AND lesson_id = ?`),
    insertXp: db.prepare('INSERT INTO xp_events (user_id, amount, day, reason) VALUES (?, ?, ?, ?)'),
    xpOnDay: db.prepare('SELECT COALESCE(SUM(amount), 0) AS xp FROM xp_events WHERE user_id = ? AND day = ?'),
    xpByDay: db.prepare('SELECT day, SUM(amount) AS xp FROM xp_events WHERE user_id = ? AND day >= ? GROUP BY day'),
    updateUserXp: db.prepare(`UPDATE users SET xp = xp + ?, streak = ?, longest_streak = MAX(longest_streak, ?),
                              last_active_day = ? WHERE id = ?`),
    leaderboard: db.prepare(`SELECT u.id, u.username, u.display_name, u.avatar, SUM(e.amount) AS xp
                             FROM xp_events e JOIN users u ON u.id = e.user_id
                             WHERE e.created_at >= datetime('now', '-7 days')
                             GROUP BY u.id ORDER BY xp DESC, u.id ASC LIMIT 20`),
    myWeeklyXp: db.prepare(`SELECT COALESCE(SUM(amount), 0) AS xp FROM xp_events
                            WHERE user_id = ? AND created_at >= datetime('now', '-7 days')`),
    updateProfile: db.prepare('UPDATE users SET display_name = ?, avatar = ?, daily_goal = ?, timezone = ? WHERE id = ?'),
    updatePassword: db.prepare('UPDATE users SET password_hash = ? WHERE id = ?'),
    deleteUser: db.prepare('DELETE FROM users WHERE id = ?'),
  };

  function tx(fn) {
    db.exec('BEGIN');
    try {
      const r = fn();
      db.exec('COMMIT');
      return r;
    } catch (e) {
      db.exec('ROLLBACK');
      throw e;
    }
  }

  // ---------- helpers ----------
  function setSessionCookie(req, res, token) {
    const parts = [
      `${SESSION_COOKIE}=${token}`, 'Path=/', 'HttpOnly', 'SameSite=Lax', `Max-Age=${SESSION_DAYS * 86400}`,
    ];
    if (req.secure || process.env.COOKIE_SECURE === 'true') parts.push('Secure');
    res.setHeader('Set-Cookie', parts.join('; '));
  }

  function clearSessionCookie(res) {
    res.setHeader('Set-Cookie', `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
  }

  function startSession(req, res, userId) {
    const token = newToken();
    q.insertSession.run(sha256(token), userId, Date.now() + SESSION_DAYS * 86400 * 1000);
    setSessionCookie(req, res, token);
    return token;
  }

  function effectiveStreak(user) {
    if (!user.last_active_day) return 0;
    const today = dayInTz(user.timezone);
    if (user.last_active_day === today || user.last_active_day === addDays(today, -1)) return user.streak;
    return 0;
  }

  function publicUser(user) {
    const today = dayInTz(user.timezone);
    const todayXp = q.xpOnDay.get(user.id, today).xp;
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      displayName: user.display_name,
      avatar: user.avatar,
      dailyGoal: user.daily_goal,
      timezone: user.timezone,
      xp: user.xp,
      level: Math.floor(user.xp / 100) + 1,
      levelProgress: user.xp % 100,
      streak: effectiveStreak(user),
      longestStreak: user.longest_streak,
      activeToday: user.last_active_day === today,
      todayXp,
      createdAt: user.created_at,
    };
  }

  function progressMap(userId) {
    const map = new Map();
    for (const row of q.progressForUser.all(userId)) map.set(row.lesson_id, row);
    return map;
  }

  function lessonStatus(course, lessonId, progress) {
    if (progress.has(lessonId)) return 'completed';
    const idx = course.lessonOrder.indexOf(lessonId);
    if (idx === 0 || progress.has(course.lessonOrder[idx - 1])) return 'available';
    return 'locked';
  }

  function courseSummary(course, progress, enrolledIds) {
    const done = progress ? course.lessonOrder.filter((id) => progress.has(id)).length : 0;
    return {
      id: course.id,
      title: course.title,
      icon: course.icon,
      color: course.color,
      description: course.description,
      units: course.units.length,
      lessons: course.lessonOrder.length,
      completed: done,
      enrolled: enrolledIds ? enrolledIds.has(course.id) : false,
    };
  }

  function achievements(user, progress) {
    const completed = progress.size;
    const perfect = [...progress.values()].some((p) => p.best_mistakes === 0);
    const courseDone = content.courses.some((c) => c.lessonOrder.every((id) => progress.has(id)));
    const list = [
      { id: 'first', icon: '🌱', title: 'Erste Schritte', text: 'Schließe deine erste Lektion ab.', done: completed >= 1 },
      { id: 'perfect', icon: '💎', title: 'Fehlerfrei', text: 'Schließe eine Lektion ohne Fehler ab.', done: perfect },
      { id: 'five', icon: '📚', title: 'Wissbegierig', text: 'Schließe 5 Lektionen ab.', done: completed >= 5 },
      { id: 'streak3', icon: '🔥', title: 'Dranbleiber', text: 'Erreiche eine 3-Tage-Serie.', done: user.longest_streak >= 3 },
      { id: 'xp100', icon: '⭐', title: '100 XP', text: 'Sammle 100 XP.', done: user.xp >= 100 },
      { id: 'streak7', icon: '🏆', title: 'Wochenheld', text: 'Erreiche eine 7-Tage-Serie.', done: user.longest_streak >= 7 },
      { id: 'twentyfive', icon: '🧠', title: 'Code-Kopf', text: 'Schließe 25 Lektionen ab.', done: completed >= 25 },
      { id: 'course', icon: '🎓', title: 'Absolvent', text: 'Schließe einen ganzen Kurs ab.', done: courseDone },
      { id: 'xp500', icon: '🚀', title: '500 XP', text: 'Sammle 500 XP.', done: user.xp >= 500 },
    ];
    return list;
  }

  function str(v, max = 200) {
    return typeof v === 'string' ? v.trim().slice(0, max) : '';
  }

  // ---------- middleware ----------
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('Content-Security-Policy',
      "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'");
    next();
  });

  app.use('/api', express.json({ limit: '64kb' }));

  // CSRF protection: state-changing requests must come from our own origin.
  app.use('/api', (req, res, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    const origin = req.headers.origin;
    if (origin) {
      try {
        if (new URL(origin).host !== req.headers.host) return res.status(403).json({ error: 'Ungültige Herkunft.' });
      } catch {
        return res.status(403).json({ error: 'Ungültige Herkunft.' });
      }
    }
    if (!req.is('application/json') && req.headers['content-length'] && req.headers['content-length'] !== '0') {
      return res.status(415).json({ error: 'Bitte JSON senden.' });
    }
    return next();
  });

  app.use('/api', (req, res, next) => {
    const token = parseCookies(req.headers.cookie)[SESSION_COOKIE];
    req.user = null;
    if (token) {
      req.tokenHash = sha256(token);
      req.user = q.sessionUser.get(req.tokenHash, Date.now()) || null;
    }
    next();
  });

  function requireUser(req, res, next) {
    if (!req.user) return res.status(401).json({ error: 'Bitte melde dich an.' });
    return next();
  }

  const wrap = (fn) => (req, res, next) => {
    try {
      fn(req, res, next);
    } catch (e) {
      next(e);
    }
  };

  // ---------- auth ----------
  app.post('/api/auth/register', wrap((req, res) => {
    if (registerLimited(req.ip)) throw new HttpError(429, 'Zu viele Registrierungen. Versuche es später erneut.');
    const username = str(req.body.username, 40);
    const email = str(req.body.email, 200).toLowerCase();
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    const displayName = str(req.body.displayName, 40) || username;
    const timezone = isValidTimezone(req.body.timezone) ? req.body.timezone : 'Europe/Berlin';

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
      throw new HttpError(400, 'Der Benutzername braucht 3 bis 20 Zeichen (Buchstaben, Zahlen, _).');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new HttpError(400, 'Bitte gib eine gültige E-Mail-Adresse ein.');
    if (password.length < 8 || password.length > 200) throw new HttpError(400, 'Das Passwort muss mindestens 8 Zeichen lang sein.');
    if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
      throw new HttpError(400, 'Das Passwort braucht mindestens einen Buchstaben und eine Zahl.');
    }
    if (q.userByName.get(username)) throw new HttpError(409, 'Dieser Benutzername ist schon vergeben.');
    if (q.userByEmail.get(email)) throw new HttpError(409, 'Für diese E-Mail gibt es schon ein Konto.');

    const avatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
    const info = q.insertUser.run(username, email, hashPassword(password), displayName, avatar, timezone);
    const userId = Number(info.lastInsertRowid);
    startSession(req, res, userId);
    res.status(201).json({ user: publicUser(q.userById.get(userId)) });
  }));

  app.post('/api/auth/login', wrap((req, res) => {
    const login = str(req.body.login, 200);
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    if (loginLimited(`${req.ip}|${login.toLowerCase()}`)) {
      throw new HttpError(429, 'Zu viele Anmeldeversuche. Warte ein paar Minuten.');
    }
    const user = login ? q.userByLogin.get(login, login.toLowerCase()) : null;
    if (!user || !verifyPassword(password, user.password_hash)) {
      throw new HttpError(401, 'Benutzername/E-Mail oder Passwort ist falsch.');
    }
    q.purgeSessions.run(Date.now());
    startSession(req, res, user.id);
    res.json({ user: publicUser(user) });
  }));

  app.post('/api/auth/logout', wrap((req, res) => {
    if (req.tokenHash) q.deleteSession.run(req.tokenHash);
    clearSessionCookie(res);
    res.json({ ok: true });
  }));

  // ---------- profile ----------
  app.get('/api/me', wrap((req, res) => {
    if (!req.user) return res.json({ user: null });
    return res.json({ user: publicUser(req.user) });
  }));

  app.patch('/api/me', requireUser, wrap((req, res) => {
    const u = req.user;
    const displayName = req.body.displayName !== undefined ? str(req.body.displayName, 40) : u.display_name;
    if (!displayName) throw new HttpError(400, 'Der Anzeigename darf nicht leer sein.');
    const avatar = req.body.avatar !== undefined ? req.body.avatar : u.avatar;
    if (!AVATARS.includes(avatar)) throw new HttpError(400, 'Unbekannter Avatar.');
    const dailyGoal = req.body.dailyGoal !== undefined ? Number(req.body.dailyGoal) : u.daily_goal;
    if (![10, 20, 30, 50].includes(dailyGoal)) throw new HttpError(400, 'Das Tagesziel muss 10, 20, 30 oder 50 XP sein.');
    const timezone = req.body.timezone !== undefined ? req.body.timezone : u.timezone;
    if (!isValidTimezone(timezone)) throw new HttpError(400, 'Unbekannte Zeitzone.');
    q.updateProfile.run(displayName, avatar, dailyGoal, timezone, u.id);
    res.json({ user: publicUser(q.userById.get(u.id)) });
  }));

  app.post('/api/me/password', requireUser, wrap((req, res) => {
    const { currentPassword, newPassword } = req.body;
    if (!verifyPassword(String(currentPassword || ''), req.user.password_hash)) {
      throw new HttpError(400, 'Das aktuelle Passwort ist falsch.');
    }
    const pw = typeof newPassword === 'string' ? newPassword : '';
    if (pw.length < 8 || pw.length > 200 || !/[a-zA-Z]/.test(pw) || !/[0-9]/.test(pw)) {
      throw new HttpError(400, 'Das neue Passwort braucht mindestens 8 Zeichen, einen Buchstaben und eine Zahl.');
    }
    q.updatePassword.run(hashPassword(pw), req.user.id);
    q.deleteOtherSessions.run(req.user.id, req.tokenHash);
    res.json({ ok: true });
  }));

  app.delete('/api/me', requireUser, wrap((req, res) => {
    if (!verifyPassword(String(req.body?.password || ''), req.user.password_hash)) {
      throw new HttpError(400, 'Das Passwort ist falsch.');
    }
    q.deleteUser.run(req.user.id);
    clearSessionCookie(res);
    res.json({ ok: true });
  }));

  app.get('/api/me/avatars', (req, res) => res.json({ avatars: AVATARS }));

  // ---------- courses ----------
  app.get('/api/courses', wrap((req, res) => {
    const progress = req.user ? progressMap(req.user.id) : null;
    const enrolled = req.user ? new Set(q.enrollments.all(req.user.id).map((e) => e.course_id)) : null;
    res.json({ courses: content.courses.map((c) => courseSummary(c, progress, enrolled)) });
  }));

  app.get('/api/my-courses', requireUser, wrap((req, res) => {
    const progress = progressMap(req.user.id);
    const rows = q.enrollments.all(req.user.id);
    const enrolled = new Set(rows.map((r) => r.course_id));
    const list = rows
      .map((r) => content.courseById.get(r.course_id))
      .filter(Boolean)
      .map((c) => {
        const summary = courseSummary(c, progress, enrolled);
        const nextId = c.lessonOrder.find((id) => !progress.has(id));
        const next = nextId ? content.lessonById.get(nextId) : null;
        return { ...summary, nextLesson: next ? { id: next.id, title: next.title, unit: c.units[next.unitIndex].title } : null };
      });
    res.json({ courses: list });
  }));

  app.post('/api/courses/:id/enroll', requireUser, wrap((req, res) => {
    const course = content.courseById.get(req.params.id);
    if (!course) throw new HttpError(404, 'Kurs nicht gefunden.');
    q.enroll.run(req.user.id, course.id);
    res.json({ ok: true });
  }));

  app.get('/api/courses/:id', wrap((req, res) => {
    const course = content.courseById.get(req.params.id);
    if (!course) throw new HttpError(404, 'Kurs nicht gefunden.');
    const progress = req.user ? progressMap(req.user.id) : new Map();
    const enrolled = req.user ? new Set(q.enrollments.all(req.user.id).map((e) => e.course_id)) : new Set();
    res.json({
      course: {
        ...courseSummary(course, progress, enrolled),
        units: course.units.map((unit, u) => ({
          index: u,
          title: unit.title,
          description: unit.description,
          lessons: unit.lessons.map((l) => ({
            id: l.id,
            title: l.title,
            exercises: l.exercises.length,
            status: req.user ? lessonStatus(course, l.id, progress) : (l.id === course.lessonOrder[0] ? 'available' : 'locked'),
            bestMistakes: progress.get(l.id)?.best_mistakes ?? null,
          })),
        })),
      },
    });
  }));

  // ---------- lessons ----------
  function loadUnlockedLesson(req) {
    const lesson = content.lessonById.get(req.params.id);
    if (!lesson) throw new HttpError(404, 'Lektion nicht gefunden.');
    const course = content.courseById.get(lesson.courseId);
    const status = lessonStatus(course, lesson.id, progressMap(req.user.id));
    if (status === 'locked') throw new HttpError(403, 'Diese Lektion ist noch gesperrt. Schließe zuerst die vorherige ab.');
    return { lesson, course, status };
  }

  app.get('/api/lessons/:id', requireUser, wrap((req, res) => {
    const { lesson, course, status } = loadUnlockedLesson(req);
    q.enroll.run(req.user.id, course.id);
    res.json({
      lesson: {
        id: lesson.id,
        title: lesson.title,
        courseId: course.id,
        courseTitle: course.title,
        courseIcon: course.icon,
        courseColor: course.color,
        unitTitle: course.units[lesson.unitIndex].title,
        intro: lesson.intro,
        completedBefore: status === 'completed',
        exercises: lesson.exercises.map(content.publicExercise),
      },
    });
  }));

  app.post('/api/exercises/:id/check', requireUser, wrap((req, res) => {
    const ex = content.findExercise(req.params.id);
    if (!ex) throw new HttpError(404, 'Übung nicht gefunden.');
    const correct = content.checkAnswer(ex, req.body.answer);
    res.json({ correct, solution: content.solutionText(ex), explain: ex.explain || '' });
  }));

  app.post('/api/lessons/:id/complete', requireUser, wrap((req, res) => {
    const { lesson, course } = loadUnlockedLesson(req);
    const answers = req.body.answers && typeof req.body.answers === 'object' ? req.body.answers : {};
    const wrong = lesson.exercises.filter((ex) => !content.checkAnswer(ex, answers[ex.id]));
    if (wrong.length) throw new HttpError(400, 'Nicht alle Übungen wurden richtig gelöst.');
    const mistakes = Math.max(0, Math.min(99, Math.floor(Number(req.body.mistakes) || 0)));

    const result = tx(() => {
      const user = q.userById.get(req.user.id);
      const before = q.progressOne.get(user.id, lesson.id);
      let xp;
      if (before) {
        xp = XP_REPEAT;
        q.updateProgress.run(mistakes, user.id, lesson.id);
      } else {
        xp = XP_FIRST + (mistakes === 0 ? XP_PERFECT_BONUS : 0);
        q.insertProgress.run(user.id, lesson.id, course.id, mistakes);
      }
      const today = dayInTz(user.timezone);
      let streak = user.streak;
      if (user.last_active_day === today) streak = Math.max(1, streak);
      else if (user.last_active_day === addDays(today, -1)) streak += 1;
      else streak = 1;
      q.insertXp.run(user.id, xp, today, before ? `repeat:${lesson.id}` : `lesson:${lesson.id}`);
      q.updateUserXp.run(xp, streak, streak, today, user.id);
      q.touchEnrollment.run(user.id, course.id);
      return { xp, firstTime: !before, streakIncreased: user.last_active_day !== today };
    });

    const user = q.userById.get(req.user.id);
    const progress = progressMap(user.id);
    const nextId = course.lessonOrder.find((id) => !progress.has(id));
    res.json({
      xpGained: result.xp,
      firstTime: result.firstTime,
      perfect: mistakes === 0,
      streakIncreased: result.streakIncreased,
      user: publicUser(user),
      nextLessonId: nextId || null,
      courseCompleted: !nextId,
    });
  }));

  // ---------- stats & leaderboard ----------
  app.get('/api/stats', requireUser, wrap((req, res) => {
    const user = req.user;
    const today = dayInTz(user.timezone);
    const from = addDays(today, -6);
    const byDay = new Map(q.xpByDay.all(user.id, from).map((r) => [r.day, r.xp]));
    const week = [];
    for (let i = 6; i >= 0; i--) {
      const day = addDays(today, -i);
      week.push({ day, xp: byDay.get(day) || 0 });
    }
    const progress = progressMap(user.id);
    res.json({
      week,
      lessonsCompleted: progress.size,
      achievements: achievements(user, progress),
    });
  }));

  app.get('/api/leaderboard', requireUser, wrap((req, res) => {
    const rows = q.leaderboard.all();
    res.json({
      entries: rows.map((r, i) => ({
        rank: i + 1, username: r.username, displayName: r.display_name, avatar: r.avatar, xp: r.xp, me: r.id === req.user.id,
      })),
      myWeeklyXp: q.myWeeklyXp.get(req.user.id).xp,
    });
  }));

  app.get('/api/health', (req, res) => res.json({ ok: true }));

  app.use('/api', (req, res) => res.status(404).json({ error: 'Nicht gefunden.' }));

  // ---------- frontend ----------
  app.use(express.static(staticDir, { index: 'index.html', maxAge: '1h' }));
  app.get('*', (req, res) => res.sendFile(path.join(staticDir, 'index.html')));

  // ---------- errors ----------
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Ungültiges JSON.' });
    console.error(err);
    return res.status(500).json({ error: 'Interner Fehler. Bitte versuche es erneut.' });
  });

  return app;
}

module.exports = { createApp };
