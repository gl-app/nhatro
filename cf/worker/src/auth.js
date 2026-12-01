/**
 * auth.js — Đăng nhập, phiên (JWT ký HMAC), quyền và phạm vi dãy. Giữ đúng luật của app cũ:
 *  - tài khoản riêng của app (bảng users), khoá 15 phút sau 5 lần sai,
 *  - 4 vai trò + ma trận quyền (bảng permissions), ADMIN luôn đủ quyền xem mọi dãy,
 *  - BlockScope '*' hoặc 'A,B'.
 * Mật khẩu cũ (SHA-256 + salt từ Apps Script) vẫn đăng nhập được; lần đầu đăng nhập sẽ được băm lại bằng PBKDF2.
 */
import { findBy, update, audit } from './db.js';

export const SESSION_HOURS = 12;
const MAX_FAILED = 5;
const LOCK_MINUTES = 15;
const PBKDF2_ITER = 100000; // tối đa Workers cho phép
const enc = new TextEncoder();

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const unhex = (s) => new Uint8Array(s.match(/../g).map((h) => parseInt(h, 16)));
const b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

export class AppError extends Error {
  constructor(message, code) { super(message); this.code = code; }
}
export const authError = () => new AppError('Phiên đăng nhập đã hết hạn.', 'AUTH');

/** Cách băm của Apps Script: SHA-256(salt + '|' + password), hex. */
export async function legacyHash(salt, password) {
  return hex(await crypto.subtle.digest('SHA-256', enc.encode(salt + '|' + password)));
}

export async function pbkdf2Hash(password, saltHex) {
  const salt = saltHex ? unhex(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ITER }, key, 256);
  return 'pbkdf2$' + PBKDF2_ITER + '$' + hex(salt) + '$' + hex(bits);
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

/** → { ok, legacy } */
export async function verifyPassword(user, password) {
  const stored = String(user.PasswordHash || '');
  if (stored.startsWith('pbkdf2$')) {
    const [, , saltHex] = stored.split('$');
    return { ok: timingSafeEqual(await pbkdf2Hash(password, saltHex), stored), legacy: false };
  }
  return { ok: timingSafeEqual(await legacyHash(user.Salt || '', password), stored), legacy: true };
}

/* ---------------------------------------------------------------- JWT (HS256) */

async function hmacKey(secret) {
  if (!secret || secret.length < 32) throw new Error('JWT_SECRET chưa cấu hình hoặc quá ngắn (cần ≥ 32 ký tự).');
  return crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

export async function signJwt(payload, secret) {
  const head = b64url(enc.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(secret), enc.encode(head + '.' + body));
  return head + '.' + body + '.' + b64url(sig);
}

export async function verifyJwt(token, secret) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) return null;
  let ok = false;
  try { ok = await crypto.subtle.verify('HMAC', await hmacKey(secret), unb64url(parts[2]), enc.encode(parts[0] + '.' + parts[1])); } catch (e) { return null; }
  if (!ok) return null;
  const p = JSON.parse(new TextDecoder().decode(unb64url(parts[1])));
  if (!p.exp || p.exp * 1000 < Date.now()) return null;
  return p;
}

/* ---------------------------------------------------------------- Đăng nhập */

export async function login(q, env, username, password) {
  username = String(username || '').trim().toLowerCase();
  password = String(password || '');
  const fail = (await q('SELECT "count", "locked_until" FROM "login_fails" WHERE "username" = $1', [username]))[0];
  if (fail && fail.locked_until && new Date(fail.locked_until) > new Date()) {
    throw new AppError('Sai quá nhiều lần. Vui lòng thử lại sau 15 phút.');
  }
  const u = await findBy(q, 'users', 'Username', username);
  const check = u && u.Active ? await verifyPassword(u, password) : { ok: false };
  if (!check.ok) {
    await q(`INSERT INTO "login_fails" ("username", "count") VALUES ($1, 1)
             ON CONFLICT ("username") DO UPDATE SET "count" = CASE WHEN "login_fails"."locked_until" < now() THEN 1 ELSE "login_fails"."count" + 1 END,
             "locked_until" = CASE WHEN (CASE WHEN "login_fails"."locked_until" < now() THEN 1 ELSE "login_fails"."count" + 1 END) >= ${MAX_FAILED}
                              THEN now() + interval '${LOCK_MINUTES} minutes' ELSE NULL END`, [username]);
    throw new AppError('Tên đăng nhập hoặc mật khẩu không đúng.');
  }
  await q('DELETE FROM "login_fails" WHERE "username" = $1', [username]);
  const patch = { LastLogin: new Date().toISOString() };
  if (check.legacy) { patch.PasswordHash = await pbkdf2Hash(password); patch.Salt = ''; }
  await update(q, 'users', 'Username', u.Username, patch, { username: u.Username });

  const now = Math.floor(Date.now() / 1000);
  const jti = crypto.randomUUID();
  const token = await signJwt({ sub: u.Username, name: u.FullName, jti, iat: now, exp: now + SESSION_HOURS * 3600 }, env.JWT_SECRET);
  await audit(q, { username: u.Username }, 'LOGIN', 'User', u.Username);
  return { token, user: { username: u.Username, fullName: u.FullName, role: u.Role, scope: String(u.BlockScope || '*') } };
}

export async function logout(q, user) {
  await q('INSERT INTO "revoked_sessions" ("jti", "expires_at") VALUES ($1, to_timestamp($2)) ON CONFLICT DO NOTHING', [user.jti, user.exp]);
}

/* ---------------------------------------------------------------- Phiên & quyền */

let permCache = { at: 0, rows: null };

/** Ma trận quyền, nhớ 30 giây trong mỗi isolate của Worker. */
export async function permissions(q, force) {
  if (!force && permCache.rows && Date.now() - permCache.at < 30000) return permCache.rows;
  permCache = { at: Date.now(), rows: await q('SELECT * FROM "permissions"') };
  return permCache.rows;
}
export function clearPermCache() { permCache = { at: 0, rows: null }; }

/**
 * Token → user { username, fullName, role, scope, perms, jti, exp }.
 * Vai trò, dãy được giao và trạng thái khoá đọc lại từ DB mỗi lần, nên đổi quyền/khoá tài khoản có hiệu lực ngay.
 */
export async function requireAuth(q, env, token) {
  const p = await verifyJwt(token, env.JWT_SECRET);
  if (!p) throw authError();
  const rows = await q(`SELECT u."username", u."full_name", u."role", u."block_scope", u."active",
      EXISTS (SELECT 1 FROM "revoked_sessions" r WHERE r."jti" = $2) AS revoked
    FROM "users" u WHERE u."username" = $1`, [p.sub, p.jti]);
  const u = rows[0];
  if (!u || !u.active || u.revoked) throw authError();
  const role = String(u.role || '').toLowerCase();
  const perms = {};
  for (const r of await permissions(q)) if (r[role]) perms[r.permission] = true;
  return { username: u.username, fullName: u.full_name, role: u.role, scope: String(u.block_scope || '*'), perms, jti: p.jti, exp: p.exp };
}

export function canSeeBlock(user, blockId) {
  if (user.role === 'ADMIN' || user.scope === '*' || user.scope === '') return true;
  return user.scope.split(',').map((s) => s.trim().toUpperCase()).includes(String(blockId).toUpperCase());
}

/** Kiểm tra quyền + phạm vi dãy. blockId bỏ trống = không giới hạn theo dãy. */
export function requirePerm(user, perm, blockId) {
  if (!user.perms[perm]) throw new AppError('Bạn không có quyền thực hiện thao tác này (' + perm + ').');
  if (blockId && !canSeeBlock(user, blockId)) throw new AppError('Bạn không được giao quản lý dãy ' + blockId + '.');
}
