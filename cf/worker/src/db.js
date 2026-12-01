/**
 * db.js — Kết nối Neon và đổi tên cột giữa Postgres (room_id) và API (RoomID, giống app cũ).
 */
import { Client } from '@neondatabase/serverless';
import { byTable } from '../../shared/schema.js';

/**
 * Trả hàm q(text, params) → mảng dòng, và q.end() để đóng kết nối. Test truyền env.SQL (PGlite) thay cho Neon.
 *
 * Dùng 1 kết nối WebSocket cho cả request (mở khi có câu lệnh đầu tiên): Cloudflare chỉ tính 1 lượt gọi ra ngoài,
 * không như kiểu HTTP mỗi câu lệnh là 1 lượt (gói Workers miễn phí giới hạn 50 lượt / request).
 */
export function db(env) {
  if (env.SQL) { const f = (t, p) => env.SQL(t, p || []); f.end = async () => {}; return f; }
  if (!env.DATABASE_URL) throw new Error('Chưa cấu hình DATABASE_URL.');
  let client = null, ready = null;
  const q = async (text, params = []) => {
    if (!ready) {
      client = new Client({ connectionString: env.DATABASE_URL });
      ready = client.connect();
    }
    await ready;
    return (await client.query(text, params)).rows;
  };
  q.end = async () => { if (ready) { try { await ready; await client.end(); } catch (e) { /* đã đóng */ } } };
  return q;
}

const pad = (n) => String(n).padStart(2, '0');

/** Dòng Postgres → bản ghi API (tên cột Sheets). Ngày → 'yyyy-MM-dd', giờ → ISO. */
export function toApi(table, row) {
  if (!row) return null;
  const t = byTable[table];
  const out = {};
  for (const c of t.cols) {
    let v = row[c.col];
    if (v instanceof Date) {
      v = c.type === 'date' ? v.getUTCFullYear() + '-' + pad(v.getUTCMonth() + 1) + '-' + pad(v.getUTCDate()) : v.toISOString();
    } else if (c.type === 'num' && v !== null && v !== undefined) {
      v = Number(v);
    }
    out[c.name] = v === undefined ? null : v;
  }
  return out;
}

/** Bản ghi API (một phần) → { cols: ['"room_id"', ...], values: [...] } chỉ với cột có trong schema. */
export function fromApi(table, rec) {
  const t = byTable[table];
  const cols = [], values = [];
  for (const c of t.cols) {
    if (!(c.name in rec)) continue;
    let v = rec[c.name];
    if (v === '' && c.type !== 'text' && c.type !== 'json') v = null;
    if (c.type === 'bool') v = v === true || v === 'true' || v === 1 || v === '1';
    cols.push('"' + c.col + '"');
    values.push(v);
  }
  return { cols, values };
}

export async function insert(q, table, rec, user) {
  const r = Object.assign({}, rec);
  if (table !== 'audit_log') { r.UpdatedAt = new Date().toISOString(); r.UpdatedBy = user ? user.username : 'system'; }
  const { cols, values } = fromApi(table, r);
  const rows = await q(`INSERT INTO "${table}" (${cols.join(', ')}) VALUES (${values.map((_, i) => '$' + (i + 1)).join(', ')}) RETURNING *`, values);
  return toApi(table, rows[0]);
}

export async function update(q, table, keyName, keyValue, patch, user) {
  const r = Object.assign({}, patch, { UpdatedAt: new Date().toISOString(), UpdatedBy: user ? user.username : 'system' });
  const { cols, values } = fromApi(table, r);
  const key = byTable[table].cols.find((c) => c.name === keyName).col;
  const set = cols.map((c, i) => c + ' = $' + (i + 1)).join(', ');
  const rows = await q(`UPDATE "${table}" SET ${set} WHERE "${key}" = $${values.length + 1} RETURNING *`, values.concat([keyValue]));
  return toApi(table, rows[0]);
}

export async function findBy(q, table, keyName, keyValue) {
  const key = byTable[table].cols.find((c) => c.name === keyName).col;
  const rows = await q(`SELECT * FROM "${table}" WHERE "${key}" = $1 LIMIT 1`, [keyValue]);
  return toApi(table, rows[0]);
}

/** Cấp mã tăng dần, an toàn khi nhiều người cùng lưu: nextId(q, 'T') → 'T00013'. */
export async function nextId(q, prefix) {
  const rows = await q('UPDATE "id_seq" SET "last" = "last" + 1 WHERE "prefix" = $1 RETURNING "last", "pad"', [prefix]);
  if (!rows[0]) throw new Error('Chưa khai báo bộ đếm mã ' + prefix);
  return prefix + String(rows[0].last).padStart(rows[0].pad, '0');
}

export async function audit(q, user, action, entity, id, detail) {
  try {
    await q('INSERT INTO "audit_log" ("time", "user", "action", "entity", "entity_id", "detail") VALUES (now(), $1, $2, $3, $4, $5)',
      [user ? user.username : 'system', action, entity, id || '', detail ? JSON.stringify(detail).slice(0, 2000) : '']);
  } catch (e) { console.warn('audit failed', e); }
}

/** Thêm mới hoặc cập nhật theo khoá chính (chỉ ghi các cột có trong rec). */
export async function upsert(q, table, rec, user) {
  const t = byTable[table];
  const r = Object.assign({}, rec, { UpdatedAt: new Date().toISOString(), UpdatedBy: user ? user.username : 'system' });
  const { cols, values } = fromApi(table, r);
  const pk = t.pk.map((n) => '"' + t.cols.find((c) => c.name === n).col + '"');
  const set = cols.filter((c) => !pk.includes(c)).map((c) => c + ' = EXCLUDED.' + c).join(', ');
  const rows = await q(`INSERT INTO "${table}" (${cols.join(', ')}) VALUES (${values.map((_, i) => '$' + (i + 1)).join(', ')})
    ON CONFLICT (${pk.join(', ')}) DO UPDATE SET ${set} RETURNING *`, values);
  return toApi(table, rows[0]);
}

/** Tất cả dòng của bảng (dạng API), có thể kèm điều kiện SQL. */
export async function all(q, table, where = '', params = [], order = '') {
  const rows = await q(`SELECT * FROM "${table}"${where ? ' WHERE ' + where : ''}${order ? ' ORDER BY ' + order : ''}`, params);
  return rows.map((r) => toApi(table, r));
}

/** Số từ ô nhập: '1.500.000' / '1,500,000' / '25,5' → số; không đọc được → 0. Giống hệt toNum_ của app cũ. */
export function toNum(v) {
  if (typeof v === 'number') return v;
  let s = String(v == null ? '' : v).replace(/[^\d.,-]/g, '');
  if (/^-?\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, '');
  else s = s.replace(',', '.');
  const n = Number(s);
  return isNaN(n) ? 0 : n;
}

/** Thêm nhiều dòng trong 1 câu lệnh (đỡ nhiều lượt gọi Neon). Mọi bản ghi phải có cùng bộ cột. */
export async function insertMany(q, table, recs, user) {
  if (!recs.length) return [];
  const now = new Date().toISOString(), by = user ? user.username : 'system';
  const built = recs.map((rec) => fromApi(table, Object.assign({}, rec, { UpdatedAt: now, UpdatedBy: by })));
  const cols = built[0].cols, values = [];
  const rows = built.map((b) => '(' + b.values.map((v) => { values.push(v); return '$' + values.length; }).join(', ') + ')');
  const out = await q(`INSERT INTO "${table}" (${cols.join(', ')}) VALUES ${rows.join(', ')} RETURNING *`, values);
  return out.map((r) => toApi(table, r));
}
