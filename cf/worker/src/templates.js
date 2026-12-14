/**
 * templates.js — Danh sách trường trộn hợp đồng mẫu (CONTRACT_FIELDS của ContractService.gs) và templates.data.
 * Mẫu là file Word (.docx) trên R2: DocId = 'r2:<khoá>'. DocId khác (mã Google Docs của app cũ) = mẫu cần tải lại file Word.
 */
import { all } from './db.js';
import { presignGet } from './r2.js';

/** [mã, mô tả, nhóm] — chép nguyên từ app cũ. */
export const CONTRACT_FIELDS = [
  ['SO_HOP_DONG','Số hợp đồng (HD00001)','Hợp đồng'],
  ['NGAY_KY','Ngày lập hợp đồng (dd/mm/yyyy)','Hợp đồng'],
  ['NGAY','Ngày lập: ngày','Hợp đồng'],
  ['THANG','Ngày lập: tháng','Hợp đồng'],
  ['NAM','Ngày lập: năm','Hợp đồng'],
  ['NGAY_COC','Ngày nhận cọc','Hợp đồng'],
  ['TIEN_COC','Tiền cọc (3.000.000 đ)','Hợp đồng'],
  ['TIEN_COC_CHU','Tiền cọc bằng chữ','Hợp đồng'],
  ['GIA_THUE','Giá thuê mỗi tháng','Hợp đồng'],
  ['GIA_THUE_CHU','Giá thuê bằng chữ','Hợp đồng'],
  ['NGAY_VAO_O','Ngày bắt đầu tính tiền / vào ở','Hợp đồng'],
  ['NGAY_HET_HAN','Ngày hết hạn hợp đồng','Hợp đồng'],
  ['THOI_HAN','Thời hạn thuê (12 tháng)','Hợp đồng'],
  ['KY_THU_TIEN','Kỳ thu tiền phòng','Hợp đồng'],
  ['SO_NGUOI_O','Số người ở','Hợp đồng'],
  ['DANG_KY_THEM','Khoản đăng ký thêm (gửi xe…)','Hợp đồng'],
  ['BANG_GIA','Bảng giá dịch vụ (bảng)','Hợp đồng'],
  ['DS_NGUOI_O','Danh sách người ở (bảng)','Hợp đồng'],
  ['SO_NGAY_HOAN_COC','Số ngày hoàn cọc sau khi trả phòng (theo dãy hoặc riêng hợp đồng)','Hợp đồng'],
  ['TIEN_THEM_NGUOI','Chi phí ở thêm 1 người (theo dãy hoặc riêng hợp đồng)','Hợp đồng'],
  ['DS_TRANG_THIET_BI','Danh mục nội thất bàn giao (bảng, theo Tiện ích của phòng)','Bàn giao'],
  ['NGAY_NHAN_PHONG','Ngày nhận phòng (biên bản bàn giao)','Bàn giao'],
  ['CHI_SO_DIEN_NHAN','Chỉ số điện lúc nhận phòng','Bàn giao'],
  ['CHI_SO_NUOC_NHAN','Chỉ số nước lúc nhận phòng','Bàn giao'],
  ['ANH_NHAN_PHONG','Ảnh nhận phòng (mẫu chuẩn không in; xuất PDF riêng ở chi tiết hợp đồng)','Bàn giao'],
  ['CHU_TRO_TEN','Bên cho thuê: họ tên','Bên cho thuê'],
  ['CHU_TRO_NGAY_SINH','Bên cho thuê: ngày sinh','Bên cho thuê'],
  ['CHU_TRO_CCCD','Bên cho thuê: số CCCD','Bên cho thuê'],
  ['CHU_TRO_NGAY_CAP','Bên cho thuê: ngày cấp','Bên cho thuê'],
  ['CHU_TRO_NOI_CAP','Bên cho thuê: nơi cấp','Bên cho thuê'],
  ['CHU_TRO_DIA_CHI','Bên cho thuê: thường trú','Bên cho thuê'],
  ['CHU_TRO_SDT','Bên cho thuê: điện thoại','Bên cho thuê'],
  ['NGAN_HANG','Ngân hàng nhận tiền (theo dãy)','Chuyển khoản'],
  ['SO_TAI_KHOAN','Số tài khoản','Chuyển khoản'],
  ['CHU_TAI_KHOAN','Chủ tài khoản','Chuyển khoản'],
  ['KHACH_TEN','Bên thuê: họ tên','Bên thuê'],
  ['KHACH_NGAY_SINH','Bên thuê: ngày sinh','Bên thuê'],
  ['KHACH_GIOI_TINH','Bên thuê: giới tính','Bên thuê'],
  ['KHACH_CCCD','Bên thuê: số CCCD','Bên thuê'],
  ['KHACH_NGAY_CAP','Bên thuê: ngày cấp','Bên thuê'],
  ['KHACH_NOI_CAP','Bên thuê: nơi cấp','Bên thuê'],
  ['KHACH_THUONG_TRU','Bên thuê: thường trú','Bên thuê'],
  ['KHACH_SDT','Bên thuê: điện thoại','Bên thuê'],
  ['KHACH_NGHE_NGHIEP','Bên thuê: nghề nghiệp','Bên thuê'],
  ['KHACH_BIEN_SO','Bên thuê: biển số xe','Bên thuê'],
  ['DAY_TRO','Tên dãy trọ','Phòng'],
  ['DIA_CHI_NHA','Địa chỉ dãy trọ','Phòng'],
  ['PHONG','Số phòng','Phòng'],
  ['TANG','Tầng','Phòng'],
  ['DIEN_TICH','Diện tích (m²)','Phòng'],
  ['SO_NGUOI_TOI_DA','Số người tối đa','Phòng'],
  ['TIEN_ICH','Tiện ích trong phòng','Phòng'],
  ['WIFI','Wifi / mật khẩu','Phòng'],
  ['LAN_KY','Lần ký (01 = hợp đồng gốc, 02 = lần gia hạn / đổi giá đầu tiên…)','Gia hạn / đổi giá'],
  ['LOAI_VAN_BAN','Loại: Hợp đồng gốc / Gia hạn / Điều chỉnh giá','Gia hạn / đổi giá'],
  ['NGAY_HIEU_LUC','Ngày áp dụng lần ký này','Gia hạn / đổi giá'],
  ['NGAY_VAO_O_DAU','Ngày bắt đầu hợp đồng gốc','Gia hạn / đổi giá'],
  ['NGAY_HET_HAN_CU','Ngày hết hạn trước khi gia hạn','Gia hạn / đổi giá'],
  ['GIA_THUE_CU','Giá thuê lần ký trước','Gia hạn / đổi giá'],
  ['TIEN_COC_CU','Tiền cọc lần ký trước','Gia hạn / đổi giá'],
  ['NOI_DUNG_THAY_DOI','Tóm tắt thay đổi so với lần trước (gia hạn đến…, giá thuê… → …)','Gia hạn / đổi giá']
];

export function feeFieldKey(name) {
  return 'PHI_' + String(name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');
}

function feeFields(fees) {
  const seen = new Set(), out = [];
  for (const f of fees) {
    const k = feeFieldKey(f.FeeName);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push({ key: k, label: 'Giá ' + f.FeeName + ' (theo bảng giá của phòng)', group: 'Giá từng khoản' });
  }
  return out;
}

export const r2KeyOf = (t) => (String(t.DocId || '').startsWith('r2:') ? t.DocId.slice(3) : '');
const safeName = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
  .replace(/[^A-Za-z0-9-]+/g, '_').slice(0, 60) || 'mau';

/** Link tải file Word của mẫu (5 phút); mẫu Google Docs cũ → ''. */
async function templateUrl(env, t) {
  const key = r2KeyOf(t);
  if (!key || !env || !env.R2_ACCOUNT_ID) return '';
  try { return await presignGet(env, key, safeName(t.Name) + '.docx'); } catch (e) { return ''; }
}

/** Mẫu hợp đồng + danh sách trường trộn (giống templatesData_). legacy = mẫu Google Docs cũ, cần tải lại file Word. */
export async function templatesData(q, env) {
  const [templates, fees] = await Promise.all([all(q, 'templates', '', [], '"template_key"'),
    all(q, 'fees', '', [], '"scope", "scope_id", "order" NULLS LAST, "fee_id"')]);
  return {
    templates: await Promise.all(templates.map(async (t) => Object.assign({}, t, { url: await templateUrl(env, t), legacy: !r2KeyOf(t) }))),
    fields: CONTRACT_FIELDS.map((f) => ({ key: f[0], label: f[1], group: f[2] })).concat(feeFields(fees))
  };
}
