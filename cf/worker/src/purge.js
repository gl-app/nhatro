/**
 * purge.js — Tự xoá ảnh giấy tờ tuỳ thân (CCCD, kết hôn, khai sinh, giấy tờ khác) của khách đã rời đi.
 *
 * Cấu hình (Cấu hình → Nhắc việc):
 *   ID_DOC_RETENTION_MONTHS : số tháng giữ sau ngày rời đi; 0 hoặc trống = không tự xoá (mặc định)
 *   ID_DOC_PURGE_DAY        : ngày trong tháng chạy xoá (1–28, mặc định 1), lúc 2 giờ sáng (cùng việc chạy đêm)
 * Chỉ xoá khách KHÔNG còn hợp đồng đặt cọc / đang thuê. Ngày rời đi = ngày muộn nhất trong các hợp đồng của khách
 * (ngày rời phòng của người ở cùng, ngày trả phòng, ngày hết hạn, hoặc ngày cọc nếu huỷ cọc).
 * Ảnh phòng, bàn giao, hợp đồng đã ký, tạm trú, hoá đơn, chứng từ: không bao giờ tự xoá.
 */
import { all, audit, toNum } from './db.js';
import { AppError } from './auth.js';
import { TENANT_DOC_TYPES, isDeleted } from './files.js';
import { todayVN, dmyVi } from './tenants.js';

const ACTIVE = ['DA_COC', 'DANG_THUE'];
export const PURGE_MONTH_CHOICES = [0, 3, 6, 12, 24, 36];

export function purgeCfg(settings) {
  const m = Math.round(toNum(settings.ID_DOC_RETENTION_MONTHS));
  const d = Math.round(toNum(settings.ID_DOC_PURGE_DAY));
  return { months: m > 0 ? m : 0, day: d >= 1 && d <= 28 ? d : 1 };
}

/** Kiểm cấu hình khi lưu. */
export function normPurgeSettings(p) {
  if (p.ID_DOC_RETENTION_MONTHS != null && String(p.ID_DOC_RETENTION_MONTHS).trim() !== '') {
    const n = Number(p.ID_DOC_RETENTION_MONTHS);
    if (!(Number.isInteger(n) && n >= 0 && n <= 120)) throw new AppError('Số tháng giữ giấy tờ tuỳ thân: 0 (không tự xoá) đến 120.');
    p.ID_DOC_RETENTION_MONTHS = String(n);
  }
  if (p.ID_DOC_PURGE_DAY != null && String(p.ID_DOC_PURGE_DAY).trim() !== '') {
    const n = Number(p.ID_DOC_PURGE_DAY);
    if (!(Number.isInteger(n) && n >= 1 && n <= 28)) throw new AppError('Ngày chạy tự xoá phải từ 1 đến 28.');
    p.ID_DOC_PURGE_DAY = String(n);
  }
  if (p.INTAKE_PENDING_DAYS != null && String(p.INTAKE_PENDING_DAYS).trim() !== '') {
    const n = Number(p.INTAKE_PENDING_DAYS);
    if (!(Number.isInteger(n) && n >= 0 && n <= 365)) throw new AppError('Số ngày chờ duyệt hồ sơ đăng ký: 0 (không tự từ chối) đến 365.');
    p.INTAKE_PENDING_DAYS = String(n);
  }
}

/** 'yyyy-MM-dd' + n tháng (ngày 31 → cuối tháng). */
export function addMonths(d, n) {
  const [y, m, day] = d.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1 + n, 1));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(day, last));
  return t.toISOString().slice(0, 10);
}

/** Lần chạy kế tiếp (hôm nay nếu hôm nay đúng ngày chạy và chưa qua 2 giờ sáng thì vẫn tính hôm nay). */
export function nextRunDate(today, day) {
  const cur = today.slice(0, 8) + String(day).padStart(2, '0');
  return cur >= today ? cur : addMonths(cur, 1);
}

const ymd = (v) => (v ? String(v instanceof Date ? v.toISOString() : v).slice(0, 10) : '');

/**
 * Khách đến hạn xoá tính tới ngày `asOf`: [{ TenantID, FullName, leftDate, dueDate, files: [{FileID, DocType, R2Key, ThumbKey}] }]
 * (chỉ khách còn ảnh giấy tờ chưa xoá).
 */
export async function dueTenants(q, months, asOf) {
  if (!months) return [];
  const [tenants, contracts, members, files] = await Promise.all([
    all(q, 'tenants'), all(q, 'contracts'), all(q, 'contract_members'),
    all(q, 'files', `"entity_type" = 'TENANT' AND "r2_key" IS NOT NULL AND "doc_type" = ANY($1)`, [TENANT_DOC_TYPES], '"file_id"')
  ]);
  const byTenant = {};
  files.filter((f) => !isDeleted(f)).forEach((f) => { (byTenant[f.EntityID] = byTenant[f.EntityID] || []).push(f); });
  const cById = {}; contracts.forEach((c) => { cById[c.ContractID] = c; });
  const links = {};   // TenantID → [{ c, leave }]
  const link = (tid, c, leave) => { if (tid && c) (links[tid] = links[tid] || []).push({ c, leave: ymd(leave) }); };
  contracts.forEach((c) => link(c.MainTenantID, c, ''));
  members.forEach((m) => link(m.TenantID, cById[m.ContractID], m.LeaveDate));
  const out = [];
  for (const t of tenants) {
    const fs = byTenant[t.TenantID];
    if (!fs || !fs.length) continue;
    const ls = links[t.TenantID] || [];
    // còn ở: hợp đồng còn hiệu lực mà người này chưa rời
    if (ls.some((x) => ACTIVE.includes(String(x.c.Status)) && !x.leave)) continue;
    let left = '';
    for (const x of ls) {
      const d = x.leave || ymd(x.c.MoveOutDate) || ymd(x.c.EndDate) || ymd(x.c.DepositDate) || ymd(x.c.StartDate);
      if (d > left) left = d;
    }
    if (!left) left = ymd(t.UpdatedAt) || ymd(t.CreatedAt);   // khách chưa từng có hợp đồng: tính từ lần sửa cuối
    if (!left) continue;
    const due = addMonths(left, months);
    if (due > asOf) continue;
    out.push({ TenantID: t.TenantID, FullName: t.FullName, leftDate: left, dueDate: due,
      files: fs.map((f) => ({ FileID: f.FileID, DocType: f.DocType, R2Key: f.R2Key, ThumbKey: f.ThumbKey })) });
  }
  return out.sort((a, b) => (a.leftDate < b.leftDate ? -1 : 1));
}

/** Xem trước cho màn cấu hình: lần chạy tới sẽ xoá những ai. p = { months?, day? } để xem theo số đang chọn chưa lưu. */
export async function purgePreview(q, settings, p) {
  const cfg = purgeCfg(Object.assign({}, settings, p && p.months != null && p.months !== '' ? { ID_DOC_RETENTION_MONTHS: p.months } : {},
    p && p.day ? { ID_DOC_PURGE_DAY: p.day } : {}));
  const today = todayVN(), next = nextRunDate(today, cfg.day);
  const list = await dueTenants(q, cfg.months, next);
  return {
    months: cfg.months, day: cfg.day, nextRun: cfg.months ? next : '', today,
    tenants: list.map((x) => ({ TenantID: x.TenantID, FullName: x.FullName, leftDate: dmyVi(x.leftDate), dueDate: dmyVi(x.dueDate), files: x.files.length })),
    files: list.reduce((n, x) => n + x.files.length, 0)
  };
}

/** Xoá thật (gọi từ việc chạy đêm đúng ngày cấu hình). Xoá file trên R2 ngay, giữ dòng files đánh dấu DEL: để biết đã từng có. */
export async function purgeIdDocs(q, env, settings, today) {
  const cfg = purgeCfg(settings);
  today = today || todayVN();
  if (!cfg.months || Number(today.slice(8, 10)) !== cfg.day) return { ran: false };
  const list = await dueTenants(q, cfg.months, today);
  const files = list.flatMap((x) => x.files);
  if (!files.length) return { ran: true, tenants: 0, files: 0 };
  const keys = files.flatMap((f) => [f.R2Key, f.ThumbKey]).filter(Boolean);
  for (let i = 0; i < keys.length; i += 1000) await env.FILES.delete(keys.slice(i, i + 1000));
  await q(`UPDATE "files" SET "doc_type" = 'DEL:' || "doc_type", "r2_key" = NULL, "thumb_key" = NULL, "status" = 'PURGED',
           "updated_at" = now(), "updated_by" = 'tu-dong' WHERE "file_id" = ANY($1)`, [files.map((f) => f.FileID)]);
  const sys = { username: 'tu-dong' };
  for (const x of list) {
    await audit(q, sys, 'PURGE', 'Tenant', x.TenantID, { files: x.files.map((f) => f.DocType), left: x.leftDate, months: cfg.months });
  }
  return { ran: true, tenants: list.length, files: files.length };
}
