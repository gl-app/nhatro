/**
 * files.js — Ảnh và giấy tờ trên R2 (thay DriveService.gs).
 *
 * Luồng tải lên:
 *   1. files.presign  → kiểm quyền, tạo dòng files (PENDING), trả URL PUT ký sẵn (ảnh: thêm URL cho ảnh nhỏ _sm)
 *   2. trình duyệt PUT thẳng lên R2
 *   3. files.complete → Worker kiểm file có thật trên R2, đúng loại, đúng cỡ → READY
 * Dòng PENDING quá 24 giờ bị cron dọn (scheduled() trong index.js).
 *
 * Khoá R2 chỉ chứa mã (không tên người, không số CCCD), ví dụ tenants/T00012/id/CCCD-TRUOC/F000123_lg.webp
 */
import { findBy, insert, update, nextId, audit } from './db.js';
import { AppError, requirePerm, canSeeBlock } from './auth.js';
import { presignPut, presignGet } from './r2.js';
import { attachBill } from './billing.js';

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_THUMB_BYTES = 400 * 1024;
export const MAX_PDF_BYTES = 10 * 1024 * 1024;
export const ALLOWED_MIME = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png', 'application/pdf': 'pdf' };

export const TENANT_DOC_TYPES = ['CCCD-TRUOC', 'CCCD-SAU', 'KETHON', 'KHAISINH', 'GIAYTO-KHAC'];
export const CONTRACT_DOC_TYPES = ['HOPDONG-KY', 'PHULUC-KY', 'NHANPHONG', 'TRAPHONG', 'TAMTRU'];
export const METER_DOC_TYPES = ['HOADON-DIEN', 'HOADON-NUOC', 'DONGHO'];
/** Giấy tờ tuỳ thân: mỗi lần xem đều ghi nhật ký. */
const ID_DOC_ENTITIES = { TENANT: true, INTAKE: true };

/** Mã ảnh giao diện dùng làm khoá: file chuyển từ Drive giữ mã Drive cũ (ảnh bìa, logo đang trỏ tới), file mới dùng FileID. */
export const isDeleted = (f) => String(f.DocType || '').startsWith('DEL:');
export const fileKey = (f) => f.DriveFileId || f.drive_file_id || f.FileID || f.file_id;

async function tenantVisible(q, user, tenantId) {
  const rows = await q(`SELECT c."block_id" FROM "contract_members" m JOIN "contracts" c ON c."contract_id" = m."contract_id"
                        WHERE m."tenant_id" = $1`, [tenantId]);
  if (!rows.length) return true;
  return rows.some((r) => canSeeBlock(user, r.block_id));
}

/**
 * Kiểm quyền với ảnh/giấy tờ của 1 đối tượng (giống checkFileAccess_ ở app cũ).
 * Trả ngữ cảnh { blockId, roomId, contractId, tenantId, period, expenseId } để dựng khoá R2.
 */
export async function checkAccess(q, user, entityType, entityId, write) {
  entityId = String(entityId || '');
  switch (entityType) {
    case 'ROOM': {
      const room = await findBy(q, 'rooms', 'RoomID', entityId);
      if (!room) throw new AppError('Không tìm thấy phòng.');
      requirePerm(user, write ? 'ROOM_EDIT' : 'ROOM_VIEW', room.BlockID);
      return { blockId: room.BlockID, roomId: room.RoomID, room };
    }
    case 'SYSTEM':
      requirePerm(user, 'CONFIG_EDIT');
      return {};
    case 'TENANT': {
      requirePerm(user, write ? 'TENANT_EDIT' : 'ID_DOC_VIEW');
      const t = await findBy(q, 'tenants', 'TenantID', entityId);
      if (!t) throw new AppError('Không tìm thấy khách.');
      if (!(await tenantVisible(q, user, entityId))) throw new AppError('Khách này thuộc dãy bạn không quản lý.');
      return { tenantId: t.TenantID };
    }
    case 'INTAKE': {
      const ik = await findBy(q, 'intake', 'IntakeID', entityId.split('#')[0]);
      if (!ik) throw new AppError('Không tìm thấy hồ sơ đăng ký.');
      if (write) throw new AppError('Ảnh khách gửi chỉ xem, không sửa.');
      requirePerm(user, 'TENANT_EDIT', ik.BlockID);
      requirePerm(user, 'ID_DOC_VIEW');
      return { intakeId: ik.IntakeID };
    }
    case 'METER': { // EntityID = 'yyyy-MM_<RoomID>'
      if (!/^\d{4}-\d{2}_/.test(entityId)) throw new AppError('Không tìm thấy phòng.');
      const room = await findBy(q, 'rooms', 'RoomID', entityId.slice(8));
      if (!room) throw new AppError('Không tìm thấy phòng.');
      if (write || !user.perms.INVOICE_EDIT) requirePerm(user, 'METER_EDIT', room.BlockID);
      else requirePerm(user, 'INVOICE_EDIT', room.BlockID);
      return { blockId: room.BlockID, roomId: room.RoomID, period: entityId.slice(0, 7) };
    }
    case 'EXPENSE': {
      const ex = await findBy(q, 'expenses', 'ExpenseID', entityId);
      if (!ex) throw new AppError('Không tìm thấy chi phí.');
      if (write || !user.perms.REPORT_VIEW) requirePerm(user, 'EXPENSE_ADD', ex.BlockID);
      else requirePerm(user, 'REPORT_VIEW', ex.BlockID);
      return { blockId: ex.BlockID, expenseId: ex.ExpenseID, period: ex.Period };
    }
    case 'CONTRACT': {
      const c = await findBy(q, 'contracts', 'ContractID', entityId);
      if (!c) throw new AppError('Không tìm thấy hợp đồng.');
      if (write) requirePerm(user, user.perms.TENANT_EDIT ? 'TENANT_EDIT' : 'RESIDENCE_EDIT', c.BlockID);
      else requirePerm(user, user.perms.TENANT_VIEW ? 'TENANT_VIEW' : 'RESIDENCE_EDIT', c.BlockID);
      return { blockId: c.BlockID, roomId: c.RoomID, contractId: c.ContractID };
    }
    default:
      throw new AppError('Loại đối tượng chưa hỗ trợ: ' + entityType);
  }
}

/** Loại giấy tờ hợp lệ cho từng đối tượng (giống uploadFile_). */
export function resolveDocType(user, entityType, docType) {
  switch (entityType) {
    case 'ROOM': return 'PHONG';
    case 'EXPENSE': return 'CHUNGTU';
    case 'SYSTEM':
      if (!['LOGO', 'WATERMARK'].includes(docType)) throw new AppError('Loại file hệ thống không hợp lệ.');
      return docType;
    case 'TENANT':
      if (!TENANT_DOC_TYPES.includes(docType)) throw new AppError('Loại giấy tờ khách không hợp lệ.');
      return docType;
    case 'CONTRACT':
      if (!CONTRACT_DOC_TYPES.includes(docType)) throw new AppError('Loại giấy tờ hợp đồng không hợp lệ.');
      if (docType === 'TAMTRU' && !user.perms.RESIDENCE_EDIT) throw new AppError('Bạn không có quyền tạm trú.');
      return docType;
    case 'METER':
      if (!METER_DOC_TYPES.includes(docType)) throw new AppError('Loại ảnh không hợp lệ.');
      return docType;
    default:
      throw new AppError('Loại đối tượng chưa hỗ trợ: ' + entityType);
  }
}

/** Thư mục R2 theo đối tượng (không có phần tên file). */
export function keyPrefix(entityType, docType, ctx, entityId) {
  switch (entityType) {
    case 'ROOM': return `rooms/${ctx.blockId}/${ctx.roomId}/photos`;
    case 'TENANT': return `tenants/${ctx.tenantId}/id/${docType}`;
    case 'INTAKE': return `intake/${entityId}/${docType}`;
    case 'CONTRACT':
      if (docType === 'NHANPHONG' || docType === 'TRAPHONG') return `handover/${ctx.contractId}/${docType}`;
      if (docType === 'TAMTRU') return `residence/${ctx.contractId}`;
      return `contracts/${ctx.contractId}/${docType}`;
    case 'METER': return `meters/${ctx.period}/${ctx.roomId}/${docType}`;
    case 'EXPENSE': return `expenses/${ctx.period}/${ctx.expenseId}`;
    case 'SYSTEM': return `system/${docType}`;
    default: throw new AppError('Loại đối tượng chưa hỗ trợ: ' + entityType);
  }
}

const stamp = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '-');

/** p = { entityType, entityId, docType, mimeType, size, thumbMimeType?, width?, height?, replaceFileId? } */
export async function presign(q, env, user, p) {
  const ctx = await checkAccess(q, user, p.entityType, p.entityId, true);
  let docType = resolveDocType(user, p.entityType, p.docType);
  const mime = checkDeclared(p);
  const size = Number(p.size);
  if (p.replaceFileId) {
    const old = await findBy(q, 'files', 'FileID', p.replaceFileId);
    if (!old || old.EntityType !== p.entityType || String(old.EntityID) !== String(p.entityId) || isDeleted(old)) {
      throw new AppError('Không tìm thấy ảnh cần thay.');
    }
    if (p.entityType !== 'ROOM' && p.entityType !== 'EXPENSE') docType = old.DocType;
  }
  const prefix = keyPrefix(p.entityType, docType, ctx, p.entityId);
  const nameParts = [docType, ctx.roomId, ctx.contractId || ctx.tenantId || ctx.expenseId];
  return createPending(q, env, user, { entityType: p.entityType, entityId: p.entityId, docType, mime, size, prefix, nameParts,
    thumbMimeType: p.thumbMimeType, width: p.width, height: p.height });
}

/** Kiểm loại + cỡ file khai báo trước khi cấp URL. Trả mime. */
export function checkDeclared(p) {
  const mime = String(p.mimeType || '');
  if (!ALLOWED_MIME[mime]) throw new AppError('Chỉ nhận ảnh WEBP/JPG/PNG hoặc PDF.');
  const size = Number(p.size) || 0;
  const limit = mime === 'application/pdf' ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
  if (size <= 0 || size > limit) throw new AppError('File quá lớn (tối đa ' + Math.round(limit / 1048576) + 'MB).');
  return mime;
}

/** Tạo dòng files PENDING + URL PUT ký sẵn (ảnh: thêm URL ảnh nhỏ _sm). Dùng chung cho người đăng nhập và trang khách đăng ký. */
export async function createPending(q, env, user, o) {
  const ext = ALLOWED_MIME[o.mime];
  const isImage = o.mime.startsWith('image/');
  const fileId = await nextId(q, 'F');
  const r2Key = `${o.prefix}/${fileId}${isImage ? '_lg' : ''}.${ext}`;
  // Ảnh nhỏ: WebP; Safari không xuất được WebP thì gửi JPEG.
  const thumbMime = o.thumbMimeType === 'image/jpeg' ? 'image/jpeg' : 'image/webp';
  const thumbKey = isImage ? `${o.prefix}/${fileId}_sm.${ALLOWED_MIME[thumbMime]}` : null;
  await insert(q, 'files', {
    FileID: fileId, EntityType: o.entityType, EntityID: String(o.entityId), DocType: o.docType, DriveFileId: null,
    FileName: o.nameParts.concat([stamp()]).filter(Boolean).join('_') + '.' + ext, MimeType: o.mime, SizeKB: Math.round(o.size / 1024),
    R2Key: r2Key, ThumbKey: thumbKey, Width: o.width || null, Height: o.height || null, Status: 'PENDING'
  }, user);
  return {
    fileId,
    uploadUrl: await presignPut(env, r2Key, o.mime),
    thumbUploadUrl: thumbKey ? await presignPut(env, thumbKey, thumbMime) : null,
    thumbContentType: thumbKey ? thumbMime : null,
    contentType: o.mime
  };
}

/** Kiểm file PENDING đã thật sự lên R2, đúng loại, đúng cỡ → READY. Sai thì xoá object và báo lỗi. */
export async function verifyUploaded(q, env, user, f) {
  const head = await env.FILES.head(f.R2Key);
  if (!head) throw new AppError('File chưa lên tới kho lưu trữ, vui lòng thử lại.');
  const limit = f.MimeType === 'application/pdf' ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
  if (head.size > limit || (head.httpMetadata && head.httpMetadata.contentType !== f.MimeType)) {
    await env.FILES.delete([f.R2Key, f.ThumbKey].filter(Boolean));
    throw new AppError('File tải lên không hợp lệ (sai loại hoặc quá lớn).');
  }
  if (f.ThumbKey) {
    const th = await env.FILES.head(f.ThumbKey);
    if (!th || th.size > MAX_THUMB_BYTES) {
      if (th) await env.FILES.delete(f.ThumbKey);
      await update(q, 'files', 'FileID', f.FileID, { ThumbKey: null }, user);
      f.ThumbKey = null;
    }
  }
  return update(q, 'files', 'FileID', f.FileID, { Status: 'READY', SizeKB: Math.round(head.size / 1024) }, user);
}

/** p = { fileId, replaceFileId? } */
export async function complete(q, env, user, p) {
  const f = await findBy(q, 'files', 'FileID', p.fileId);
  if (!f || f.Status !== 'PENDING') throw new AppError('Không tìm thấy file đang tải lên.');
  if (f.UpdatedBy !== user.username) throw new AppError('File này do người khác tải lên.');
  const ctx = await checkAccess(q, user, f.EntityType, f.EntityID, true);
  const res = await verifyUploaded(q, env, user, f);
  // Trường giống kết quả files.upload của app cũ để giao diện dùng lại: driveFileId = mã ảnh dùng làm khoá (ảnh bìa, thumbnail).
  const out = { file: res, fileId: f.FileID, driveFileId: fileKey(f), name: f.FileName };

  if (p.replaceFileId) {
    const old = await findBy(q, 'files', 'FileID', p.replaceFileId);
    if (old && old.EntityType === f.EntityType && old.EntityID === f.EntityID && !isDeleted(old)) {
      await softDelete(q, user, old);
      out.replaced = old.FileID;
      if (f.EntityType === 'ROOM' && ctx.room && ctx.room.CoverFileId === fileKey(old)) {
        await update(q, 'rooms', 'RoomID', ctx.roomId, { CoverFileId: fileKey(f) }, user);
        out.cover = true;
      }
    }
  }
  // Ảnh phòng đầu tiên tự thành ảnh bìa.
  if (f.EntityType === 'ROOM' && ctx.room && !ctx.room.CoverFileId) {
    await update(q, 'rooms', 'RoomID', ctx.roomId, { CoverFileId: fileKey(f) }, user);
    out.cover = true;
  }
  // Ảnh hoá đơn điện / nước: ghi vào dòng chốt của phòng trong kỳ; chụp lại thì ảnh cũ bị xoá.
  if (f.EntityType === 'METER' && (f.DocType === 'HOADON-DIEN' || f.DocType === 'HOADON-NUOC')) {
    const prev = await attachBill(q, user, ctx.period, ctx.roomId, f.DocType, fileKey(f));
    if (prev) {
      const old = (await q(`SELECT "file_id" FROM "files" WHERE ("file_id" = $1 OR "drive_file_id" = $1) AND "doc_type" NOT LIKE 'DEL:%' LIMIT 1`, [prev]))[0];
      const of = old && await findBy(q, 'files', 'FileID', old.file_id);
      if (of) await softDelete(q, user, of);
    }
  }
  out.thumbUrl = f.ThumbKey ? await presignGet(env, f.ThumbKey) : null;
  out.url = await presignGet(env, f.R2Key, f.FileName);
  return out;
}

/** Danh sách file của 1 đối tượng, kèm link ảnh nhỏ (hết hạn sau 5 phút). */
export async function list(q, env, user, p) {
  await checkAccess(q, user, p.entityType, p.entityId, false);
  const rows = await q(`SELECT * FROM "files" WHERE "entity_type" = $1 AND "entity_id" = $2
                        AND "doc_type" NOT LIKE 'DEL:%' AND coalesce("status", 'READY') = 'READY' ORDER BY "file_id"`,
  [p.entityType, String(p.entityId)]);
  if (ID_DOC_ENTITIES[p.entityType] && rows.length) await audit(q, user, 'VIEW_ID_DOCS', p.entityType, p.entityId, { count: rows.length });
  const out = [];
  for (const r of rows) {
    out.push({
      FileID: r.file_id, DriveFileId: fileKey(r), EntityType: r.entity_type, EntityID: r.entity_id, DocType: r.doc_type, FileName: r.file_name,
      MimeType: r.mime_type, SizeKB: r.size_kb, Width: r.width, Height: r.height,
      thumbUrl: r.thumb_key ? await presignGet(env, r.thumb_key) : null
    });
  }
  return out;
}

/**
 * Ảnh nhỏ theo mã (giống files.thumbs của app cũ): { driveFileIds: [mã] } → { mã: link ảnh nhỏ hết hạn sau 5 phút }.
 * Chỉ trả ảnh người dùng được xem; logo/watermark (mã trong Cài đặt) ai đăng nhập cũng xem được.
 */
export async function thumbs(q, env, user, p) {
  const ids = (p.driveFileIds || []).map(String).filter(Boolean).slice(0, 30);
  if (!ids.length) return {};
  const rows = await q(`SELECT * FROM "files" WHERE ("file_id" = ANY($1) OR "drive_file_id" = ANY($1)) AND "r2_key" IS NOT NULL
                        AND "doc_type" NOT LIKE 'DEL:%' AND coalesce("status", 'READY') = 'READY'`, [ids]);
  const cfgIds = new Set((await q(`SELECT "value" FROM "settings" WHERE "key" IN ('LOGO_FILE_ID', 'WATERMARK_PAID_ID', 'WATERMARK_UNPAID_ID')`)).map((r) => r.value));
  const checked = {};
  const out = {};
  for (const r of rows) {
    const key = fileKey(r);
    if (!cfgIds.has(key)) {
      const k = r.entity_type + ':' + r.entity_id;
      if (!(k in checked)) {
        try { await checkAccess(q, user, r.entity_type, r.entity_id, false); checked[k] = true; } catch (e) { checked[k] = false; }
      }
      if (!checked[k]) continue;
    }
    if (!String(r.mime_type).startsWith('image/')) { out[key] = ''; continue; }
    out[key] = await presignGet(env, r.thumb_key || r.r2_key);
  }
  return out;
}

/** Link xem bản đầy đủ của 1 file. */
export async function url(q, env, user, p) {
  // mã trong Cài đặt (logo, watermark) có thể là mã Drive cũ của file đã chuyển sang R2
  const f = (await findBy(q, 'files', 'FileID', p.fileId)) || (await findBy(q, 'files', 'DriveFileId', p.fileId));
  if (!f || isDeleted(f) || !f.R2Key) throw new AppError('Không tìm thấy file.');
  await checkAccess(q, user, f.EntityType, f.EntityID, false);
  if (ID_DOC_ENTITIES[f.EntityType]) await audit(q, user, 'VIEW_ID_DOC', f.EntityType, f.EntityID, { fileId: f.FileID, docType: f.DocType });
  return { url: await presignGet(env, f.R2Key, f.FileName), expiresIn: 300 };
}

/** Xoá mềm: đánh dấu DEL:, giữ object trên R2 30 ngày rồi cron mới xoá hẳn (giống thùng rác Drive). */
async function softDelete(q, user, f) {
  await update(q, 'files', 'FileID', f.FileID, { DocType: 'DEL:' + f.DocType }, user);
  await audit(q, user, 'DELETE', 'File', f.FileID, { name: f.FileName });
}

export async function remove(q, user, p) {
  const f = await findBy(q, 'files', 'FileID', p.fileId);
  if (!f || isDeleted(f)) throw new AppError('Không tìm thấy file.');
  await checkAccess(q, user, f.EntityType, f.EntityID, true);
  await softDelete(q, user, f);
  return true;
}

/** Các nhóm loại giấy tờ được đổi qua lại (tải nhầm loại thì đổi, không phải chụp lại). */
export const DOC_GROUPS = [
  ['CCCD-TRUOC', 'CCCD-SAU', 'KETHON', 'KHAISINH', 'GIAYTO-KHAC'],
  ['HOPDONG-KY', 'HOPDONG-IN', 'PHULUC-KY'],
  ['NHANPHONG', 'TRAPHONG']
];

/** Đổi loại giấy tờ của 1 file. p = { fileId, docType } */
export async function setDocType(q, user, p) {
  const f = await findBy(q, 'files', 'FileID', p.fileId);
  if (!f || isDeleted(f)) throw new AppError('Không tìm thấy file.');
  await checkAccess(q, user, f.EntityType, f.EntityID, true);
  const to = String(p.docType || '');
  if (to === f.DocType) return f;
  const g = DOC_GROUPS.find((x) => x.includes(f.DocType));
  if (!g || !g.includes(to)) throw new AppError('Không đổi được loại file này sang "' + to + '".');
  const res = await update(q, 'files', 'FileID', f.FileID, { DocType: to }, user);
  await audit(q, user, 'UPDATE', 'File', f.FileID, { docType: [f.DocType, to] });
  return res;
}

/** Cron hằng ngày: dọn file tải dở (PENDING > 24h) và xoá hẳn file đã xoá mềm > 30 ngày. */
export async function cleanup(q, env) {
  const stale = await q(`SELECT "file_id", "r2_key", "thumb_key" FROM "files" WHERE "status" = 'PENDING' AND "updated_at" < now() - interval '24 hours'`);
  // thùng rác giữ 30 ngày; riêng ảnh giấy tờ từ link đăng ký bị từ chối / khoá / hết hạn thì xoá hẳn ngay đêm đó
  const trashed = await q(`SELECT "file_id", "r2_key", "thumb_key" FROM "files" WHERE "doc_type" LIKE 'DEL:%' AND "r2_key" IS NOT NULL
                           AND ("updated_at" < now() - interval '30 days' OR "entity_type" = 'INTAKE')`);
  const keys = stale.concat(trashed).flatMap((r) => [r.r2_key, r.thumb_key]).filter(Boolean);
  for (let i = 0; i < keys.length; i += 1000) await env.FILES.delete(keys.slice(i, i + 1000));
  if (stale.length) await q(`DELETE FROM "files" WHERE "file_id" = ANY($1)`, [stale.map((r) => r.file_id)]);
  if (trashed.length) await q(`UPDATE "files" SET "r2_key" = NULL, "thumb_key" = NULL WHERE "file_id" = ANY($1)`, [trashed.map((r) => r.file_id)]);
  await q(`DELETE FROM "revoked_sessions" WHERE "expires_at" < now()`);
  return { stale: stale.length, purged: trashed.length };
}
