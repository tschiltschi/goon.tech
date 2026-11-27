'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { openDatabase } = require('../src/db');
const { createApp } = require('../src/app');
const content = require('../src/content');

let server;
let base;

before(async () => {
  const db = openDatabase(':memory:');
  server = createApp({ db }).listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

function client() {
  let cookie = '';
  return async function call(path, { method = 'GET', body } = {}) {
    const res = await fetch(base + path, {
      method,
      headers: { ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(cookie ? { Cookie: cookie } : {}) },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    let data = null;
    try { data = await res.json(); } catch { /* not json */ }
    return { status: res.status, data, setCookie: set };
  };
}

function correctAnswer(ex) {
  if (ex.type === 'choice') return ex.answer;
  if (ex.type === 'input') return ex.answer[0];
  return ex.tokens;
}

test('content is well formed', () => {
  assert.equal(content.courses.length, 4);
  for (const course of content.courses) {
    assert.ok(course.lessonOrder.length >= 9, `${course.id} has enough lessons`);
    for (const id of course.lessonOrder) {
      const lesson = content.lessonById.get(id);
      assert.ok(lesson.intro?.text, `${id} has intro`);
      for (const ex of lesson.exercises) {
        assert.ok(['choice', 'input', 'order'].includes(ex.type), `${ex.id} type`);
        if (ex.type === 'choice') assert.ok(ex.answer >= 0 && ex.answer < ex.options.length, `${ex.id} answer index`);
        if (ex.type === 'input') assert.equal(ex.code.split('___').length, 2, `${ex.id} has exactly one blank`);
        assert.ok(content.checkAnswer(ex, correctAnswer(ex)), `${ex.id} accepts its own solution`);
        const pub = content.publicExercise(ex);
        assert.equal(pub.answer, undefined, 'answers are not leaked');
        assert.equal(pub.tokens, undefined, 'tokens are not leaked');
      }
    }
  }
});

test('register, session, logout and login', async () => {
  const call = client();
  let r = await call('/api/auth/register', { method: 'POST', body: { username: 'ab', email: 'x@y.de', password: 'abc12345' } });
  assert.equal(r.status, 400);

  r = await call('/api/auth/register', { method: 'POST', body: { username: 'lena_dev', email: 'Lena@Example.com', password: 'kurz' } });
  assert.equal(r.status, 400);

  r = await call('/api/auth/register', { method: 'POST', body: { username: 'lena_dev', email: 'Lena@Example.com', password: 'geheim123' } });
  assert.equal(r.status, 201);
  assert.match(r.setCookie, /HttpOnly/);
  assert.equal(r.data.user.username, 'lena_dev');
  assert.equal(r.data.user.email, 'lena@example.com');
  assert.equal(r.data.user.password_hash, undefined);

  r = await call('/api/me');
  assert.equal(r.data.user.username, 'lena_dev');

  r = await client()('/api/auth/register', { method: 'POST', body: { username: 'LENA_DEV', email: 'other@example.com', password: 'geheim123' } });
  assert.equal(r.status, 409);

  await call('/api/auth/logout', { method: 'POST' });
  r = await call('/api/me');
  assert.equal(r.data.user, null);

  r = await call('/api/auth/login', { method: 'POST', body: { login: 'lena_dev', password: 'falsch123' } });
  assert.equal(r.status, 401);

  r = await call('/api/auth/login', { method: 'POST', body: { login: 'LENA@example.com', password: 'geheim123' } });
  assert.equal(r.status, 200);
  r = await call('/api/me');
  assert.equal(r.data.user.username, 'lena_dev');
});

test('lesson flow awards XP, streak and unlocks next lesson', async () => {
  const call = client();
  await call('/api/auth/register', { method: 'POST', body: { username: 'tim', email: 'tim@example.com', password: 'passwort1' } });

  let r = await call('/api/lessons/python-1-2');
  assert.equal(r.status, 403, 'second lesson is locked');

  r = await call('/api/lessons/python-1-1');
  assert.equal(r.status, 200);
  const exercises = r.data.lesson.exercises;
  const source = content.lessonById.get('python-1-1').exercises;

  r = await call(`/api/exercises/${exercises[0].id}/check`, { method: 'POST', body: { answer: 0 } });
  assert.equal(r.data.correct, false);
  assert.ok(r.data.solution);

  r = await call('/api/lessons/python-1-1/complete', { method: 'POST', body: { answers: {}, mistakes: 0 } });
  assert.equal(r.status, 400, 'cannot complete without answers');

  const answers = Object.fromEntries(source.map((ex) => [ex.id, correctAnswer(ex)]));
  r = await call('/api/lessons/python-1-1/complete', { method: 'POST', body: { answers, mistakes: 0 } });
  assert.equal(r.status, 200);
  assert.equal(r.data.xpGained, 15);
  assert.equal(r.data.user.streak, 1);
  assert.equal(r.data.user.xp, 15);
  assert.equal(r.data.nextLessonId, 'python-1-2');

  r = await call('/api/lessons/python-1-1/complete', { method: 'POST', body: { answers, mistakes: 2 } });
  assert.equal(r.data.xpGained, 5, 'repeat gives fewer XP');
  assert.equal(r.data.user.streak, 1, 'streak counts once per day');

  r = await call('/api/lessons/python-1-2');
  assert.equal(r.status, 200, 'next lesson unlocked');

  r = await call('/api/my-courses');
  assert.equal(r.data.courses[0].id, 'python');
  assert.equal(r.data.courses[0].completed, 1);

  r = await call('/api/stats');
  assert.equal(r.data.week.at(-1).xp, 20);
  assert.ok(r.data.achievements.find((a) => a.id === 'first').done);

  r = await call('/api/leaderboard');
  assert.ok(r.data.entries.some((e) => e.username === 'tim' && e.me));
});

test('profile update, password change and account deletion', async () => {
  const call = client();
  await call('/api/auth/register', { method: 'POST', body: { username: 'mara', email: 'mara@example.com', password: 'passwort1' } });

  let r = await call('/api/me', { method: 'PATCH', body: { displayName: 'Mara K.', avatar: '🐼', dailyGoal: 30, timezone: 'America/New_York' } });
  assert.equal(r.status, 200);
  assert.equal(r.data.user.displayName, 'Mara K.');
  assert.equal(r.data.user.dailyGoal, 30);

  r = await call('/api/me', { method: 'PATCH', body: { dailyGoal: 7 } });
  assert.equal(r.status, 400);

  r = await call('/api/me/password', { method: 'POST', body: { currentPassword: 'falsch', newPassword: 'neuesPass9' } });
  assert.equal(r.status, 400);
  r = await call('/api/me/password', { method: 'POST', body: { currentPassword: 'passwort1', newPassword: 'neuesPass9' } });
  assert.equal(r.status, 200);

  r = await client()('/api/auth/login', { method: 'POST', body: { login: 'mara', password: 'neuesPass9' } });
  assert.equal(r.status, 200);

  r = await call('/api/me', { method: 'DELETE', body: { password: 'neuesPass9' } });
  assert.equal(r.status, 200);
  r = await client()('/api/auth/login', { method: 'POST', body: { login: 'mara', password: 'neuesPass9' } });
  assert.equal(r.status, 401);
});

test('rejects cross-origin writes and protects private routes', async () => {
  const res = await fetch(`${base}/api/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example' }, body: '{}',
  });
  assert.equal(res.status, 403);
  const r = await client()('/api/my-courses');
  assert.equal(r.status, 401);
});
