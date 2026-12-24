import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getDb, nowIso, type SafeUser } from "@/lib/db";

export const SESSION_COOKIE_NAME = "studymate_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const keyBuffer = Buffer.from(keyHex, "hex");
  const derivedBuffer = crypto.scryptSync(password, salt, 64);
  if (keyBuffer.length !== derivedBuffer.length) return false;
  return crypto.timingSafeEqual(keyBuffer, derivedBuffer);
}

export async function createSession(userId: string): Promise<void> {
  const db = getDb();
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

  // Clean up any expired sessions opportunistically
  db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(nowIso());

  db.prepare(
    "INSERT INTO sessions (token, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)"
  ).run(token, userId, expiresAt.toISOString(), nowIso());

  db.prepare("UPDATE profiles SET last_sign_in_at = ? WHERE id = ?").run(
    nowIso(),
    userId
  );

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
    secure: process.env.NODE_ENV === "production",
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (token) {
    const db = getDb();
    db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
  }

  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentUser(): Promise<SafeUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const db = getDb();
  const row = db
    .prepare(
      `SELECT p.id, p.full_name, p.email, p.created_at, p.last_sign_in_at, s.expires_at
       FROM sessions s
       INNER JOIN profiles p ON p.id = s.user_id
       WHERE s.token = ?`
    )
    .get(token);

  if (!row) return null;

  const expiresAt = new Date(String(row.expires_at)).getTime();
  if (Number.isNaN(expiresAt) || expiresAt <= Date.now()) {
    db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
    return null;
  }

  return {
    id: String(row.id),
    full_name: String(row.full_name),
    email: String(row.email),
    created_at: String(row.created_at),
    last_sign_in_at: row.last_sign_in_at ? String(row.last_sign_in_at) : null,
  };
}
