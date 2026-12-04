/**
 * alerts.js — Thẻ cảnh báo màn Tổng quan (dashboard.alerts). Port 1-1 từ alerts_ (Code.gs), billingAlerts_ (ReminderService.gs)
 * và intakeAlerts_ (IntakeService.gs): hợp đồng hết hạn, tạm trú, khách đăng ký chờ duyệt, chốt điện nước, gửi hoá đơn, thu tiền.
 */
import { all, toNum } from './db.js';
import { canSeeBlock } from './auth.js';
import { parseDate, todayVN, effectiveFees } from './tenants.js';
import { load, contractsInPeriod, meterModes, meterOf, handoverOf, periodRange, perStr, remindCfg, payDayOf } from './billing.js';
import { sweepIntake } from './intake.js';

const INV_OPEN = ['DA_PHAT_HANH', 'TRA_MOT_PHAN'];
const bool = (v) => v === true || String(v).toUpperCase() === 'TRUE' || v === 1 || v === '1';
const dayNo = (d) => Date.parse(String(d).slice(0, 10) + 'T00:00:00Z') / 864e5;
const dmy = (d) => d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4);
const dm = (d) => d.slice(8, 10) + '/' + d.slice(5, 7);
const perLabel = (p) => { const a = perStr(p).split('-'); return a[1] + '/' + a[0]; };
const vnd = (n) => Math.round(toNum(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ';
function shiftPer(p, n) {
  const [y, m] = p.split('-').map(Number), d = new Date(Date.UTC(y, m - 1 + n, 1));
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0');
}
function addDays(d, n) { return new Date((dayNo(d) + n) * 864e5).toISOString().slice(0, 10); }
const labelOfList = (cfg, name, value) => { const l = cfg.Lists.find((x) => x.ListName === name && String(x.Value) === String(value)); return l ? l.Label : value; };

/** Mốc gửi hoá đơn của hợp đồng c ở kỳ p (null = không nhắc kỳ này). */
function invoiceBase(cfg, c, p, rc) {
  const r = periodRange(p), room = cfg.Rooms.find((x) => x.RoomID === c.RoomID);
  const base = rc.REMIND_BASE === 'BILLING_DAY'
    ? p + '-' + String(Math.min(Math.max(1, toNum(cfg.settings.BILLING_DAY) || 5), r.days)).padStart(2, '0')
    : payDayOf(cfg, room, p, rc);
  const out = c.Status === 'DA_TRA' ? c.MoveOutDate : null;
  if (out && out <= r.end) return out;                          // trả phòng: lập hoá đơn cuối ngay ngày trả
  const s = c.StartDate;
  if (s && s > base && s >= r.start) return null;               // vào ở sau mốc: tháng đầu thu lúc nhận phòng / kỳ sau
  return base;
}

/** p = { today? } → [{ level, icon, title, items, link }] */
export async function alerts(q, user, p) {
  const D = await load(q);
  const cfg = D.cfg, rc = remindCfg(cfg.settings);
  const today = (p && parseDate(p.today)) || todayVN();
  const days = (d) => (d ? dayNo(d) - dayNo(today) : null);
  const roomBlock = {}, roomNo = {};
  cfg.Rooms.forEach((r) => { roomBlock[r.RoomID] = r.BlockID; roomNo[r.RoomID] = r.RoomNo; });
  const mine = (roomId, blockId) => canSeeBlock(user, blockId || roomBlock[roomId]);
  const tenantName = {}; D.tenants.forEach((t) => { tenantName[t.TenantID] = t.FullName; });
  const contractById = {}; D.contracts.forEach((c) => { contractById[c.ContractID] = c; });
  // phòng + tên người thuê chính của hợp đồng (nếu có) để không nhầm phòng
  const label = (roomId, contractId) => {
    const c = contractId && contractById[contractId], nm = c && tenantName[c.MainTenantID];
    return 'P.' + (roomNo[roomId] || roomId) + (nm ? ' · ' + nm : '');
  };
  const out = [];
  const push = (level, icon, title, items, link) => { if (items.length) out.push({ level, icon, title, items, link }); };

  let contracts = [];
  if (user.perms.TENANT_VIEW || user.perms.RESIDENCE_EDIT || user.perms.INVOICE_EDIT) {
    contracts = D.contracts.filter((c) => !c.MoveOutDate && !['DA_TRA', 'HUY', 'KET_THUC'].includes(String(c.Status)) && mine(c.RoomID, c.BlockID));
  }
  if (user.perms.TENANT_VIEW) {
    const over = [], soon = [];
    contracts.forEach((c) => {
      const n = days(c.EndDate); if (n === null) return;
      if (n < 0) over.push(label(c.RoomID, c.ContractID) + ': hết hạn ' + dmy(c.EndDate) + ' (' + (-n) + ' ngày)');
      else if (n <= rc.REMIND_CONTRACT_END) soon.push(label(c.RoomID, c.ContractID) + ': hết hạn ' + dmy(c.EndDate) + ' (còn ' + n + ' ngày)');
    });
    push('danger', 'file-earmark-x', 'Hợp đồng đã hết hạn', over, 'tenants');
    push('warning', 'hourglass-split', 'Hợp đồng sắp hết hạn (' + rc.REMIND_CONTRACT_END + ' ngày)', soon, 'tenants');
  }
  if (user.perms.RESIDENCE_EDIT) {
    const allC = {}; D.contracts.forEach((c) => { allC[c.ContractID] = c.RoomID; });
    const tName = {}; D.tenants.forEach((t) => { tName[t.TenantID] = t.FullName; });
    const pend = [], exp = [];
    (await all(q, 'residence', '', [], '"res_id"')).forEach((r) => {
      if (bool(r.Done)) return;
      const room = allC[r.ContractID]; if (room && !mine(room)) return;
      const who = (room ? label(room) : r.ContractID) + (r.TenantID ? ' · ' + (tName[r.TenantID] || r.TenantID) : '');
      const n = days(r.ExpiryDate);
      if (n !== null && n <= rc.REMIND_RESIDENCE) exp.push(who + ': ' + (n < 0 ? 'đã hết hạn ' : 'hết hạn ') + dmy(r.ExpiryDate));
      else if (['CHUA_NOP', 'THIEU', 'CAN_XOA', 'HET_HAN'].includes(String(r.Status))) {
        pend.push(who + ': ' + labelOfList(cfg, 'ResidenceStatus', r.Status) + (r.MissingDocs ? ' (' + r.MissingDocs + ')' : ''));
      }
    });
    push('danger', 'shield-exclamation', 'Tạm trú hết hạn / sắp hết hạn', exp, 'residence');
    push('warning', 'card-checklist', 'Tạm trú chưa xử lý xong', pend, 'residence');
  }
  // khách đăng ký online chờ duyệt
  if (user.perms.TENANT_EDIT) {
    try {
      await sweepIntake(q, user);
      const items = (await all(q, 'intake', `"status" = 'CHO_DUYET'`, [], '"intake_id"')).filter((r) => canSeeBlock(user, r.BlockID)).map((r) => {
        let n = 1;
        try { const d = JSON.parse(r.Data || '{}'); n = Array.isArray(d.people) ? d.people.length : 1; } catch (e) { n = 1; }
        return label(r.RoomID) + ': ' + r.FullName + (n > 1 ? ' (+' + (n - 1) + ' người)' : '') + (r.Phone ? ' · ' + r.Phone : '');
      });
      push('warning', 'person-vcard', 'Khách đăng ký online chờ duyệt', items, 'tenants/intake');
    } catch (e) { console.warn('intakeAlerts', e && e.message); }
  }
  billingAlerts(user, D, today, rc, push, mine, label);
  return out;
}

/** Nhắc chốt điện nước, gửi hoá đơn, thu tiền. Xét tháng này và tháng trước (tháng trước còn sót thì báo quá hạn). */
function billingAlerts(user, D, today, rc, push, mine, label) {
  const cfg = D.cfg;
  const cur = today.slice(0, 7), periods = [shiftPer(cur, -1), cur];
  const days = (a, b) => dayNo(a) - dayNo(b);
  if (user.perms.METER_EDIT || user.perms.INVOICE_EDIT) {
    const sent = {}, draft = {};
    D.invoices.forEach((v) => {
      const k = v.ContractID + '|' + perStr(v.Period);
      if (v.Status === 'NHAP') draft[k] = true; else if (v.Status !== 'HUY') sent[k] = true;
    });
    const meterLate = [], meterSoon = [], invLate = [], invSoon = [];
    const horizon = addDays(today, 90);
    periods.forEach((p) => {
      const range = periodRange(p);
      contractsInPeriod(D, '', p).forEach((c) => {
        if (!mine(c.RoomID, c.BlockID)) return;
        const k = c.ContractID + '|' + p;
        if (sent[k]) return;
        const base = invoiceBase(cfg, c, p, rc);
        if (!base || base > horizon) return;
        const room = cfg.Rooms.find((x) => x.RoomID === c.RoomID);
        const modes = room ? meterModes(effectiveFees(cfg.Fees, room, range.end)) : {};
        const needMeter = (modes.elec || modes.water) && !meterOf(D, c.RoomID, p) && !(c.Status === 'DA_TRA' && handoverOf(D, c.ContractID, 'TRA'));
        const tag = label(c.RoomID, c.ContractID) + ' tháng ' + perLabel(p);
        const n = days(base, today);                                   // > 0: còn n ngày; < 0: trễ
        if (needMeter && user.perms.METER_EDIT) {
          if (n < 0) meterLate.push(tag + ': trễ ' + (-n) + ' ngày (mốc ' + dm(base) + ')');
          else if (n <= rc.REMIND_METER_BEFORE) meterSoon.push(tag + ': ' + (n ? 'còn ' + n + ' ngày' : 'hôm nay') + ' (mốc ' + dm(base) + ')');
        }
        if (user.perms.INVOICE_EDIT) {
          const st = draft[k] ? ' – có nháp, chưa phát hành' : '';
          if (n < 0) invLate.push(tag + ': trễ ' + (-n) + ' ngày' + st);
          else if (n <= rc.REMIND_INVOICE_BEFORE) invSoon.push(tag + ': ' + (n ? 'hạn gửi ' + dm(base) + ' (còn ' + n + ' ngày)' : 'hạn gửi hôm nay') + st);
        }
      });
    });
    push('danger', 'lightning-charge', 'Quá hạn chốt điện nước', meterLate, 'meters');
    push('warning', 'lightning-charge', 'Sắp đến hạn chốt điện nước', meterSoon, 'meters');
    push('danger', 'send-exclamation', 'Quá hạn gửi hoá đơn', invLate, 'invoices');
    push('warning', 'send', 'Sắp đến hạn gửi hoá đơn', invSoon, 'invoices');
  }
  if (user.perms.INVOICE_EDIT) {
    const payLate = [], paySoon = [];
    let sum = 0;
    D.invoices.forEach((v) => {
      if (!INV_OPEN.includes(String(v.Status)) || !(toNum(v.Balance) > 0) || !mine(v.RoomID, v.BlockID) || !v.DueDate) return;
      const n = days(v.DueDate, today), tag = label(v.RoomID, v.ContractID) + ' tháng ' + perLabel(v.Period) + ': ' + vnd(v.Balance);
      if (-n > rc.REMIND_PAY_AFTER) { sum += toNum(v.Balance); payLate.push(tag + ' (trễ ' + (-n) + ' ngày)'); }
      else if (n >= 0 && n <= rc.REMIND_PAY_BEFORE) paySoon.push(tag + ' (' + (n ? 'hạn ' + dm(v.DueDate) : 'hạn hôm nay') + ')');
    });
    if (payLate.length) payLate.unshift('Tổng: ' + vnd(sum));
    push('danger', 'cash-coin', 'Quá hạn thu tiền', payLate, 'invoices');
    push('warning', 'alarm', 'Sắp đến hạn thu tiền', paySoon, 'invoices');
    const drafts = D.invoices.filter((v) => v.Status === 'NHAP' && mine(v.RoomID, v.BlockID))
      .map((v) => label(v.RoomID, v.ContractID) + ' tháng ' + perLabel(v.Period) + ': ' + vnd(v.Total));
    push('info', 'receipt', 'Hoá đơn nháp chưa phát hành', drafts, 'invoices');
  }
}
