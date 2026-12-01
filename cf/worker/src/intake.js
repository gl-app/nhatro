/**
 * intake.js — Link đăng ký thông tin khách thuê (không cần đăng nhập). Port 1-1 từ IntakeService.gs.
 *
 * Chủ trọ tạo cho 1 phòng 1 link chứa mã ngẫu nhiên → người đại diện mở link, điền thông tin của mình và từng người ở cùng,
 * chụp CCCD / giấy tờ → bấm Gửi. Link tự khoá khi gửi, khi hết hạn, hoặc khi chủ trọ bấm Khoá.
 * Hồ sơ ở trạng thái Chờ duyệt; chủ trọ Duyệt → ghi vào danh bạ khách (ảnh chuyển sang khách) hoặc Từ chối (ảnh xoá mềm).
 *
 * Ảnh: files.EntityType = 'INTAKE', EntityID = '<IntakeID>#<key người>'. Trang khách tải ảnh thẳng lên R2:
 *   public.intake.presign → PUT lên R2 → public.intake.complete (thay cho public.intake.upload gửi base64 của app cũ).
 * Trạng thái: MO → CHO_DUYET → DA_DUYET | TU_CHOI; MO → DA_KHOA. MO quá hạn hiển thị HET_HAN.
 */
import { findBy, insert, update, all, nextId, audit } from './db.js';
import { AppError, requirePerm, canSeeBlock } from './auth.js';
import { checkDeclared, createPending, verifyUploaded, isDeleted } from './files.js';
import { getConfig, fileUrl, DOC_TYPES } from './config.js';
import { ID_FIELDS, digits, parseDate, todayVN, saveTenant, phase2Data } from './tenants.js';

const INTAKE_DOC_TYPES = ['CCCD-TRUOC', 'CCCD-SAU', 'KETHON', 'KHAISINH', 'GIAYTO-KHAC'];
const INTAKE_REQUIRED_DOCS = ['CCCD-TRUOC', 'CCCD-SAU'];
const INTAKE_MAX_FILES = 40;
const INTAKE_MAX_PEOPLE = 10;
const INTAKE_HOURS = [24, 48, 72, 168];
const INTAKE_FIELDS = ['FullName', 'Gender', 'DOB', 'IdNo', 'IdIssueDate', 'IdIssuePlace', 'PermanentAddress',
  'Phone', 'Zalo', 'Job', 'VehiclePlate', 'EmergencyContact', 'Note'];
const INTAKE_REQUIRED = { FullName: 'họ tên', DOB: 'ngày sinh', IdNo: 'số CCCD', IdIssueDate: 'ngày cấp CCCD',
  IdIssuePlace: 'nơi cấp CCCD', PermanentAddress: 'địa chỉ thường trú', Phone: 'số điện thoại' };
const GUEST = { username: 'khach', perms: {} };
const docLabel = (k) => (DOC_TYPES.find((d) => d.value === k) || { label: k }).label;

/** Giờ Việt Nam: 'yyyy-MM-dd HH:mm'. */
function hmVN(v) {
  if (!v) return '';
  const d = new Date(v);
  return isNaN(d.getTime()) ? '' : new Date(d.getTime() + 7 * 3600e3).toISOString().slice(0, 16).replace('T', ' ');
}

export function intakeStatus(r, now) {
  const s = String(r.Status || '');
  if (s === 'MO' && r.ExpiresAt && Date.parse(r.ExpiresAt) < (now || Date.now())) return 'HET_HAN';
  return s;
}

/** { people: [...] }; bản 1.8.0 lưu 1 người dạng phẳng → đổi thành 1 người. */
function intakeData(r) {
  let d = {};
  try { d = r.Data ? JSON.parse(r.Data) : {}; } catch (e) { d = {}; }
  if (!d || !Array.isArray(d.people)) d = { people: d && Object.keys(d).length ? [Object.assign({ key: 'p1', Relation: '' }, d)] : [] };
  return d;
}

/** Ảnh của 1 hồ sơ (chưa xoá), kèm key người (ảnh bản cũ không có key → người đầu tiên). withPending: tính cả ảnh đang tải. */
async function intakeFiles(q, intakeId, firstKey, withPending) {
  const rows = await all(q, 'files', `"entity_type" = 'INTAKE' AND ("entity_id" = $1 OR "entity_id" LIKE $2) AND "doc_type" NOT LIKE 'DEL:%'`
    + (withPending ? '' : ` AND coalesce("status", 'READY') = 'READY'`), [intakeId, intakeId + '#%'], '"file_id"');
  const pre = intakeId + '#';
  return rows.map((f) => Object.assign(f, { person: String(f.EntityID).startsWith(pre) ? String(f.EntityID).slice(pre.length) : (firstKey || 'p1') }));
}

/** Bản ghi gửi về giao diện quản lý. Không có quyền xem giấy tờ → bỏ số CCCD, ngày sinh… */
function intakeOut(user, r, now) {
  const o = Object.assign({}, r);
  delete o.Data;
  o.Status = intakeStatus(r, now);
  if (o.Status !== 'MO') o.Token = '';
  o.ExpiresAt = hmVN(r.ExpiresAt); o.SubmittedAt = hmVN(r.SubmittedAt);
  const d = intakeData(r);
  if (!user.perms.ID_DOC_VIEW) d.people.forEach((x) => ID_FIELDS.forEach((k) => delete x[k]));
  o.data = d;
  return o;
}

/* ---------------------------------------------------------------- Quản lý (cần đăng nhập) */

export async function intakeList(q, user) {
  const now = Date.now();
  const list = (await all(q, 'intake', '', [], '"intake_id" DESC')).filter((r) => canSeeBlock(user, r.BlockID)).map((r) => intakeOut(user, r, now));
  return { list, execUrl: '' };
}

/** p = { RoomID, Hours, Label } */
export async function createIntake(q, user, p) {
  const room = p.RoomID ? await findBy(q, 'rooms', 'RoomID', p.RoomID) : null;
  if (!room) throw new AppError('Chọn phòng.');
  requirePerm(user, 'TENANT_EDIT', room.BlockID);
  const hours = Number(p.Hours) || 48;
  if (!INTAKE_HOURS.includes(hours)) throw new AppError('Thời hạn link không hợp lệ.');
  const rec = {
    IntakeID: await nextId(q, 'DK'), Token: (crypto.randomUUID() + crypto.randomUUID()).replace(/-/g, ''),
    RoomID: room.RoomID, BlockID: room.BlockID, Label: String(p.Label || '').trim().slice(0, 80), Status: 'MO',
    ExpiresAt: new Date(Date.now() + hours * 3600e3).toISOString(), CreatedBy: user.username,
    SubmittedAt: '', FullName: '', Phone: '', Data: '', TenantID: '', ReviewedBy: '', ReviewedAt: '', Note: ''
  };
  await insert(q, 'intake', rec, user);
  await audit(q, user, 'CREATE', 'Intake', rec.IntakeID, { room: room.RoomID, hours });
  const out = await intakeList(q, user);
  out.intake = out.list.find((x) => x.IntakeID === rec.IntakeID);
  return out;
}

async function intakeOf(q, user, id) {
  const r = await findBy(q, 'intake', 'IntakeID', id);
  if (!r) throw new AppError('Không tìm thấy hồ sơ đăng ký ' + id + '.');
  requirePerm(user, 'TENANT_EDIT', r.BlockID);
  return r;
}

/** Ảnh của hồ sơ → xoá mềm (cron xoá hẳn trên R2 sau 30 ngày; ảnh tải dở bị dọn sau 24 giờ). */
async function trashIntakeFiles(q, user, intakeId) {
  const rows = await q(`UPDATE "files" SET "doc_type" = 'DEL:' || "doc_type", "updated_at" = now(), "updated_by" = $3
    WHERE "entity_type" = 'INTAKE' AND ("entity_id" = $1 OR "entity_id" LIKE $2) AND "doc_type" NOT LIKE 'DEL:%' RETURNING "file_id"`,
  [intakeId, intakeId + '#%', user.username]);
  return rows.length;
}

export async function lockIntake(q, user, p) {
  const r = await intakeOf(q, user, p.IntakeID);
  if (String(r.Status) !== 'MO') throw new AppError('Link này đã đóng.');
  const n = await trashIntakeFiles(q, user, r.IntakeID);   // khách chưa gửi: ảnh đã tải lên không còn dùng
  await update(q, 'intake', 'IntakeID', r.IntakeID, { Status: 'DA_KHOA' }, user);
  await audit(q, user, 'LOCK', 'Intake', r.IntakeID, { trashed: n });
  return intakeList(q, user);
}

/** Từ chối hồ sơ (hoặc xoá link chưa gửi): ảnh khách gửi bị xoá. */
export async function rejectIntake(q, user, p) {
  const r = await intakeOf(q, user, p.IntakeID);
  if (String(r.Status) === 'DA_DUYET') throw new AppError('Hồ sơ đã duyệt, không từ chối được.');
  await trashIntakeFiles(q, user, r.IntakeID);
  await update(q, 'intake', 'IntakeID', r.IntakeID, { Status: 'TU_CHOI', ReviewedBy: user.username, ReviewedAt: new Date().toISOString(), Note: p.Note || '' }, user);
  await audit(q, user, 'REJECT', 'Intake', r.IntakeID, { note: p.Note || '' });
  return intakeList(q, user);
}

/** Dọn link hết hạn mà khách chưa bấm Gửi: xoá ảnh đã tải, ghi trạng thái HET_HAN. */
export async function sweepIntake(q, user) {
  const due = await q(`SELECT "intake_id" FROM "intake" WHERE "status" = 'MO' AND "expires_at" < now()`);
  for (const r of due) {
    const k = await trashIntakeFiles(q, user, r.intake_id);
    await update(q, 'intake', 'IntakeID', r.intake_id, { Status: 'HET_HAN' }, user);
    await audit(q, user, 'EXPIRE', 'Intake', r.intake_id, { trashed: k });
  }
  // Hồ sơ khách đã gửi nhưng quá N ngày (Cấu hình → Nhắc việc) không ai duyệt / từ chối → tự từ chối, xoá ảnh giấy tờ. 0 = không tự từ chối.
  const days = pendingDays((await getConfig(q)).settings);
  const stale = days ? await q(`SELECT "intake_id" FROM "intake" WHERE "status" = 'CHO_DUYET' AND "submitted_at" < now() - make_interval(days => $1)`, [days]) : [];
  for (const r of stale) {
    const k = await trashIntakeFiles(q, user, r.intake_id);
    await update(q, 'intake', 'IntakeID', r.intake_id, { Status: 'TU_CHOI', ReviewedBy: user.username, ReviewedAt: new Date().toISOString(),
      Note: 'Tự từ chối: quá ' + days + ' ngày chưa duyệt' }, user);
    await audit(q, user, 'REJECT', 'Intake', r.intake_id, { auto: true, trashed: k });
  }
  return due.length + stale.length;
}
/** Số ngày giữ hồ sơ khách tự đăng ký đang chờ duyệt (cài đặt INTAKE_PENDING_DAYS, mặc định 7; 0 = không tự từ chối). */
export const PENDING_DAYS = 7;
export function pendingDays(settings) {
  const v = settings && settings.INTAKE_PENDING_DAYS;
  if (v == null || String(v).trim() === '') return PENDING_DAYS;
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 0 ? n : PENDING_DAYS;
}

/**
 * Duyệt cả phòng: lưu từng người (chủ trọ có thể đã sửa) vào danh bạ khách, chuyển ảnh sang từng người.
 * Trùng số CCCD với khách đã có → cập nhật khách đó thay vì tạo mới (ô bỏ trống giữ thông tin cũ).
 * p = { IntakeID, people: [{ key, Relation, FullName, … }] } (không gửi people → dùng nguyên dữ liệu khách gửi)
 */
export async function approveIntake(q, user, p) {
  requirePerm(user, 'ID_DOC_VIEW');
  const r = await intakeOf(q, user, p.IntakeID);
  if (String(r.Status) !== 'CHO_DUYET') throw new AppError('Chỉ duyệt được hồ sơ đang chờ duyệt.');
  const sent = intakeData(r).people;
  if (!sent.length) throw new AppError('Hồ sơ không có người nào.');
  const edits = {};
  (p.people || []).forEach((x) => { if (x && x.key) edits[x.key] = x; });
  // khoá hồ sơ trước để 2 người không duyệt trùng
  const claimed = await q(`UPDATE "intake" SET "status" = 'DANG_DUYET' WHERE "intake_id" = $1 AND "status" = 'CHO_DUYET' RETURNING 1`, [r.IntakeID]);
  if (!claimed.length) throw new AppError('Hồ sơ vừa được người khác xử lý.');
  const out = [], full = [];
  let merged = 0;
  try {
    for (let i = 0; i < sent.length; i++) {
      const x = sent[i];
      const d = Object.assign({}, x, edits[x.key] || {});
      const t = {};
      INTAKE_FIELDS.forEach((k) => { if (d[k] != null) t[k] = d[k]; });
      if (!String(t.FullName || '').trim()) throw new AppError('Người thứ ' + (i + 1) + ' chưa có họ tên.');
      const idNo = digits(t.IdNo);
      const dup = idNo ? (await all(q, 'tenants', `regexp_replace(coalesce("id_no", ''), '\\D', '', 'g') = $1`, [idNo]))[0] : null;
      if (dup) {
        t.TenantID = dup.TenantID; merged++;
        INTAKE_FIELDS.forEach((k) => { if (!String(t[k] == null ? '' : t[k]).trim() && dup[k] !== '' && dup[k] != null) t[k] = dup[k]; });
      }
      const tenant = (await saveTenant(q, user, t, { skipData: true })).tenant;
      full.push(tenant);
      out.push({ key: x.key, TenantID: tenant.TenantID, FullName: tenant.FullName, Relation: i === 0 ? 'Chủ hợp đồng' : String(d.Relation || ''), merged: !!dup });
    }
  } catch (e) {
    await q(`UPDATE "intake" SET "status" = 'CHO_DUYET' WHERE "intake_id" = $1`, [r.IntakeID]);
    throw e;
  }
  const byKey = {};
  out.forEach((x) => { byKey[x.key] = x; });
  for (const f of await intakeFiles(q, r.IntakeID, sent[0].key, false)) {
    const who = byKey[f.person] || out[0];
    const doc = INTAKE_DOC_TYPES.includes(f.DocType) ? f.DocType : 'GIAYTO-KHAC';
    await update(q, 'files', 'FileID', f.FileID, { EntityType: 'TENANT', EntityID: who.TenantID, DocType: doc }, user);
  }
  await update(q, 'intake', 'IntakeID', r.IntakeID, { Status: 'DA_DUYET', TenantID: out.map((x) => x.TenantID).join(','),
    ReviewedBy: user.username, ReviewedAt: new Date().toISOString() }, user);
  await audit(q, user, 'APPROVE', 'Intake', r.IntakeID, { tenants: out.map((x) => x.TenantID), merged });
  const res = await intakeList(q, user);
  Object.assign(res, { people: out, tenant: full[0], merged, data: await phase2Data(q, user), roomId: r.RoomID });
  return res;
}

/* ---------------------------------------------------------------- Trang khách (không đăng nhập) */

function closedErr(msg) { return new AppError(msg, 'CLOSED'); }

/** Tìm link theo mã; mã sai / link đã đóng → lỗi dễ hiểu cho khách. needOpen=false: chỉ cần tồn tại. */
async function intakeByToken(q, token, needOpen) {
  const tk = String(token || '');
  if (!/^[0-9a-f]{32,64}$/.test(tk)) throw new AppError('Link đăng ký không đúng. Vui lòng hỏi lại chủ nhà.');
  const r = await findBy(q, 'intake', 'Token', tk);
  if (!r) throw new AppError('Link đăng ký không đúng. Vui lòng hỏi lại chủ nhà.');
  if (needOpen !== false) {
    const st = intakeStatus(r);
    if (st === 'CHO_DUYET' || st === 'DANG_DUYET' || st === 'DA_DUYET') throw closedErr('Bạn đã gửi thông tin rồi. Link đã khoá, cảm ơn bạn!');
    if (st !== 'MO') throw closedErr('Link đăng ký đã hết hạn hoặc đã khoá. Vui lòng hỏi chủ nhà gửi link mới.');
  }
  return r;
}

/** Thông tin hiển thị trên trang khách: tên nhà trọ, phòng, hạn link, ảnh đã tải. */
export async function publicIntakeGet(q, env, p) {
  const r = await intakeByToken(q, p.token);
  const cfg = await getConfig(q);
  const room = cfg.Rooms.find((x) => x.RoomID === r.RoomID) || {};
  const block = cfg.Blocks.find((x) => x.BlockID === r.BlockID) || {};
  const exp = hmVN(r.ExpiresAt);
  return {
    appName: cfg.settings.APP_NAME || 'Quản lý phòng trọ', logo: await fileUrl(q, env, cfg.settings.LOGO_FILE_ID),
    blockName: block.BlockName || r.BlockID, address: block.Address || '', roomNo: room.RoomNo || r.RoomID,
    label: r.Label || '', expiresAt: exp ? exp.slice(11) + ' ' + exp.slice(8, 10) + '/' + exp.slice(5, 7) + '/' + exp.slice(0, 4) : '',
    files: (await intakeFiles(q, r.IntakeID)).map((f) => ({ fileId: f.FileID, docType: f.DocType, person: f.person })),
    docTypes: INTAKE_DOC_TYPES.map((k) => ({ value: k, label: docLabel(k), required: INTAKE_REQUIRED_DOCS.includes(k) })),
    maxFiles: INTAKE_MAX_FILES, maxPeople: INTAKE_MAX_PEOPLE, maxPeopleRoom: Number(room.MaxPeople) || 0
  };
}

function personKey(k) {
  const s = String(k || '');
  if (!/^[a-z0-9]{1,12}$/.test(s)) throw new AppError('Dữ liệu người ở không hợp lệ.');
  return s;
}

/** Ảnh (chưa xoá) thuộc link đăng ký r. */
async function intakeFileOf(q, r, fileId) {
  const f = fileId ? await findBy(q, 'files', 'FileID', fileId) : null;
  if (!f || f.EntityType !== 'INTAKE' || isDeleted(f) ||
      (f.EntityID !== r.IntakeID && !String(f.EntityID).startsWith(r.IntakeID + '#'))) throw new AppError('Không tìm thấy ảnh.');
  return f;
}
async function trashFile(q, f) {
  await update(q, 'files', 'FileID', f.FileID, { DocType: 'DEL:' + f.DocType }, GUEST);
}

/** Ảnh cần thay phải cùng người, cùng loại giấy tờ. */
async function replaceTarget(q, r, key, docType, replaceFileId) {
  if (!replaceFileId) return null;
  const old = await intakeFileOf(q, r, replaceFileId);
  if ((old.EntityID !== r.IntakeID + '#' + key && !(key === 'p1' && old.EntityID === r.IntakeID)) || old.DocType !== docType) {
    throw new AppError('Không tìm thấy ảnh cần thay.');
  }
  return old;
}

/** Bước 1 tải ảnh: p = { token, person, docType, mimeType, size, thumbMimeType, width, height, replaceFileId } → URL PUT lên R2. */
export async function publicIntakePresign(q, env, p) {
  const r = await intakeByToken(q, p.token);
  const key = personKey(p.person || 'p1');
  if (!INTAKE_DOC_TYPES.includes(p.docType)) throw new AppError('Loại giấy tờ không hợp lệ.');
  const mime = checkDeclared(p);
  const old = await replaceTarget(q, r, key, p.docType, p.replaceFileId);
  if (!old && (await intakeFiles(q, r.IntakeID, null, true)).length >= INTAKE_MAX_FILES) {
    throw new AppError('Tối đa ' + INTAKE_MAX_FILES + ' ảnh. Xoá bớt ảnh chụp lỗi rồi thử lại.');
  }
  return createPending(q, env, GUEST, { entityType: 'INTAKE', entityId: r.IntakeID + '#' + key, docType: p.docType, mime, size: Number(p.size),
    prefix: `intake/${r.IntakeID}/${key}/${p.docType}`, nameParts: [p.docType, r.RoomID, r.IntakeID],
    thumbMimeType: p.thumbMimeType, width: p.width, height: p.height });
}

/** Bước 2: p = { token, fileId, replaceFileId } → kiểm ảnh đã lên R2, ảnh cũ (chụp lại) bị xoá. Trả giống public.intake.upload cũ. */
export async function publicIntakeComplete(q, env, p) {
  const r = await intakeByToken(q, p.token);
  const f = p.fileId ? await findBy(q, 'files', 'FileID', p.fileId) : null;
  if (!f || f.Status !== 'PENDING' || f.EntityType !== 'INTAKE' || !String(f.EntityID).startsWith(r.IntakeID + '#')) {
    throw new AppError('Không tìm thấy ảnh đang tải lên.');
  }
  await verifyUploaded(q, env, GUEST, f);
  const key = String(f.EntityID).slice(r.IntakeID.length + 1);
  const old = await replaceTarget(q, r, key, f.DocType, p.replaceFileId);
  if (old) await trashFile(q, old);
  return { fileId: f.FileID, docType: f.DocType, person: key, replaced: old ? old.FileID : '' };
}

/** Khách xoá ảnh chụp lỗi khi link còn mở. */
export async function publicIntakeRemoveFile(q, p) {
  const r = await intakeByToken(q, p.token);
  await trashFile(q, await intakeFileOf(q, r, p.fileId));
  return true;
}

/** Chuẩn hoá + kiểm tra 1 người. main: người đại diện (đủ thông tin bên thuê). */
function intakePerson(src, i, main) {
  const d = { key: personKey(src.key || ('p' + (i + 1))), Relation: main ? '' : String(src.Relation || '').trim().slice(0, 40) };
  INTAKE_FIELDS.forEach((k) => { d[k] = String(src[k] == null ? '' : src[k]).trim().slice(0, 300); });
  d.FullName = d.FullName.replace(/\s+/g, ' ');
  const who = main ? '' : ' (người ở cùng thứ ' + i + (d.FullName ? ': ' + d.FullName : '') + ')';
  const need = main ? Object.keys(INTAKE_REQUIRED) : ['FullName', 'DOB'].concat(src.IdNo ? ['IdNo', 'IdIssueDate', 'IdIssuePlace', 'PermanentAddress'] : []);
  need.forEach((k) => { if (!d[k]) throw new AppError('Vui lòng nhập ' + INTAKE_REQUIRED[k] + who + '.'); });
  if (!main && !d.Relation) throw new AppError('Vui lòng nhập quan hệ với người đại diện' + who + '.');
  d.IdNo = digits(d.IdNo); d.Phone = digits(d.Phone); d.Zalo = digits(d.Zalo);
  if (d.IdNo && !/^(\d{9}|\d{12})$/.test(d.IdNo)) throw new AppError('Số CCCD phải có 12 chữ số (CMND cũ 9 số)' + who + '.');
  if ((main || d.Phone) && !/^0\d{9,10}$/.test(d.Phone)) throw new AppError('Số điện thoại chưa đúng (10–11 số, bắt đầu bằng 0)' + who + '.');
  ['DOB', 'IdIssueDate'].forEach((k) => {
    if (!d[k]) return;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d[k]) || !parseDate(d[k]) || parseDate(d[k]) > todayVN()) throw new AppError('Ngày chưa đúng: ' + INTAKE_REQUIRED[k] + who + '.');
  });
  if (!['NAM', 'NU', ''].includes(d.Gender)) d.Gender = '';
  if (!d.IdNo) { d.IdIssueDate = ''; d.IdIssuePlace = ''; }   // trẻ em chưa có CCCD: bỏ nơi cấp điền sẵn
  d._who = who;
  return d;
}

/**
 * Người đại diện bấm Gửi: kiểm tra thông tin + ảnh từng người, lưu, khoá link.
 * Người có CCCD: chụp đủ 2 mặt. Người chưa có CCCD (trẻ em): ít nhất 1 ảnh giấy khai sinh / giấy tờ khác.
 */
export async function publicIntakeSubmit(q, p) {
  const src = Array.isArray(p.people) ? p.people : [p.data || {}];
  if (!src.length) throw new AppError('Vui lòng nhập thông tin người thuê.');
  if (src.length > INTAKE_MAX_PEOPLE) throw new AppError('Tối đa ' + INTAKE_MAX_PEOPLE + ' người mỗi lần đăng ký.');
  const people = src.map((x, i) => intakePerson(x || {}, i, i === 0));
  const seen = new Set();
  people.forEach((x) => {
    if (seen.has('k' + x.key)) throw new AppError('Dữ liệu người ở không hợp lệ.');
    seen.add('k' + x.key);
    if (x.IdNo) { if (seen.has('c' + x.IdNo)) throw new AppError('Số CCCD ' + x.IdNo + ' bị nhập 2 lần.'); seen.add('c' + x.IdNo); }
  });
  const r = await intakeByToken(q, p.token);
  const have = {};
  (await intakeFiles(q, r.IntakeID, people[0].key)).forEach((f) => { (have[f.person] = have[f.person] || {})[f.DocType] = true; });
  people.forEach((x) => {
    const h = have[x.key] || {};
    if (x.IdNo) {
      const miss = INTAKE_REQUIRED_DOCS.filter((k) => !h[k]);
      if (miss.length) throw new AppError('Vui lòng chụp ' + miss.map(docLabel).join(' và ') + x._who + '.');
    } else if (!Object.keys(h).length) {
      throw new AppError('Vui lòng chụp giấy khai sinh hoặc giấy tờ tuỳ thân' + x._who + '.');
    }
  });
  people.forEach((x) => { delete x._who; });
  const rep = people[0];
  // chỉ ghi khi link còn mở (2 lần bấm Gửi cùng lúc thì lần sau báo đã gửi)
  const done = await q(`UPDATE "intake" SET "status" = 'CHO_DUYET', "submitted_at" = now(), "full_name" = $2, "phone" = $3, "data" = $4,
      "updated_at" = now(), "updated_by" = 'khach' WHERE "intake_id" = $1 AND "status" = 'MO' RETURNING 1`,
  [r.IntakeID, rep.FullName, rep.Phone, JSON.stringify({ people })]);
  if (!done.length) throw closedErr('Bạn đã gửi thông tin rồi. Link đã khoá, cảm ơn bạn!');
  await audit(q, GUEST, 'SUBMIT', 'Intake', r.IntakeID, { name: rep.FullName, people: people.length });
  return { ok: true, fullName: rep.FullName, people: people.length };
}

/** Các lệnh trang khách gọi không cần đăng nhập (chỉ cần mã trong link). */
export const PUBLIC_ROUTES = {
  'public.intake.get': (q, env, p) => publicIntakeGet(q, env, p),
  'public.intake.presign': (q, env, p) => publicIntakePresign(q, env, p),
  'public.intake.complete': (q, env, p) => publicIntakeComplete(q, env, p),
  'public.intake.removeFile': (q, env, p) => publicIntakeRemoveFile(q, p),
  'public.intake.submit': (q, env, p) => publicIntakeSubmit(q, p)
};
