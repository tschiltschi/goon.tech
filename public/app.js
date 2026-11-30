/* gooni.tech – Frontend (Vanilla JS, kein Build-Schritt nötig) */
(() => {
  'use strict';

  const root = document.getElementById('app');
  const state = { user: null, avatars: [] };

  // ---------- helpers ----------
  function h(tag, props, ...children) {
    const el = document.createElement(tag);
    if (props) {
      for (const [k, v] of Object.entries(props)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'style') {
          for (const [sk, sv] of Object.entries(v)) {
            if (sk.startsWith('--')) el.style.setProperty(sk, sv);
            else el.style[sk] = sv;
          }
        } else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'html') el.innerHTML = v;
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    for (const c of children.flat(Infinity)) {
      if (c === null || c === undefined || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  function mount(...nodes) {
    root.replaceChildren(...nodes.filter(Boolean));
    window.scrollTo(0, 0);
  }

  async function api(path, { method = 'GET', body } = {}) {
    const res = await fetch(`/api${path}`, {
      method,
      credentials: 'same-origin',
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : {},
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    let data = {};
    try { data = await res.json(); } catch { /* ignore */ }
    if (!res.ok) {
      const err = new Error(data.error || `Fehler ${res.status}`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function toast(msg) {
    const t = h('div', { class: 'toast', role: 'status' }, msg);
    document.body.append(t);
    setTimeout(() => t.remove(), 2600);
  }

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function soft(color) {
    return `color-mix(in srgb, ${color} 18%, transparent)`;
  }

  function courseVars(c) {
    return { '--course-color': c.color, '--course-soft': soft(c.color) };
  }

  function pct(a, b) {
    return b ? Math.round((a / b) * 100) : 0;
  }

  function progressBar(value, max, cls = '') {
    return h('div', { class: `progress ${cls}`, role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': value },
      h('span', { style: { width: `${pct(value, max)}%` } }));
  }

  // ---------- chrome ----------
  function logo() {
    return h('a', { class: 'logo', href: '#/' }, h('span', { class: 'logo-mark' }, '{g}'), h('span', null, 'gooni', h('span', { class: 'tld' }, '.tech')));
  }

  const NAV = [
    { hash: '#/', label: 'Lernen', icon: '🏠' },
    { hash: '#/courses', label: 'Kurse', icon: '📚' },
    { hash: '#/leaderboard', label: 'Rangliste', icon: '🏆' },
    { hash: '#/profile', label: 'Profil', icon: '👤' },
  ];

  function topbar() {
    const current = location.hash || '#/';
    const u = state.user;
    const right = u
      ? [
        h('span', { class: 'pill fire', title: 'Tage-Serie' }, '🔥 ', String(u.streak)),
        h('span', { class: 'pill xp', title: 'Gesamt-XP' }, '⚡ ', `${u.xp} XP`),
        h('button', { class: 'avatar-btn', title: 'Profil', 'aria-label': 'Profil öffnen', onclick: () => go('#/profile') }, u.avatar),
      ]
      : [
        h('a', { class: 'btn ghost', href: '#/login' }, 'Anmelden'),
        h('a', { class: 'btn', href: '#/register' }, 'Kostenlos starten'),
      ];
    return h('header', { class: 'topbar' },
      h('div', { class: 'topbar-inner' },
        logo(),
        u ? h('nav', { class: 'nav' }, NAV.map((n) => h('a', { href: n.hash, class: current === n.hash ? 'active' : '' }, n.label))) : null,
        h('div', { class: 'topbar-right' }, right)));
  }

  function bottomNav() {
    if (!state.user) return null;
    const current = location.hash || '#/';
    return h('nav', { class: 'bottom-nav' },
      NAV.map((n) => h('a', { href: n.hash, class: current === n.hash ? 'active' : '' }, h('span', null, n.icon), n.label)));
  }

  function footer() {
    return h('footer', { class: 'footer' }, `© ${new Date().getFullYear()} gooni.tech · Programmieren lernen, Schritt für Schritt`);
  }

  function shell(content, narrow = false) {
    mount(topbar(), h('main', { class: `page${narrow ? ' narrow' : ''}` }, content), footer(), bottomNav());
  }

  function loading() {
    shell(h('div', { class: 'empty' }, 'Lädt …'));
  }

  function errorView(err) {
    shell(h('div', { class: 'card empty' }, h('p', null, err.message || 'Etwas ist schiefgelaufen.'), h('a', { class: 'btn', href: '#/' }, 'Zur Startseite')));
  }

  // ---------- landing ----------
  function landingView() {
    const code = h('div', { class: 'hero-visual', 'aria-hidden': 'true' },
      h('div', { class: 'dots' }, h('span'), h('span'), h('span')),
      h('div', { html: '<span class="cm"># Lektion 3: Schleifen</span>' }),
      h('div', { html: '<span class="kw">for</span> tag <span class="kw">in</span> <span class="fn">range</span>(7):' }),
      h('div', { html: '    <span class="fn">print</span>(<span class="str">"Weiterlernen! 🔥"</span>)' }),
      h('span', { class: 'badge' }, '+15 XP'));
    shell([
      h('section', { class: 'hero' },
        h('div', null,
          h('h1', null, 'Programmieren lernen. ', h('span', { class: 'accent' }, '5 Minuten am Tag.')),
          h('p', { class: 'lead' }, 'Kurze, spielerische Lektionen für Python, JavaScript, HTML & CSS, Java und C++. Sammle XP, halte deine Serie und sieh deinen Fortschritt wachsen.'),
          h('div', { class: 'hero-actions' },
            h('a', { class: 'btn lg', href: '#/register' }, 'Jetzt kostenlos starten'),
            h('a', { class: 'btn secondary lg', href: '#/login' }, 'Ich habe schon ein Konto'))),
        code),
      h('section', { class: 'features' },
        feature('🧩', 'Kleine Häppchen', 'Jede Lektion dauert nur ein paar Minuten und erklärt genau ein Konzept.'),
        feature('🎯', 'Aktiv üben', 'Multiple Choice, Lückentexte und Code-Puzzles statt trockener Theorie.'),
        feature('🔥', 'Motivation', 'XP, Tagesziele, Serien und eine wöchentliche Rangliste halten dich dran.'),
        feature('📈', 'Dein Fortschritt', 'Dein Konto speichert alles: Kurse, Lektionen, Erfolge und Statistiken.')),
      coursePreview(),
    ]);
  }

  function feature(icon, title, text) {
    return h('div', { class: 'card feature' }, h('div', { class: 'icon' }, icon), h('h3', null, title), h('p', null, text));
  }

  function coursePreview() {
    const box = h('section', null, h('h2', { class: 'section-title' }, 'Kurse'), h('p', { class: 'muted' }, 'Starte mit der Sprache, die dich interessiert.'));
    const grid = h('div', { class: 'grid cols-courses' });
    box.append(grid);
    api('/courses').then(({ courses }) => {
      grid.replaceChildren(...courses.map((c) => courseCard(c, () => go('#/register'))));
    }).catch(() => {});
    return box;
  }

  // ---------- auth ----------
  function authView(mode) {
    const isLogin = mode === 'login';
    const err = h('div', { class: 'error-box hidden', role: 'alert' });
    const fields = isLogin
      ? [
        field('login', 'Benutzername oder E-Mail', 'text', { autocomplete: 'username', required: true }),
        field('password', 'Passwort', 'password', { autocomplete: 'current-password', required: true }),
      ]
      : [
        field('username', 'Benutzername', 'text', { autocomplete: 'username', required: true, pattern: '[A-Za-z0-9_]{3,20}', maxlength: 20 }, '3 bis 20 Zeichen: Buchstaben, Zahlen, _'),
        field('displayName', 'Anzeigename (optional)', 'text', { maxlength: 40, autocomplete: 'nickname' }),
        field('email', 'E-Mail', 'email', { autocomplete: 'email', required: true }),
        field('password', 'Passwort', 'password', { autocomplete: 'new-password', required: true, minlength: 8 }, 'Mindestens 8 Zeichen, mit Buchstabe und Zahl'),
      ];
    const submit = h('button', { class: 'btn block lg', type: 'submit' }, isLogin ? 'Anmelden' : 'Konto erstellen');
    const form = h('form', {
      novalidate: true,
      onsubmit: async (e) => {
        e.preventDefault();
        err.classList.add('hidden');
        const data = Object.fromEntries(new FormData(form).entries());
        if (!isLogin) data.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        submit.disabled = true;
        try {
          const res = await api(isLogin ? '/auth/login' : '/auth/register', { method: 'POST', body: data });
          state.user = res.user;
          toast(isLogin ? `Willkommen zurück, ${res.user.displayName}!` : 'Konto erstellt. Viel Spaß beim Lernen!');
          go(isLogin ? '#/' : '#/courses');
        } catch (ex) {
          err.textContent = ex.message;
          err.classList.remove('hidden');
        } finally {
          submit.disabled = false;
        }
      },
    }, err, fields, submit);
    mount(topbar(), h('main', { class: 'auth-wrap' },
      h('div', { class: 'card auth-card' },
        h('h1', null, isLogin ? 'Willkommen zurück' : 'Konto erstellen'),
        h('p', { class: 'muted center' }, isLogin ? 'Melde dich an und mach da weiter, wo du aufgehört hast.' : 'Kostenlos. Dein Fortschritt wird automatisch gespeichert.'),
        form,
        h('p', { class: 'auth-switch' }, isLogin ? 'Noch kein Konto? ' : 'Schon dabei? ',
          h('a', { href: isLogin ? '#/register' : '#/login' }, isLogin ? 'Registrieren' : 'Anmelden')))));
    form.querySelector('input').focus();
  }

  function field(name, label, type, attrs = {}, hint) {
    const id = attrs.id || `f-${name}`;
    return h('div', { class: 'field' },
      h('label', { for: id }, label),
      h('input', { class: 'input', id, name, type, ...attrs }),
      hint ? h('span', { class: 'hint' }, hint) : null);
  }

  // ---------- dashboard ----------
  async function dashboardView() {
    loading();
    const [{ courses }, stats] = await Promise.all([api('/my-courses'), api('/stats')]);
    const u = state.user;
    const main = h('div');
    main.append(h('h1', { class: 'section-title' }, `Hallo, ${u.displayName}! ${u.avatar}`),
      h('p', { class: 'muted' }, u.activeToday ? 'Stark, du warst heute schon fleißig. Noch eine Lektion?' : 'Bereit für deine tägliche Lektion?'));

    if (!courses.length) {
      main.append(h('div', { class: 'card empty' },
        h('p', null, 'Du hast noch keinen Kurs gestartet.'),
        h('a', { class: 'btn', href: '#/courses' }, 'Kurs auswählen')));
    } else {
      const [first, ...rest] = courses;
      main.append(continueCard(first));
      if (rest.length) {
        main.append(h('h2', { class: 'section-title', style: { marginTop: '28px', fontSize: '1.2rem' } }, 'Deine weiteren Kurse'));
        main.append(h('div', { class: 'grid cols-courses' }, rest.map((c) => courseCard(c, () => go(`#/course/${c.id}`)))));
      }
      main.append(h('p', { style: { marginTop: '20px' } }, h('a', { href: '#/courses' }, '+ Weiteren Kurs hinzufügen')));
    }
    shell(h('div', { class: 'dash' }, main, sidebar(u, stats)));
  }

  function continueCard(c) {
    const done = c.completed >= c.lessons;
    return h('div', { class: 'card', style: courseVars(c) },
      h('div', { class: 'continue-card' },
        h('div', { class: 'course-icon' }, c.icon),
        h('div', { class: 'info' },
          h('div', { class: 'muted small' }, done ? 'Kurs abgeschlossen 🎓' : `${c.title} · ${c.nextLesson.unit}`),
          h('h2', { style: { margin: '2px 0 8px' } }, done ? c.title : c.nextLesson.title),
          progressBar(c.completed, c.lessons),
          h('div', { class: 'meta-row', style: { marginTop: '6px' } }, h('span', null, `${c.completed} von ${c.lessons} Lektionen`), h('span', null, `${pct(c.completed, c.lessons)} %`))),
        h('div', { class: 'row' },
          h('a', { class: 'btn secondary', href: `#/course/${c.id}` }, 'Lernpfad'),
          done ? null : h('a', { class: 'btn lg', href: `#/lesson/${c.nextLesson.id}` }, 'Weiterlernen'))));
  }

  function sidebar(u, stats) {
    const goalPct = Math.min(100, pct(u.todayXp, u.dailyGoal));
    const max = Math.max(u.dailyGoal, ...stats.week.map((d) => d.xp));
    const dayNames = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    return h('aside', null,
      h('div', { class: 'card' },
        h('h2', null, 'Tagesziel'),
        h('div', { class: 'goal-ring' },
          h('div', { class: 'ring', style: { '--p': goalPct } }, h('span', null, `${goalPct}%`)),
          h('div', null,
            h('strong', null, `${u.todayXp} / ${u.dailyGoal} XP`),
            h('div', { class: 'muted small' }, goalPct >= 100 ? 'Ziel erreicht! 🎉' : 'Schließe Lektionen ab, um XP zu sammeln.')))),
      h('div', { class: 'card' },
        h('div', { class: 'stat-row' },
          h('div', { class: 'stat' }, h('div', { class: 'num' }, `🔥 ${u.streak}`), h('div', { class: 'lbl' }, 'Tage-Serie')),
          h('div', { class: 'stat' }, h('div', { class: 'num' }, `Lv. ${u.level}`), h('div', { class: 'lbl' }, `${u.levelProgress}/100 XP bis Level ${u.level + 1}`)),
          h('div', { class: 'stat' }, h('div', { class: 'num' }, `⚡ ${u.xp}`), h('div', { class: 'lbl' }, 'Gesamt-XP')),
          h('div', { class: 'stat' }, h('div', { class: 'num' }, `✅ ${stats.lessonsCompleted}`), h('div', { class: 'lbl' }, 'Lektionen')))),
      h('div', { class: 'card' },
        h('h2', null, 'Letzte 7 Tage'),
        h('div', { class: 'week' }, stats.week.map((d) => h('div', { class: 'bar-wrap', title: `${d.day}: ${d.xp} XP` },
          h('div', { class: `bar${d.xp ? '' : ' zero'}`, style: { height: `${Math.max(4, (d.xp / max) * 80)}px` } }),
          h('span', { class: 'd' }, dayNames[new Date(`${d.day}T12:00:00`).getDay()]))))),
      h('div', { class: 'card' },
        h('h2', null, 'Erfolge'),
        h('div', { class: 'badges' }, stats.achievements.map((a) => h('div', { class: `badge-item${a.done ? '' : ' off'}`, title: a.text },
          h('div', { class: 'i' }, a.icon), h('span', { class: 't' }, a.title))))));
  }

  // ---------- courses ----------
  function courseCard(c, onClick) {
    return h('div', {
      class: 'card course-card', style: courseVars(c), tabindex: 0, role: 'button',
      onclick: onClick, onkeydown: (e) => { if (e.key === 'Enter') onClick(); },
    },
    h('div', { class: 'course-icon' }, c.icon),
    h('h3', null, c.title),
    h('p', null, c.description),
    c.enrolled ? [progressBar(c.completed, c.lessons), h('div', { class: 'meta-row' }, h('span', null, `${c.completed}/${c.lessons} Lektionen`), h('span', null, `${pct(c.completed, c.lessons)} %`))]
      : h('div', { class: 'meta-row' }, h('span', null, `${c.units} Einheiten · ${c.lessons} Lektionen`)));
  }

  async function coursesView() {
    loading();
    const { courses } = await api('/courses');
    shell([
      h('h1', { class: 'section-title' }, 'Alle Kurse'),
      h('p', { class: 'muted' }, 'Wähle eine Sprache. Du kannst jederzeit mehrere Kurse parallel lernen.'),
      h('div', { class: 'grid cols-courses' }, courses.map((c) => courseCard(c, async () => {
        if (!c.enrolled) {
          await api(`/courses/${c.id}/enroll`, { method: 'POST' });
          toast(`${c.title} wurde zu deinen Kursen hinzugefügt.`);
        }
        go(`#/course/${c.id}`);
      }))),
    ]);
  }

  async function courseView(id) {
    loading();
    const { course } = await api(`/courses/${encodeURIComponent(id)}`);
    const next = course.units.flatMap((u) => u.lessons).find((l) => l.status === 'available');
    shell(h('div', { style: courseVars(course) },
      h('div', { class: 'course-head' },
        h('div', { class: 'course-icon' }, course.icon),
        h('div', { class: 'info' },
          h('h1', { class: 'section-title' }, course.title),
          h('p', { class: 'muted', style: { marginBottom: '8px' } }, course.description),
          progressBar(course.completed, course.lessons, 'lg'),
          h('div', { class: 'meta-row', style: { marginTop: '6px' } }, h('span', null, `${course.completed} von ${course.lessons} Lektionen`), h('span', null, `${pct(course.completed, course.lessons)} %`))),
        next ? h('a', { class: 'btn lg', href: `#/lesson/${next.id}` }, course.completed ? 'Weiterlernen' : 'Starten') : h('span', { class: 'pill' }, '🎓 Abgeschlossen')),
      course.units.map((unit) => h('section', { class: 'unit' },
        h('div', { class: 'unit-banner' }, h('h2', null, `Einheit ${unit.index + 1}: ${unit.title}`), h('p', null, unit.description)),
        h('div', { class: 'lesson-list' }, unit.lessons.map((l, i) => lessonRow(l, i)))))), true);
  }

  function lessonRow(l, i) {
    const icon = l.status === 'completed' ? '✓' : l.status === 'locked' ? '🔒' : String(i + 1);
    const tag = l.status === 'available' ? h('span', { class: 'tag go' }, 'START')
      : l.status === 'completed' ? (l.bestMistakes === 0 ? h('span', { class: 'tag perfect' }, 'PERFEKT') : h('span', { class: 'tag' }, 'WIEDERHOLEN'))
        : null;
    return h('button', {
      class: `lesson-row ${l.status}`,
      disabled: l.status === 'locked' ? true : null,
      'aria-label': `${l.title} (${l.status === 'locked' ? 'gesperrt' : l.status === 'completed' ? 'abgeschlossen' : 'verfügbar'})`,
      onclick: () => go(`#/lesson/${l.id}`),
    },
    h('span', { class: 'lesson-dot' }, icon),
    h('span', { class: 'lesson-info' }, h('span', { class: 'lesson-title' }, l.title), h('span', { class: 'lesson-sub' }, `${l.exercises} Übungen`)),
    tag);
  }

  // ---------- lesson player ----------
  async function lessonView(id) {
    loading();
    let lesson;
    try {
      ({ lesson } = await api(`/lessons/${encodeURIComponent(id)}`));
    } catch (e) {
      if (e.status === 403) { toast(e.message); go('#/'); return; }
      throw e;
    }
    const total = lesson.exercises.length;
    const queue = [...lesson.exercises];
    const solved = {};
    let mistakes = 0;
    let doneCount = 0;
    let phase = 'intro';
    let current = null;
    let getAnswer = () => null;

    const bar = progressBar(0, total);
    const body = h('div', { class: 'player-body' });
    const feedback = h('div', { class: 'feedback' });
    const actionBtn = h('button', { class: 'btn lg' }, 'Los geht\'s');
    const foot = h('div', { class: 'player-foot' }, h('div', { class: 'player-foot-inner' }, feedback, actionBtn));
    const mistakesPill = h('span', { class: 'pill', title: 'Fehler' }, '✗ 0');

    mount(h('div', { class: 'player', style: { '--course-color': lesson.courseColor } },
      h('div', { class: 'player-top' },
        h('button', {
          class: 'btn ghost close', 'aria-label': 'Lektion beenden',
          onclick: () => { if (doneCount === 0 || confirmLeave()) go(`#/course/${lesson.courseId}`); },
        }, '✕'),
        bar, mistakesPill),
      body, foot));

    function confirmLeave() {
      return window.confirm('Lektion wirklich verlassen? Dein Fortschritt in dieser Lektion geht verloren.');
    }

    function setProgress() {
      bar.firstChild.style.width = `${pct(doneCount, total)}%`;
      bar.setAttribute('aria-valuenow', doneCount);
    }

    function setFoot(kind, content) {
      foot.className = `player-foot${kind ? ` ${kind}` : ''}`;
      feedback.replaceChildren(...(content || []));
    }

    function showIntro() {
      body.replaceChildren(
        h('span', { class: 'intro-tag' }, `${lesson.courseIcon} ${lesson.courseTitle} · ${lesson.unitTitle}`),
        h('h2', null, lesson.title),
        h('p', null, lesson.intro.text),
        lesson.intro.code ? h('pre', { class: 'code' }, lesson.intro.code) : null,
        h('p', { class: 'muted small' }, `${total} Übungen · ${lesson.completedBefore ? 'Wiederholung: +5 XP' : 'bis zu 15 XP'}`));
      actionBtn.textContent = 'Los geht\'s';
      actionBtn.disabled = false;
      setFoot('', []);
    }

    function nextExercise() {
      current = queue.shift();
      phase = 'answer';
      actionBtn.textContent = 'Prüfen';
      actionBtn.className = 'btn lg';
      actionBtn.disabled = true;
      setFoot('', []);
      const enable = (ok) => { actionBtn.disabled = !ok; };
      const nodes = [h('h2', null, current.prompt)];
      if (current.type === 'choice') {
        if (current.code) nodes.push(h('pre', { class: 'code' }, current.code));
        let sel = null;
        const opts = current.options.map((o, i) => h('button', {
          class: 'option',
          onclick: () => {
            if (phase !== 'answer') return;
            sel = i;
            opts.forEach((b, j) => b.classList.toggle('sel', j === i));
            enable(true);
          },
        }, h('span', { class: 'key' }, String(i + 1)), h('span', null, o)));
        nodes.push(h('div', { class: 'options' }, opts));
        getAnswer = () => sel;
        current._opts = opts;
      } else if (current.type === 'input') {
        const [before, after = ''] = current.code.split('___');
        const input = h('input', {
          class: 'blank', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Lücke',
          oninput: () => { input.style.width = `${Math.max(6, input.value.length + 2)}ch`; enable(input.value.trim().length > 0); },
          onkeydown: (e) => { if (e.key === 'Enter' && !actionBtn.disabled) { e.preventDefault(); actionBtn.click(); } },
        });
        nodes.push(h('pre', { class: 'code' }, before, input, after));
        nodes.push(h('p', { class: 'muted small' }, 'Tippe die fehlende Stelle ein.'));
        getAnswer = () => input.value;
        current._input = input;
        setTimeout(() => input.focus(), 30);
      } else if (current.type === 'order') {
        if (current.code) nodes.push(h('pre', { class: 'code' }, current.code));
        const picked = [];
        const line = h('div', { class: 'answer-line', 'aria-label': 'Deine Antwort' });
        const poolBtns = current.pool.map((tok, i) => h('button', {
          class: 'token',
          onclick: () => {
            if (phase !== 'answer' || picked.includes(i)) return;
            picked.push(i);
            draw();
          },
        }, tok));
        const draw = () => {
          poolBtns.forEach((b, i) => b.classList.toggle('used', picked.includes(i)));
          line.replaceChildren(...picked.map((i, pos) => h('button', {
            class: 'token',
            onclick: () => { if (phase !== 'answer') return; picked.splice(pos, 1); draw(); },
          }, current.pool[i])));
          enable(picked.length > 0);
        };
        nodes.push(line, h('div', { class: 'pool' }, poolBtns), h('p', { class: 'muted small center', style: { marginTop: '16px' } }, 'Tippe die Bausteine in der richtigen Reihenfolge an.'));
        getAnswer = () => picked.map((i) => current.pool[i]);
      }
      body.replaceChildren(...nodes);
    }

    async function check() {
      const answer = getAnswer();
      actionBtn.disabled = true;
      let res;
      try {
        res = await api(`/exercises/${current.id}/check`, { method: 'POST', body: { answer } });
      } catch (e) {
        toast(e.message);
        actionBtn.disabled = false;
        return;
      }
      phase = 'feedback';
      if (current._opts) {
        current._opts.forEach((b, j) => { b.disabled = true; if (j === answer) b.classList.add(res.correct ? 'right' : 'wrong'); });
      }
      if (current._input) current._input.disabled = true;
      if (res.correct) {
        solved[current.id] = answer;
        doneCount += 1;
        setProgress();
        setFoot('right', [h('strong', null, pick(['Richtig! 🎉', 'Super!', 'Genau so!', 'Stark! 💪'])), res.explain ? h('span', null, res.explain) : null]);
        actionBtn.className = 'btn lg success';
      } else {
        mistakes += 1;
        mistakesPill.textContent = `✗ ${mistakes}`;
        queue.push(current);
        setFoot('wrong', [
          h('strong', null, 'Nicht ganz.'),
          h('div', null, 'Richtige Lösung: ', h('span', { class: 'sol' }, res.solution)),
          res.explain ? h('div', { class: 'small' }, res.explain) : null,
          h('div', { class: 'small muted' }, 'Diese Übung kommt am Ende noch einmal.'),
        ]);
        actionBtn.className = 'btn lg danger';
      }
      actionBtn.textContent = 'Weiter';
      actionBtn.disabled = false;
      actionBtn.focus();
    }

    async function finish() {
      phase = 'saving';
      actionBtn.disabled = true;
      actionBtn.textContent = 'Speichert …';
      let res;
      try {
        res = await api(`/lessons/${lesson.id}/complete`, { method: 'POST', body: { answers: solved, mistakes } });
      } catch (e) {
        toast(e.message);
        actionBtn.disabled = false;
        actionBtn.textContent = 'Erneut speichern';
        phase = 'finish';
        return;
      }
      state.user = res.user;
      phase = 'done';
      body.replaceChildren(h('div', { class: 'done-screen' },
        h('div', { class: 'trophy' }, res.courseCompleted ? '🎓' : res.perfect ? '💎' : '🏅'),
        h('h2', null, res.courseCompleted ? 'Kurs abgeschlossen!' : 'Lektion geschafft!'),
        h('p', { class: 'muted' }, res.perfect ? 'Fehlerfrei. Beeindruckend!' : `Mit ${mistakes} ${mistakes === 1 ? 'Fehler' : 'Fehlern'}. Übung macht den Meister.`),
        h('div', { class: 'result-cards' },
          resultCard('XP', `+${res.xpGained}`, 'var(--brand)'),
          resultCard('Serie', `🔥 ${res.user.streak}`, 'var(--gold)'),
          resultCard('Tagesziel', `${Math.min(100, pct(res.user.todayXp, res.user.dailyGoal))} %`, 'var(--mint)'))));
      setFoot('', [res.streakIncreased ? h('strong', null, `🔥 Serie: ${res.user.streak} ${res.user.streak === 1 ? 'Tag' : 'Tage'}!`) : null]);
      actionBtn.className = 'btn lg';
      actionBtn.disabled = false;
      actionBtn.textContent = res.nextLessonId ? 'Nächste Lektion' : 'Zum Kurs';
      actionBtn.onclick = null;
      actionBtn.dataset.next = res.nextLessonId ? `#/lesson/${res.nextLessonId}` : `#/course/${lesson.courseId}`;
      const back = h('button', { class: 'btn secondary' }, 'Zur Übersicht');
      back.addEventListener('click', () => go('#/'));
      foot.firstChild.insertBefore(back, actionBtn);
    }

    actionBtn.addEventListener('click', () => {
      if (phase === 'intro') nextExercise();
      else if (phase === 'answer') check();
      else if (phase === 'feedback' || phase === 'finish') {
        if (queue.length) nextExercise();
        else finish();
      } else if (phase === 'done') go(actionBtn.dataset.next);
    });

    keyHandler = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (phase === 'answer' && current?.type === 'choice' && /^[1-9]$/.test(e.key)) {
        current._opts?.[Number(e.key) - 1]?.click();
      } else if (e.key === 'Enter' && !actionBtn.disabled && document.activeElement !== actionBtn) {
        e.preventDefault();
        actionBtn.click();
      }
    };
    document.addEventListener('keydown', keyHandler);
    showIntro();
  }

  let keyHandler = null;

  function resultCard(title, value, color) {
    return h('div', { class: 'result-card', style: { '--rc': color } }, h('div', { class: 'h' }, title), h('div', { class: 'v' }, value));
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  // ---------- leaderboard ----------
  async function leaderboardView() {
    loading();
    const data = await api('/leaderboard');
    shell([
      h('h1', { class: 'section-title' }, 'Rangliste'),
      h('p', { class: 'muted' }, `XP der letzten 7 Tage. Du hast diese Woche ${data.myWeeklyXp} XP gesammelt.`),
      h('div', { class: 'card' }, data.entries.length
        ? data.entries.map((e) => h('div', { class: `lb-row${e.me ? ' me' : ''}` },
          h('span', { class: `lb-rank${e.rank <= 3 ? ' top' : ''}` }, e.rank <= 3 ? ['🥇', '🥈', '🥉'][e.rank - 1] : String(e.rank)),
          h('span', { class: 'lb-avatar' }, e.avatar),
          h('span', { class: 'lb-name' }, e.displayName, h('small', null, `@${e.username}`)),
          h('span', { class: 'lb-xp' }, `${e.xp} XP`)))
        : h('div', { class: 'empty' }, 'Diese Woche hat noch niemand XP gesammelt. Sei die erste Person!')),
    ], true);
  }

  // ---------- profile ----------
  async function profileView() {
    loading();
    if (!state.avatars.length) state.avatars = (await api('/me/avatars')).avatars;
    const stats = await api('/stats');
    const u = state.user;
    let avatar = u.avatar;
    let goal = u.dailyGoal;

    const msg = h('div', { class: 'hidden' });
    const nameInput = h('input', { class: 'input', id: 'p-name', value: u.displayName, maxlength: 40 });
    const tzInput = h('select', { class: 'input', id: 'p-tz' });
    const zones = typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : [u.timezone];
    if (!zones.includes(u.timezone)) zones.unshift(u.timezone);
    zones.forEach((z) => tzInput.append(h('option', { value: z, selected: z === u.timezone ? true : null }, z)));
    const avatarBtns = state.avatars.map((a) => h('button', {
      type: 'button', class: `avatar-opt${a === avatar ? ' sel' : ''}`, 'aria-label': `Avatar ${a}`,
      onclick: () => { avatar = a; avatarBtns.forEach((b) => b.classList.toggle('sel', b.textContent === a)); },
    }, a));
    const goalBtns = [10, 20, 30, 50].map((g) => h('button', {
      type: 'button', class: g === goal ? 'sel' : '',
      onclick: () => { goal = g; goalBtns.forEach((b) => b.classList.toggle('sel', Number(b.dataset.g) === g)); },
      'data-g': g,
    }, `${g} XP`));

    const profileForm = h('form', {
      onsubmit: async (e) => {
        e.preventDefault();
        try {
          const res = await api('/me', { method: 'PATCH', body: { displayName: nameInput.value, avatar, dailyGoal: goal, timezone: tzInput.value } });
          state.user = res.user;
          showMsg(msg, 'ok', 'Profil gespeichert.');
          document.querySelector('.topbar').replaceWith(topbar());
        } catch (ex) { showMsg(msg, 'err', ex.message); }
      },
    },
    msg,
    h('div', { class: 'field' }, h('label', { for: 'p-name' }, 'Anzeigename'), nameInput),
    h('div', { class: 'field' }, h('label', null, 'Avatar'), h('div', { class: 'avatar-grid' }, avatarBtns)),
    h('div', { class: 'field' }, h('label', null, 'Tagesziel'), h('div', { class: 'seg' }, goalBtns)),
    h('div', { class: 'field' }, h('label', { for: 'p-tz' }, 'Zeitzone'), tzInput, h('span', { class: 'hint' }, 'Bestimmt, wann für deine Serie ein neuer Tag beginnt.')),
    h('button', { class: 'btn', type: 'submit' }, 'Speichern'));

    const pwMsg = h('div', { class: 'hidden' });
    const pwForm = h('form', {
      onsubmit: async (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(pwForm).entries());
        try {
          await api('/me/password', { method: 'POST', body: d });
          pwForm.reset();
          showMsg(pwMsg, 'ok', 'Passwort geändert. Andere Geräte wurden abgemeldet.');
        } catch (ex) { showMsg(pwMsg, 'err', ex.message); }
      },
    },
    pwMsg,
    field('currentPassword', 'Aktuelles Passwort', 'password', { autocomplete: 'current-password', required: true }),
    field('newPassword', 'Neues Passwort', 'password', { autocomplete: 'new-password', required: true, minlength: 8 }, 'Mindestens 8 Zeichen, mit Buchstabe und Zahl'),
    h('button', { class: 'btn secondary', type: 'submit' }, 'Passwort ändern'));

    const delMsg = h('div', { class: 'hidden' });
    const delForm = h('form', {
      onsubmit: async (e) => {
        e.preventDefault();
        if (!window.confirm('Konto und gesamten Fortschritt endgültig löschen?')) return;
        const d = Object.fromEntries(new FormData(delForm).entries());
        try {
          await api('/me', { method: 'DELETE', body: d });
          state.user = null;
          toast('Dein Konto wurde gelöscht.');
          go('#/');
        } catch (ex) { showMsg(delMsg, 'err', ex.message); }
      },
    },
    delMsg,
    h('p', { class: 'muted small' }, 'Löscht dein Konto mit allen Fortschritten unwiderruflich.'),
    field('password', 'Passwort zur Bestätigung', 'password', { autocomplete: 'current-password', required: true, id: 'del-pw' }),
    h('button', { class: 'btn danger', type: 'submit' }, 'Konto löschen'));

    const since = new Date(`${u.createdAt.replace(' ', 'T')}Z`).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
    shell([
      h('div', { class: 'card' },
        h('div', { class: 'profile-head' },
          h('div', { class: 'big-avatar' }, u.avatar),
          h('div', { class: 'spacer' },
            h('h1', { class: 'section-title' }, u.displayName),
            h('div', { class: 'muted' }, `@${u.username} · dabei seit ${since}`)),
          h('button', {
            class: 'btn secondary',
            onclick: async () => { await api('/auth/logout', { method: 'POST' }); state.user = null; toast('Abgemeldet.'); go('#/'); },
          }, 'Abmelden')),
        h('div', { class: 'stat-row', style: { marginTop: '18px', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))' } },
          h('div', { class: 'stat' }, h('div', { class: 'num' }, `⚡ ${u.xp}`), h('div', { class: 'lbl' }, 'Gesamt-XP')),
          h('div', { class: 'stat' }, h('div', { class: 'num' }, `🔥 ${u.streak}`), h('div', { class: 'lbl' }, 'Aktuelle Serie')),
          h('div', { class: 'stat' }, h('div', { class: 'num' }, `🏆 ${u.longestStreak}`), h('div', { class: 'lbl' }, 'Längste Serie')),
          h('div', { class: 'stat' }, h('div', { class: 'num' }, `✅ ${stats.lessonsCompleted}`), h('div', { class: 'lbl' }, 'Lektionen')))),
      h('div', { class: 'card' }, h('h2', null, 'Erfolge'),
        h('div', { class: 'badges' }, stats.achievements.map((a) => h('div', { class: `badge-item${a.done ? '' : ' off'}`, title: a.text },
          h('div', { class: 'i' }, a.icon), h('span', { class: 't' }, a.title))))),
      h('div', { class: 'card' }, h('h2', null, 'Profil bearbeiten'), profileForm),
      h('div', { class: 'card' }, h('h2', null, 'Konto'), h('p', { class: 'muted' }, `E-Mail: ${u.email}`), pwForm),
      h('div', { class: 'card' }, h('h2', null, 'Gefahrenzone'), delForm),
    ], true);
  }

  function showMsg(el, kind, text) {
    el.className = kind === 'ok' ? 'ok-box' : 'error-box';
    el.textContent = text;
  }

  // ---------- router ----------
  async function render() {
    if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; }
    const hash = location.hash || '#/';
    const [, route, param] = hash.match(/^#\/([^/]*)\/?(.*)$/) || [];
    const publicRoutes = ['', 'login', 'register'];
    try {
      if (!state.user && !publicRoutes.includes(route)) { go('#/login'); return; }
      if (state.user && (route === 'login' || route === 'register')) { go('#/'); return; }
      switch (route) {
        case '': return state.user ? await dashboardView() : landingView();
        case 'login': return authView('login');
        case 'register': return authView('register');
        case 'courses': return await coursesView();
        case 'course': return await courseView(param);
        case 'lesson': return await lessonView(param);
        case 'leaderboard': return await leaderboardView();
        case 'profile': return await profileView();
        default: go('#/');
      }
    } catch (e) {
      if (e.status === 401) { state.user = null; go('#/login'); return; }
      errorView(e);
    }
  }

  window.addEventListener('hashchange', render);
  api('/me').then((d) => { state.user = d.user; }).catch(() => {}).finally(render);
})();
