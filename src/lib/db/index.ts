import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import type {
  Category,
  Task,
  TaskPriority,
  TaskStatus,
  TaskWithCategory,
} from "@/types/database";

export interface UserRow {
  id: string;
  full_name: string;
  email: string;
  password_hash: string;
  created_at: string;
  last_sign_in_at: string | null;
}

export interface SafeUser {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
  last_sign_in_at: string | null;
}

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "studymate.db");

declare global {
  var __studyMateDb: DatabaseSync | undefined;
}

function initializeSchema(db: DatabaseSync) {
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec("PRAGMA journal_mode = WAL;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL CHECK (length(trim(full_name)) >= 2),
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
      last_sign_in_at TEXT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
      FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 50),
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
      FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_categories_user_lower_name
      ON categories(user_id, lower(trim(name)));
    CREATE INDEX IF NOT EXISTS idx_categories_user_id ON categories(user_id);

    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      category_id TEXT NULL,
      title TEXT NOT NULL CHECK (length(trim(title)) >= 2 AND length(title) <= 160),
      description TEXT NOT NULL DEFAULT '',
      deadline TEXT NOT NULL,
      priority TEXT NOT NULL CHECK (priority IN ('High', 'Medium', 'Low')),
      status TEXT NOT NULL CHECK (status IN ('Pending', 'In Progress', 'Completed')),
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
      updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
      FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);
    CREATE INDEX IF NOT EXISTS idx_tasks_category_id ON tasks(category_id);
    CREATE INDEX IF NOT EXISTS idx_tasks_deadline ON tasks(deadline);
    CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
    CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(priority);
  `);
}

export function getDb(): DatabaseSync {
  if (!globalThis.__studyMateDb) {
    fs.mkdirSync(DB_DIR, { recursive: true });
    const db = new DatabaseSync(DB_PATH);
    initializeSchema(db);
    globalThis.__studyMateDb = db;
  }
  return globalThis.__studyMateDb;
}

export function newId(): string {
  return crypto.randomUUID();
}

export function nowIso(): string {
  return new Date().toISOString();
}

export const STARTER_CATEGORIES = [
  "Assignments",
  "Exams",
  "Projects",
  "Labs",
  "Reading",
] as const;

export function seedStarterCategories(userId: string): void {
  const db = getDb();
  const stmt = db.prepare(
    "INSERT OR IGNORE INTO categories (id, user_id, name, created_at) VALUES (?, ?, ?, ?)"
  );
  const now = nowIso();
  for (const name of STARTER_CATEGORIES) {
    stmt.run(newId(), userId, name, now);
  }
}

export function listCategoriesForUser(userId: string): Category[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT id, user_id, name, created_at FROM categories WHERE user_id = ? ORDER BY lower(name) ASC"
    )
    .all(userId);

  return rows.map((row) => ({
    id: String(row.id),
    user_id: String(row.user_id),
    name: String(row.name),
    created_at: String(row.created_at),
  }));
}

export function listTasksWithCategoryForUser(userId: string): TaskWithCategory[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT
        t.id,
        t.user_id,
        t.category_id,
        t.title,
        t.description,
        t.deadline,
        t.priority,
        t.status,
        t.created_at,
        t.updated_at,
        c.name AS category_name
      FROM tasks t
      LEFT JOIN categories c ON c.id = t.category_id AND c.user_id = t.user_id
      WHERE t.user_id = ?
      ORDER BY t.deadline ASC`
    )
    .all(userId);

  return rows.map((row) => ({
    id: String(row.id),
    user_id: String(row.user_id),
    category_id: row.category_id ? String(row.category_id) : null,
    title: String(row.title),
    description: String(row.description ?? ""),
    deadline: String(row.deadline),
    priority: String(row.priority) as TaskPriority,
    status: String(row.status) as TaskStatus,
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
    categories:
      row.category_id && row.category_name
        ? { id: String(row.category_id), name: String(row.category_name) }
        : null,
  }));
}

export function getTaskByIdForUser(taskId: string, userId: string): Task | null {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT id, user_id, category_id, title, description, deadline, priority, status, created_at, updated_at
       FROM tasks
       WHERE id = ? AND user_id = ?`
    )
    .get(taskId, userId);

  if (!row) return null;

  return {
    id: String(row.id),
    user_id: String(row.user_id),
    category_id: row.category_id ? String(row.category_id) : null,
    title: String(row.title),
    description: String(row.description ?? ""),
    deadline: String(row.deadline),
    priority: String(row.priority) as TaskPriority,
    status: String(row.status) as TaskStatus,
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}
