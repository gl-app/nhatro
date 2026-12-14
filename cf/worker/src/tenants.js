/**
 * tenants.js — Nhóm B2.2: khách thuê, hợp đồng (nhận cọc → nhận phòng → trả phòng / huỷ cọc), người ở cùng,
 * biên bản bàn giao, tạm trú / tạm vắng, gia hạn / điều chỉnh giá (các lần ký).
 * Port 1-1 từ TenantService.gs + AmendService.gs của app cũ, giữ nguyên luật và câu báo lỗi.
 *
 * Ngày luôn là chuỗi 'yyyy-MM-dd' (giờ Việt Nam), so sánh trực tiếp bằng chuỗi.
 * Mỗi lần ghi trả về { ..., data } = toàn bộ dữ liệu khách/hợp đồng người dùng được xem (giống app cũ).
 */
import { findBy, insert, update, upsert, all, nextId, audit, toNum } from './db.js';
import { AppError, requirePerm, canSeeBlock } from './auth.js';

export const CONTRACT_ACTIVE = ['DA_COC', 'DANG_THUE'];
export const ID_FIELDS = ['DOB', 'IdNo', 'IdIssueDate', 'IdIssuePlace', 'PermanentAddress'];
const RES_TYPES = ['TAM_TRU', 'TAM_VANG'];
const RES_STATUS = ['CHUA_NOP', 'DA_NOP', 'THIEU', 'DA_DUYET', 'HET_HAN', 'CAN_XOA'];
const TERM_FIELDS = ['RentPrice', 'DepositAmount', 'OptionalFees', 'FeePrices', 'ExtraPersonFee', 'DepositRefundDays'];

export const isActiveContract = (c) => CONTRACT_ACTIVE.includes(String(c.Status));

/* ---------------------------------------------------------------- Ngày, số */
const pad = (n) => String(n).padStart(2, '0');
/** Hôm nay theo giờ Việt Nam: 'yyyy-MM-dd'. */
export const todayVN = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
/** 'yyyy-MM-dd…' / Date → 'yyyy-MM-dd'; rỗng hoặc sai → ''. */
export function parseDate(v) {
  if (v === '' || v == null) return '';
  if (v instanceof Date) return isNaN(v.getTime()) ? '' : new Date(v.getTime() + 7 * 3600e3).toISOString().slice(0, 10);
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v));
  if (m) {
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.getUTCMonth() === +m[2] - 1 ? m[1] + '-' + m[2] + '-' + m[3] : '';
  }
  const d = new Date(v);
  return isNaN(d.getTime()) ? '' : parseDate(d);
}
export function needDate(v, label) { const d = parseDate(v); if (!d) throw new AppError('Nhập ' + label + '.'); return d; }
export const digits = (v) => String(v == null ? '' : v).replace(/\D/g, '');
export const optNum = (v) => (v === '' || v == null ? '' : toNum(v));
export function dmyVi(v) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || ''));
  return m ? m[3] + '/' + m[2] + '/' + m[1] : String(v || '');
}
/** Ngày trước 1 ngày: '2026-03-01' → '2026-02-28'. */
export function prevDay(s) {
  const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() - 1);
  return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
}
const bool = (v) => v === true || String(v).toUpperCase() === 'TRUE' || v === 1 || v === '1';
export function jsonObj(s) { try { const o = s ? JSON.parse(s) : {}; return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }

async function contractOf(q, id) {
  const c = await findBy(q, 'contracts', 'ContractID', id);
  if (!c) throw new AppError('Không tìm thấy hợp đồng ' + id + '.');
  return c;
}

/* ---------------------------------------------------------------- Đọc */

/** Hợp đồng / khách / tạm trú người dùng được xem (lọc theo dãy được giao). = p2.data */
export async function phase2Data(q, user) {
  if (!user.perms.TENANT_VIEW && !user.perms.RESIDENCE_EDIT) throw new AppError('Bạn không có quyền xem khách thuê.');
  const [contractsAll, membersAll, tenantsAll, residenceAll, handoverAll, versionsAll] = await Promise.all([
    all(q, 'contracts', '', [], '"contract_id"'), all(q, 'contract_members', '', [], '"contract_id", "join_date" NULLS FIRST'),
    all(q, 'tenants', '', [], '"tenant_id"'), all(q, 'residence', '', [], '"res_id"'), all(q, 'handover', '', [], '"handover_id"'),
    all(q, 'contract_versions', '', [], '"contract_id", "version_no"')
  ]);
  const contracts = contractsAll.filter((c) => canSeeBlock(user, c.BlockID));
  const cids = new Set(contracts.map((c) => c.ContractID));
  const members = membersAll.filter((m) => cids.has(m.ContractID));
  const linked = new Set(membersAll.map((m) => m.TenantID));
  const mine = new Set(members.map((m) => m.TenantID));
  const everyone = user.role === 'ADMIN' || user.scope === '*' || user.scope === '';
  const idOk = !!user.perms.ID_DOC_VIEW;
  const tenants = tenantsAll.filter((t) => everyone || mine.has(t.TenantID) || !linked.has(t.TenantID)).map((t) => {
    const o = Object.assign({}, t);
    if (!idOk) ID_FIELDS.forEach((k) => delete o[k]);
    return o;
  });
  const tids = new Set(tenants.map((t) => t.TenantID));
  return {
    contracts,
    members,
    tenants,
    residence: residenceAll.filter((r) => cids.has(r.ContractID) || (!r.ContractID && tids.has(r.TenantID))),
    handover: handoverAll.filter((h) => cids.has(h.ContractID)),
    versions: versionsAll.filter((v) => cids.has(v.ContractID))
  };
}

/** Khách có thuộc dãy người dùng quản lý không (khách chưa có hợp đồng: ai có quyền cũng thấy). */
export async function canSeeTenant(q, user, tenantId) {
  const rows = await q(`SELECT c."block_id" FROM "contract_members" m JOIN "contracts" c ON c."contract_id" = m."contract_id" WHERE m."tenant_id" = $1`, [tenantId]);
  const orphan = await q(`SELECT 1 FROM "contract_members" WHERE "tenant_id" = $1 LIMIT 1`, [tenantId]);
  if (!orphan.length) return true;
  return rows.some((r) => canSeeBlock(user, r.block_id));
}

/* ---------------------------------------------------------------- Khách thuê */

/** opts.skipData: không đọc lại toàn bộ dữ liệu (duyệt đăng ký nhiều người gọi liên tiếp). */
export async function saveTenant(q, user, p, opts = {}) {
  if (!String(p.FullName || '').trim()) throw new AppError('Nhập họ tên khách.');
  const idNo = digits(p.IdNo);
  if (idNo && !/^(\d{9}|\d{12})$/.test(idNo)) throw new AppError('Số CCCD/CMND phải có 12 hoặc 9 chữ số.');
  const phone = digits(p.Phone);
  if (phone && !/^0\d{9,10}$/.test(phone)) throw new AppError('Số điện thoại chưa đúng (10–11 số, bắt đầu bằng 0).');
  const existing = p.TenantID ? await findBy(q, 'tenants', 'TenantID', p.TenantID) : null;
  if (p.TenantID && !existing) throw new AppError('Không tìm thấy khách.');
  if (existing && !(await canSeeTenant(q, user, existing.TenantID))) throw new AppError('Khách này thuộc dãy bạn không quản lý.');
  if (idNo) {
    const dup = (await q(`SELECT "tenant_id", "full_name" FROM "tenants" WHERE regexp_replace(coalesce("id_no", ''), '\\D', '', 'g') = $1 AND "tenant_id" <> $2 LIMIT 1`,
      [idNo, p.TenantID || '']))[0];
    if (dup) throw new AppError('Số CCCD này đã có: ' + dup.full_name + ' (' + dup.tenant_id + ').');
  }
  const rec = {
    TenantID: existing ? existing.TenantID : await nextId(q, 'T'), FullName: String(p.FullName).trim().replace(/\s+/g, ' '),
    Gender: p.Gender || '', Phone: phone, Zalo: digits(p.Zalo), Job: p.Job || '', VehiclePlate: String(p.VehiclePlate || '').toUpperCase(),
    EmergencyContact: p.EmergencyContact || '', Note: p.Note || ''
  };
  // người không được xem giấy tờ thì không được ghi đè các ô giấy tờ (không gửi lên)
  if (user.perms.ID_DOC_VIEW || !existing) {
    rec.DOB = parseDate(p.DOB); rec.IdNo = idNo; rec.IdIssueDate = parseDate(p.IdIssueDate);
    rec.IdIssuePlace = p.IdIssuePlace || ''; rec.PermanentAddress = p.PermanentAddress || '';
  }
  const out = await upsert(q, 'tenants', rec, user);
  await audit(q, user, existing ? 'UPDATE' : 'CREATE', 'Tenant', rec.TenantID, { FullName: rec.FullName });
  return { tenant: out, data: opts.skipData ? null : await phase2Data(q, user) };
}

/* ---------------------------------------------------------------- Hợp đồng */

function optionalFeesJson(o) {
  const out = {};
  Object.keys(o || {}).forEach((k) => { const n = Math.round(toNum(o[k])); if (n > 0) out[String(k).trim()] = n; });
  return Object.keys(out).length ? JSON.stringify(out) : '';
}

/** {tên khoản: giá} → JSON gọn; giá rỗng bỏ qua (= theo bảng giá). */
function feePricesJson(o) {
  const out = {};
  Object.keys(o || {}).forEach((k) => {
    const v = o[k]; if (v === '' || v == null) return;
    const n = Math.round(toNum(v)); if (n >= 0 && String(k).trim()) out[String(k).trim()] = n;
  });
  return Object.keys(out).length ? JSON.stringify(out) : '';
}

const activeMembers = (q, contractId) => all(q, 'contract_members', '"contract_id" = $1 AND "leave_date" IS NULL', [contractId], '"join_date" NULLS FIRST');

/** Hợp đồng đang hiệu lực mà khách đang ở (chưa rời đi), trừ hợp đồng exceptId. */
async function activeContractOf(q, tenantIds, exceptId) {
  const rows = await q(`SELECT m."tenant_id", m."contract_id", t."full_name" FROM "contract_members" m
      JOIN "contracts" c ON c."contract_id" = m."contract_id" LEFT JOIN "tenants" t ON t."tenant_id" = m."tenant_id"
    WHERE m."tenant_id" = ANY($1) AND m."leave_date" IS NULL AND c."status" = ANY($2) AND m."contract_id" <> $3 LIMIT 1`,
  [tenantIds, CONTRACT_ACTIVE, exceptId || '']);
  return rows[0] || null;
}

/** Thêm người vào hợp đồng; người từng rời hợp đồng này rồi quay lại thì mở lại dòng cũ (khoá chính ContractID + TenantID). */
async function putMember(q, user, contractId, tenantId, relation, join) {
  const old = (await q(`SELECT 1 FROM "contract_members" WHERE "contract_id" = $1 AND "tenant_id" = $2`, [contractId, tenantId]))[0];
  const rec = { ContractID: contractId, TenantID: tenantId, Relation: relation || '', JoinDate: join, LeaveDate: '' };
  if (old) return upsert(q, 'contract_members', rec, user);
  return insert(q, 'contract_members', rec, user);
}

/**
 * Tạo hợp đồng: nhận cọc (DA_COC) hoặc nhận phòng luôn (DANG_THUE, kèm biên bản bàn giao).
 * p = { RoomID, MainTenantID, members:[{TenantID, Relation}], DepositDate, DepositAmount, StartDate, EndDate,
 *       RentPrice, OptionalFees:{tên khoản: số lượng}, Note, moveIn, ElecIndex, WaterIndex, Checklist }
 */
export async function createContract(q, user, p) {
  const room = p.RoomID ? await findBy(q, 'rooms', 'RoomID', p.RoomID) : null;
  if (!room) throw new AppError('Chọn phòng.');
  requirePerm(user, 'TENANT_EDIT', room.BlockID);
  if (!p.MainTenantID || !(await findBy(q, 'tenants', 'TenantID', p.MainTenantID))) throw new AppError('Chọn khách đứng tên hợp đồng.');
  const moveIn = p.moveIn === true;
  const start = needDate(p.StartDate, 'ngày bắt đầu tính tiền');
  const end = parseDate(p.EndDate);
  if (end && end <= start) throw new AppError('Ngày hết hạn phải sau ngày bắt đầu.');
  const rent = toNum(p.RentPrice);
  if (!rent) throw new AppError('Nhập giá thuê.');
  const seen = new Set();
  const list = [{ TenantID: p.MainTenantID, Relation: 'Chủ hợp đồng' }].concat((p.members || []).filter((m) => m && m.TenantID && m.TenantID !== p.MainTenantID))
    .filter((m) => (seen.has(m.TenantID) ? false : (seen.add(m.TenantID), true)));
  const ids = list.map((m) => m.TenantID);
  const found = new Set((await q(`SELECT "tenant_id" FROM "tenants" WHERE "tenant_id" = ANY($1)`, [ids])).map((r) => r.tenant_id));
  for (const m of list) if (!found.has(m.TenantID)) throw new AppError('Không tìm thấy khách ' + m.TenantID + '.');

  const busy = (await q(`SELECT "contract_id" FROM "contracts" WHERE "room_id" = $1 AND "status" = ANY($2) LIMIT 1`, [room.RoomID, CONTRACT_ACTIVE]))[0];
  if (busy) throw new AppError('Phòng ' + room.RoomNo + ' đang có hợp đồng ' + busy.contract_id + '.');
  if (room.Status === 'BAO_TRI') throw new AppError('Phòng đang bảo trì.');
  // 1 người chỉ ở 1 hợp đồng đang hiệu lực
  const other = await activeContractOf(q, ids);
  if (other) throw new AppError((other.full_name || other.tenant_id) + ' đang ở hợp đồng ' + other.contract_id + '.');

  const id = await nextId(q, 'HD');
  const c = {
    ContractID: id, RoomID: room.RoomID, BlockID: room.BlockID, MainTenantID: p.MainTenantID,
    DepositDate: parseDate(p.DepositDate) || todayVN(), DepositAmount: toNum(p.DepositAmount), StartDate: start, EndDate: end,
    MoveOutDate: '', RentPrice: rent, People: list.length, OptionalFees: optionalFeesJson(p.OptionalFees),
    Status: moveIn ? 'DANG_THUE' : 'DA_COC', DepositRefund: '', DepositRefundDate: '', Note: p.Note || '',
    DepositRefundDays: optNum(p.DepositRefundDays), ExtraPersonFee: optNum(p.ExtraPersonFee)
  };
  if (p.FeePrices !== undefined) c.FeePrices = feePricesJson(p.FeePrices);
  const contract = await insert(q, 'contracts', c, user);
  for (const m of list) await putMember(q, user, id, m.TenantID, m.Relation, start);
  if (moveIn) {
    await addHandover(q, user, id, 'NHAN', p);
    await addResidence(q, user, id, ids);
  }
  const r = await update(q, 'rooms', 'RoomID', room.RoomID, { Status: c.Status }, user);
  await audit(q, user, 'CREATE', 'Contract', id, { room: room.RoomID, status: c.Status });
  return { contract, room: r, data: await phase2Data(q, user) };
}

/** Sửa thông tin hợp đồng đang hiệu lực (không đổi phòng, khách đứng tên). */
export async function updateContract(q, user, p) {
  const c = await contractOf(q, p.ContractID);
  requirePerm(user, 'TENANT_EDIT', c.BlockID);
  if (!isActiveContract(c)) throw new AppError('Hợp đồng đã kết thúc, không sửa được.');
  const start = needDate(p.StartDate, 'ngày bắt đầu tính tiền'), end = parseDate(p.EndDate);
  if (end && end <= start) throw new AppError('Ngày hết hạn phải sau ngày bắt đầu.');
  const patch = {
    DepositDate: parseDate(p.DepositDate) || c.DepositDate, DepositAmount: toNum(p.DepositAmount), StartDate: start, EndDate: end,
    RentPrice: toNum(p.RentPrice) || c.RentPrice, OptionalFees: optionalFeesJson(p.OptionalFees), Note: p.Note || ''
  };
  if (p.DepositRefundDays !== undefined) patch.DepositRefundDays = optNum(p.DepositRefundDays);
  if (p.ExtraPersonFee !== undefined) patch.ExtraPersonFee = optNum(p.ExtraPersonFee);
  if (p.FeePrices !== undefined) patch.FeePrices = feePricesJson(p.FeePrices);
  await update(q, 'contracts', 'ContractID', c.ContractID, patch, user);
  await syncLatestVersion(q, user, c, patch);
  await audit(q, user, 'UPDATE', 'Contract', c.ContractID, patch);
  return { data: await phase2Data(q, user) };
}

/** Khách đã cọc dọn vào: lập biên bản nhận phòng, chuyển Đang thuê, tạo hồ sơ tạm trú. */
export async function checkinContract(q, user, p) {
  const c = await contractOf(q, p.ContractID);
  requirePerm(user, 'TENANT_EDIT', c.BlockID);
  if (c.Status !== 'DA_COC') throw new AppError('Chỉ nhận phòng cho hợp đồng đang ở trạng thái Đã cọc.');
  const start = parseDate(p.StartDate) || c.StartDate;
  await update(q, 'contracts', 'ContractID', c.ContractID, { Status: 'DANG_THUE', StartDate: start }, user);
  await addHandover(q, user, c.ContractID, 'NHAN', p);
  await addResidence(q, user, c.ContractID, (await activeMembers(q, c.ContractID)).map((m) => m.TenantID));
  const room = await update(q, 'rooms', 'RoomID', c.RoomID, { Status: 'DANG_THUE' }, user);
  await audit(q, user, 'CHECKIN', 'Contract', c.ContractID, { elec: p.ElecIndex, water: p.WaterIndex });
  return { room, data: await phase2Data(q, user) };
}

/**
 * Trả phòng: biên bản trả phòng (chỉ số, hư hỏng, khấu trừ), hoàn cọc, phòng về Trống,
 * thành viên rời đi và tạm trú chuyển "Cần xoá đăng ký".
 */
export async function checkoutContract(q, user, p) {
  const c = await contractOf(q, p.ContractID);
  requirePerm(user, 'TENANT_EDIT', c.BlockID);
  if (c.Status !== 'DANG_THUE') throw new AppError('Chỉ trả phòng cho hợp đồng đang thuê.');
  const out = needDate(p.MoveOutDate || p.Date, 'ngày trả phòng');
  const deduct = toNum(p.DeductAmount);
  const refund = p.DepositRefund === '' || p.DepositRefund == null ? Math.max(toNum(c.DepositAmount) - deduct, 0) : toNum(p.DepositRefund);
  await update(q, 'contracts', 'ContractID', c.ContractID, {
    Status: 'DA_TRA', MoveOutDate: out, DepositRefund: refund, DepositRefundDate: parseDate(p.DepositRefundDate) || out
  }, user);
  await addHandover(q, user, c.ContractID, 'TRA', Object.assign({}, p, { Date: out, DeductAmount: deduct }));
  const leaving = await activeMembers(q, c.ContractID);
  for (const m of leaving) await setMemberLeave(q, user, c.ContractID, m.TenantID, out);
  await markResidenceLeave(q, user, c.ContractID, leaving.map((m) => m.TenantID));
  const room = await update(q, 'rooms', 'RoomID', c.RoomID, { Status: 'TRONG' }, user);
  await audit(q, user, 'CHECKOUT', 'Contract', c.ContractID, { refund, deduct });
  return { room, data: await phase2Data(q, user) };
}

/** Huỷ cọc (khách không dọn vào). p.DepositRefund: số tiền trả lại (mặc định 0 = mất cọc). */
export async function cancelContract(q, user, p) {
  const c = await contractOf(q, p.ContractID);
  requirePerm(user, 'TENANT_EDIT', c.BlockID);
  if (c.Status !== 'DA_COC') throw new AppError('Chỉ huỷ được hợp đồng đang ở trạng thái Đã cọc.');
  const d = parseDate(p.Date) || todayVN();
  await update(q, 'contracts', 'ContractID', c.ContractID, {
    Status: 'HUY', MoveOutDate: d, DepositRefund: toNum(p.DepositRefund), DepositRefundDate: d,
    Note: [c.Note, p.Note ? 'Huỷ: ' + p.Note : ''].filter(Boolean).join(' | ')
  }, user);
  for (const m of await activeMembers(q, c.ContractID)) await setMemberLeave(q, user, c.ContractID, m.TenantID, d);
  const room = await update(q, 'rooms', 'RoomID', c.RoomID, { Status: 'TRONG' }, user);
  await audit(q, user, 'CANCEL', 'Contract', c.ContractID, { refund: p.DepositRefund });
  return { room, data: await phase2Data(q, user) };
}

/* ---------------------------------------------------------------- Người ở cùng */

async function setMemberLeave(q, user, contractId, tenantId, d) {
  await q(`UPDATE "contract_members" SET "leave_date" = $3, "updated_at" = now(), "updated_by" = $4
           WHERE "contract_id" = $1 AND "tenant_id" = $2 AND "leave_date" IS NULL`, [contractId, tenantId, d, user ? user.username : 'system']);
}

async function countPeople(q, user, contractId) {
  await update(q, 'contracts', 'ContractID', contractId, { People: (await activeMembers(q, contractId)).length }, user);
}

export async function addMember(q, user, p) {
  const c = await contractOf(q, p.ContractID);
  requirePerm(user, 'TENANT_EDIT', c.BlockID);
  if (!isActiveContract(c)) throw new AppError('Hợp đồng đã kết thúc.');
  const t = p.TenantID ? await findBy(q, 'tenants', 'TenantID', p.TenantID) : null;
  if (!t) throw new AppError('Chọn khách.');
  const other = await activeContractOf(q, [p.TenantID]);
  if (other) throw new AppError(t.FullName + ' đang ở hợp đồng ' + other.contract_id + '.');
  await putMember(q, user, c.ContractID, p.TenantID, p.Relation, parseDate(p.JoinDate) || todayVN());
  await countPeople(q, user, c.ContractID);
  if (c.Status === 'DANG_THUE') await addResidence(q, user, c.ContractID, [p.TenantID]);
  await audit(q, user, 'ADD_MEMBER', 'Contract', c.ContractID, { tenant: p.TenantID });
  return { data: await phase2Data(q, user) };
}

export async function leaveMember(q, user, p) {
  const c = await contractOf(q, p.ContractID);
  requirePerm(user, 'TENANT_EDIT', c.BlockID);
  if (p.TenantID === c.MainTenantID) throw new AppError('Người đứng tên hợp đồng không rời đi riêng được; hãy làm trả phòng.');
  await setMemberLeave(q, user, c.ContractID, p.TenantID, parseDate(p.LeaveDate) || todayVN());
  await countPeople(q, user, c.ContractID);
  await markResidenceLeave(q, user, c.ContractID, [p.TenantID]);
  await audit(q, user, 'LEAVE_MEMBER', 'Contract', c.ContractID, { tenant: p.TenantID });
  return { data: await phase2Data(q, user) };
}

/* ---------------------------------------------------------------- Bàn giao */

async function addHandover(q, user, contractId, type, p) {
  const idx = (v) => (v === '' || v == null ? '' : toNum(v));
  await insert(q, 'handover', {
    HandoverID: await nextId(q, 'BG'), ContractID: contractId, Type: type, Date: parseDate(p.Date) || todayVN(),
    ElecIndex: idx(p.ElecIndex), WaterIndex: idx(p.WaterIndex),
    Checklist: p.Checklist || '', Damage: p.Damage || '', DeductAmount: toNum(p.DeductAmount) || '', Note: p.HandoverNote || ''
  }, user);
}

/* ---------------------------------------------------------------- Tạm trú / tạm vắng */

/** Tạo hồ sơ tạm trú "Chưa nộp" cho người mới vào ở (bỏ qua ai đã có hồ sơ đang mở của hợp đồng này). */
async function addResidence(q, user, contractId, tenantIds) {
  const open = new Set((await q(`SELECT "tenant_id" FROM "residence" WHERE "contract_id" = $1 AND "type" = 'TAM_TRU' AND coalesce("status", '') <> 'CAN_XOA'`,
    [contractId])).map((r) => r.tenant_id));
  for (const id of tenantIds) {
    if (open.has(id)) continue;
    open.add(id);
    await insert(q, 'residence', { ResID: await nextId(q, 'TT'), ContractID: contractId, TenantID: id, Type: 'TAM_TRU', Status: 'CHUA_NOP',
      SubmitDate: '', ApproveDate: '', ExpiryDate: '', MissingDocs: '', Note: '', Done: false, DoneBy: '', DoneAt: '' }, user);
  }
}

/** Người rời đi: hồ sơ tạm trú chuyển "Cần xoá đăng ký" và mở lại để xử lý. */
async function markResidenceLeave(q, user, contractId, tenantIds) {
  if (!tenantIds.length) return;
  await q(`UPDATE "residence" SET "status" = 'CAN_XOA', "done" = false, "done_by" = '', "done_at" = NULL, "updated_at" = now(), "updated_by" = $3
           WHERE "contract_id" = $1 AND "type" = 'TAM_TRU' AND "tenant_id" = ANY($2) AND coalesce("status", '') <> 'CAN_XOA'`,
  [contractId, tenantIds, user ? user.username : 'system']);
}

export async function saveResidence(q, user, p) {
  const cur = p.ResID ? await findBy(q, 'residence', 'ResID', p.ResID) : null;
  if (p.ResID && !cur) throw new AppError('Không tìm thấy hồ sơ tạm trú.');
  const contractId = cur ? cur.ContractID : p.ContractID;
  const c = contractId ? await contractOf(q, contractId) : null;
  if (c) requirePerm(user, 'RESIDENCE_EDIT', c.BlockID);
  const tenantId = cur ? cur.TenantID : p.TenantID;
  if (!tenantId || !(await findBy(q, 'tenants', 'TenantID', tenantId))) throw new AppError('Chọn khách.');
  if (!c && !(await canSeeTenant(q, user, tenantId))) throw new AppError('Khách này thuộc dãy bạn không quản lý.');
  const type = cur ? cur.Type : (RES_TYPES.includes(p.Type) ? p.Type : 'TAM_TRU');
  const status = RES_STATUS.includes(p.Status) ? p.Status : (cur ? cur.Status : 'CHUA_NOP');
  const done = p.Done === true;
  const rec = {
    ResID: cur ? cur.ResID : await nextId(q, 'TT'), ContractID: contractId || '', TenantID: tenantId, Type: type, Status: status,
    SubmitDate: parseDate(p.SubmitDate), ApproveDate: parseDate(p.ApproveDate), ExpiryDate: parseDate(p.ExpiryDate),
    MissingDocs: p.MissingDocs || '', Note: p.Note || '', Done: done
  };
  if (done && !(cur && bool(cur.Done))) { rec.DoneBy = user.username; rec.DoneAt = new Date().toISOString(); }
  if (!done) { rec.DoneBy = ''; rec.DoneAt = ''; }
  await upsert(q, 'residence', rec, user);
  await audit(q, user, cur ? 'UPDATE' : 'CREATE', 'Residence', rec.ResID, { status, done });
  return { data: await phase2Data(q, user) };
}

/* ---------------------------------------------------------------- Bảng giá áp dụng */

/**
 * Bảng giá đang áp dụng cho 1 phòng tại ngày d ('yyyy-MM-dd'):
 * mỗi FeeName lấy dòng ROOM (nếu có) ưu tiên hơn BLOCK, và EffectiveFrom gần nhất ≤ d. (= effectiveFees_)
 */
export function effectiveFees(fees, room, d) {
  const pick = {};
  for (const f of fees) {
    if (!bool(f.Active)) continue;
    const forRoom = f.Scope === 'ROOM' && f.ScopeID === room.RoomID;
    const forBlock = f.Scope === 'BLOCK' && f.ScopeID === room.BlockID;
    if (!forRoom && !forBlock) continue;
    if (f.EffectiveFrom && f.EffectiveFrom > d) continue;
    const key = String(f.FeeName).trim().toLowerCase();
    const cur = pick[key], rank = forRoom ? 2 : 1;
    if (!cur || rank > cur._rank || (rank === cur._rank && String(f.EffectiveFrom || '') > String(cur.EffectiveFrom || ''))) pick[key] = Object.assign({ _rank: rank }, f);
  }
  return Object.values(pick).sort((a, b) => (toNum(a.Order) || 99) - (toNum(b.Order) || 99));
}

/** Bảng giá phòng + giá riêng của hợp đồng (đè UnitPrice theo tên khoản). */
export function applyFeePrices(fees, feePrices) {
  const p = {}, o = jsonObj(feePrices);
  Object.keys(o).forEach((k) => { p[k.trim().toLowerCase()] = toNum(o[k]); });
  if (!Object.keys(p).length) return fees;
  return fees.map((f) => {
    const k = String(f.FeeName).trim().toLowerCase();
    return k in p ? Object.assign({}, f, { UnitPrice: p[k], _custom: true }) : f;
  });
}

function feesSnapshot(fees, room, d, feePrices) {
  return JSON.stringify(applyFeePrices(effectiveFees(fees, room, d), feePrices).map((f) => ({
    FeeName: f.FeeName, CalcType: f.CalcType, UnitPrice: toNum(f.UnitPrice), Unit: f.Unit || '', Free: bool(f.Free), Order: f.Order, FeeID: f.FeeID
  })));
}

/* ---------------------------------------------------------------- Gia hạn / đổi giá */

export const versionsOf = (q, contractId) => all(q, 'contract_versions', '"contract_id" = $1', [contractId], '"version_no"');

/** Lần 1 dựng từ dòng hợp đồng hiện tại (chưa lưu). */
function baseVersion(c, fees, room) {
  return {
    VersionID: c.ContractID + '-1', ContractID: c.ContractID, VersionNo: 1, Type: 'GOC',
    SignDate: c.DepositDate || c.StartDate, EffectiveFrom: c.StartDate, StartDate: c.StartDate, EndDate: c.EndDate,
    RentPrice: c.RentPrice, DepositAmount: c.DepositAmount, OptionalFees: c.OptionalFees || '', FeePrices: c.FeePrices || '',
    ExtraPersonFee: c.ExtraPersonFee, DepositRefundDays: c.DepositRefundDays,
    FeesSnapshot: feesSnapshot(fees, room, todayVN(), c.FeePrices), Note: '', DocFileId: ''
  };
}

const str = (v) => String(v == null ? '' : v);

/**
 * p = { ContractID, renew: true|false, SignDate, EffectiveFrom, EndDate, RentPrice, DepositAmount,
 *       FeePrices:{tên khoản: giá | ''}, OptionalFees:{tên: số lượng}, ExtraPersonFee, DepositRefundDays, Note }
 * Ghi Lần N+1, giữ nguyên các lần trước; dòng Contracts nhận điều khoản mới.
 */
export async function amendContract(q, user, p) {
  const c = await contractOf(q, p.ContractID);
  requirePerm(user, 'TENANT_EDIT', c.BlockID);
  if (!isActiveContract(c)) throw new AppError('Hợp đồng đã kết thúc, không gia hạn / đổi giá được.');
  const room = (await findBy(q, 'rooms', 'RoomID', c.RoomID)) || {};
  const fees = await all(q, 'fees');
  const vs = await versionsOf(q, c.ContractID);
  const last = vs.length ? vs[vs.length - 1] : baseVersion(c, fees, room);
  const eff = needDate(p.EffectiveFrom, 'ngày áp dụng');
  const lastEff = last.EffectiveFrom || c.StartDate;
  if (vs.length && eff <= lastEff) throw new AppError('Ngày áp dụng phải sau lần ký trước (' + dmyVi(last.EffectiveFrom) + ').');
  if (!vs.length && c.StartDate && eff <= c.StartDate) throw new AppError('Ngày áp dụng phải sau ngày bắt đầu hợp đồng (' + dmyVi(c.StartDate) + '). Sửa sai sót thì dùng nút Sửa.');
  const renew = p.renew === true;
  const end = renew ? needDate(p.EndDate, 'ngày hết hạn mới') : parseDate(last.EndDate);
  if (renew && last.EndDate && end <= last.EndDate) throw new AppError('Ngày hết hạn mới phải sau ' + dmyVi(last.EndDate) + '.');
  if (end && end <= eff) throw new AppError('Ngày hết hạn phải sau ngày áp dụng.');
  const rent = toNum(p.RentPrice) || toNum(last.RentPrice);
  const next = {
    RentPrice: rent,
    DepositAmount: p.DepositAmount === '' || p.DepositAmount == null ? toNum(last.DepositAmount) : toNum(p.DepositAmount),
    OptionalFees: p.OptionalFees === undefined ? (last.OptionalFees || '') : optionalFeesJson(p.OptionalFees),
    FeePrices: p.FeePrices === undefined ? (last.FeePrices || '') : feePricesJson(p.FeePrices),
    ExtraPersonFee: p.ExtraPersonFee === undefined ? last.ExtraPersonFee : optNum(p.ExtraPersonFee),
    DepositRefundDays: p.DepositRefundDays === undefined ? last.DepositRefundDays : optNum(p.DepositRefundDays)
  };
  // so sánh như app cũ (chuỗi), số đọc từ Postgres có thể là 3000000 hoặc null
  const norm = (v) => (typeof v === 'number' ? String(v) : str(v));
  const priceChanged = TERM_FIELDS.some((k) => norm(next[k]) !== norm(last[k]));
  if (!renew && !priceChanged) throw new AppError('Chưa có thay đổi nào so với lần ký trước.');
  const type = renew ? (priceChanged ? 'GIA_HAN_DOI_GIA' : 'GIA_HAN') : 'DOI_GIA';
  if (!vs.length) await insert(q, 'contract_versions', last, user);
  const no = toNum(last.VersionNo) + 1;
  const v = await insert(q, 'contract_versions', Object.assign({
    VersionID: c.ContractID + '-' + no, ContractID: c.ContractID, VersionNo: no, Type: type,
    SignDate: parseDate(p.SignDate) || todayVN(), EffectiveFrom: eff,
    StartDate: renew ? eff : (last.StartDate || c.StartDate), EndDate: end,
    FeesSnapshot: feesSnapshot(fees, room, eff, next.FeePrices), Note: p.Note || '', DocFileId: ''
  }, next), user);
  await update(q, 'contracts', 'ContractID', c.ContractID, Object.assign({ EndDate: end }, next), user);
  await audit(q, user, 'AMEND', 'Contract', c.ContractID, { version: no, type, from: eff, rent, end: end || '' });
  return { version: v, data: await phase2Data(q, user) };
}

/**
 * "Sửa" hợp đồng (chỉnh sai sót) khi đã có các lần ký: sửa luôn lần ký mới nhất để hoá đơn / bản in khớp.
 * Lần 1 còn nhận ngày bắt đầu.
 */
async function syncLatestVersion(q, user, c, patch) {
  const vs = await versionsOf(q, c.ContractID);
  if (!vs.length) return;
  const last = vs[vs.length - 1], vp = { EndDate: patch.EndDate };
  TERM_FIELDS.forEach((k) => { if (patch[k] !== undefined) vp[k] = patch[k]; });
  if (vs.length === 1) { vp.StartDate = patch.StartDate; vp.EffectiveFrom = patch.StartDate; }
  await update(q, 'contract_versions', 'VersionID', last.VersionID, vp, user);
}
