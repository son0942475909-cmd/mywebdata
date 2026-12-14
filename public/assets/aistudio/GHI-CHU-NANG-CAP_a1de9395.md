# Ghi chú nâng cấp — 13/12/2026

Anh dặn: **logo, ảnh từng phân khu và mức hoa hồng thật chưa có, nên để trống**.

Bản này nâng cấp từ bộ mã Anh xuất từ Google AI Studio. Mọi chức năng cũ vẫn giữ nguyên: trang giới thiệu, đăng nhập, cổng khách hàng, cổng đối tác, trang quản trị và khu làm việc của nhân viên. Phần sửa cho khớp những gì Anh đã chốt:

## Đã sửa

1. **Tên**: bỏ hết chữ "Spring Town", chỉ dùng "Vinhomes Mỹ Lâm".
2. **Hotline / Zalo 0355 279 669**:
   - số hiện trên đầu trang;
   - hai nút nổi ở góc phải (Zalo, Gọi);
   - dòng "Gọi ngay · Chat Zalo" trong khối đăng ký;
   - chân trang.
   Đổi số trong mục *Web dự án* của trang quản trị thì các nút cũng đổi theo.
3. **Màu**: Xanh rừng #1B4332, Kem #F4EFEA, Be #D4A373. Phông chữ: Be Vietnam Pro. Màu "Ngọc bích" cũ của bản AI Studio vẫn chọn lại được trong mục *Web dự án*.
4. **Ảnh**:
   - Bỏ 6 ảnh do máy tạo (biệt thự ven hồ, onsen trong rừng, dinh thự sân golf…), vì đó không phải ảnh thật của dự án.
   - Chỉ dùng 10 ảnh thật Anh đã duyệt (thư mục `public/images`).
   - Thẻ 4 phân khu để trống phần ảnh (Anh dặn), chỉ hiện chữ A/B/C/D và tên phân khu.
5. **Logo**:
   - Bỏ biểu tượng tab do máy tạo, ghi "Vinhomes Spring Town". Phần logo để trống (Anh dặn), trang chỉ hiện chữ tên dự án.
   - Ô tròn góc trang quản trị đổi chữ "ST" thành "ML". Mã đối tác đổi từ "ST-F1-…" thành "ML-F1-…".
6. **Chữ không có nguồn** đã bỏ hoặc sửa lại theo infographic và ssmneo.vn: "hồ bơi vô cực", "onsen riêng", "rừng nguyên sinh", "quý hiếm hàng đầu miền Bắc", "bến thuyền nội khu"…
7. **Dữ liệu mẫu ghi rõ là mẫu**:
   - Tên người trông như thật đổi thành "Khách hàng mẫu", "Đối tác mẫu 1"…
   - Tên miền công ty có thật đổi thành example.com.
   - Số điện thoại đổi sang dạng 0900 000 xxx.
   - Mức hoa hồng để trống (hiện "—"), vì chưa có chính sách thật (Anh dặn). Ô tính hoa hồng để trống mức phí; khi có chính sách, đối tác tự nhập để tính.
   - Tin đăng và bài tin tức ghi "Tin mẫu", "(Bài mẫu)".
   - Bỏ con số "82% nghe máy", "85%" vì không có nguồn.
8. **Sơ đồ dự án** trong khu nhân viên:
   - Bỏ ảnh do máy tạo.
   - Thay bằng nền sơ đồ có ghi "Sơ đồ minh họa — chưa phải mặt bằng chính thức".

## Thêm mới

- **Trang "Dự án khác"** (menu đầu trang, hoặc địa chỉ `#du-an`):
  - 46 dự án lấy từ phần tổng quan trên ssmneo.vn, đọc ngày 13/12/2026.
  - Lọc theo khu vực, tỉnh, loại hình, tình trạng, nhóm chủ đầu tư.
  - Ô tìm kiếm gõ không dấu vẫn ra (ví dụ "my lam").
  - Trang chi tiết từng dự án có nút Đăng ký tư vấn, Gọi, Chat Zalo và dòng ghi nguồn.
- Danh sách dự án trong khu nhân viên cũng dùng 46 dự án này. Số căn chỉ là bảng hàng mẫu.

## Kiểm tra đã chạy

- Kiểm tra mã: không lỗi. Bộ kiểm tra có sẵn: 14/14 đạt.
- Chụp màn hình máy tính và điện thoại: không tràn ngang, không lỗi.
- Bộ lọc 46 dự án:
  - "Miền Nam" ra 17 dự án; thêm "Cao tầng" ra 11; xóa bộ lọc về lại 46.
  - Tìm "my lam" ra 1; "ocean park" ra 10.

## Nâng cấp bảo mật

Chi tiết và hướng dẫn cài đặt: xem tệp **BAO-MAT.md**.

**Phía máy chủ**, thêm thư mục `server/`:
- Tường lửa: chặn dò quét, chèn mã độc, dò tệp bí mật, công cụ tấn công.
- Giới hạn lượt truy cập.
- Tự chặn IP vi phạm nhiều lần.
- Tiêu đề bảo mật cho trình duyệt.

**Khu quản trị và Trợ lý AI**:
- Máy chủ kiểm tra lại đăng nhập Google và quyền quản trị.
- Trợ lý AI có giới hạn lượt dùng mỗi ngày.

**Hệ thống cảnh báo**:
- Nhắn qua Telegram hoặc webhook khi có dấu hiệu tấn công.
- Thẻ mới **"Bảo mật & cảnh báo"** trong trang quản trị: xem nhật ký, bỏ chặn IP, gửi thử cảnh báo.

**Bản chạy thật** (tự động):
- Đã tắt các nút "trải nghiệm nhanh không cần tài khoản".
- Đã bật chặn F12 và chuột phải. Đây chỉ là rào cản nhẹ.

**Thêm cho người dùng**:
- Tự đăng xuất sau 30 phút không thao tác.
- Form đăng ký có chống gửi rác.

**Sửa lỗi bản xem thử**: form đăng ký bị treo ở "Đang gửi..." vì bản xem thử không có cơ sở dữ liệu. Nay đã gửi được.

**Kiểm tra đã chạy**:
- 11 bài kiểm tra bảo mật tự động: đạt (`npm run test:security`).
- Chạy thử máy chủ thật trên máy:
  - 20 kiểu tấn công đều bị chặn, trang thường vẫn vào được.
  - Gọi máy chủ quá 30 lượt/phút bị chặn.
  - Dò 3 lần bị chặn IP 30 phút.
  - Trang không bị lớp trình duyệt chặn nhầm thứ gì.

## Cổng Đối tác: mục "Dự án" nối với Giỏ hàng (14/12/2026)

Cổng Đối tác (dành cho đại lý F1 và môi giới) có thêm mục **Dự án**, nằm giữa "Tổng quan đại lý" và "Giỏ hàng phân phối". Địa chỉ thẳng: `#doi-tac-du-an`.

**Giống trang Dự án của quản trị viên:**
- Nút chọn dự án: 46 dự án, tìm được khi gõ không dấu, lọc theo Miền Bắc / Trung / Nam. Dự án đã có giỏ hàng đứng đầu danh sách.
- Danh sách căn bên trái: lọc "Còn hàng" / "Tất cả", tìm theo mã căn.
- Sơ đồ phân khu minh họa bên phải:
  - Chạm vào phân khu để lọc căn.
  - Ghim hiện số căn quy hoạch, hoặc số căn còn hàng trong giỏ.

**Khác với quản trị viên:**
- Đối tác chỉ xem được trạng thái căn, không sửa được.
- Mỗi căn có 2 nút: "Giữ chỗ cho khách" và "Xem trong giỏ hàng".

**Nối với Giỏ hàng (chạy cả hai chiều):**
- Dự án đang chọn là một, dùng chung cho cả 2 mục. Đổi dự án ở mục này thì mục kia đổi theo.
- Từ mục Dự án:
  - "Xem trong giỏ hàng" mở Giỏ hàng, tìm sẵn mã căn.
  - "Mở giỏ hàng dự án này" mở Giỏ hàng của dự án đang chọn.
- Từ Giỏ hàng:
  - Có ô chọn dự án.
  - Có nút "Xem sơ đồ dự án".
  - Mỗi căn có nút "Xem trên sơ đồ", bấm vào sẽ chọn sẵn căn đó trên sơ đồ.
- "Giữ chỗ cho khách" mở form giới thiệu khách, điền sẵn mã căn và nhu cầu.

**Dự án chưa có giỏ hàng** (hiện chỉ Vinhomes Mỹ Lâm có giỏ hàng mẫu):
- Hiện thông tin tổng quan lấy từ ssmneo.vn (đọc ngày 13/12/2026), kèm đường dẫn tới trang nguồn.
- Có nút "Gửi khách quan tâm dự án này". Form sẽ điền sẵn "Dự án …" và không cần mã căn.

**Sửa thêm:** trước đây, khi bấm "Giữ chỗ cho khách", ô "Nhu cầu sản phẩm" có thể hiện sai dòng. Nay ô này hiện đúng nhu cầu đã điền sẵn.

**Khi các dự án khác mở giỏ hàng thật:** cần thêm mã dự án vào từng căn trong bảng hàng. Lúc đó, mục Dự án và mục Giỏ hàng sẽ tự lọc căn theo dự án. Phần lọc này nằm trong tệp `src/data/partnerProjects.ts`.

## Khi đưa lên máy chủ thật (chưa làm)

Danh sách việc cần làm nằm ở mục 3 trong **BAO-MAT.md**. Tóm tắt:
- Đặt các mã bí mật vào phần Secrets: khóa Gemini (GEMINI_API_KEY), mã bot Telegram.
- Bật Cloudflare và đặt `TRUST_PROXY`.
- Đưa `firestore.rules` lên Firebase.
- Giới hạn khóa API theo tên miền.
- Bật xác minh 2 bước cho tài khoản quản trị.
- Đọc lại dữ liệu ssmneo.vn trước khi đăng, vì thông tin có thể đã thay đổi.

## Bản xem thử

Bản xem thử chỉ chạy bằng dữ liệu mẫu, không kết nối cơ sở dữ liệu thật. Khi build bản này, đặt 3 biến:
- `VITE_PREVIEW_OFFLINE=1`
- `VITE_DEMO_MODE=1`
- `VITE_BLOCK_DEVTOOLS=0`

Nếu không đặt các biến này, ứng dụng chạy như bản thật, với Firebase của Anh.
