/**
 * schema.js — Định nghĩa DUY NHẤT cho cơ sở dữ liệu Neon (Postgres) của app mới.
 *
 * Tên cột giữ ĐÚNG như tab Google Sheets hiện tại (RoomID, TenantID…) để:
 *  - script chuyển dữ liệu đọc file .xlsx tải từ Sheets theo tên cột,
 *  - API trả về đúng tên trường mà giao diện cũ đang dùng (không phải sửa giao diện).
 * Trong Postgres cột được đổi sang snake_case (RoomID → room_id) bằng hàm col().
 *
 * Kiểu: text | int | num (tiền, đơn giá) | date | ts (ngày giờ) | bool | json (chuỗi JSON, giữ nguyên dạng chữ)
 */

const AUDIT = [['UpdatedAt', 'ts'], ['UpdatedBy', 'text']];

/** [tên bảng Postgres, tên tab Sheets, file Sheets, khoá chính (tên cột Sheets), cột [tên, kiểu]] */
const TABLES = [
  // ------------------------------------------------------------------ CONFIG
  ['settings', 'Settings', 'CONFIG', ['Key'], [
    ['Key', 'text'], ['Value', 'text'], ['Note', 'text']]],
  ['users', 'Users', 'CONFIG', ['Username'], [
    ['Username', 'text'], ['PasswordHash', 'text'], ['Salt', 'text'], ['FullName', 'text'], ['Phone', 'text'],
    ['Role', 'text'], ['BlockScope', 'text'], ['Active', 'bool'], ['LastLogin', 'ts']]],
  ['permissions', 'Permissions', 'CONFIG', ['Permission'], [
    ['Permission', 'text'], ['Label', 'text'], ['ADMIN', 'bool'], ['MANAGER', 'bool'], ['ACCOUNTANT', 'bool'], ['VIEWER', 'bool']]],
  ['blocks', 'Blocks', 'CONFIG', ['BlockID'], [
    ['BlockID', 'text'], ['BlockName', 'text'], ['Address', 'text'], ['Contact1Name', 'text'], ['Contact1Phone', 'text'],
    ['Contact2Name', 'text'], ['Contact2Phone', 'text'], ['BankName', 'text'], ['BankBin', 'text'], ['BankAccountNo', 'text'],
    ['BankAccountName', 'text'], ['WaterMode', 'text'], ['Note', 'text'], ['Active', 'bool'], ['DepositDefault', 'num'],
    ['PayCycle', 'text'], ['PayDay', 'int'], ['ContractTemplate', 'text'], ['OwnerProfile', 'text'],
    ['DepositRefundDays', 'int'], ['ExtraPersonFee', 'num']]],
  ['rooms', 'Rooms', 'CONFIG', ['RoomID'], [
    ['RoomID', 'text'], ['BlockID', 'text'], ['RoomNo', 'text'], ['Floor', 'text'], ['AreaM2', 'num'], ['MaxPeople', 'int'],
    ['BaseRent', 'num'], ['DepositDefault', 'num'], ['WifiSSID', 'text'], ['WifiPassword', 'text'], ['Amenities', 'text'],
    ['Description', 'text'], ['Status', 'text'], ['CoverFileId', 'text'], ['Active', 'bool'], ['PayCycle', 'text'],
    ['PayDay', 'int'], ['ContractTemplate', 'text']]],
  ['fees', 'Fees', 'CONFIG', ['FeeID'], [
    ['FeeID', 'text'], ['Scope', 'text'], ['ScopeID', 'text'], ['FeeName', 'text'], ['CalcType', 'text'], ['UnitPrice', 'num'],
    ['Unit', 'text'], ['EffectiveFrom', 'date'], ['Active', 'bool'], ['Free', 'bool'], ['Order', 'num']]],
  ['lists', 'Lists', 'CONFIG', ['ListName', 'Value'], [
    ['ListName', 'text'], ['Value', 'text'], ['Label', 'text'], ['Order', 'num']]],
  ['templates', 'Templates', 'CONFIG', ['TemplateKey'], [
    ['TemplateKey', 'text'], ['DocId', 'text'], ['Name', 'text'], ['Note', 'text']]],

  // ------------------------------------------------------------------ DATA
  ['tenants', 'Tenants', 'DATA', ['TenantID'], [
    ['TenantID', 'text'], ['FullName', 'text'], ['DOB', 'date'], ['Gender', 'text'], ['IdNo', 'text'], ['IdIssueDate', 'date'],
    ['IdIssuePlace', 'text'], ['PermanentAddress', 'text'], ['Phone', 'text'], ['Zalo', 'text'], ['Job', 'text'],
    ['VehiclePlate', 'text'], ['EmergencyContact', 'text'], ['Note', 'text']]],
  ['contracts', 'Contracts', 'DATA', ['ContractID'], [
    ['ContractID', 'text'], ['RoomID', 'text'], ['BlockID', 'text'], ['MainTenantID', 'text'], ['DepositDate', 'date'],
    ['DepositAmount', 'num'], ['StartDate', 'date'], ['EndDate', 'date'], ['MoveOutDate', 'date'], ['RentPrice', 'num'],
    ['People', 'int'], ['OptionalFees', 'json'], ['Status', 'text'], ['DepositRefund', 'num'], ['DepositRefundDate', 'date'],
    ['Note', 'text'], ['DepositRefundDays', 'int'], ['ExtraPersonFee', 'num'], ['FeePrices', 'json']]],
  ['contract_versions', 'ContractVersions', 'DATA', ['VersionID'], [
    ['VersionID', 'text'], ['ContractID', 'text'], ['VersionNo', 'int'], ['Type', 'text'], ['SignDate', 'date'],
    ['EffectiveFrom', 'date'], ['StartDate', 'date'], ['EndDate', 'date'], ['RentPrice', 'num'], ['DepositAmount', 'num'],
    ['OptionalFees', 'json'], ['FeePrices', 'json'], ['ExtraPersonFee', 'num'], ['DepositRefundDays', 'int'],
    ['FeesSnapshot', 'json'], ['Note', 'text'], ['DocFileId', 'text']]],
  ['contract_members', 'ContractMembers', 'DATA', ['ContractID', 'TenantID'], [
    ['ContractID', 'text'], ['TenantID', 'text'], ['Relation', 'text'], ['JoinDate', 'date'], ['LeaveDate', 'date']]],
  ['residence', 'Residence', 'DATA', ['ResID'], [
    ['ResID', 'text'], ['ContractID', 'text'], ['TenantID', 'text'], ['Type', 'text'], ['Status', 'text'], ['SubmitDate', 'date'],
    ['ApproveDate', 'date'], ['ExpiryDate', 'date'], ['MissingDocs', 'text'], ['Note', 'text'], ['Done', 'bool'],
    ['DoneBy', 'text'], ['DoneAt', 'ts']]],
  ['handover', 'Handover', 'DATA', ['HandoverID'], [
    ['HandoverID', 'text'], ['ContractID', 'text'], ['Type', 'text'], ['Date', 'date'], ['ElecIndex', 'num'],
    ['WaterIndex', 'num'], ['Checklist', 'json'], ['Damage', 'text'], ['DeductAmount', 'num'], ['Note', 'text']]],
  ['meters', 'Meters', 'DATA', ['Period', 'RoomID'], [
    ['Period', 'text'], ['RoomID', 'text'], ['ElecOld', 'num'], ['ElecNew', 'num'], ['WaterOld', 'num'], ['WaterNew', 'num'],
    ['ReadDate', 'date'], ['Note', 'text'], ['ElecMode', 'text'], ['ElecAmount', 'num'], ['ElecBillFileId', 'text'],
    ['WaterAmount', 'num'], ['WaterBillFileId', 'text']]],
  ['invoices', 'Invoices', 'DATA', ['InvoiceID'], [
    ['InvoiceID', 'text'], ['Period', 'text'], ['ContractID', 'text'], ['RoomID', 'text'], ['BlockID', 'text'],
    ['IssueDate', 'date'], ['DueDate', 'date'], ['SubTotal', 'num'], ['Discount', 'num'], ['PrevDebt', 'num'],
    ['Total', 'num'], ['Paid', 'num'], ['Balance', 'num'], ['Status', 'text'], ['PdfFileId', 'text'], ['Note', 'text']]],
  ['invoice_lines', 'InvoiceLines', 'DATA', ['InvoiceID', 'LineNo'], [
    ['InvoiceID', 'text'], ['LineNo', 'int'], ['FeeID', 'text'], ['CalcType', 'text'], ['Description', 'text'],
    ['Qty', 'num'], ['UnitPrice', 'num'], ['Amount', 'num']]],
  ['payments', 'Payments', 'DATA', ['PaymentID'], [
    ['PaymentID', 'text'], ['InvoiceID', 'text'], ['ContractID', 'text'], ['PayDate', 'date'], ['Amount', 'num'],
    ['Method', 'text'], ['RefNo', 'text'], ['Note', 'text']]],
  ['expenses', 'Expenses', 'DATA', ['ExpenseID'], [
    ['ExpenseID', 'text'], ['Period', 'text'], ['BlockID', 'text'], ['Category', 'text'], ['Amount', 'num'],
    ['PayDate', 'date'], ['Note', 'text']]],
  // Files: thêm cột R2 cho app mới. File cũ chuyển từ Drive giữ DriveFileId để đối chiếu.
  ['files', 'Files', 'DATA', ['FileID'], [
    ['FileID', 'text'], ['EntityType', 'text'], ['EntityID', 'text'], ['DocType', 'text'], ['DriveFileId', 'text'],
    ['FileName', 'text'], ['MimeType', 'text'], ['SizeKB', 'int'],
    ['R2Key', 'text'], ['ThumbKey', 'text'], ['Width', 'int'], ['Height', 'int'], ['Sha256', 'text'], ['Status', 'text']]],
  ['intake', 'Intake', 'DATA', ['IntakeID'], [
    ['IntakeID', 'text'], ['Token', 'text'], ['RoomID', 'text'], ['BlockID', 'text'], ['Label', 'text'], ['Status', 'text'],
    ['ExpiresAt', 'ts'], ['CreatedBy', 'text'], ['SubmittedAt', 'ts'], ['FullName', 'text'], ['Phone', 'text'],
    ['Data', 'json'], ['TenantID', 'text'], ['ReviewedBy', 'text'], ['ReviewedAt', 'ts'], ['Note', 'text']]],
  ['audit_log', 'AuditLog', 'DATA', null, [
    ['Time', 'ts'], ['User', 'text'], ['Action', 'text'], ['Entity', 'text'], ['EntityID', 'text'], ['Detail', 'json']]]
].map(function ([table, sheet, book, pk, cols]) {
  const all = table === 'audit_log' ? cols : cols.concat(AUDIT);
  return { table, sheet, book, pk, cols: all.map(([name, type]) => ({ name, type, col: col(name) })) };
});

/** RoomID → room_id, ADMIN → admin, SizeKB → size_kb, AreaM2 → area_m2, DOB → dob, Sha256 → sha256 */
function col(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1_$2')
    .replace(/([a-z])([0-9])(?=[A-Z]|$)/g, '$1$2')
    .toLowerCase();
}

/**
 * Bộ đếm mã (thay cho SEQ_* trong Script Properties của Apps Script).
 * prefix → [bảng, cột mã, số chữ số]. Script chuyển dữ liệu đặt giá trị bắt đầu = số lớn nhất đang có.
 */
const ID_SEQUENCES = {
  F:   ['files', 'FileID', 6],
  T:   ['tenants', 'TenantID', 5],
  HD:  ['contracts', 'ContractID', 5],
  BG:  ['handover', 'HandoverID', 5],
  TT:  ['residence', 'ResID', 5],
  PT:  ['payments', 'PaymentID', 5],
  CP:  ['expenses', 'ExpenseID', 5],
  DK:  ['intake', 'IntakeID', 5],
  FEE: ['fees', 'FeeID', 3],
  HDM: ['templates', 'TemplateKey', 2]
};

const byTable = Object.fromEntries(TABLES.map((t) => [t.table, t]));
const bySheet = Object.fromEntries(TABLES.map((t) => [t.sheet, t]));

export { TABLES, byTable, bySheet, col, ID_SEQUENCES };
