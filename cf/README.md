# App nhà trọ bản Cloudflare (đang xây, B1)

App mới chạy **song song** với app cũ (thư mục `src/`, `dist/`, GitHub Pages + Apps Script). App cũ không bị sửa.
Thiết kế và kế hoạch: xem tài liệu "Thiết kế chuyển app nhà trọ sang Cloudflare + R2 + Neon".

| Thư mục | Nội dung |
|---|---|
| `shared/schema.js` | Định nghĩa duy nhất các bảng (tên cột giữ như Sheets) |
| `db/schema.sql` | SQL tạo bảng cho Neon, sinh từ `schema.js` (`npm run schema`) |
| `worker/src/` | Worker API: đăng nhập, phân quyền, ảnh/giấy tờ trên R2 |
| `migrate/` | Script chuyển dữ liệu Sheets → Neon từ file .xlsx |
| `test/` | Test chạy với Postgres nhúng (PGlite), không cần mạng |

Phiên bản hiện tại: **2.0.0-b1.2**.

## Johnny cần chuẩn bị (một lần)

1. **Cloudflare**: tạo tài khoản tại dash.cloudflare.com.
2. **R2**: menu R2 → bật R2 (cần thẻ thanh toán, dùng trong hạn mức miễn phí thì không mất tiền) → *Create bucket* tên `nhatro-files`.
   - Settings của bucket: **Public access: tắt** (không bật r2.dev, không gắn domain công khai).
   - Settings → CORS policy → dán đoạn dưới (đổi domain nếu dùng domain riêng):
     ```json
     [{ "AllowedOrigins": ["https://hanibin.pages.dev"], "AllowedMethods": ["PUT", "GET"],
        "AllowedHeaders": ["Content-Type"], "MaxAgeSeconds": 3600 }]
     ```
3. **R2 API token**: R2 → *Manage R2 API Tokens* → *Create API token* → quyền **Object Read & Write**, chọn **chỉ bucket `nhatro-files`**.
   Ghi lại *Access Key ID*, *Secret Access Key* và *Account ID* (không gửi cho ai, kể cả trong chat).
4. **Neon**: tạo tài khoản tại neon.tech → *New project*, vùng **AWS Asia Pacific (Singapore)** → copy *Connection string*.
5. **Cài Worker.** Cách dễ, không cần lập trình: dán file gộp `dist/worker.js` trên trang Cloudflare, xem tài liệu "Hướng dẫn cài Worker trên Cloudflare (không cần lập trình)". Cách dành cho lập trình viên (trên máy có Node.js, trong thư mục `cf/`):
   ```
   npm install
   npx wrangler login
   npx wrangler secret put DATABASE_URL
   npx wrangler secret put JWT_SECRET          # chuỗi ngẫu nhiên ≥ 32 ký tự
   npx wrangler secret put R2_ACCOUNT_ID
   npx wrangler secret put R2_ACCESS_KEY_ID
   npx wrangler secret put R2_SECRET_ACCESS_KEY
   npx wrangler deploy
   ```
   Kiểm tra: mở `https://nhatro-api.<tên-tài-khoản>.workers.dev/health`, phải thấy `missingSecrets: []`, `database: true`.

## Chuyển dữ liệu thử (B3, chạy lại bao nhiêu lần cũng được)

**Cách dễ (trên trình duyệt):** thêm bí mật `IMPORT_SECRET` cho Worker, mở `https://nhatro-api.<tên>.workers.dev/admin/import`,
chọn 2 file CONFIG.xlsx và DATA.xlsx tải từ Google Sheets (Tệp → Tải xuống → Microsoft Excel) → *Kiểm tra* → *Nạp vào Neon*.
Sau go-live xoá `IMPORT_SECRET` để tắt trang này.

**Cách dành cho lập trình viên (Node.js):**
1. Chỉ kiểm tra: `node migrate/sheets-to-neon.js --config CONFIG.xlsx --data DATA.xlsx`
2. Nạp: `DATABASE_URL=... node migrate/sheets-to-neon.js --config CONFIG.xlsx --data DATA.xlsx --apply`

Hai cách dùng chung code chuẩn hoá (`migrate/transform.js`) nên cho kết quả giống nhau.

Mật khẩu người dùng giữ nguyên: lần đầu đăng nhập app mới, mật khẩu được băm lại bằng PBKDF2.
Ảnh/giấy tờ trên Drive sẽ chuyển sang R2 bằng một script riêng ở B3.

## Lập trình

```
npm install
npm test          # 17 test: chuyển dữ liệu (cả trang nhập trên Chromium), đăng nhập, phân quyền, upload R2, cron
npm run bundle    # gộp Worker thành dist/worker.js để dán trên Cloudflare
npm run schema    # sinh lại db/schema.sql sau khi sửa shared/schema.js
```
