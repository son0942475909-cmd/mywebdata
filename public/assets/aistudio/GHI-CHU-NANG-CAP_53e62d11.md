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
- Đã bật chặn F12, chuột phải và chống chụp màn hình. Đây chỉ là rào cản răn đe (xem mục bên dưới).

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

## Chống chụp màn hình và che trang khi mở F12 (14/12/2026)

Chỉ bật ở bản chạy thật (tắt bằng `VITE_BLOCK_SCREENSHOT=0` và `VITE_BLOCK_DEVTOOLS=0`). Chi tiết ở mục 1b của `BAO-MAT.md`.

**Toàn trang:**
- Mở công cụ xem mã (F12) bằng bất kỳ cách nào → trang bị che. Đóng lại thì trang tự hiện.
- Bấm phím chụp (PrtSc, Win+Shift+S, Cmd+Shift+3/4/5) → trang bị che khoảng 1,5 giây.
- Chặn in trang (bản in ra trắng), lưu trang (Ctrl+S) và kéo ảnh ra ngoài.

**Khu quản trị và cổng Đối tác thêm 2 lớp:**
- Chữ in chìm mờ ghi email người đang xem và ngày giờ, phủ khắp màn hình. Chữ này không cản việc bấm nút.
- Rời khỏi cửa sổ (mở công cụ chụp, chuyển thẻ) → trang bị che. Bấm vào trang để xem tiếp.

**Trang công khai và cổng Khách hàng** không có 2 lớp trên, để khách xem thoải mái.

**Giới hạn:** trang web không chặn được nút chụp của điện thoại, phần mềm chụp ngay lúc bấm phím, hay chụp bằng máy khác. Chữ in chìm giúp biết ảnh lọt ra ngoài là của ai.

**Tệp:**
- `src/security/shield.ts`: lớp che, thông báo, chữ in chìm.
- `src/security/screenGuard.ts`: chống chụp màn hình.
- `src/security/devtoolsGuard.ts`: chặn F12 và bẫy phát hiện F12.
- `vite.config.ts`: thêm `build.rolldownOptions` để giữ câu lệnh `debugger` (bẫy F12) khi nén mã.

## Thông tin dự án lấy từ ssmneo.vn bằng tài khoản Anh đưa (14/12/2026)

Đọc trang của **61 dự án** (46 dự án ai cũng xem được + 15 dự án chỉ thành viên mới xem được). Chỉ đọc, không giữ chỗ, không ký gửi, không đăng gì. Đọc xong đã đăng xuất.

**Trang công khai (khách xem):** vẫn 46 dự án công khai, mỗi dự án có thêm:
- Vị trí & kết nối: các ý chính, rút gọn từ trang nguồn.
- Tiến độ xây dựng: các tháng trang nguồn có ảnh tiến độ, kèm nút "Xem ảnh tiến độ" mở trang nguồn. Không chép ảnh.
- Dự án mới: Maison Privée. "Masteri Era Landmark" nay ssmneo chỉ cho thành viên xem nên chuyển sang khu nội bộ.

**Khu nội bộ (quản trị viên + đối tác đã được duyệt):**
- 15 dự án chỉ dành cho thành viên, có nhãn "Chỉ thành viên".
- Quỹ căn nổi bật: 13 căn, kèm giá (giá niêm yết, giá TTS, giá vay, giỏ ngân hàng, giá TTTĐ) đúng theo nhãn của ssmneo.
- Tin dự án: tiêu đề + ngày + đường dẫn về bài gốc.
- Dữ liệu này để ở `server/data/internal-projects.json`, **không** nằm trong mã web công khai. Trình duyệt phải xin máy chủ (`/api/internal/projects`); máy chủ kiểm tra lại quyền rồi mới gửi.

**Không lấy:**
- Bảng hàng chuyển nhượng: có tên và số điện thoại người bán.
- Tên, số điện thoại nhân viên hỗ trợ của ssmneo.
- Tên chủ tài khoản.
- Ảnh.

**Số liệu Mỹ Lâm:** Anh chốt dùng số của ssmneo (xem mục dưới).

**Tệp:**
- `src/data/otherProjects.ts`: 46 dự án công khai, thêm vị trí, tiến độ.
- `server/data/internal-projects.json`: dữ liệu nội bộ.
- `src/data/internalProjects.ts`: tải dữ liệu nội bộ từ máy chủ.
- `src/components/shared/ProjectInsights.tsx`: khung vị trí, tiến độ, quỹ căn, tin dự án.
- `server.ts` + `server/auth.ts`: cổng `/api/internal/projects`, chỉ cho quản trị viên + đối tác đang hoạt động.

## Số liệu Mỹ Lâm theo ssmneo.vn (14/12/2026, Anh chốt)

Thay số của infographic cũ ("phương án đang trình 10/2026") bằng số trên trang dự án ở ssmneo.vn:

| | Cũ (infographic) | Mới (ssmneo.vn) |
|---|---|---|
| Diện tích | 540 ha | 540,25 ha (khu đô thị 540 ha, sân golf 109 ha, suối khoáng 30 ha) |
| Khu A · ven hồ | 804 căn | 783 biệt thự, 1 công trình thương mại |
| Khu B · trên núi, trong rừng | 1.235 căn | 1.011 biệt thự, 200 căn nhà ở xã hội, 145 nhà tái định cư |
| Khu C · trung tâm, đồi & sân golf | 1.155 căn | 775 biệt thự, 11 công trình thương mại, 200 căn nhà ở xã hội, 48 nhà tái định cư |
| Khu D · giáp QL37 | 800 căn | 82 liền kề/shophouse, 2 công trình thương mại, 82 căn nhà ở xã hội, 355 nhà tái định cư |
| Tổng | 3.997 sản phẩm thấp tầng | 2.569 biệt thự + 82 liền kề = 2.651 (chưa tính nhà ở xã hội, tái định cư) |
| Dân số | ~20.000 | 19.980 người |
| Khoáng nóng | 67–69°C | gần 70°C, đạt chuẩn Onsen Nhật Bản |
| Thêm mới | | Mật độ xây dựng 33%; tổng vốn hơn 18.345 tỷ; khởi công 17/12/2025; chủ đầu tư Công ty CP Đầu tư Xây dựng Thái Sơn (công ty con của Vinhomes); đã vận hành Vinpearl Resort 235 phòng, VinWonders, phố J-Town; Onsen công cộng dự kiến khai trương 20/12/2026 |

**Bỏ** (chỉ infographic cũ có, ssmneo không có): 55% cây xanh, số căn view hồ / golf / rừng, diện tích từng phân khu, cơ cấu song lập / đơn lập / dinh thự, kích thước lô trong ô lọc.
**Giữ:** bảng hàng mẫu 8 căn (đã ghi là mẫu), thông tin cao tốc Tuyên Quang – Hà Giang.
Tệp làm việc: `gen/app_mylam_ssm.py` (chạy sau cùng trong `gen/rebuild.sh`).

## Thông tin Mỹ Lâm theo mylam.ndarealty.com (14/12/2026, Anh chốt, thay cho số ssmneo)

Anh nói số liệu cũ "sai và thiếu", yêu cầu lấy theo mylam.ndarealty.com (trang tổng hợp từ báo chí và cơ quan nhà nước, cập nhật 13/12/2026). Mục trên (số ssmneo) **không còn dùng** cho Mỹ Lâm.

| | Trước (ssmneo.vn) | Nay (báo chí, theo mylam.ndarealty.com) |
|---|---|---|
| 4 con số đầu trang | 540,25 ha · 19.980 người · 33% · 2.651 căn | 540,25 ha · ~109 ha golf 18 hố · ~20.000 dân · dự kiến vận hành 2030 |
| Khoáng nóng | gần 70°C | 67–69°C, mạch sâu hơn 150 m, phát hiện từ 1923 |
| Phân khu | số căn từng khu (783 / 1.011 / 775 / 82) | diện tích: A trên 140 ha (Tây Bắc, ven hồ) · B trên 140 ha (Nam, núi rừng) · C trên 200 ha (trung tâm, đồi & golf) · D khoảng 52 ha (Bắc, giáp QL37) |
| Số căn | có | **bỏ**: chưa có nguồn chính thức công bố |
| Tổng vốn | hơn 18.345 tỷ | khoảng 18.345 tỷ gồm bồi thường (nhà thầu HVC); báo khác: hơn 17.100 tỷ chưa gồm ~1.230 tỷ bồi thường |
| Khoảng cách | ~130 km, hơn 2 giờ | ~13 km trung tâm Tuyên Quang cũ · ~110 km Nội Bài · 130–150 km Hà Nội (không ghi giờ) |

**Thêm mới trên trang công khai:**
- Mục **Tiện ích** (#tien-ich): 7 tiện ích, ghi rõ đã hoạt động / sắp mở / đang xây / theo quy hoạch.
- Mục **Pháp lý & tiến độ** (#phap-ly):
  - 10 mốc: 820/QĐ-TTg ngày 10/7/2023; 268/QĐ-UBND ngày 24/7/2024; khởi công 17/12/2025; điều chỉnh 5/2026; tuyến nối 27/8/2026; Vinmec 07/11/2026; Onsen Resort, VinWonders 11/2026; Seiko Onsen 20/12/2026; mở bán chưa công bố; hoàn thành 6/2029.
  - Danh sách "chưa công bố" và "trước khi ký hoặc chuyển tiền".
- Mục **Hỏi đáp** (#hoi-dap): 13 câu. Bỏ các câu về tên "Spring Town" (Anh không dùng tên này).
- Vị trí: đường đi từ Hà Nội, tuyến nối Mỹ Lâm 8,9 km (27/8/2026, vốn 487 tỷ), đường thay thế, tình trạng cao tốc Tuyên Quang – Hà Giang.
- Menu: "Pháp lý", "Hỏi đáp" (màn hình rộng từ 1280 px); trên điện thoại có thêm Tiện ích / Pháp lý & tiến độ / Hỏi đáp.

**Đổi chữ cho đúng tình trạng "chưa mở bán":**
- "Nhận bảng hàng mới nhất" → "Nhận tin mở bán".
- Nút "Giữ chỗ →" ở bảng hàng mẫu → "Tư vấn →".
- Tiêu đề form → "Nhận thông tin mở bán chính thức".

**Sửa thêm:** đầu trang bị tràn ngang ở màn hình 768–1279 px (lỗi có từ trước). Nay:
- menu đầy đủ từ 1024 px, dưới mức đó dùng nút menu;
- số hotline trên đầu trang hiện từ 1280 px (nút gọi nổi vẫn có ở mọi màn hình).

**Không lấy:** ảnh, tên người, số hotline của NDA Realty. Viết lại bằng lời mình, có ghi nguồn báo chí.

**Cổng Đối tác, Quản trị:**
- Ghim phân khu hiện diện tích (>140ha, >200ha, ~52ha).
- Thẻ dự án Mỹ Lâm trong danh sách dự án dùng thông tin mới, ghi nguồn mylam.ndarealty.com.

**Tệp làm việc:**
- `gen/app_mylam_nda.py`, chạy sau `gen/app_mylam_ssm.py` trong `gen/rebuild.sh`.
- `gen/mylam/myLamFacts.ts` (toàn bộ số liệu, câu hỏi đáp).
- `gen/mylam/MyLamInfoSections.tsx` (3 mục mới).

**Bài kiểm tra:** `node gen/shot-mylam2.js <thư mục ảnh>`.

## Khi đưa lên máy chủ thật (chưa làm)

Danh sách việc cần làm nằm ở mục 3 trong **BAO-MAT.md**. Tóm tắt:
- Đặt các mã bí mật vào phần Secrets: khóa Gemini (GEMINI_API_KEY), mã bot Telegram.
- Bật Cloudflare và đặt `TRUST_PROXY`.
- Đưa `firestore.rules` lên Firebase.
- Giới hạn khóa API theo tên miền.
- Bật xác minh 2 bước cho tài khoản quản trị.
- Đọc lại dữ liệu ssmneo.vn và mylam.ndarealty.com trước khi đăng, vì thông tin có thể đã thay đổi (nhất là tình trạng mở bán của Mỹ Lâm).
- Chép cả thư mục `server/data/` lên máy chủ (dữ liệu dự án nội bộ).

## Bản xem thử

Bản xem thử chỉ chạy bằng dữ liệu mẫu, không kết nối cơ sở dữ liệu thật. Khi build bản này, đặt 2 biến:
- `VITE_PREVIEW_OFFLINE=1`
- `VITE_DEMO_MODE=1`

Bản xem thử gắn sẵn dữ liệu dự án nội bộ (vì không có máy chủ và chỉ Anh xem được). Bản thật KHÔNG gắn: dữ liệu chỉ lấy từ máy chủ.

Từ 14/12/2026, bản xem thử BẬT chặn F12 và chống chụp màn hình để Anh thử. Muốn tắt để dễ chụp ảnh góp ý thì build thêm `VITE_BLOCK_DEVTOOLS=0 VITE_BLOCK_SCREENSHOT=0`.

Nếu không đặt các biến này, ứng dụng chạy như bản thật, với Firebase của Anh.
