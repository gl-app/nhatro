/**
 * reports.js — Nhóm B2.4: chi phí theo dãy / tháng (ExpenseService.gs) và báo cáo năm (ReportService.gs). Port 1-1.
 * Quyền: EXPENSE_ADD thêm / sửa, EXPENSE_DELETE xoá, REPORT_VIEW xem báo cáo; luôn trong phạm vi dãy được giao.
 */
import { findBy, update, insert, all, nextId, audit, toNum } from './db.js';
import { AppError, requirePerm, canSeeBlock } from './auth.js';
import { getConfig } from './config.js';
import { needDate, todayVN } from './tenants.js';
import { perStr, needPeriod } from './billing.js';

const INV_OPEN = ['DA_PHAT_HANH', 'TRA_MOT_PHAN'];

/* ---------------------------------------------------------------- Chi phí */

/** p = { blockId, period } → chi phí của kỳ + số thu trong tháng + tổng tiền điện/nước theo hoá đơn đã nhập ở màn chốt. */
export async function expenseList(q, user, p) {
  const period = needPeriod(p.period), blockId = String(p.blockId || '');
  if (!user.perms.EXPENSE_ADD && !user.perms.REPORT_VIEW) throw new AppError('Bạn không có quyền xem chi phí.');
  if (blockId && !canSeeBlock(user, blockId)) throw new AppError('Bạn không được giao quản lý dãy ' + blockId + '.');
  const inBlock = (b) => (!blockId || b === blockId) && canSeeBlock(user, b);
  const [expenses, rooms, income, meters] = await Promise.all([
    all(q, 'expenses', '"period" = $1', [period], '"pay_date" DESC NULLS LAST, "expense_id" DESC'),
    q('SELECT "room_id", "block_id" FROM "rooms"'),
    // tiền đã thu trong tháng (theo ngày thu) của các hoá đơn thuộc dãy
    q(`SELECT v."block_id", sum(x."amount") AS s FROM "payments" x JOIN "invoices" v ON v."invoice_id" = x."invoice_id"
       WHERE to_char(x."pay_date", 'YYYY-MM') = $1 GROUP BY v."block_id"`, [period]),
    all(q, 'meters', '"period" = $1', [period])
  ]);
  const list = expenses.filter((e) => inBlock(e.BlockID)).map((e) => Object.assign({}, e, { Period: perStr(e.Period) }));
  const ids = list.map((e) => e.ExpenseID);
  const nFiles = {};
  if (ids.length) {
    (await q(`SELECT "entity_id", count(*) AS n FROM "files" WHERE "entity_type" = 'EXPENSE' AND "entity_id" = ANY($1)
              AND "doc_type" NOT LIKE 'DEL:%' AND coalesce("status", 'READY') = 'READY' GROUP BY "entity_id"`, [ids]))
      .forEach((r) => { nFiles[r.entity_id] = Number(r.n); });
  }
  list.forEach((e) => { e.files = nFiles[e.ExpenseID] || 0; });
  const roomBlock = {};
  rooms.forEach((r) => { roomBlock[r.room_id] = r.block_id; });
  const bills = { elec: 0, water: 0 };
  meters.forEach((m) => {
    if (!inBlock(roomBlock[m.RoomID])) return;
    bills.elec += toNum(m.ElecAmount); bills.water += toNum(m.WaterAmount);
  });
  return {
    period, blockId, expenses: list,
    income: income.filter((r) => inBlock(r.block_id)).reduce((s, r) => s + toNum(r.s), 0),
    bills, canDelete: !!user.perms.EXPENSE_DELETE, canAdd: !!user.perms.EXPENSE_ADD
  };
}

/** Thêm / sửa. p = { ExpenseID?, BlockID, Category, Amount, PayDate, Period?, Note, listBlock, listPeriod } */
export async function saveExpense(q, user, p) {
  const blockId = String(p.BlockID || '');
  if (!blockId || !(await findBy(q, 'blocks', 'BlockID', blockId))) throw new AppError('Chọn dãy.');
  requirePerm(user, 'EXPENSE_ADD', blockId);
  const cats = (await q(`SELECT "value" FROM "lists" WHERE "list_name" = 'ExpenseCategory'`)).map((r) => String(r.value));
  if (!p.Category || (cats.length && !cats.includes(String(p.Category)))) throw new AppError('Chọn loại chi phí.');
  const amt = Math.round(toNum(p.Amount));
  if (!(amt > 0)) throw new AppError('Nhập số tiền chi.');
  const payDate = needDate(p.PayDate, 'ngày chi');
  const period = p.Period ? needPeriod(p.Period) : payDate.slice(0, 7);
  const rec = { BlockID: blockId, Category: String(p.Category), Amount: amt, PayDate: payDate, Period: period, Note: String(p.Note || '').trim() };
  let id = p.ExpenseID;
  if (id) {
    const cur = await findBy(q, 'expenses', 'ExpenseID', id);
    if (!cur) throw new AppError('Không tìm thấy chi phí.');
    requirePerm(user, 'EXPENSE_ADD', cur.BlockID);
    await update(q, 'expenses', 'ExpenseID', id, rec, user);
  } else {
    id = await nextId(q, 'CP');
    await insert(q, 'expenses', Object.assign({ ExpenseID: id }, rec), user);
  }
  await audit(q, user, p.ExpenseID ? 'UPDATE' : 'CREATE', 'Expense', id, rec);
  return { id, list: await expenseList(q, user, { blockId: p.listBlock || '', period: p.listPeriod || period }) };
}

/** Xoá chi phí (cần quyền Xoá chi phí). Ảnh chứng từ xoá mềm; nhật ký giữ lại dòng đã xoá. */
export async function deleteExpense(q, user, p) {
  const e = p.ExpenseID ? await findBy(q, 'expenses', 'ExpenseID', p.ExpenseID) : null;
  if (!e) throw new AppError('Không tìm thấy chi phí.');
  requirePerm(user, 'EXPENSE_DELETE', e.BlockID);
  await q(`UPDATE "files" SET "doc_type" = 'DEL:' || "doc_type", "updated_at" = now(), "updated_by" = $2
           WHERE "entity_type" = 'EXPENSE' AND "entity_id" = $1 AND "doc_type" NOT LIKE 'DEL:%'`, [e.ExpenseID, user.username]);
  await q('DELETE FROM "expenses" WHERE "expense_id" = $1', [e.ExpenseID]);
  await audit(q, user, 'DELETE', 'Expense', e.ExpenseID, e);
  return expenseList(q, user, { blockId: p.listBlock || '', period: p.listPeriod || perStr(e.Period) });
}

/* ---------------------------------------------------------------- Báo cáo năm */

const REPORT_ITEM_GROUP = { RENT: 'Tiền phòng', METER_ELEC: 'Tiền điện', ELEC_EVN: 'Tiền điện', METER_WATER: 'Tiền nước', WATER_BILL: 'Tiền nước' };

/**
 * p = { year, blockId } → doanh thu theo tháng (hoá đơn đã phát hành của kỳ) và theo khoản, đã thu theo ngày trả,
 * chi phí theo tháng và loại, lãi ròng = doanh thu − chi phí, công nợ theo phòng.
 */
export async function reportYear(q, user, p) {
  const year = Number(p.year) || Number(todayVN().slice(0, 4));
  if (!(year >= 2000 && year <= 2100)) throw new AppError('Năm không hợp lệ.');
  const blockId = String(p.blockId || '');
  if (blockId && !canSeeBlock(user, blockId)) throw new AppError('Bạn không được giao quản lý dãy ' + blockId + '.');
  const inBlock = (b) => (!blockId || b === blockId) && canSeeBlock(user, b);
  const ys = String(year), mIdx = (per) => { const s = String(per || ''); return s.slice(0, 4) === ys ? Number(s.slice(5, 7)) - 1 : -1; };
  const zeros = () => [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const add = (o, k, i, v) => { (o[k] = o[k] || zeros())[i] += v; };
  const months = [];
  for (let i = 0; i < 12; i++) months.push({ period: ys + '-' + String(i + 1).padStart(2, '0'), revenue: 0, collected: 0, expense: 0, invoices: 0 });

  const [invs, lines, pays, exps, debts] = await Promise.all([
    all(q, 'invoices'),
    all(q, 'invoice_lines', `"invoice_id" IN (SELECT "invoice_id" FROM "invoices" WHERE "period" LIKE $1)`, [ys + '-%'], '"invoice_id", "line_no"'),
    all(q, 'payments', `to_char("pay_date", 'YYYY') = $1`, [ys]),
    all(q, 'expenses', `"period" LIKE $1`, [ys + '-%']),
    reportDebts(q, user, blockId)
  ]);
  const invInfo = {}, items = {};
  invs.forEach((v) => {
    invInfo[v.InvoiceID] = v;
    if (v.Status === 'NHAP' || v.Status === 'HUY' || !inBlock(v.BlockID)) return;
    const m = mIdx(perStr(v.Period)); if (m < 0) return;
    months[m].revenue += toNum(v.Total); months[m].invoices++;
    if (toNum(v.Discount)) add(items, 'Giảm trừ', m, -toNum(v.Discount));
  });
  lines.forEach((l) => {
    const v = invInfo[l.InvoiceID];
    if (!v || v.Status === 'NHAP' || v.Status === 'HUY' || !inBlock(v.BlockID)) return;
    const m = mIdx(perStr(v.Period)); if (m < 0) return;
    const g = REPORT_ITEM_GROUP[l.CalcType] || (l.CalcType === 'KHAC' ? 'Khoản khác' : String(l.Description || 'Khoản khác').trim());
    add(items, g, m, toNum(l.Amount));
  });
  pays.forEach((x) => {
    const v = invInfo[x.InvoiceID]; if (!v || !inBlock(v.BlockID) || !x.PayDate) return;
    const m = mIdx(x.PayDate.slice(0, 7)); if (m >= 0) months[m].collected += toNum(x.Amount);
  });
  const cats = {};
  exps.forEach((e) => {
    if (!inBlock(e.BlockID)) return;
    const m = mIdx(perStr(e.Period)); if (m < 0) return;
    months[m].expense += toNum(e.Amount); add(cats, String(e.Category || 'KHAC'), m, toNum(e.Amount));
  });
  months.forEach((x) => { x.net = x.revenue - x.expense; });

  const order = ['Tiền phòng', 'Tiền điện', 'Tiền nước'];
  const rows = (o) => Object.keys(o).filter((k) => o[k].some((v) => v))
    .map((k) => ({ key: k, months: o[k], total: o[k].reduce((s, v) => s + v, 0) }))
    .sort((a, b) => {
      const ia = order.indexOf(a.key), ib = order.indexOf(b.key);
      if (a.key === 'Giảm trừ') return 1; if (b.key === 'Giảm trừ') return -1;
      if (ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      return b.total - a.total;
    });
  const sum = (k) => months.reduce((s, x) => s + x[k], 0);
  const years = new Set([Number(todayVN().slice(0, 4)), year]);
  invs.forEach((v) => { const y = Number(perStr(v.Period).slice(0, 4)); if (y >= 2000) years.add(y); });
  return {
    year, blockId, months, items: rows(items), categories: rows(cats),
    totals: { revenue: sum('revenue'), collected: sum('collected'), expense: sum('expense'), net: sum('revenue') - sum('expense') },
    debts, years: [...years].sort((a, b) => b - a)
  };
}

/** Công nợ theo phòng: hoá đơn đã phát hành còn nợ (tính đến hôm nay). */
export async function reportDebts(q, user, blockId) {
  const [cfg, invs, contracts, tenants] = await Promise.all([
    getConfig(q), all(q, 'invoices', '"status" = ANY($1) AND "balance" > 0', [INV_OPEN], '"period", "invoice_id"'),
    all(q, 'contracts'), all(q, 'tenants')
  ]);
  const rooms = {}; cfg.Rooms.forEach((r) => { rooms[r.RoomID] = r; });
  const cs = {}; contracts.forEach((c) => { cs[c.ContractID] = c; });
  const tn = {}; tenants.forEach((t) => { tn[t.TenantID] = t; });
  const today = todayVN(), dayNo = (d) => Date.parse(d + 'T00:00:00Z') / 864e5, by = {};
  invs.forEach((v) => {
    if ((blockId && v.BlockID !== blockId) || !canSeeBlock(user, v.BlockID)) return;
    let r = by[v.RoomID];
    if (!r) {
      const c = cs[v.ContractID] || {}, t = tn[c.MainTenantID] || {};
      r = by[v.RoomID] = { RoomID: v.RoomID, RoomNo: (rooms[v.RoomID] || {}).RoomNo || v.RoomID, BlockID: v.BlockID,
        TenantName: t.FullName || '', TenantPhone: t.Phone || '', balance: 0, count: 0, periods: [], overdueDays: 0 };
    }
    r.balance += toNum(v.Balance); r.count++; r.periods.push(perStr(v.Period));
    if (v.DueDate && v.DueDate < today) r.overdueDays = Math.max(r.overdueDays, Math.round(dayNo(today) - dayNo(v.DueDate)));
  });
  return Object.values(by).map((r) => { r.periods.sort(); return r; }).sort((a, b) => b.balance - a.balance);
}
