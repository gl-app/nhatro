/**
 * config.js — Nhóm B2.1: mở app (bootstrap), cấu hình, dãy, phòng, bảng giá, người dùng, phân quyền.
 * Port 1-1 từ Code.gs / AuthService.gs / ReminderService.gs / ElecService.gs của app cũ, giữ nguyên luật và câu báo lỗi.
 */
import { normPurgeSettings } from './purge.js';
import { findBy, insert, update, upsert, all, nextId, audit, toNum } from './db.js';
import { AppError, requirePerm, canSeeBlock, verifyPassword, pbkdf2Hash, clearPermCache } from './auth.js';
import { presignGet } from './r2.js';
import { APP_VERSION } from './version.js';

export const ROLES = ['ADMIN', 'MANAGER', 'ACCOUNTANT', 'VIEWER'];
export const CALC_TYPES = ['METER_ELEC', 'ELEC_EVN', 'METER_WATER', 'WATER_BILL', 'PER_PERSON', 'PER_ROOM', 'OPTIONAL'];

export const DOC_TYPES = [
  ['PHONG', 'Ảnh phòng đăng tin'], ['CCCD-TRUOC', 'CCCD mặt trước'], ['CCCD-SAU', 'CCCD mặt sau'],
  ['KETHON', 'Giấy đăng ký kết hôn'], ['KHAISINH', 'Giấy khai sinh'], ['GIAYTO-KHAC', 'Giấy tờ khác'],
  ['HOPDONG-KY', 'Hợp đồng đã ký'], ['HOPDONG-IN', 'Hợp đồng in từ mẫu'], ['PHULUC-KY', 'Gia hạn / phụ lục đã ký'],
  ['NHANPHONG', 'Ảnh nhận phòng'], ['TRAPHONG', 'Ảnh trả phòng'], ['TAMTRU', 'Hồ sơ tạm trú'], ['DONGHO', 'Ảnh đồng hồ'],
  ['HOADON-DIEN', 'Ảnh hoá đơn tiền điện'], ['HOADON-NUOC', 'Ảnh hoá đơn tiền nước'], ['HOADON', 'Hoá đơn PDF'],
  ['CHUNGTU', 'Chứng từ chi phí'], ['LOGO', 'Logo'], ['WATERMARK', 'Watermark']
].map(([value, label]) => ({ value, label }));

export const REMIND_SETTINGS = {
  REMIND_BASE: ['PAY_DAY', 'Mốc nhắc gửi hoá đơn'], PAYDAY_DAU_THANG: ['5', 'Kỳ thu "Đầu tháng": thu chậm nhất ngày'],
  DUE_BASE: ['PAY_DAY', 'Hạn thanh toán hoá đơn'], REMIND_METER_BEFORE: ['3', 'Nhắc chốt điện nước trước mốc (ngày)'],
  REMIND_INVOICE_BEFORE: ['2', 'Nhắc gửi hoá đơn trước mốc (ngày)'], REMIND_PAY_BEFORE: ['2', 'Nhắc thu tiền trước hạn thanh toán (ngày)'],
  REMIND_PAY_AFTER: ['0', 'Báo quá hạn thu tiền sau hạn thanh toán (ngày)'], REMIND_CONTRACT_END: ['30', 'Nhắc hợp đồng sắp hết hạn trước (ngày)'],
  REMIND_RESIDENCE: ['15', 'Nhắc tạm trú sắp hết hạn trước (ngày)']
};

const OWNER_KEYS = ['NAME', 'DOB', 'IDNO', 'ID_DATE', 'ID_PLACE', 'ADDRESS', 'PHONE'];
export const EDITABLE_SETTINGS = ['APP_NAME', 'WATERMARK_TEXT', 'BILLING_DAY', 'INVOICE_DUE_DAYS', 'LOGO_FILE_ID', 'WATERMARK_PAID_ID',
  'WATERMARK_UNPAID_ID', 'EVN_TIERS', 'EVN_VAT', 'CONTRACT_TEMPLATE', 'ID_DOC_RETENTION_MONTHS', 'ID_DOC_PURGE_DAY', 'INTAKE_PENDING_DAYS', 'WATERMARK_ANGLE', 'WATERMARK_OPACITY']
  .concat(['OWNER', 'OWNER2', 'OWNER3'].flatMap((p) => OWNER_KEYS.map((k) => p + '_' + k)));

const bool = (v) => v === true || v === 'true' || v === 1 || v === '1' || v === 'TRUE';

/** Toàn bộ cấu hình (giống getConfig_). settings là object Key → Value. */
export async function getConfig(q) {
  const [settingsRows, blocks, rooms, fees, lists, permissions] = await Promise.all([
    all(q, 'settings'), all(q, 'blocks', '', [], '"block_name", "block_id"'), all(q, 'rooms', '', [], '"block_id", "room_no"'),
    all(q, 'fees', '', [], '"scope", "scope_id", "order" NULLS LAST, "fee_id"'), all(q, 'lists', '', [], '"list_name", "order" NULLS LAST'),
    all(q, 'permissions', '', [], '"permission"')
  ]);
  const settings = {};
  for (const r of settingsRows) settings[r.Key] = r.Value == null ? '' : r.Value;
  return { settings, Blocks: blocks, Rooms: rooms, Fees: fees, Lists: lists, Permissions: permissions };
}

/** Link ảnh (logo, watermark) theo mã file: FileID mới hoặc DriveFileId cũ đã chuyển sang R2. */
export async function fileUrl(q, env, id) {
  if (!id) return '';
  const rows = await q(`SELECT "r2_key", "thumb_key" FROM "files" WHERE ("file_id" = $1 OR "drive_file_id" = $1) AND "r2_key" IS NOT NULL LIMIT 1`, [id]);
  if (!rows[0]) return '';
  try { return await presignGet(env, rows[0].r2_key); } catch (e) { return ''; }
}

/* ---------------------------------------------------------------- Mở app */

export async function bootstrap(q, env, user) {
  const cfg = await getConfig(q);
  const blocks = cfg.Blocks.filter((b) => canSeeBlock(user, b.BlockID));
  const blockIds = new Set(blocks.map((b) => b.BlockID));
  let rooms = cfg.Rooms.filter((r) => blockIds.has(r.BlockID));
  if (!user.perms.ROOM_VIEW) rooms = [];
  const roomIds = new Set(rooms.map((r) => r.RoomID));
  const canConfig = !!user.perms.CONFIG_EDIT;
  return {
    version: APP_VERSION,
    user: { username: user.username, fullName: user.fullName, role: user.role, scope: user.scope, perms: user.perms },
    settings: canConfig ? cfg.settings : { APP_NAME: cfg.settings.APP_NAME, WATERMARK_TEXT: cfg.settings.WATERMARK_TEXT },
    blocks,
    rooms: rooms.map((r) => {
      const o = Object.assign({}, r);
      if (!user.perms.ROOM_EDIT && !user.perms.TENANT_VIEW) delete o.WifiPassword;
      return o;
    }),
    fees: cfg.Fees.filter((f) => (f.Scope === 'BLOCK' ? blockIds.has(f.ScopeID) : roomIds.has(f.ScopeID))),
    lists: cfg.Lists,
    permissions: canConfig ? cfg.Permissions : [],
    roles: ROLES,
    docTypes: DOC_TYPES,
    logo: await fileUrl(q, env, cfg.settings.LOGO_FILE_ID),
    alerts: null // index.js điền khi mở app kèm cảnh báo
  };
}

/* ---------------------------------------------------------------- Cài đặt */

export function normEvnTiers(s) {
  const parts = String(s || '').split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean);
  if (!parts.length) throw new AppError('Nhập ít nhất 1 bậc giá điện.');
  return parts.map((x, i) => {
    const m = /^(\d*)\s*:\s*([\d.]+)$/.exec(x.replace(/\s/g, ''));
    if (!m) throw new AppError('Bậc giá điện "' + x + '" sai dạng. Ví dụ: 50:1984');
    const kwh = Number(m[1] || 0), price = Number(String(m[2]).replace(/\./g, ''));
    if (!price) throw new AppError('Đơn giá bậc ' + (i + 1) + ' phải lớn hơn 0.');
    if (!kwh && i < parts.length - 1) throw new AppError('Chỉ bậc cuối được để 0 (phần còn lại).');
    return (i === parts.length - 1 ? 0 : kwh) + ':' + price;
  }).join(',');
}

export function normRemindSettings(p) {
  for (const k of Object.keys(REMIND_SETTINGS)) {
    if (p[k] == null || String(p[k]).trim() === '') continue;
    if (k === 'REMIND_BASE') { if (!['PAY_DAY', 'BILLING_DAY'].includes(p[k])) throw new AppError('Mốc nhắc không hợp lệ.'); continue; }
    if (k === 'DUE_BASE') { if (!['PAY_DAY', 'ISSUE'].includes(p[k])) throw new AppError('Cách tính hạn thanh toán không hợp lệ.'); continue; }
    if (!/^\s*\d+\s*$/.test(String(p[k]))) throw new AppError(REMIND_SETTINGS[k][1] + ': nhập số ngày từ 0 đến 90.');
    const n = toNum(p[k]);
    if (!(n >= 0 && n <= 90) || Math.round(n) !== n) throw new AppError(REMIND_SETTINGS[k][1] + ': nhập số ngày từ 0 đến 90.');
    if (k === 'PAYDAY_DAU_THANG' && !(n >= 1 && n <= 28)) throw new AppError('Ngày thu "Đầu tháng" phải từ 1 đến 28.');
    p[k] = String(n);
  }
}

export async function saveSettings(q, user, p) {
  p = Object.assign({}, p);
  normRemindSettings(p);
  normPurgeSettings(p);
  if (p.EVN_TIERS != null) p.EVN_TIERS = normEvnTiers(p.EVN_TIERS);
  if (p.WATERMARK_ANGLE != null && String(p.WATERMARK_ANGLE).trim() !== '' && !(toNum(p.WATERMARK_ANGLE) >= 0 && toNum(p.WATERMARK_ANGLE) <= 90)) throw new AppError('Độ nghiêng watermark từ 0 đến 90 độ.');
  if (p.WATERMARK_OPACITY != null && String(p.WATERMARK_OPACITY).trim() !== '' && !(toNum(p.WATERMARK_OPACITY) >= 2 && toNum(p.WATERMARK_OPACITY) <= 40)) throw new AppError('Độ đậm watermark từ 2 đến 40%.');
  if (p.EVN_VAT != null && !(toNum(p.EVN_VAT) >= 0 && toNum(p.EVN_VAT) <= 20)) throw new AppError('Thuế GTGT tiền điện 0–20%.');
  for (const k of Object.keys(p)) {
    if (!EDITABLE_SETTINGS.includes(k) && !Object.prototype.hasOwnProperty.call(REMIND_SETTINGS, k)) continue;
    const v = String(p[k] == null ? '' : p[k]).trim();
    await q(`INSERT INTO "settings" ("key", "value", "note", "updated_at", "updated_by") VALUES ($1, $2, '', now(), $3)
             ON CONFLICT ("key") DO UPDATE SET "value" = EXCLUDED."value", "updated_at" = now(), "updated_by" = EXCLUDED."updated_by"`, [k, v, user.username]);
  }
  await audit(q, user, 'UPDATE', 'Settings', '', p);
  return (await getConfig(q)).settings;
}

/* ---------------------------------------------------------------- Dãy, phòng, bảng giá */

function setPayCycle(rec, p) {
  const c = ['DAU_THANG', 'CUOI_THANG', 'TUY_CHINH'].includes(p.PayCycle) ? p.PayCycle : 'DAU_THANG';
  const day = Math.round(toNum(p.PayDay));
  if (c === 'TUY_CHINH' && !(day >= 1 && day <= 28)) throw new AppError('Ngày thu tiền tuỳ chỉnh phải từ 1 đến 28.');
  rec.PayCycle = c;
  rec.PayDay = c === 'TUY_CHINH' ? day : '';
}

const optNum = (v) => (v === '' || v == null ? '' : toNum(v));

export async function saveBlock(q, user, p) {
  const id = String(p.BlockID || '').trim().toUpperCase();
  if (!/^[A-Z0-9]{2,10}$/.test(id)) throw new AppError('Mã dãy 2–10 ký tự chữ/số, ví dụ HANI.');
  if (!p.BlockName) throw new AppError('Nhập tên dãy.');
  const rec = {
    BlockID: id, BlockName: p.BlockName, Address: p.Address || '',
    Contact1Name: p.Contact1Name || '', Contact1Phone: p.Contact1Phone || '',
    Contact2Name: p.Contact2Name || '', Contact2Phone: p.Contact2Phone || '',
    BankName: p.BankName || '', BankBin: String(p.BankBin || '').replace(/\D/g, ''),
    BankAccountNo: String(p.BankAccountNo || '').replace(/\s/g, ''), BankAccountName: String(p.BankAccountName || '').toUpperCase(),
    Note: p.Note || '', Active: p.Active !== false, DepositDefault: optNum(p.DepositDefault)
  };
  setPayCycle(rec, p);
  if (p.ContractTemplate !== undefined) rec.ContractTemplate = p.ContractTemplate || '';
  if (p.OwnerProfile !== undefined) rec.OwnerProfile = ['1', '2', '3'].includes(String(p.OwnerProfile)) ? String(p.OwnerProfile) : '1';
  if (p.DepositRefundDays !== undefined) rec.DepositRefundDays = optNum(p.DepositRefundDays);
  if (p.ExtraPersonFee !== undefined) rec.ExtraPersonFee = optNum(p.ExtraPersonFee);
  const isNew = !(await findBy(q, 'blocks', 'BlockID', id));
  if (isNew && p._isNew === false) throw new AppError('Dãy không tồn tại.');
  if (!isNew && p._isNew) throw new AppError('Mã dãy ' + id + ' đã tồn tại.');
  const out = await upsert(q, 'blocks', rec, user);
  await audit(q, user, isNew ? 'CREATE' : 'UPDATE', 'Block', id, rec);
  return out;
}

/** Giá dãy đang áp dụng, theo tên khoản (chữ thường). */
async function blockFeeMap(q, blockId) {
  const today = new Date().toISOString().slice(0, 10);
  const map = {};
  for (const f of await all(q, 'fees', `"scope" = 'BLOCK' AND "scope_id" = $1 AND "active"`, [blockId])) {
    if (f.EffectiveFrom && f.EffectiveFrom > today) continue;
    const k = String(f.FeeName).trim().toLowerCase();
    if (!map[k] || String(f.EffectiveFrom || '') > String(map[k].EffectiveFrom || '')) map[k] = f;
  }
  return map;
}

const roomFeeRows = (q, roomId) => all(q, 'fees', `"scope" = 'ROOM' AND "scope_id" = $1`, [roomId], '"order" NULLS LAST, "fee_id"');

/** Bảng giá riêng của phòng: trùng giá dãy → xoá dòng riêng; khác → thêm/sửa; không còn trong danh sách → xoá. */
async function saveRoomFees(q, user, roomId, blockId, list) {
  const base = await blockFeeMap(q, blockId);
  const mine = await roomFeeRows(q, roomId);
  const byName = Object.fromEntries(mine.map((f) => [String(f.FeeName).trim().toLowerCase(), f]));
  const seen = {}, del = [];
  for (const x of list) {
    const name = String(x.FeeName || '').trim();
    if (!name) continue;
    const k = name.toLowerCase();
    seen[k] = true;
    const want = { CalcType: CALC_TYPES.includes(x.CalcType) ? x.CalcType : 'PER_ROOM', UnitPrice: toNum(x.UnitPrice), Unit: x.Unit || '', Free: bool(x.Free) };
    const b = base[k], cur = byName[k];
    const same = b && b.CalcType === want.CalcType && toNum(b.UnitPrice) === want.UnitPrice && !!b.Free === want.Free;
    if (same) { if (cur) del.push(cur.FeeID); continue; }
    if (cur) await update(q, 'fees', 'FeeID', cur.FeeID, Object.assign(want, { Active: true }), user);
    else {
      await insert(q, 'fees', Object.assign({ FeeID: await nextId(q, 'FEE'), Scope: 'ROOM', ScopeID: roomId, FeeName: name,
        EffectiveFrom: null, Active: true, Order: b ? b.Order : null }, want), user);
    }
  }
  for (const f of mine) if (!seen[String(f.FeeName).trim().toLowerCase()]) del.push(f.FeeID);
  if (del.length) await q('DELETE FROM "fees" WHERE "fee_id" = ANY($1)', [del]);
}

export async function saveRoom(q, user, p) {
  p = Object.assign({}, p);
  const blockId = String(p.BlockID || '').toUpperCase();
  const block = await findBy(q, 'blocks', 'BlockID', blockId);
  if (!block) throw new AppError('Chọn dãy hợp lệ.');
  if (!p.PayCycle) { p.PayCycle = block.PayCycle || 'DAU_THANG'; p.PayDay = block.PayDay; }
  if ((p.DepositDefault === '' || p.DepositDefault == null) && !p.RoomID) p.DepositDefault = block.DepositDefault != null ? block.DepositDefault : p.BaseRent;
  requirePerm(user, 'ROOM_EDIT', blockId);
  const roomNo = String(p.RoomNo || '').trim().toUpperCase().replace(/\s+/g, '');
  if (!roomNo) throw new AppError('Nhập số phòng.');
  const id = p.RoomID || blockId + '-' + roomNo;
  const rec = {
    RoomID: id, BlockID: blockId, RoomNo: roomNo, Floor: p.Floor || '', AreaM2: toNum(p.AreaM2) || '',
    MaxPeople: toNum(p.MaxPeople) || '', BaseRent: toNum(p.BaseRent), DepositDefault: toNum(p.DepositDefault),
    WifiSSID: p.WifiSSID || '', WifiPassword: p.WifiPassword || '', Amenities: p.Amenities || '',
    Description: p.Description || '', Active: p.Active !== false
  };
  setPayCycle(rec, p);
  if (p.Status === 'TRONG' || p.Status === 'BAO_TRI') rec.Status = p.Status;
  if (p.CoverFileId !== undefined) rec.CoverFileId = p.CoverFileId;
  if (p.ContractTemplate !== undefined) rec.ContractTemplate = p.ContractTemplate || '';
  const existing = await findBy(q, 'rooms', 'RoomID', id);
  if (!p.RoomID && existing) throw new AppError('Phòng ' + id + ' đã tồn tại.');
  if (existing && existing.BlockID !== blockId) throw new AppError('Không đổi dãy của phòng đã có.');
  if (existing && (existing.Status === 'DA_COC' || existing.Status === 'DANG_THUE')) delete rec.Status;
  if (!existing && !rec.Status) rec.Status = 'TRONG';
  const out = await upsert(q, 'rooms', rec, user);
  if (p.fees) await saveRoomFees(q, user, id, blockId, p.fees);
  await audit(q, user, existing ? 'UPDATE' : 'CREATE', 'Room', id, rec);
  return { room: out, fees: await roomFeeRows(q, id) };
}

export async function saveFee(q, user, p) {
  if (!CALC_TYPES.includes(p.CalcType)) throw new AppError('Cách tính không hợp lệ.');
  if (p.Scope !== 'BLOCK' && p.Scope !== 'ROOM') throw new AppError('Phạm vi không hợp lệ.');
  const scope = p.Scope === 'BLOCK' ? await findBy(q, 'blocks', 'BlockID', p.ScopeID) : await findBy(q, 'rooms', 'RoomID', p.ScopeID);
  if (!scope) throw new AppError('Không tìm thấy ' + p.ScopeID);
  if (!p.FeeName) throw new AppError('Nhập tên khoản phí.');
  const rec = {
    FeeID: p.FeeID || await nextId(q, 'FEE'), Scope: p.Scope, ScopeID: p.ScopeID, FeeName: String(p.FeeName).trim(),
    CalcType: p.CalcType, UnitPrice: toNum(p.UnitPrice), Unit: p.Unit || '',
    EffectiveFrom: p.EffectiveFrom ? String(p.EffectiveFrom).slice(0, 10) : '', Active: p.Active !== false,
    Free: p.Free === true, Order: p.Order === '' || p.Order == null ? '' : toNum(p.Order)
  };
  const out = await upsert(q, 'fees', rec, user);
  await audit(q, user, p.FeeID ? 'UPDATE' : 'CREATE', 'Fee', rec.FeeID, rec);
  return out;
}

export async function deleteFee(q, user, p) {
  const f = await findBy(q, 'fees', 'FeeID', p.FeeID);
  if (!f) throw new AppError('Không tìm thấy khoản phí.');
  await q('DELETE FROM "fees" WHERE "fee_id" = $1', [p.FeeID]);
  await audit(q, user, 'DELETE', 'Fee', p.FeeID, f);
  return true;
}

/* ---------------------------------------------------------------- Người dùng, phân quyền */

function validatePassword(pw) {
  if (!pw || String(pw).length < 8) throw new AppError('Mật khẩu tối thiểu 8 ký tự.');
}

export async function changePassword(q, user, p) {
  const u = await findBy(q, 'users', 'Username', user.username);
  if (!u || !(await verifyPassword(u, String(p.oldPassword || ''))).ok) throw new AppError('Mật khẩu cũ không đúng.');
  validatePassword(p.newPassword);
  await update(q, 'users', 'Username', user.username, { PasswordHash: await pbkdf2Hash(String(p.newPassword)), Salt: '' }, user);
  return true;
}

const hideSecret = (u) => { const o = Object.assign({}, u); delete o.PasswordHash; delete o.Salt; return o; };

export async function listUsers(q) {
  const users = await all(q, 'users', '', [], '"username"');
  const locked = new Set((await q(`SELECT "username" FROM "login_fails" WHERE "locked_until" > now()`)).map((r) => r.username));
  return users.map((u) => Object.assign(hideSecret(u), { Locked: locked.has(String(u.Username).toLowerCase()) }));
}

export async function unlockUser(q, user, p) {
  const username = String(p.Username || '').trim().toLowerCase();
  if (!username) throw new AppError('Thiếu tên đăng nhập.');
  await q('DELETE FROM "login_fails" WHERE "username" = $1', [username]);
  await audit(q, user, 'UNLOCK', 'User', username, {});
  return true;
}

export async function saveUser(q, user, p) {
  requirePerm(user, 'USER_EDIT');
  const username = String(p.Username || '').trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,30}$/.test(username)) throw new AppError('Tên đăng nhập 3–30 ký tự: chữ thường, số, . _ -');
  if (!ROLES.includes(p.Role)) throw new AppError('Vai trò không hợp lệ.');
  const existing = await findBy(q, 'users', 'Username', username);
  const rec = {
    Username: username, FullName: p.FullName || '', Phone: p.Phone || '', Role: p.Role,
    BlockScope: String(p.BlockScope || '*').toUpperCase().replace(/\s+/g, ''), Active: bool(p.Active)
  };
  if (!existing || p.Password) {
    validatePassword(p.Password);
    rec.PasswordHash = await pbkdf2Hash(String(p.Password));
    rec.Salt = '';
  }
  if (existing && existing.Username === user.username && (!rec.Active || rec.Role !== 'ADMIN')) {
    throw new AppError('Không thể tự khoá hoặc hạ quyền tài khoản đang đăng nhập.');
  }
  const out = existing ? await update(q, 'users', 'Username', username, rec, user) : await insert(q, 'users', rec, user);
  if (!existing || p.Password) await q('DELETE FROM "login_fails" WHERE "username" = $1', [username]);
  await audit(q, user, existing ? 'UPDATE' : 'CREATE', 'User', username, { role: rec.Role, scope: rec.BlockScope, active: rec.Active });
  return hideSecret(out);
}

/** p = { matrix: { PERM: { MANAGER: true, ... } } }. Cột ADMIN luôn đủ quyền. */
export async function savePermissions(q, user, p) {
  const m = p && p.matrix;
  if (!m || typeof m !== 'object') throw new AppError('Thiếu dữ liệu phân quyền.');
  const changed = [];
  for (const r of await all(q, 'permissions')) {
    const want = m[r.Permission];
    if (!want) continue;
    const patch = {};
    let diff = false;
    for (const role of ROLES) {
      const v = role === 'ADMIN' ? true : want[role] === true;
      if (v !== !!r[role]) diff = true;
      patch[role] = v;
    }
    if (!diff) continue;
    await update(q, 'permissions', 'Permission', r.Permission, patch, user);
    changed.push(r.Permission);
  }
  clearPermCache();
  if (changed.length) await audit(q, user, 'UPDATE', 'Permissions', '', { changed, matrix: m });
  return { changed: changed.length, permissions: (await getConfig(q)).Permissions };
}
