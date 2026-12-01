/**
 * contracts.js — In hợp đồng từ mẫu Word (.docx) và quản lý mẫu. Port từ ContractService.gs của app cũ, bỏ Google Docs:
 *   - mẫu là file .docx lưu trên R2 (templates.DocId = 'r2:<khoá>'); mẫu cũ còn là Google Docs thì báo tải lại file Word;
 *   - contracts.export trộn dữ liệu ngay trong Worker → trả file Word; bản PDF do trình duyệt dựng từ file Word đó;
 *   - contracts.photosPdf trả HTML ảnh nhận phòng (mỗi trang 4 ảnh), trình duyệt đổi thành PDF như hoá đơn.
 */
import { findBy, all, upsert, nextId, audit, toNum } from './db.js';
import { AppError, requirePerm } from './auth.js';
import { getConfig } from './config.js';
import { todayVN, dmyVi, jsonObj, effectiveFees, applyFeePrices, versionsOf } from './tenants.js';
import { esc } from './print.js';
import { templatesData, feeFieldKey, r2KeyOf } from './templates.js';
import { mergeDocx, fieldsInDocx, openDocx, DOCX_MIME, BLANK } from './docx.js';
import { STD_TEMPLATE_B64 } from './std-template.gen.js';

const VERSION_TYPES = { GOC: 'Hợp đồng gốc', GIA_HAN: 'Gia hạn', DOI_GIA: 'Điều chỉnh giá', GIA_HAN_DOI_GIA: 'Gia hạn + điều chỉnh giá' };
const MAX_TEMPLATE_BYTES = 8 * 1024 * 1024;
const bool = (v) => v === true || String(v).toUpperCase() === 'TRUE' || v === 1 || v === '1';
const blank = (v) => v === '' || v == null;
const pad2 = (v) => { const t = String(v == null ? '' : v).trim(); return /^\d$/.test(t) ? '0' + t : t; };
const vnd = (n) => Math.round(toNum(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ';
const labelOfList = (cfg, name, value) => { const l = cfg.Lists.find((x) => x.ListName === name && String(x.Value) === String(value)); return l ? l.Label : value; };
function fmtPhone(p) {
  const s = String(p == null ? '' : p).trim();
  let d = s.replace(/\D/g, '');
  if (/^\d{9}$/.test(d) && s === d) d = '0' + d;
  return d.length === 10 ? d.slice(0, 4) + '.' + d.slice(4, 7) + '.' + d.slice(7) : s;
}
/** Tên file không dấu, chỉ chữ số (như safeName_). */
const safeName = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
  .replace(/[^A-Za-z0-9-]+/g, '').slice(0, 40);

function b64(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function fromB64(s) {
  const bin = atob(String(s || '').replace(/^data:[^,]*,/, '').replace(/\s+/g, ''));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/* ---------------------------------------------------------------- Số tiền bằng chữ */
export function numToWordsVi(n) {
  n = Math.round(Math.abs(toNum(n)));
  if (!n) return 'Không đồng';
  const digits = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  const units = ['', ' nghìn', ' triệu', ' tỷ', ' nghìn tỷ', ' triệu tỷ'];
  const three = (x, full) => {
    const h = Math.floor(x / 100), t = Math.floor(x / 10) % 10, u = x % 10, out = [];
    if (full || h) out.push(digits[h] + ' trăm');
    if (t > 1) out.push(digits[t] + ' mươi');
    else if (t === 1) out.push('mười');
    else if (u && (full || h)) out.push('lẻ');
    if (u) out.push(u === 1 && t > 1 ? 'mốt' : u === 5 && t ? 'lăm' : u === 4 && t > 1 ? 'tư' : digits[u]);
    return out.join(' ');
  };
  const groups = [];
  while (n > 0) { groups.push(n % 1000); n = Math.floor(n / 1000); }
  const parts = [];
  for (let i = groups.length - 1; i >= 0; i--) if (groups[i]) parts.push(three(groups[i], i < groups.length - 1) + units[i]);
  const s = parts.join(' ').replace(/\s+/g, ' ').trim();
  return s.charAt(0).toUpperCase() + s.slice(1) + ' đồng';
}

function monthsBetween(a, b) {
  if (!a || !b) return '';
  const [y1, m1, d1] = a.split('-').map(Number), [y2, m2, d2] = b.split('-').map(Number);
  let m = (y2 - y1) * 12 + (m2 - m1);
  if (d2 < d1) m -= 1;
  return m > 0 ? pad2(m) + ' tháng' : '';
}

/** Mẫu áp dụng cho phòng: riêng phòng → theo dãy → mặc định hệ thống → mẫu đầu tiên. */
function templateFor(cfg, templates, room) {
  const block = cfg.Blocks.find((b) => b.BlockID === room.BlockID) || {};
  for (const k of [room.ContractTemplate, block.ContractTemplate, cfg.settings.CONTRACT_TEMPLATE]) {
    const t = k && templates.find((x) => x.TemplateKey === k);
    if (t) return t;
  }
  return templates[0] || null;
}

/** Lần ký thứ n (rỗng = mới nhất). Chưa có lần nào → Lần 1 dựng từ hợp đồng. (= versionFor_) */
async function versionFor(q, c, n) {
  const vs = await versionsOf(q, c.ContractID);
  if (!vs.length) {
    if (n && toNum(n) !== 1) throw new AppError('Không tìm thấy lần ký ' + n + '.');
    return { v: null, prev: null, latest: true, count: 1 };
  }
  const i = n ? vs.findIndex((x) => toNum(x.VersionNo) === toNum(n)) : vs.length - 1;
  if (i < 0) throw new AppError('Không tìm thấy lần ký ' + n + '.');
  return { v: vs[i], prev: i > 0 ? vs[i - 1] : null, latest: i === vs.length - 1, count: vs.length };
}

/** Các thay đổi của lần ký b so với lần a (= versionChanges_). */
export function versionChanges(a, b) {
  const out = [], ds = (d) => (d ? dmyVi(d) : 'không thời hạn');
  if (String(a.EndDate || '') !== String(b.EndDate || '')) out.push('Gia hạn đến ' + ds(b.EndDate) + ' (trước: ' + ds(a.EndDate) + ')');
  if (toNum(a.RentPrice) !== toNum(b.RentPrice)) out.push('Giá thuê ' + vnd(a.RentPrice) + ' → ' + vnd(b.RentPrice) + '/tháng');
  if (toNum(a.DepositAmount) !== toNum(b.DepositAmount)) out.push('Tiền cọc ' + vnd(a.DepositAmount) + ' → ' + vnd(b.DepositAmount));
  const fa = jsonObj(a.FeePrices), fb = jsonObj(b.FeePrices), snapA = {};
  try { (JSON.parse(a.FeesSnapshot || '[]') || []).forEach((f) => { snapA[String(f.FeeName).trim().toLowerCase()] = f; }); } catch (e) { /* bỏ qua */ }
  Object.keys(fb).forEach((k) => {
    const s = snapA[k.trim().toLowerCase()];
    const old = Object.prototype.hasOwnProperty.call(fa, k) ? fa[k] : (s ? s.UnitPrice : '');
    if (old === '' || toNum(old) !== toNum(fb[k])) out.push(k + ' ' + (old === '' ? '' : vnd(old) + ' → ') + vnd(fb[k]));
  });
  Object.keys(fa).forEach((k) => { if (!Object.prototype.hasOwnProperty.call(fb, k)) out.push(k + ': về theo bảng giá chung'); });
  const oa = jsonObj(a.OptionalFees), ob = jsonObj(b.OptionalFees);
  if (JSON.stringify(oa) !== JSON.stringify(ob)) out.push('Đăng ký thêm: ' + (Object.keys(ob).map((k) => k + ' × ' + pad2(ob[k])).join(', ') || 'không'));
  if (String(a.ExtraPersonFee ?? '') !== String(b.ExtraPersonFee ?? '') && !blank(b.ExtraPersonFee)) out.push('Phí ở thêm 1 người ' + vnd(b.ExtraPersonFee));
  if (String(a.DepositRefundDays ?? '') !== String(b.DepositRefundDays ?? '') && !blank(b.DepositRefundDays)) out.push('Hoàn cọc sau ' + b.DepositRefundDays + ' ngày');
  return out;
}

/** Hồ sơ bên cho thuê 1–3; hồ sơ chưa nhập tên → hồ sơ 1. */
function ownerProfile(st, n) {
  n = String(n || '1');
  let pre = n === '2' || n === '3' ? 'OWNER' + n + '_' : 'OWNER_';
  if (!st[pre + 'NAME']) pre = 'OWNER_';
  const o = {};
  ['NAME', 'DOB', 'IDNO', 'ID_DATE', 'ID_PLACE', 'ADDRESS', 'PHONE'].forEach((k) => { o[k] = st[pre + k]; });
  return o;
}

const isPhoto = (f) => f.EntityType === 'CONTRACT' && f.DocType === 'NHANPHONG' && /^image\//.test(f.MimeType || '') && f.R2Key;

/**
 * Dữ liệu trộn (= contractMergeData_). o = { v, prev, latest } khi in 1 lần ký.
 * Lần cũ in theo bảng giá chụp lúc ký (FeesSnapshot); lần mới nhất theo bảng giá hiện tại + giá riêng hợp đồng.
 */
export async function contractMergeData(q, c0, o) {
  o = o || {};
  const v = o.v, prev = o.prev;
  const c = v ? Object.assign({}, c0, {
    StartDate: v.StartDate || c0.StartDate, EndDate: v.EndDate, RentPrice: v.RentPrice, DepositAmount: v.DepositAmount,
    OptionalFees: v.OptionalFees, FeePrices: v.FeePrices, ExtraPersonFee: v.ExtraPersonFee, DepositRefundDays: v.DepositRefundDays
  }) : c0;
  const [cfg, tenantRows, members, hands, photos] = await Promise.all([
    getConfig(q), all(q, 'tenants'),
    all(q, 'contract_members', '"contract_id" = $1 AND "leave_date" IS NULL', [c.ContractID]),
    all(q, 'handover', `"contract_id" = $1 AND "type" = 'NHAN'`, [c.ContractID], '"handover_id"'),
    all(q, 'files', `"entity_type" = 'CONTRACT' AND "entity_id" = $1 AND "doc_type" = 'NHANPHONG'`, [c.ContractID])
  ]);
  const st = cfg.settings;
  const room = cfg.Rooms.find((r) => r.RoomID === c.RoomID) || {};
  const block = cfg.Blocks.find((b) => b.BlockID === c.BlockID) || {};
  const tenants = {}; tenantRows.forEach((t) => { tenants[t.TenantID] = t; });
  const t = tenants[c.MainTenantID] || {};
  const now = v && toNum(v.VersionNo) > 1 ? (v.SignDate || todayVN()) : todayVN();   // gia hạn: ngày ký phụ lục
  const cycle = room.PayCycle ? room : block;
  const cycleText = labelOfList(cfg, 'PayCycle', cycle.PayCycle || 'DAU_THANG') + (cycle.PayCycle === 'TUY_CHINH' && cycle.PayDay ? ' (ngày ' + pad2(cycle.PayDay) + ' hằng tháng)' : '');
  const opt = jsonObj(c.OptionalFees);
  let snap = null;
  if (v && !o.latest && v.FeesSnapshot) { try { snap = JSON.parse(v.FeesSnapshot); } catch (e) { snap = null; } }
  const allFees = snap || applyFeePrices(effectiveFees(cfg.Fees, room, todayVN()), c.FeePrices);
  const fees = allFees.filter((f) => !bool(f.Free));
  const price = (f) => {
    if (f.CalcType === 'ELEC_EVN') return 'Theo hoá đơn điện thực tế';
    if (f.CalcType === 'WATER_BILL') return 'Theo hoá đơn nước thực tế';
    return vnd(f.UnitPrice) + (f.Unit ? '/' + f.Unit : '');
  };
  const bang = [['Khoản', 'Đơn giá', 'Cách tính'], ['Tiền phòng', vnd(c.RentPrice) + '/tháng', cycleText]]
    .concat(fees.map((f) => [f.FeeName, price(f), labelOfList(cfg, 'CalcType', f.CalcType)]));
  const dots = (x) => (x === '' || x == null ? '…………' : String(x));
  const ds = [['STT', 'Họ tên', 'Quan hệ', 'Ngày sinh', 'Số CCCD, ngày cấp, nơi cấp', 'Điện thoại']].concat(members.map((m, i) => {
    const p = tenants[m.TenantID] || {};
    const id = p.IdNo ? p.IdNo + (p.IdIssueDate ? ', cấp ' + dmyVi(p.IdIssueDate) : '') + (p.IdIssuePlace ? ', ' + p.IdIssuePlace : '') : '';
    return [pad2(i + 1), p.FullName || '', m.TenantID === c.MainTenantID ? 'Người đứng tên' : (m.Relation || ''), dots(dmyVi(p.DOB)), dots(id), dots(fmtPhone(p.Phone))];
  }), [[pad2(members.length + 1), '…………', '…………', '…………', '…………', '…………']]);
  const items = String(room.Amenities || '').split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean);
  const tb = [['STT', 'Danh mục', 'Khi nhận phòng (tốt, hoạt động bình thường)', 'Ghi chú']].concat(items.map((x, i) => [pad2(i + 1), x, '', '']));
  for (let k = items.length; k < Math.max(items.length + 4, 10); k++) tb.push([pad2(k + 1), '', '', '']);
  const hand = hands[0] || {};
  const own = ownerProfile(st, block.OwnerProfile);
  const pick = (k) => (!blank(c[k]) ? c[k] : (!blank(block[k]) ? block[k] : ''));
  const refundDays = pick('DepositRefundDays'), extraFee = pick('ExtraPersonFee');
  const data = {
    SO_HOP_DONG: c.ContractID, NGAY_KY: dmyVi(now), NGAY: now.slice(8, 10), THANG: now.slice(5, 7), NAM: now.slice(0, 4),
    NGAY_COC: dmyVi(c.DepositDate), TIEN_COC: vnd(c.DepositAmount), TIEN_COC_CHU: numToWordsVi(c.DepositAmount),
    GIA_THUE: vnd(c.RentPrice), GIA_THUE_CHU: numToWordsVi(c.RentPrice),
    NGAY_VAO_O: dmyVi(c.StartDate), NGAY_HET_HAN: c.EndDate ? dmyVi(c.EndDate) : 'Không thời hạn',
    THOI_HAN: c.EndDate ? monthsBetween(c.StartDate, c.EndDate) : 'Không thời hạn', KY_THU_TIEN: cycleText,
    SO_NGUOI_O: pad2(members.length || c.People || 1),
    DANG_KY_THEM: Object.keys(opt).map((k) => k + ' × ' + pad2(opt[k])).join(', ') || 'Không',
    CHU_TRO_TEN: own.NAME, CHU_TRO_NGAY_SINH: dmyVi(own.DOB), CHU_TRO_CCCD: own.IDNO,
    CHU_TRO_NGAY_CAP: dmyVi(own.ID_DATE), CHU_TRO_NOI_CAP: own.ID_PLACE, CHU_TRO_DIA_CHI: own.ADDRESS,
    CHU_TRO_SDT: fmtPhone(own.PHONE || block.Contact1Phone),
    SO_NGAY_HOAN_COC: refundDays === '' ? '' : ('0' + refundDays).slice(-Math.max(2, String(refundDays).length)),
    TIEN_THEM_NGUOI: extraFee === '' ? '' : vnd(extraFee),
    NGAN_HANG: block.BankName, SO_TAI_KHOAN: block.BankAccountNo, CHU_TAI_KHOAN: block.BankAccountName,
    KHACH_TEN: t.FullName, KHACH_NGAY_SINH: dmyVi(t.DOB), KHACH_GIOI_TINH: t.Gender ? labelOfList(cfg, 'Gender', t.Gender) : '', KHACH_CCCD: t.IdNo,
    KHACH_NGAY_CAP: dmyVi(t.IdIssueDate), KHACH_NOI_CAP: t.IdIssuePlace, KHACH_THUONG_TRU: t.PermanentAddress,
    KHACH_SDT: fmtPhone(t.Phone), KHACH_NGHE_NGHIEP: t.Job, KHACH_BIEN_SO: t.VehiclePlate,
    DAY_TRO: block.BlockName, DIA_CHI_NHA: block.Address, PHONG: room.RoomNo, TANG: pad2(room.Floor),
    DIEN_TICH: room.AreaM2 ? room.AreaM2 + ' m²' : '', SO_NGUOI_TOI_DA: pad2(room.MaxPeople), TIEN_ICH: room.Amenities,
    WIFI: room.WifiSSID ? room.WifiSSID + (room.WifiPassword ? ' / ' + room.WifiPassword : '') : '',
    NGAY_NHAN_PHONG: dmyVi(hand.Date), CHI_SO_DIEN_NHAN: hand.ElecIndex, CHI_SO_NUOC_NHAN: hand.WaterIndex
  };
  // giá từng khoản: {{PHI_TIEN_DIEN}}, {{PHI_GUI_XE}}…; khoản không có → để trống
  allFees.forEach((f) => { data[feeFieldKey(f.FeeName)] = bool(f.Free) ? 'Miễn phí' : price(f); });
  data.LAN_KY = pad2(v ? toNum(v.VersionNo) : 1);
  data.LOAI_VAN_BAN = VERSION_TYPES[v ? v.Type : 'GOC'] || '';
  data.NGAY_HIEU_LUC = dmyVi(v ? v.EffectiveFrom : c.StartDate);
  data.NGAY_VAO_O_DAU = dmyVi(c0.StartDate);
  data.NGAY_HET_HAN_CU = prev ? (prev.EndDate ? dmyVi(prev.EndDate) : 'Không thời hạn') : '';
  data.GIA_THUE_CU = prev ? vnd(prev.RentPrice) : '';
  data.TIEN_COC_CU = prev ? vnd(prev.DepositAmount) : '';
  data.NOI_DUNG_THAY_DOI = prev ? versionChanges(prev, v).join('; ') : '';
  Object.keys(data).forEach((k) => { data[k] = blank(data[k]) ? BLANK : String(data[k]); });
  const tables = { BANG_GIA: bang, DS_NGUOI_O: ds, DS_TRANG_THIET_BI: tb };
  const inline = {};
  Object.keys(tables).forEach((k) => { inline[k] = tables[k].slice(1).map((x) => x.filter((s) => s !== '' && s != null).join(' – ')).join('; '); });
  // ảnh nhận phòng không chèn vào file Word (xuất PDF ảnh riêng ở chi tiết hợp đồng)
  const nPhotos = photos.filter((f) => !String(f.DocType).startsWith('DEL:') && isPhoto(f)).length;
  inline.ANH_NHAN_PHONG = nPhotos ? '(' + nPhotos + ' ảnh nhận phòng: xem file PDF ảnh gửi kèm)' : '(Chưa có ảnh nhận phòng)';
  return { data, tables, inline };
}

/* ---------------------------------------------------------------- Mẫu Word trên R2 */

async function templateBytes(env, t) {
  const key = r2KeyOf(t);
  if (!key) {
    throw new AppError('Mẫu "' + t.Name + '" còn là Google Docs của app cũ. Vào Cấu hình → Hợp đồng, bấm "Thay file Word" ở mẫu này ' +
      'và chọn file Word của mẫu (trên Google Docs: Tệp → Tải xuống → Microsoft Word .docx).');
  }
  const o = await env.FILES.get(key);
  if (!o) throw new AppError('Không mở được file mẫu "' + t.Name + '". Tải lại file Word của mẫu ở Cấu hình → Hợp đồng.');
  return new Uint8Array(await o.arrayBuffer());
}

/**
 * p = { ContractID, format: 'pdf' | 'docx', VersionNo?, TemplateKey? }
 * → { name, mimeType (docx), base64, template, unknown, toPdf } — toPdf: trình duyệt tự đổi file Word thành PDF.
 */
export async function exportContract(q, env, user, p) {
  const c = await findBy(q, 'contracts', 'ContractID', p.ContractID);
  if (!c) throw new AppError('Không tìm thấy hợp đồng ' + p.ContractID + '.');
  requirePerm(user, 'TENANT_VIEW', c.BlockID);
  requirePerm(user, 'ID_DOC_VIEW');
  const format = p.format === 'docx' ? 'docx' : 'pdf';
  const [cfg, templates] = await Promise.all([getConfig(q), all(q, 'templates', '', [], '"template_key"')]);
  const room = cfg.Rooms.find((r) => r.RoomID === c.RoomID) || {};
  const tpl = p.TemplateKey ? templates.find((x) => x.TemplateKey === p.TemplateKey) : templateFor(cfg, templates, room);
  if (!tpl) throw new AppError(p.TemplateKey ? 'Không tìm thấy mẫu ' + p.TemplateKey + '.' : 'Chưa có hợp đồng mẫu. Vào Cấu hình → Hợp đồng để thêm mẫu.');
  const ver = await versionFor(q, c, p.VersionNo);
  const merged = await contractMergeData(q, c, ver.v ? ver : null);
  const out = mergeDocx(await templateBytes(env, tpl), merged);
  const tenant = (await findBy(q, 'tenants', 'TenantID', c.MainTenantID)) || {};
  const name = 'HOPDONG_' + c.RoomID + '_' + c.ContractID + (ver.v ? '_L' + toNum(ver.v.VersionNo) : '') + '_' + safeName(tenant.FullName);
  await audit(q, user, 'EXPORT', 'Contract', c.ContractID, { format, template: tpl.TemplateKey, version: ver.v ? ver.v.VersionNo : 1 });
  return {
    name: name + '.docx', pdfName: name + '.pdf', mimeType: DOCX_MIME, base64: b64(out.bytes),
    template: tpl.Name, unknown: out.unknown, toPdf: format === 'pdf'
  };
}

/** HTML ảnh hiện trạng lúc nhận phòng (mỗi trang 4 ảnh) → trình duyệt đổi thành PDF. */
export async function handoverPhotosPdf(q, env, user, p) {
  const c = await findBy(q, 'contracts', 'ContractID', p.ContractID);
  if (!c) throw new AppError('Không tìm thấy hợp đồng ' + p.ContractID + '.');
  requirePerm(user, 'TENANT_VIEW', c.BlockID);
  const files = (await all(q, 'files', `"entity_type" = 'CONTRACT' AND "entity_id" = $1 AND "doc_type" = 'NHANPHONG'`, [c.ContractID], '"file_id"'))
    .filter(isPhoto);
  if (!files.length) throw new AppError('Hợp đồng chưa có ảnh nhận phòng. Thêm ảnh ở mục Giấy tờ (loại Ảnh nhận phòng).');
  const [cfg, tenant, hands] = await Promise.all([getConfig(q), findBy(q, 'tenants', 'TenantID', c.MainTenantID),
    all(q, 'handover', `"contract_id" = $1 AND "type" = 'NHAN'`, [c.ContractID], '"handover_id"')]);
  const block = cfg.Blocks.find((b) => b.BlockID === c.BlockID) || {};
  const room = cfg.Rooms.find((r) => r.RoomID === c.RoomID) || {};
  const hand = hands[0] || {};
  const imgs = [];
  for (const f of files) {
    const o = await env.FILES.get(f.R2Key);
    if (!o) continue;
    const buf = new Uint8Array(await o.arrayBuffer());
    imgs.push('data:' + (f.MimeType || 'image/webp') + ';base64,' + b64(buf));
  }
  if (!imgs.length) throw new AppError('Không đọc được ảnh nhận phòng trong kho lưu trữ.');
  const info = [['Dãy', block.BlockName], ['Phòng', room.RoomNo], ['Người thuê', (tenant || {}).FullName], ['Hợp đồng', c.ContractID],
    ['Ngày nhận phòng', dmyVi(hand.Date || c.StartDate)], ['Chỉ số điện', blank(hand.ElecIndex) ? '' : hand.ElecIndex + ' kWh'],
    ['Chỉ số nước', blank(hand.WaterIndex) ? '' : hand.WaterIndex + ' m³']]
    .filter((x) => !blank(x[1])).map((x) => '<b>' + x[0] + ':</b> ' + esc(x[1])).join(' &nbsp;·&nbsp; ');
  const pages = [];
  for (let i = 0; i < imgs.length; i += 4) {
    pages.push('<section data-page>' + (i === 0 ? '<h1>ẢNH HIỆN TRẠNG PHÒNG KHI NHẬN</h1><div class="info">' + info + '</div>' : '') +
      imgs.slice(i, i + 4).map((src, k) => '<div class="ph"><img src="' + src + '"><div>Ảnh ' + (i + k + 1) + '</div></div>').join('') + '</section>');
  }
  const html = '<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;font-family:"Times New Roman",serif;font-size:15px;color:#000;background:#fff}' +
    'section{padding:4px 0}h1{font-size:21px;text-align:center;margin:0 0 6px}.info{text-align:center;margin-bottom:12px}' +
    '.ph{display:inline-block;width:48%;margin:0 1% 12px;text-align:center;vertical-align:top}' +
    '.ph img{width:100%;height:430px;object-fit:contain;border:1px solid #ccc;background:#fafafa}</style></head><body>' + pages.join('') + '</body></html>';
  await audit(q, user, 'EXPORT', 'Contract', c.ContractID, { photos: imgs.length });
  return { html, name: 'ANH_NHAN_PHONG_' + c.RoomID + '_' + c.ContractID + '_' + safeName((tenant || {}).FullName) + '.pdf', count: imgs.length };
}

/* ---------------------------------------------------------------- Quản lý mẫu */

/**
 * p = { TemplateKey?, Name, base64 (file .docx) | std: true, Note }
 * Thay file của mẫu đã có (TemplateKey) thì giữ nguyên mã → dãy / phòng đang gán mẫu không phải gán lại.
 */
export async function saveTemplate(q, env, user, p) {
  const name = String(p.Name || '').trim();
  if (!name) throw new AppError('Đặt tên cho mẫu, ví dụ "Hợp đồng Phan Đình Phùng".');
  if (p.link) throw new AppError('App mới không dùng Google Docs. Trên Google Docs bấm Tệp → Tải xuống → Microsoft Word (.docx), rồi tải file đó lên.');
  const existing = p.TemplateKey ? await findBy(q, 'templates', 'TemplateKey', p.TemplateKey) : null;
  if (p.TemplateKey && !existing) throw new AppError('Không tìm thấy mẫu ' + p.TemplateKey + '.');
  let bytes = null;
  if (p.std) bytes = fromB64(STD_TEMPLATE_B64);
  else if (p.base64) {
    try { bytes = fromB64(p.base64); } catch (e) { throw new AppError('File tải lên bị lỗi, thử lại.'); }
  }
  if (!bytes && !existing) throw new AppError('Chọn file mẫu (.docx) hoặc tạo mẫu chuẩn.');
  let fields = null;
  if (bytes) {
    if (bytes.length > MAX_TEMPLATE_BYTES) throw new AppError('File Word tối đa 8MB.');
    try { openDocx(bytes); fields = fieldsInDocx(bytes); } catch (e) { throw new AppError(e.message); }
  }
  const key = existing ? existing.TemplateKey : await nextId(q, 'HDM');
  let docId = existing ? existing.DocId : '';
  if (bytes) {
    const stamp = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '-');
    const r2Key = 'system/templates/' + key + '-' + stamp + '.docx';
    await env.FILES.put(r2Key, bytes, { httpMetadata: { contentType: DOCX_MIME } });
    const old = existing && r2KeyOf(existing);
    if (old) { try { await env.FILES.delete(old); } catch (e) { /* file cũ còn lại cũng không sao */ } }
    docId = 'r2:' + r2Key;
  }
  const rec = { TemplateKey: key, DocId: docId, Name: name, Note: p.Note != null ? p.Note : (existing ? existing.Note : '') };
  await upsert(q, 'templates', rec, user);
  await audit(q, user, existing ? 'UPDATE' : 'CREATE', 'Template', key, { Name: name, fields: fields ? fields.length : undefined });
  const res = await templatesData(q, env);
  if (fields) res.saved = { TemplateKey: key, fields };
  return res;
}

export async function deleteTemplate(q, env, user, p) {
  const t = await findBy(q, 'templates', 'TemplateKey', p.TemplateKey);
  if (!t) throw new AppError('Không tìm thấy mẫu ' + p.TemplateKey + '.');
  const cfg = await getConfig(q);
  const used = cfg.Blocks.filter((b) => b.ContractTemplate === p.TemplateKey).map((b) => b.BlockName)
    .concat(cfg.Rooms.filter((r) => r.ContractTemplate === p.TemplateKey).map((r) => 'phòng ' + r.RoomNo));
  if (used.length) throw new AppError('Mẫu đang được gán cho: ' + used.join(', ') + '. Đổi mẫu ở đó trước.');
  await q('DELETE FROM "templates" WHERE "template_key" = $1', [p.TemplateKey]);
  const key = r2KeyOf(t);
  if (key) { try { await env.FILES.delete(key); } catch (e) { /* bỏ qua */ } }
  await audit(q, user, 'DELETE', 'Template', p.TemplateKey, {});
  return templatesData(q, env);
}
