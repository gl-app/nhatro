/**
 * billing.js — Nhóm B2.3: chốt điện nước hằng tháng, hoá đơn, thu tiền, công nợ. Port 1-1 từ BillingService.gs.
 *
 * Kỳ (Period) = tháng 'yyyy-MM'. Mỗi kỳ: 1 dòng meters cho mỗi phòng, 1 hoá đơn cho mỗi hợp đồng ở trong tháng đó.
 * Hoá đơn kỳ P gồm: tiền phòng tháng P (tính theo ngày nếu vào / trả phòng giữa tháng) + điện nước chốt ở kỳ P + các khoản khác.
 * Chỉ số cũ = số mới của lần chốt trước, hoặc chỉ số lúc nhận phòng nếu khách vào sau lần chốt đó.
 * Trạng thái hoá đơn: NHAP → DA_PHAT_HANH → TRA_MOT_PHAN → DA_THU, hoặc HUY.
 * Ngày luôn là chuỗi 'yyyy-MM-dd' (giờ Việt Nam).
 */
import { findBy, update, upsert, insert, insertMany, all, nextId, audit, toNum } from './db.js';
import { AppError, requirePerm, canSeeBlock } from './auth.js';
import { getConfig, REMIND_SETTINGS } from './config.js';
import { parseDate, todayVN, prevDay, jsonObj, effectiveFees, applyFeePrices } from './tenants.js';

const INV_OPEN = ['DA_PHAT_HANH', 'TRA_MOT_PHAN'];
const pad = (n) => String(n).padStart(2, '0');
const blank = (v) => v === '' || v == null;
const bool = (v) => v === true || String(v).toUpperCase() === 'TRUE' || v === 1 || v === '1';
const pad2 = (v) => { const t = String(v == null ? '' : v).trim(); return /^\d$/.test(t) ? '0' + t : t; };
const fmtNum = (n) => Math.round(toNum(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const vnd = (n) => fmtNum(n) + ' đ';
const numOrBlank = (v) => (blank(v) ? '' : toNum(v));

/* ---------------------------------------------------------------- Kỳ & ngày */

export function perStr(v) {
  const m = /^(\d{4})-(\d{1,2})/.exec(String(v == null ? '' : v).trim());
  return m ? m[1] + '-' + pad(m[2]) : String(v == null ? '' : v);
}
export function needPeriod(v) {
  const p = perStr(v);
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(p)) throw new AppError('Chọn kỳ (tháng) hợp lệ.');
  return p;
}
/** '2026-11' → { start: '2026-11-01', end: '2026-11-30', days: 30 } */
export function periodRange(p) {
  const [y, m] = p.split('-').map(Number);
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return { start: p + '-01', end: p + '-' + pad(days), days };
}
const perLabel = (p) => { const a = perStr(p).split('-'); return a[1] + '/' + a[0]; };
const dm = (d) => d.slice(8, 10) + '/' + d.slice(5, 7);
const dmy = (d) => (d ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4) : '');
const dayNo = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 864e5;
function addDays(d, n) {
  const x = new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10) + n));
  return x.getUTCFullYear() + '-' + pad(x.getUTCMonth() + 1) + '-' + pad(x.getUTCDate());
}

/* ---------------------------------------------------------------- Dữ liệu dùng chung */

/** Đọc 1 lần mọi bảng cần cho tính hoá đơn (dữ liệu nhà trọ nhỏ, đỡ nhiều lượt gọi). */
export async function load(q) {
  const [cfg, contracts, meters, handover, versions, members, tenants, invoices] = await Promise.all([
    getConfig(q), all(q, 'contracts', '', [], '"contract_id"'), all(q, 'meters', '', [], '"period", "room_id"'),
    all(q, 'handover', '', [], '"handover_id"'), all(q, 'contract_versions', '', [], '"contract_id", "version_no"'),
    all(q, 'contract_members', '"leave_date" IS NULL'), all(q, 'tenants'), all(q, 'invoices', '', [], '"period", "invoice_id"')
  ]);
  return { cfg, contracts, meters, handover, versions, members, tenants, invoices };
}

/** Hợp đồng đã ở (Đang thuê / Đã trả phòng) giao với tháng của kỳ p. */
export function contractsInPeriod(D, blockId, p) {
  const r = periodRange(p);
  return D.contracts.filter((c) => {
    if (blockId && c.BlockID !== blockId) return false;
    if (c.Status !== 'DANG_THUE' && c.Status !== 'DA_TRA') return false;
    const s = c.StartDate, o = c.Status === 'DA_TRA' ? c.MoveOutDate : null;
    if (!s || s > r.end) return false;
    return !o || o >= r.start;
  });
}

/** Cách tính điện nước của phòng theo bảng giá: elec / water 'KWH' | 'M3' | 'BILL' | ''. Khoản miễn phí không tính. */
export function meterModes(fees) {
  const on = (t) => fees.some((f) => f.CalcType === t && !bool(f.Free));
  return { elec: on('METER_ELEC') ? 'KWH' : on('ELEC_EVN') ? 'BILL' : '', water: on('METER_WATER') ? 'M3' : on('WATER_BILL') ? 'BILL' : '' };
}

const meterRowsOf = (D, roomId) => D.meters.filter((m) => m.RoomID === roomId).sort((a, b) => (perStr(a.Period) < perStr(b.Period) ? -1 : 1));
export const meterOf = (D, roomId, p) => D.meters.find((m) => m.RoomID === roomId && perStr(m.Period) === p) || null;
export function handoverOf(D, contractId, type) {
  return D.handover.filter((h) => h.ContractID === contractId && h.Type === type)
    .sort((a, b) => String(b.Date || '').localeCompare(String(a.Date || '')))[0] || null;
}

/** Chỉ số cũ của hợp đồng c ở kỳ p: số mới của lần chốt gần nhất trước kỳ p, trừ khi khách nhận phòng sau lần chốt đó. */
function oldIndex(D, c, p, kind) {
  const prev = meterRowsOf(D, c.RoomID).filter((m) => perStr(m.Period) < p && !blank(m[kind + 'New'])).pop();
  const nhan = handoverOf(D, c.ContractID, 'NHAN');
  const hv = nhan && !blank(nhan[kind + 'Index']) ? toNum(nhan[kind + 'Index']) : '';
  if (!prev) return hv;
  if (hv === '') return toNum(prev[kind + 'New']);
  const prevDate = prev.ReadDate || periodRange(perStr(prev.Period)).end;
  return (nhan.Date || '') > prevDate ? hv : toNum(prev[kind + 'New']);
}

/** Trung bình tiêu thụ 3 lần chốt gần nhất trước kỳ p (để cảnh báo tăng bất thường). */
function avgUse(D, roomId, p, kind) {
  const list = meterRowsOf(D, roomId).filter((m) => perStr(m.Period) < p && !blank(m[kind + 'New']) && !blank(m[kind + 'Old']))
    .slice(-3).map((m) => toNum(m[kind + 'New']) - toNum(m[kind + 'Old']));
  return list.length ? Math.round(list.reduce((s, x) => s + x, 0) / list.length) : '';
}

const tenantName = (D, id) => (D.tenants.find((t) => t.TenantID === id) || {}).FullName || '';
const versionsOf = (D, contractId) => D.versions.filter((v) => v.ContractID === contractId).sort((a, b) => toNum(a.VersionNo) - toNum(b.VersionNo));

/** Điều khoản có hiệu lực ngày d: lần ký mới nhất có EffectiveFrom ≤ d (Lần 1 phủ mọi ngày trước Lần 2). */
export function termsAt(c, d, vs) {
  if (!vs.length) return c;
  let pick = vs[0];
  for (let i = 1; i < vs.length; i++) if ((vs[i].EffectiveFrom || '') <= d) pick = vs[i];
  return pick;
}

/** Chia khoảng [from, to] theo các lần đổi giá → [{ from, to, rent }]. */
export function rentSegments(c, from, to, vs) {
  if (!vs.length) return [{ from, to, rent: toNum(c.RentPrice) }];
  const out = [];
  for (let i = 0; i < vs.length; i++) {
    let s = i === 0 ? from : vs[i].EffectiveFrom;
    let e = i + 1 < vs.length ? prevDay(vs[i + 1].EffectiveFrom) : to;
    if (s < from) s = from;
    if (e > to) e = to;
    if (s <= e) out.push({ from: s, to: e, rent: toNum(vs[i].RentPrice) });
  }
  return out.length ? out : [{ from, to, rent: toNum(termsAt(c, to, vs).RentPrice) }];
}

/* ---------------------------------------------------------------- Chốt điện nước */

function buildSheet(D, blockId, period) {
  const range = periodRange(period);
  const invByRoom = {};
  D.invoices.forEach((v) => { if (perStr(v.Period) === period && v.Status !== 'HUY' && v.Status !== 'NHAP') invByRoom[v.RoomID] = v.Status; });
  const byRoom = {};
  contractsInPeriod(D, blockId, period).forEach((c) => {
    const cur = byRoom[c.RoomID];
    // nhiều hợp đồng trong tháng (người cũ trả, người mới vào): dòng chốt thuộc hợp đồng đang ở
    if (!cur || c.Status === 'DANG_THUE' || c.StartDate > cur.StartDate) byRoom[c.RoomID] = c;
  });
  const rows = D.cfg.Rooms.filter((r) => r.BlockID === blockId && byRoom[r.RoomID]).map((room) => {
    const c = byRoom[room.RoomID];
    const modes = meterModes(effectiveFees(D.cfg.Fees, room, range.end));
    const m = meterOf(D, room.RoomID, period);
    const out = c.Status === 'DA_TRA' ? c.MoveOutDate : null;
    const tra = out ? handoverOf(D, c.ContractID, 'TRA') : null;
    const row = {
      RoomID: room.RoomID, RoomNo: room.RoomNo, Floor: room.Floor, ContractID: c.ContractID, tenant: tenantName(D, c.MainTenantID),
      moveOut: out || '', elecMode: modes.elec, waterMode: modes.water, saved: !!m, issued: invByRoom[room.RoomID] || '',
      avgElec: avgUse(D, room.RoomID, period, 'Elec'), avgWater: avgUse(D, room.RoomID, period, 'Water')
    };
    if (m) {
      ['ElecOld', 'ElecNew', 'WaterOld', 'WaterNew', 'ElecAmount', 'ElecBillFileId', 'WaterAmount', 'WaterBillFileId', 'Note'].forEach((k) => { row[k] = m[k] == null ? '' : m[k]; });
      row.ReadDate = m.ReadDate || '';
      // dòng tạo lúc tải ảnh hoá đơn (chưa nhập chỉ số): điền sẵn chỉ số cũ
      if (row.ElecOld === '') row.ElecOld = oldIndex(D, c, period, 'Elec');
      if (row.WaterOld === '') row.WaterOld = oldIndex(D, c, period, 'Water');
    } else {
      row.ElecOld = oldIndex(D, c, period, 'Elec'); row.WaterOld = oldIndex(D, c, period, 'Water');
      row.ElecNew = tra && !blank(tra.ElecIndex) ? tra.ElecIndex : '';
      row.WaterNew = tra && !blank(tra.WaterIndex) ? tra.WaterIndex : '';
      row.ElecAmount = ''; row.ElecBillFileId = ''; row.WaterAmount = ''; row.WaterBillFileId = ''; row.Note = ''; row.ReadDate = '';
    }
    return row;
  }).sort((a, b) => String(a.RoomNo).localeCompare(String(b.RoomNo), 'vi', { numeric: true }));
  return { period, blockId, rows };
}

/** Bảng chốt của 1 dãy trong kỳ: mỗi phòng có khách ở trong tháng 1 dòng, đã điền sẵn chỉ số cũ. p = { blockId, period } */
export async function meterSheet(q, user, p) {
  const blockId = String(p.blockId || '');
  requirePerm(user, 'METER_EDIT', blockId);
  const period = needPeriod(p.period);
  return buildSheet(await load(q), blockId, period);
}

/**
 * Lưu bảng chốt (1 lần cho cả dãy). Dòng để trống hết thì bỏ qua.
 * p = { blockId, period, ReadDate, rows: [{ RoomID, ElecOld, ElecNew, WaterOld, WaterNew, ElecAmount, WaterAmount, Note }] }
 * Hoá đơn nháp của các phòng vừa lưu được tính lại theo số mới.
 */
export async function saveMeters(q, user, p) {
  const blockId = String(p.blockId || '');
  requirePerm(user, 'METER_EDIT', blockId);
  const period = needPeriod(p.period);
  const readDate = parseDate(p.ReadDate) || todayVN();
  const D = await load(q);
  const issued = {};
  D.invoices.forEach((v) => { if (perStr(v.Period) === period && v.Status !== 'HUY' && v.Status !== 'NHAP') issued[v.RoomID] = v.InvoiceID; });
  const saved = [], errors = [], writes = [];
  for (const x of p.rows || []) {
    const room = D.cfg.Rooms.find((r) => r.RoomID === x.RoomID);
    if (!room || room.BlockID !== blockId) continue;
    const rec = {
      ElecOld: numOrBlank(x.ElecOld), ElecNew: numOrBlank(x.ElecNew), WaterOld: numOrBlank(x.WaterOld), WaterNew: numOrBlank(x.WaterNew),
      ElecAmount: numOrBlank(x.ElecAmount), WaterAmount: numOrBlank(x.WaterAmount), Note: String(x.Note || '').trim()
    };
    const empty = ['ElecNew', 'WaterNew', 'ElecAmount', 'WaterAmount'].every((k) => rec[k] === '') && !rec.Note;
    const cur = meterOf(D, room.RoomID, period);
    if (empty && !cur) continue;
    const label = 'P.' + room.RoomNo;
    if (issued[room.RoomID]) { errors.push(label + ': đã phát hành hoá đơn ' + issued[room.RoomID] + ', huỷ hoá đơn trước khi sửa chỉ số.'); continue; }
    if (rec.ElecNew !== '' && rec.ElecOld !== '' && rec.ElecNew < rec.ElecOld) { errors.push(label + ': số điện mới nhỏ hơn số cũ.'); continue; }
    if (rec.WaterNew !== '' && rec.WaterOld !== '' && rec.WaterNew < rec.WaterOld) { errors.push(label + ': số nước mới nhỏ hơn số cũ.'); continue; }
    if ((rec.ElecAmount !== '' && rec.ElecAmount < 0) || (rec.WaterAmount !== '' && rec.WaterAmount < 0)) { errors.push(label + ': số tiền không được âm.'); continue; }
    const modes = meterModes(effectiveFees(D.cfg.Fees, room, periodRange(period).end));
    rec.ElecMode = modes.elec === 'BILL' ? 'BILL' : 'KWH';
    rec.ReadDate = readDate;
    writes.push(cur ? Object.assign({ Period: cur.Period, RoomID: room.RoomID }, rec)
      : Object.assign({ Period: period, RoomID: room.RoomID, ElecBillFileId: '', WaterBillFileId: '' }, rec));
    saved.push(room.RoomID);
  }
  if (errors.length && !saved.length) throw new AppError(errors.join('\n'));
  for (const w of writes) await upsert(q, 'meters', w, user);
  const redone = saved.length ? await rebuildDrafts(q, user, period, saved) : [];
  await audit(q, user, 'SAVE', 'Meters', blockId + ' ' + period, { rooms: saved });
  return { saved: saved.length, errors, redone, sheet: buildSheet(await load(q), blockId, period) };
}

/**
 * Ảnh hoá đơn điện / nước vừa tải lên → ghi vào dòng chốt của phòng trong kỳ (tạo dòng nếu chưa có).
 * Trả mã ảnh cũ (chụp lại hoá đơn) để xoá.
 */
export async function attachBill(q, user, period, roomId, docType, key) {
  const col = docType === 'HOADON-NUOC' ? 'WaterBillFileId' : 'ElecBillFileId';
  const cur = await q(`SELECT * FROM "meters" WHERE "period" = $1 AND "room_id" = $2`, [period, roomId]);
  const prev = cur[0] ? String(cur[0][col === 'WaterBillFileId' ? 'water_bill_file_id' : 'elec_bill_file_id'] || '') : '';
  const patch = { Period: period, RoomID: roomId, [col]: key };
  if (col === 'ElecBillFileId') patch.ElecMode = 'BILL';
  if (cur[0]) await upsert(q, 'meters', patch, user);
  else await insert(q, 'meters', Object.assign({ ElecOld: '', ElecNew: '', WaterOld: '', WaterNew: '', ReadDate: todayVN(), Note: '', ElecAmount: '', WaterAmount: '' }, patch), user);
  return prev && prev !== key ? prev : '';
}

/* ---------------------------------------------------------------- Tính hoá đơn */

/** Chỉ số dùng cho hoá đơn của hợp đồng c ở kỳ p. */
function readingFor(D, c, p) {
  const range = periodRange(p);
  const out = c.Status === 'DA_TRA' ? c.MoveOutDate : null;
  const m = meterOf(D, c.RoomID, p);
  const others = contractsInPeriod(D, c.BlockID, p).filter((x) => x.RoomID === c.RoomID && x.ContractID !== c.ContractID);
  const movedOut = out && out <= range.end;
  // trả phòng trong tháng và phòng có người mới: dòng chốt là của người mới → dùng biên bản trả phòng
  if (movedOut && (others.length || !m)) {
    const tra = handoverOf(D, c.ContractID, 'TRA');
    if (!tra) return null;
    const v = (x) => (x == null ? '' : x);
    return { ElecOld: oldIndex(D, c, p, 'Elec'), ElecNew: v(tra.ElecIndex), WaterOld: oldIndex(D, c, p, 'Water'), WaterNew: v(tra.WaterIndex),
      ElecAmount: '', WaterAmount: '', src: 'TRA' };
  }
  if (!m) return null;
  const v = (x) => (x == null ? '' : x);
  return { ElecOld: v(m.ElecOld), ElecNew: v(m.ElecNew), WaterOld: v(m.WaterOld), WaterNew: v(m.WaterNew),
    ElecAmount: v(m.ElecAmount), WaterAmount: v(m.WaterAmount), src: 'METER' };
}

/** Các dòng hoá đơn của hợp đồng c ở kỳ p. → { lines, problems } (problems có nội dung = chưa đủ số liệu). */
export function buildLines(D, c, p) {
  const range = periodRange(p);
  const room = D.cfg.Rooms.find((r) => r.RoomID === c.RoomID);
  if (!room) return { lines: [], problems: ['không tìm thấy phòng ' + c.RoomID] };
  const vs = versionsOf(D, c.ContractID);
  const terms = termsAt(c, range.end, vs);                              // lần ký có hiệu lực cuối kỳ
  const fees = applyFeePrices(effectiveFees(D.cfg.Fees, room, range.end), terms.FeePrices);
  const modes = meterModes(fees);
  const lines = [], problems = [];
  const add = (o) => { o.Amount = Math.round(toNum(o.Qty) * toNum(o.UnitPrice)); lines.push(o); };

  // tiền phòng: tính theo ngày nếu vào / trả phòng giữa tháng; đổi giá giữa tháng: mỗi mức giá 1 dòng
  const s = c.StartDate, o = c.Status === 'DA_TRA' ? c.MoveOutDate : null;
  const from = s > range.start ? s : range.start, to = o && o < range.end ? o : range.end;
  const segs = rentSegments(c, from, to, vs);
  segs.forEach((sg) => {
    const days = dayNo(sg.to) - dayNo(sg.from) + 1;
    if (segs.length === 1 && days >= range.days) add({ FeeID: '', CalcType: 'RENT', Description: 'Tiền phòng tháng ' + perLabel(p), Qty: 1, UnitPrice: sg.rent });
    else add({ FeeID: '', CalcType: 'RENT', Description: 'Tiền phòng tháng ' + perLabel(p) + ' (' + dm(sg.from) + '–' + dm(sg.to) + ': ' + pad2(days) + '/' + range.days + ' ngày' +
      (segs.length > 1 ? ', giá ' + fmtNum(sg.rent) : '') + ')', Qty: 1, UnitPrice: Math.round(sg.rent * days / range.days) });
  });

  const rd = (modes.elec || modes.water) ? readingFor(D, c, p) : null;
  if ((modes.elec || modes.water) && !rd) problems.push('chưa chốt điện nước');
  const opt = jsonObj(terms.OptionalFees);
  const optQty = {};
  Object.keys(opt).forEach((k) => { optQty[k.trim().toLowerCase()] = toNum(opt[k]); });
  const members = D.members.filter((m) => m.ContractID === c.ContractID).length;
  const people = Math.max(1, Math.round(toNum(c.People) || members || 1));

  for (const f of fees) {
    if (bool(f.Free)) continue;                                   // khoản miễn phí không in lên hoá đơn
    const price = toNum(f.UnitPrice), base = { FeeID: f.FeeID, CalcType: f.CalcType, UnitPrice: price };
    switch (f.CalcType) {
      case 'METER_ELEC':
      case 'METER_WATER': {
        if (!rd) continue;
        const k = f.CalcType === 'METER_ELEC' ? 'Elec' : 'Water', unit = f.Unit || (k === 'Elec' ? 'kWh' : 'm3');
        if (rd[k + 'New'] === '' || rd[k + 'Old'] === '') { problems.push('thiếu chỉ số ' + (k === 'Elec' ? 'điện' : 'nước')); continue; }
        const a = toNum(rd[k + 'Old']), b = toNum(rd[k + 'New']);
        add(Object.assign(base, { Description: f.FeeName + ' (' + fmtNum(a) + ' → ' + fmtNum(b) + ' ' + unit + ')', Qty: Math.max(0, b - a) }));
        continue;
      }
      case 'ELEC_EVN':
      case 'WATER_BILL': {
        if (!rd) continue;
        const ek = f.CalcType === 'ELEC_EVN', amt = ek ? rd.ElecAmount : rd.WaterAmount;
        if (amt === '' && rd.src === 'TRA') {   // trả phòng giữa tháng, phòng đã có người mới: dòng 0đ để người sửa nháp nhập tay
          add(Object.assign(base, { Description: f.FeeName + ' (theo hoá đơn ' + (ek ? 'điện' : 'nước') + ' – nhập số tiền)', Qty: 1, UnitPrice: 0 }));
          continue;
        }
        if (amt === '') { problems.push('chưa nhập tiền ' + (ek ? 'điện' : 'nước') + ' theo hoá đơn'); continue; }
        add(Object.assign(base, { Description: f.FeeName + ' (theo hoá đơn ' + (ek ? 'điện' : 'nước') + ')', Qty: 1, UnitPrice: toNum(amt) }));
        continue;
      }
      case 'PER_PERSON':
        add(Object.assign(base, { Description: f.FeeName + ' (' + pad2(people) + ' người)', Qty: people }));
        continue;
      case 'OPTIONAL': {
        const n = optQty[String(f.FeeName).trim().toLowerCase()] || 0;
        if (n > 0) add(Object.assign(base, { Description: f.FeeName + (f.Unit ? ' (' + pad2(n) + ' ' + f.Unit + ')' : ''), Qty: n }));
        continue;
      }
      default:
        add(Object.assign(base, { Description: f.FeeName, Qty: 1 }));
    }
  }
  lines.forEach((l, i) => { l.LineNo = i + 1; });
  return { lines, problems };
}

/** Cấu hình nhắc việc đã chuẩn hoá (= remindCfg_). */
export function remindCfg(settings) {
  const o = {};
  Object.keys(REMIND_SETTINGS).forEach((k) => {
    const v = settings && settings[k] != null && String(settings[k]).trim() !== '' ? String(settings[k]).trim() : REMIND_SETTINGS[k][0];
    if (k === 'REMIND_BASE') o[k] = v === 'BILLING_DAY' ? 'BILLING_DAY' : 'PAY_DAY';
    else if (k === 'DUE_BASE') o[k] = v === 'ISSUE' ? 'ISSUE' : 'PAY_DAY';
    else o[k] = Math.max(0, Math.round(toNum(v)));
  });
  if (!(o.PAYDAY_DAU_THANG >= 1 && o.PAYDAY_DAU_THANG <= 28)) o.PAYDAY_DAU_THANG = 5;
  return o;
}

/** Ngày thu tiền của phòng trong kỳ p theo kỳ thu (phòng, nếu trống thì theo dãy). */
export function payDayOf(cfg, room, p, rc) {
  const r = periodRange(p);
  const block = cfg.Blocks.find((b) => b.BlockID === (room && room.BlockID)) || {};
  const src = room && room.PayCycle ? room : block;
  const cyc = src.PayCycle || 'DAU_THANG';
  if (cyc === 'CUOI_THANG') return r.end;
  const day = cyc === 'TUY_CHINH' && toNum(src.PayDay) ? toNum(src.PayDay) : rc.PAYDAY_DAU_THANG;
  return p + '-' + pad(Math.min(day, r.days));
}

/** Hạn thanh toán: PAY_DAY (mặc định) = ngày thu của kỳ, nếu đã qua thì ngày lập + INVOICE_DUE_DAYS; ISSUE = ngày lập + INVOICE_DUE_DAYS. */
function dueDate(cfg, room, p, issue) {
  let n = cfg.settings.INVOICE_DUE_DAYS === '' || cfg.settings.INVOICE_DUE_DAYS == null ? NaN : Number(cfg.settings.INVOICE_DUE_DAYS);
  if (!(n >= 0)) n = 5;
  const rc = remindCfg(cfg.settings);
  if (rc.DUE_BASE === 'PAY_DAY' && room) {
    const want = payDayOf(cfg, room, p, rc);
    if (want >= issue) return want;
  }
  return addDays(issue, n);
}

/** INV2611-HANI-101; trùng (hoá đơn đã huỷ, 2 hợp đồng cùng phòng trong tháng) thì thêm -2, -3… */
function newInvoiceId(D, p, roomId, taken) {
  const base = 'INV' + p.replace('-', '').slice(2) + '-' + roomId;
  let id = base, n = 1;
  while (taken[id] || D.invoices.some((v) => v.InvoiceID === id)) id = base + '-' + (++n);
  return id;
}

const invoiceOfContract = (D, contractId, p) => D.invoices.find((v) => v.ContractID === contractId && perStr(v.Period) === p && v.Status !== 'HUY') || null;

/** Tạo nháp (invoices + invoice_lines) cho các hợp đồng. keep[contractId] = { Discount, Note, extra: [dòng thêm tay] } */
async function createDrafts(q, user, D, contracts, p, keep) {
  const invs = [], lines = [], skipped = [], taken = {};
  const today = todayVN();
  for (const c of contracts) {
    const room = D.cfg.Rooms.find((r) => r.RoomID === c.RoomID);
    const b = buildLines(D, c, p);
    const label = 'P.' + (room ? room.RoomNo : c.RoomID);
    if (b.problems.length) { skipped.push(label + ': ' + b.problems.join(', ')); continue; }
    const k = (keep && keep[c.ContractID]) || {};
    const ls = b.lines.concat((k.extra || []).map((x) => Object.assign({}, x)));
    ls.forEach((l, i) => { l.LineNo = i + 1; });
    const sub = ls.reduce((s, l) => s + toNum(l.Amount), 0);
    const disc = toNum(k.Discount);
    const id = newInvoiceId(D, p, c.RoomID, taken);
    taken[id] = true;
    invs.push({
      InvoiceID: id, Period: p, ContractID: c.ContractID, RoomID: c.RoomID, BlockID: c.BlockID, IssueDate: today,
      DueDate: dueDate(D.cfg, room, p, today), SubTotal: sub, Discount: disc, PrevDebt: 0, Total: sub - disc, Paid: 0,
      Balance: sub - disc, Status: 'NHAP', PdfFileId: '', Note: k.Note || ''
    });
    ls.forEach((l) => lines.push({ InvoiceID: id, LineNo: l.LineNo, FeeID: l.FeeID || '', CalcType: l.CalcType || '', Description: l.Description,
      Qty: toNum(l.Qty), UnitPrice: toNum(l.UnitPrice), Amount: toNum(l.Amount) }));
  }
  await insertMany(q, 'invoices', invs, user);
  for (let i = 0; i < lines.length; i += 500) await insertMany(q, 'invoice_lines', lines.slice(i, i + 500), user);
  return { created: invs.map((v) => v.InvoiceID), skipped };
}

async function deleteInvoiceRows(q, ids) {
  if (!ids.length) return;
  await q('DELETE FROM "invoice_lines" WHERE "invoice_id" = ANY($1)', [ids]);
  await q('DELETE FROM "invoices" WHERE "invoice_id" = ANY($1)', [ids]);
}

/** Sau khi sửa chỉ số: tính lại hoá đơn nháp của các phòng, giữ giảm giá, ghi chú và dòng thêm tay. → [mã hoá đơn mới] */
async function rebuildDrafts(q, user, p, roomIds) {
  const D = await load(q);
  const drafts = D.invoices.filter((v) => v.Status === 'NHAP' && perStr(v.Period) === p && roomIds.includes(v.RoomID));
  if (!drafts.length) return [];
  const ids = drafts.map((v) => v.InvoiceID);
  const extra = await all(q, 'invoice_lines', `"invoice_id" = ANY($1) AND "calc_type" = 'KHAC'`, [ids], '"invoice_id", "line_no"');
  const keep = {};
  drafts.forEach((v) => { keep[v.ContractID] = { Discount: v.Discount, Note: v.Note, extra: extra.filter((l) => l.InvoiceID === v.InvoiceID) }; });
  const contracts = drafts.map((v) => D.contracts.find((c) => c.ContractID === v.ContractID)).filter(Boolean);
  await deleteInvoiceRows(q, ids);
  D.invoices = D.invoices.filter((v) => !ids.includes(v.InvoiceID));
  return (await createDrafts(q, user, D, contracts, p, keep)).created;
}

/** Tạo hoá đơn nháp cho cả dãy trong kỳ (bỏ qua hợp đồng đã có hoá đơn). p = { blockId, period } */
export async function generateInvoices(q, user, p) {
  const blockId = String(p.blockId || '');
  requirePerm(user, 'INVOICE_EDIT', blockId);
  const period = needPeriod(p.period);
  const D = await load(q);
  const list = contractsInPeriod(D, blockId, period);
  const had = list.filter((c) => invoiceOfContract(D, c.ContractID, period));
  const todo = list.filter((c) => !invoiceOfContract(D, c.ContractID, period));
  const res = await createDrafts(q, user, D, todo, period);
  await audit(q, user, 'GENERATE', 'Invoice', blockId + ' ' + period, { created: res.created, skipped: res.skipped });
  return { created: res.created.length, existed: had.length, skipped: res.skipped, list: await invoiceList(q, user, { blockId, period }) };
}

/* ---------------------------------------------------------------- Đọc hoá đơn */

/** Hoá đơn kỳ p của dãy + mọi hoá đơn còn nợ (công nợ) người dùng được xem. p = { blockId (trống = mọi dãy được giao), period } */
export async function invoiceList(q, user, p) {
  const period = needPeriod(p.period), blockId = String(p.blockId || '');
  const D = await load(q);
  const rooms = {}; D.cfg.Rooms.forEach((r) => { rooms[r.RoomID] = r; });
  const contracts = {}; D.contracts.forEach((c) => { contracts[c.ContractID] = c; });
  const tn = {}; D.tenants.forEach((t) => { tn[t.TenantID] = t; });
  const pick = D.invoices.filter((v) => canSeeBlock(user, v.BlockID) && (!blockId || v.BlockID === blockId))
    .filter((v) => perStr(v.Period) === period || (INV_OPEN.includes(v.Status) && toNum(v.Balance) > 0));
  const ids = pick.map((v) => v.InvoiceID);
  const [lines, payments] = ids.length ? await Promise.all([
    all(q, 'invoice_lines', '"invoice_id" = ANY($1)', [ids], '"invoice_id", "line_no"'),
    all(q, 'payments', '"invoice_id" = ANY($1)', [ids], '"payment_id"')
  ]) : [[], []];
  const deco = (v) => {
    const c = contracts[v.ContractID] || {}, t = tn[c.MainTenantID] || {}, r = rooms[v.RoomID] || {};
    return Object.assign({}, v, { Period: perStr(v.Period), RoomNo: r.RoomNo || v.RoomID, TenantName: t.FullName || '', TenantPhone: t.Phone || '' });
  };
  const inPeriod = contractsInPeriod(D, blockId, period).filter((c) => canSeeBlock(user, c.BlockID));
  return {
    period, blockId,
    invoices: pick.map(deco),
    lines,
    payments,
    // hợp đồng ở trong kỳ mà chưa có hoá đơn
    missing: inPeriod.filter((c) => !invoiceOfContract(D, c.ContractID, period)).map((c) => ({
      ContractID: c.ContractID, RoomID: c.RoomID, RoomNo: (rooms[c.RoomID] || {}).RoomNo || c.RoomID, TenantName: (tn[c.MainTenantID] || {}).FullName || ''
    }))
  };
}

/** Trạng thái hiện tại của hoá đơn, để báo lỗi rõ khi màn hình đang hiện bản cũ. */
function stateText(v) {
  const t = { DA_PHAT_HANH: 'đã được phát hành', TRA_MOT_PHAN: 'đã thu một phần', DA_THU: 'đã thu đủ', HUY: 'đã bị huỷ' }[v.Status] || ('đang ở trạng thái ' + v.Status);
  return t + (v.Status !== 'HUY' && v.IssueDate ? ' ngày ' + dmy(v.IssueDate) : '');
}

async function invoiceOf(q, user, id, perm) {
  const v = id ? await findBy(q, 'invoices', 'InvoiceID', id) : null;
  if (!v) throw new AppError('Không tìm thấy hoá đơn ' + id + '.');
  requirePerm(user, perm || 'INVOICE_EDIT', v.BlockID);
  return v;
}

/* ---------------------------------------------------------------- Sửa / phát hành / huỷ */

/** Sửa hoá đơn nháp. p = { InvoiceID, lines: [{ Description, Qty, UnitPrice, FeeID, CalcType }], Discount, Note, listBlock } */
export async function updateInvoice(q, user, p) {
  const v = await invoiceOf(q, user, p.InvoiceID);
  if (v.Status !== 'NHAP') throw new AppError('Chỉ sửa được hoá đơn nháp. Hoá đơn ' + v.InvoiceID + ' ' + stateText(v) + ' (có thể ở tab hoặc máy khác). Muốn sửa thì huỷ và tạo lại.');
  const lines = (p.lines || []).filter((l) => String(l.Description || '').trim()).map((l, i) => {
    const n = toNum(l.Qty), u = toNum(l.UnitPrice);
    if (n < 0) throw new AppError('Số lượng không được âm.');
    return { InvoiceID: v.InvoiceID, LineNo: i + 1, FeeID: l.FeeID || '', CalcType: l.CalcType || 'KHAC', Description: String(l.Description).trim(),
      Qty: n, UnitPrice: u, Amount: Math.round(n * u) };
  });
  if (!lines.length) throw new AppError('Hoá đơn phải có ít nhất 1 dòng.');
  const sub = lines.reduce((s, l) => s + l.Amount, 0), disc = toNum(p.Discount);
  if (disc < 0 || disc > sub) throw new AppError('Giảm giá phải từ 0 đến tổng tiền.');
  await q('DELETE FROM "invoice_lines" WHERE "invoice_id" = $1', [v.InvoiceID]);
  await insertMany(q, 'invoice_lines', lines, user);
  await update(q, 'invoices', 'InvoiceID', v.InvoiceID, { SubTotal: sub, Discount: disc, Total: sub - disc, Balance: sub - disc, Note: String(p.Note || '').trim() }, user);
  await audit(q, user, 'UPDATE', 'Invoice', v.InvoiceID, { total: sub - disc, discount: disc });
  return invoiceList(q, user, { blockId: p.listBlock || '', period: perStr(v.Period) });
}

/** Phát hành hoá đơn nháp: ngày lập = hôm nay, tính hạn thanh toán. p = { ids: [], listBlock, period } */
export async function issueInvoices(q, user, p) {
  const cfg = await getConfig(q), today = todayVN();
  let n = 0, per = '';
  for (const id of p.ids || []) {
    const v = await invoiceOf(q, user, id);
    per = perStr(v.Period);
    if (v.Status !== 'NHAP') continue;
    const room = cfg.Rooms.find((r) => r.RoomID === v.RoomID);
    const paid = toNum(v.Total) <= 0;
    // chỉ phát hành nếu vẫn còn là nháp (2 người bấm cùng lúc)
    const ok = await q(`UPDATE "invoices" SET "status" = $2, "issue_date" = $3, "due_date" = $4, "balance" = "total", "paid" = 0, "updated_at" = now(), "updated_by" = $5
      WHERE "invoice_id" = $1 AND "status" = 'NHAP' RETURNING 1`, [id, paid ? 'DA_THU' : 'DA_PHAT_HANH', today, dueDate(cfg, room, per, today), user.username]);
    if (ok.length) n++;
  }
  if (!n) throw new AppError('Không có hoá đơn nháp nào để phát hành.');
  await audit(q, user, 'ISSUE', 'Invoice', '', { ids: p.ids });
  return { issued: n, list: await invoiceList(q, user, { blockId: p.listBlock || '', period: p.period || per }) };
}

/** Xoá hoá đơn nháp (nháp chưa gửi khách nên xoá hẳn). */
export async function deleteDraft(q, user, p) {
  const v = await invoiceOf(q, user, p.InvoiceID);
  if (v.Status !== 'NHAP') throw new AppError('Chỉ xoá được hoá đơn nháp. Hoá đơn ' + v.InvoiceID + ' ' + stateText(v) + '; muốn bỏ thì bấm Huỷ.');
  await deleteInvoiceRows(q, [v.InvoiceID]);
  await audit(q, user, 'DELETE', 'Invoice', v.InvoiceID, { total: v.Total });
  return invoiceList(q, user, { blockId: p.listBlock || '', period: perStr(v.Period) });
}

/** Huỷ hoá đơn đã phát hành (chưa thu tiền). Huỷ xong có thể tạo lại hoá đơn mới cho kỳ đó. */
export async function cancelInvoice(q, user, p) {
  const v = await invoiceOf(q, user, p.InvoiceID);
  if (v.Status === 'HUY') throw new AppError('Hoá đơn đã huỷ.');
  if (v.Status === 'NHAP') throw new AppError('Hoá đơn nháp thì bấm Xoá.');
  if (toNum(v.Paid) > 0) throw new AppError('Hoá đơn đã thu ' + vnd(v.Paid) + '. Xoá các lần thu tiền trước khi huỷ.');
  const reason = String(p.reason || '').trim();
  await update(q, 'invoices', 'InvoiceID', v.InvoiceID, { Status: 'HUY', Balance: 0,
    Note: [v.Note, 'Huỷ ' + dmy(todayVN()) + (reason ? ': ' + reason : '')].filter(Boolean).join(' | ') }, user);
  await audit(q, user, 'CANCEL', 'Invoice', v.InvoiceID, { reason });
  return invoiceList(q, user, { blockId: p.listBlock || '', period: perStr(v.Period) });
}

/* ---------------------------------------------------------------- Thu tiền */

async function recalcInvoice(q, user, id) {
  const v = await findBy(q, 'invoices', 'InvoiceID', id);
  const paid = toNum((await q('SELECT coalesce(sum("amount"), 0) AS s FROM "payments" WHERE "invoice_id" = $1', [id]))[0].s);
  const total = toNum(v.Total), bal = Math.max(0, total - paid);
  const st = paid <= 0 ? 'DA_PHAT_HANH' : bal <= 0 ? 'DA_THU' : 'TRA_MOT_PHAN';
  return update(q, 'invoices', 'InvoiceID', id, { Paid: paid, Balance: bal, Status: st }, user);
}

/** Ghi nhận thu tiền. p = { InvoiceID, Amount (trống = thu đủ), PayDate, Method: CK|TM, RefNo, Note } */
export async function addPayment(q, user, p) {
  const v = await invoiceOf(q, user, p.InvoiceID);
  if (!INV_OPEN.includes(v.Status)) throw new AppError(v.Status === 'NHAP' ? 'Phát hành hoá đơn trước khi thu tiền.' : v.Status === 'DA_THU' ? 'Hoá đơn đã thu đủ.' : 'Hoá đơn đã huỷ.');
  const bal = toNum(v.Balance);
  const amt = blank(p.Amount) ? bal : Math.round(toNum(p.Amount));
  if (!(amt > 0)) throw new AppError('Nhập số tiền thu.');
  if (amt > bal) throw new AppError('Số tiền thu (' + vnd(amt) + ') lớn hơn số còn nợ (' + vnd(bal) + ').');
  const method = p.Method === 'TM' ? 'TM' : 'CK';
  const rec = { PaymentID: await nextId(q, 'PT'), InvoiceID: v.InvoiceID, ContractID: v.ContractID, PayDate: parseDate(p.PayDate) || todayVN(),
    Amount: amt, Method: method, RefNo: String(p.RefNo || '').trim(), Note: String(p.Note || '').trim() };
  await insert(q, 'payments', rec, user);
  const out = await recalcInvoice(q, user, v.InvoiceID);
  await audit(q, user, 'PAY', 'Invoice', v.InvoiceID, { amount: amt, method, payment: rec.PaymentID });
  return { invoice: out, list: await invoiceList(q, user, { blockId: p.listBlock || '', period: p.period || perStr(v.Period) }) };
}

/** Xoá 1 lần thu tiền ghi nhầm (cần quyền Xoá bản ghi). Nhật ký giữ lại dòng đã xoá. */
export async function deletePayment(q, user, p) {
  requirePerm(user, 'RECORD_DELETE');
  const x = p.PaymentID ? await findBy(q, 'payments', 'PaymentID', p.PaymentID) : null;
  if (!x) throw new AppError('Không tìm thấy lần thu tiền.');
  const v = await invoiceOf(q, user, x.InvoiceID);
  if (v.Status === 'HUY') throw new AppError('Hoá đơn đã huỷ.');
  await q('DELETE FROM "payments" WHERE "payment_id" = $1', [x.PaymentID]);
  await recalcInvoice(q, user, v.InvoiceID);
  await audit(q, user, 'DELETE', 'Payment', x.PaymentID, x);
  return invoiceList(q, user, { blockId: p.listBlock || '', period: p.period || perStr(v.Period) });
}
