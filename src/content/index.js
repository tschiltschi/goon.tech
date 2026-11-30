'use strict';

const RAW = [require('./python'), require('./javascript'), require('./htmlcss'), require('./java'), require('./cpp')];

const courses = [];
const courseById = new Map();
const lessonById = new Map();

for (const raw of RAW) {
  const course = { ...raw, units: [], lessonOrder: [] };
  raw.units.forEach((unit, u) => {
    const lessons = unit.lessons.map((lesson, l) => {
      const id = `${raw.id}-${u + 1}-${l + 1}`;
      const full = {
        ...lesson,
        id,
        courseId: raw.id,
        unitIndex: u,
        exercises: lesson.exercises.map((ex, i) => ({ ...ex, id: `${id}-${i + 1}` })),
      };
      lessonById.set(id, full);
      course.lessonOrder.push(id);
      return full;
    });
    course.units.push({ ...unit, lessons });
  });
  courses.push(course);
  courseById.set(course.id, course);
}

function normalize(value) {
  return String(value ?? '')
    .replace(/[“”„]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, '')
    .trim();
}

function solutionText(ex) {
  if (ex.type === 'choice') return ex.options[ex.answer];
  if (ex.type === 'input') return ex.answer[0];
  if (ex.type === 'order') return ex.tokens.join(' ');
  return '';
}

/** Checks a submitted answer for an exercise. */
function checkAnswer(ex, answer) {
  switch (ex.type) {
    case 'choice':
      return Number(answer) === ex.answer;
    case 'input':
      return ex.answer.some((a) => normalize(a) === normalize(answer));
    case 'order':
      return Array.isArray(answer) && normalize(answer.join('')) === normalize(ex.tokens.join(''));
    default:
      return false;
  }
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Version of an exercise that is safe to send to the browser (no solution). */
function publicExercise(ex) {
  const base = { id: ex.id, type: ex.type, prompt: ex.prompt, code: ex.code || null };
  if (ex.type === 'choice') return { ...base, options: ex.options };
  if (ex.type === 'order') {
    let pool = shuffle([...ex.tokens, ...(ex.distractors || [])]);
    if (pool.join('') === ex.tokens.join('') && pool.length > 1) pool = [...pool.slice(1), pool[0]];
    return { ...base, pool };
  }
  return base;
}

function findExercise(exerciseId) {
  const lessonId = String(exerciseId).split('-').slice(0, 3).join('-');
  const lesson = lessonById.get(lessonId);
  if (!lesson) return null;
  return lesson.exercises.find((e) => e.id === exerciseId) || null;
}

module.exports = {
  courses, courseById, lessonById, checkAnswer, publicExercise, solutionText, findExercise, normalize,
};
