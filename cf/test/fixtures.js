import { TABLES } from '../shared/schema.js';

/** Cột chỉ có ở app mới (không có trên Sheets cũ). */
const NEW_COLS = new Set(['R2Key', 'ThumbKey', 'Width', 'Height', 'Sha256', 'Status@files']);

/** Dữ liệu mẫu nhỏ giống Sheets thật: { CONFIG: {Tab: [[header], [row]...]}, DATA: {...} } */
export function SCHEMA_SHEETS() {
  const data = {
    Settings: [{ Key: 'APP_NAME', Value: 'Nhà trọ Test' }, { Key: 'EVN_VAT', Value: '8' }],
    Users: [{ Username: 'admin', PasswordHash: 'x', Salt: 'y', FullName: 'Quản trị', Role: 'ADMIN', BlockScope: '*', Active: true, LastLogin: 45992.5 }],
    Permissions: [{ Permission: 'ROOM_VIEW', Label: 'Xem phòng', ADMIN: true, MANAGER: true, ACCOUNTANT: true, VIEWER: true }],
    Blocks: [{ BlockID: 'A', BlockName: 'Dãy A', Contact1Phone: 912345678, Active: true, DepositDefault: 3000000, PayCycle: 'DAU_THANG' }],
    Rooms: [{ RoomID: 'A101', BlockID: 'A', RoomNo: '101', Floor: '1', AreaM2: 20, BaseRent: 3500000, Status: 'DANG_THUE', Active: true },
      { RoomID: 'A102', BlockID: 'A', RoomNo: '102', Floor: '1', AreaM2: '25,5', BaseRent: '3.800.000', Status: 'TRONG', Active: true }],
    Fees: [{ FeeID: 'FEE001', Scope: 'BLOCK', ScopeID: 'A', FeeName: 'Điện', CalcType: 'METER_ELEC', UnitPrice: 3500, Active: true },
      { FeeID: 'FEE003', Scope: 'BLOCK', ScopeID: 'A', FeeName: 'Xe', CalcType: 'OPTIONAL', UnitPrice: 100000, Active: true }],
    Lists: [{ ListName: 'RoomStatus', Value: 'TRONG', Label: 'Trống', Order: 1 }],
    Templates: [],
    Tenants: [{ TenantID: 'T00001', FullName: 'Nguyễn Văn A', DOB: '05/01/1995', IdNo: '079095000001', Phone: 912345678 },
      { TenantID: 'T00002', FullName: "O'Neil B", DOB: 35000, Phone: '0987654321' }],
    Contracts: [{ ContractID: 'HD00001', RoomID: 'A102', BlockID: 'A', MainTenantID: 'T00001', StartDate: 45658, RentPrice: 3000000, Status: 'DA_TRA' },
      { ContractID: 'HD00002', RoomID: 'A101', BlockID: 'A', MainTenantID: 'T00002', StartDate: 45992, RentPrice: 3500000, People: 2,
        OptionalFees: '[{"FeeID":"FEE003","Qty":2}]', Status: 'DANG_THUE' }],
    ContractMembers: [{ ContractID: 'HD00002', TenantID: 'T00002', Relation: 'Chủ hộ' }],
    Meters: [{ Period: '2025-12', RoomID: 'A101', ElecOld: 100, ElecNew: 180 }],
    Invoices: [{ InvoiceID: 'A101-2025-12', Period: '2025-12', ContractID: 'HD00002', RoomID: 'A101', BlockID: 'A', Total: 4200000, Paid: 4200000, Balance: 0, Status: 'DA_TT' }],
    InvoiceLines: [{ InvoiceID: 'A101-2025-12', LineNo: 1, Description: 'Tiền phòng', Qty: 1, UnitPrice: 3500000, Amount: 3500000 },
      { InvoiceID: 'A101-2025-12', LineNo: 2, Description: 'Điện', Qty: 80, UnitPrice: 3500, Amount: 280000 }],
    Payments: [{ PaymentID: 'PT00001', InvoiceID: 'A101-2025-12', ContractID: 'HD00002', PayDate: 45995, Amount: 4200000, Method: 'CK' }],
    Files: [{ FileID: 'F000001', EntityType: 'TENANT', EntityID: 'T00001', DocType: 'CCCD-TRUOC', DriveFileId: '1abc', FileName: 'x.jpg', MimeType: 'image/jpeg', SizeKB: 210 }],
    AuditLog: [{ Time: 45992.25, User: 'admin', Action: 'LOGIN', Entity: 'User', EntityID: 'admin' }]
  };
  const out = { CONFIG: {}, DATA: {} };
  for (const t of TABLES) {
    const header = t.cols.map((c) => c.name).filter((n) => !(t.table === 'files' && (NEW_COLS.has(n) || n === 'Status')));
    const rows = (data[t.sheet] || []).map((r) => header.map((h) => (r[h] === undefined ? '' : r[h])));
    out[t.book][t.sheet] = [header, ...rows];
  }
  return out;
}
