'use strict';
const path = require('node:path');
const fs = require('node:fs');
const { DatabaseSync } = require('node:sqlite');

function openDatabase(file) {
  const dbFile = file || process.env.DB_PATH || path.join(__dirname, '..', 'data', 'gooni.db');
  if (dbFile !== ':memory:') fs.mkdirSync(path.dirname(dbFile), { recursive: true });
  const db = new DatabaseSync(dbFile);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id              INTEGER PRIMARY KEY AUTOINCREMENT,
      username        TEXT NOT NULL UNIQUE COLLATE NOCASE,
      email           TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash   TEXT NOT NULL,
      display_name    TEXT NOT NULL,
      avatar          TEXT NOT NULL DEFAULT '🦊',
      daily_goal      INTEGER NOT NULL DEFAULT 20,
      timezone        TEXT NOT NULL DEFAULT 'Europe/Berlin',
      xp              INTEGER NOT NULL DEFAULT 0,
      streak          INTEGER NOT NULL DEFAULT 0,
      longest_streak  INTEGER NOT NULL DEFAULT 0,
      last_active_day TEXT,
      created_at      TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

    CREATE TABLE IF NOT EXISTS enrollments (
      user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id    TEXT NOT NULL,
      started_at   TEXT NOT NULL DEFAULT (datetime('now')),
      last_used_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, course_id)
    );

    CREATE TABLE IF NOT EXISTS lesson_progress (
      user_id            INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id          TEXT NOT NULL,
      course_id          TEXT NOT NULL,
      times_completed    INTEGER NOT NULL DEFAULT 0,
      best_mistakes      INTEGER NOT NULL,
      first_completed_at TEXT NOT NULL DEFAULT (datetime('now')),
      last_completed_at  TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS xp_events (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      amount     INTEGER NOT NULL,
      day        TEXT NOT NULL,
      reason     TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_xp_user_day ON xp_events(user_id, day);
    CREATE INDEX IF NOT EXISTS idx_xp_created ON xp_events(created_at);
  `);
  return db;
}

module.exports = { openDatabase };
