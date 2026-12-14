# Bảo mật & cảnh báo – Vinhomes Mỹ Lâm

Cập nhật: 13/12/2026.

Tài liệu này nói về:
- các lớp bảo vệ đã có trong mã;
- cách bật báo động qua Telegram;
- những việc **phải làm thêm khi đưa web lên máy chủ thật**.

---

## 1. Các lớp bảo vệ

Thứ tự từ ngoài vào trong:

| # | Lớp | Làm gì | Trạng thái |
|---|-----|--------|------------|
| 1 | **Tường lửa mạng bên ngoài** (Cloudflare hoặc tường lửa của nhà cung cấp máy chủ) | Chặn tấn công làm sập trang (gửi hàng triệu lượt truy cập cùng lúc) **trước khi** tới máy chủ | ⚠️ Chưa có. Phải bật khi đưa lên máy chủ (mục 3) |
| 2 | **Tường lửa trên máy chủ** (`server/firewall.ts`) | Chặn: dò tệp bí mật (.env, .git…), dò trang quản trị WordPress/phpMyAdmin, chèn lệnh vào cơ sở dữ liệu (SQL), chèn mã độc vào trang (XSS), lỗ hổng Log4j, chạy lệnh trên máy chủ, công cụ tấn công (sqlmap, nikto, nuclei…), đường dẫn quá dài, phương thức lạ | ✅ Có |
| 3 | **Giới hạn lượt truy cập** | Mỗi địa chỉ IP tối đa 300 lượt/phút. Gọi máy chủ (API) tối đa 30 lượt/phút | ✅ Có |
| 4 | **Tự chặn IP vi phạm** | 5 lần vi phạm trong 10 phút → chặn 30 phút. Công cụ tấn công bị chặn ngay | ✅ Có |
| 5 | **Lớp trình duyệt** (tiêu đề bảo mật, CSP) | Chỉ cho trang chạy mã từ nguồn tin cậy (trang mình, Google, Firebase). Cấm trang khác nhúng trang mình. Bắt buộc https | ✅ Có, chỉ bật khi chạy thật |
| 6 | **Khu quản trị & Trợ lý AI** | Máy chủ tự kiểm tra lại đăng nhập Google và quyền quản trị, không tin trình duyệt. Trợ lý AI tối đa 10 lượt/phút và 200 lượt/ngày mỗi tài khoản (tránh bị dùng trộm làm tốn tiền) | ✅ Có |
| 7 | **Tự đăng xuất** | Sau 30 phút không thao tác | ✅ Có |
| 8 | **Tắt chế độ xem thử** | Bản chạy thật không còn nút "trải nghiệm nhanh không cần tài khoản". Gõ `#quan-tri` cũng không vào được nếu chưa đăng nhập | ✅ Có |
| 9 | **Chống form rác** | Có ô bẫy ẩn (bot hay tự điền vào). Phải điền tối thiểu 3 giây. Mỗi máy tối đa 3 lần gửi / 10 phút | ✅ Có |
| 10 | **Quy tắc cơ sở dữ liệu** (`firestore.rules`, có sẵn từ bản AI Studio) | Mặc định chặn hết. Mỗi vai trò (quản trị / khách / đối tác) chỉ đọc-ghi đúng phần của mình | ✅ Có. Cần đưa lên Firebase (mục 3) |
| 11 | **Chặn F12 / chuột phải** | Chặn phím tắt mở công cụ xem mã. Nếu vẫn mở được (qua menu trình duyệt) thì trang tự che lại cho tới khi đóng. Chỉ là **rào cản răn đe** | ✅ Chỉ bật ở bản chạy thật |
| 12 | **Chống chụp màn hình** | Che trang khi bấm phím chụp; chặn in và lưu trang. Ở khu quản trị và đối tác: chữ in chìm tên tài khoản + giờ xem, che trang khi rời cửa sổ. Chỉ là **rào cản răn đe** (xem mục 1b) | ✅ Chỉ bật ở bản chạy thật |
| 13 | **Dữ liệu dự án nội bộ** (`server/data/internal-projects.json`) | 15 dự án chỉ dành cho thành viên ssmneo.vn, quỹ căn nổi bật kèm giá, tin dự án. **Không** nằm trong mã web công khai. Trình duyệt phải xin máy chủ (`/api/internal/projects`); máy chủ kiểm tra lại: chỉ **quản trị viên** hoặc **đối tác đã được duyệt** mới nhận được. Khách thường bị từ chối và bị ghi vào nhật ký | ✅ Có |

### 1b. Chặn F12 và chống chụp màn hình: làm được gì, không làm được gì

**Trang web không thể chặn hẳn việc chụp màn hình.** Nút chụp của điện thoại, công cụ chụp của máy tính, hay chụp bằng một máy khác đều nằm ngoài quyền của trang web. Vì vậy, web làm 3 việc: **làm khó, che nội dung, để lại dấu vết.**

| Việc | Toàn trang | Khu quản trị & đối tác |
|------|:---:|:---:|
| Chặn phím F12, Ctrl+Shift+I/J/C, Ctrl+U, chuột phải | ✅ | ✅ |
| Mở công cụ xem mã bằng menu trình duyệt → trang bị che, trình duyệt liên tục dừng lại; đóng thì trang tự hiện lại | ✅ | ✅ |
| Bấm phím chụp (PrtSc, Win+Shift+S, Cmd+Shift+3/4/5) → trang bị che khoảng 1,5 giây; ảnh trong bộ nhớ tạm bị thay bằng dòng chữ (nếu trình duyệt cho phép) | ✅ | ✅ |
| Chặn in trang (Ctrl+P, menu In → bản in trắng) và lưu trang (Ctrl+S), chặn kéo ảnh ra ngoài | ✅ | ✅ |
| **Chữ in chìm** mờ phủ màn hình: "Vinhomes Mỹ Lâm · Nội bộ", email người đang xem, ngày giờ. Ảnh chụp lọt ra ngoài vẫn biết của ai | — | ✅ |
| Che trang khi rời cửa sổ (mở công cụ chụp, chuyển thẻ, chuyển ứng dụng); bấm vào trang để xem tiếp | — | ✅ |

Trang công khai cho khách không có chữ in chìm và không bị che khi rời cửa sổ, để khách xem thoải mái.

**Không chặn được:**
- nút chụp màn hình và quay màn hình trên **điện thoại**;
- một số phần mềm chụp màn hình chụp ngay lúc bấm phím (trước khi trang kịp che);
- chụp bằng máy ảnh hoặc điện thoại khác;
- người rành máy tính tắt các rào cản này.

→ Cách bảo vệ thật là **chỉ cho đúng người xem đúng dữ liệu** (quy tắc cơ sở dữ liệu, lớp 10) và **chữ in chìm** để truy ra người làm lộ. Khi làm ứng dụng điện thoại: máy Android có cách chặn chụp màn hình thật sự; iPhone thì chỉ biết được sau khi người dùng đã chụp.

Trong khu quản trị có thẻ mới **"Bảo mật & cảnh báo"** (địa chỉ `#quan-tri-bao-mat`). Thẻ này hiện:
- tình trạng từng lớp;
- số lần bị tấn công trong 24 giờ;
- danh sách IP đang bị chặn, kèm nút **Bỏ chặn**;
- nhật ký gần đây;
- nút **Gửi thử** cảnh báo.

> Ở bản xem thử, thẻ này chỉ hiện **dữ liệu mẫu** (đã ghi rõ trên màn hình). IP mẫu thuộc dải dành riêng để làm ví dụ, không phải IP của ai.

---

## 2. Hệ thống cảnh báo

### Khi nào hệ thống nhắn tin

| Sự việc | Nhắn khi |
|---------|----------|
| Tự động chặn một IP | Ngay lập tức (mức KHẨN) |
| Tường lửa chặn nhiều yêu cầu đáng ngờ | Từ 20 lần trong 5 phút |
| Lượng truy cập tăng bất thường | Từ 30 lần vượt giới hạn trong 5 phút |
| Gọi khu quản trị không có đăng nhập hợp lệ | Từ 10 lần trong 5 phút |
| Tài khoản không đủ quyền cố vào khu quản trị | Từ 5 lần trong 5 phút |
| Máy chủ gặp lỗi liên tục | Từ 5 lần trong 5 phút (mức KHẨN) |
| Trình duyệt báo có nội dung lạ trên trang | Từ 10 lần trong 10 phút |

- Cùng một loại cảnh báo chỉ nhắn lại sau 10 phút, để tránh làm phiền.
- Tin nhắn **không bao giờ** chứa mật khẩu, mã bí mật hay thông tin khách để lại trong form.
- Khi chưa cài kênh nhắn tin, cảnh báo vẫn được ghi vào nhật ký của máy chủ.

### Cài báo động qua Telegram (khuyên dùng)

1. Mở Telegram, tìm **@BotFather** (tài khoản chính thức của Telegram để tạo bot; gõ đúng tên @BotFather, cẩn thận tài khoản giả tên gần giống).
2. Gửi lệnh `/newbot`, đặt tên cho bot. BotFather sẽ gửi lại một **mã bot** (dạng `123456789:ABC…`).
   - Đây là **mã bí mật**: không gửi cho ai, không dán vào chat, không ghi vào mã nguồn.
3. Lấy **mã cuộc trò chuyện** (chat ID):
   - Nhắn một tin bất kỳ cho bot vừa tạo. Muốn cả nhóm cùng nhận: thêm bot vào nhóm rồi nhắn một tin trong nhóm.
   - Mở trình duyệt, vào `https://api.telegram.org/bot<MÃ BOT>/getUpdates`.
   - Tìm đoạn `"chat":{"id": …}`. Con số đó là chat ID. Với nhóm, số này có dấu trừ ở đầu.
4. Trên máy chủ, vào phần **Secrets / biến môi trường** (ví dụ mục Secrets của AI Studio, hoặc phần biến môi trường của nhà cung cấp máy chủ). Thêm 2 mục:
   - `ALERT_TELEGRAM_BOT_TOKEN` = mã bot
   - `ALERT_TELEGRAM_CHAT_ID` = chat ID
5. Khởi động lại máy chủ.
6. Vào **Quản trị → Bảo mật & cảnh báo**, bấm **Gửi thử**. Nếu Telegram nhận được tin, kênh đã chạy.

### Kênh khác (không bắt buộc)

Có thể dùng thêm một địa chỉ **webhook** (đường link nhận tin tự động của Slack, Google Chat hoặc Discord):
- `ALERT_WEBHOOK_URL` = đường link, bắt buộc bắt đầu bằng `https://`
- `ALERT_WEBHOOK_FORMAT`:
  - `text` cho Slack và Google Chat;
  - `discord` cho Discord;
  - `json` để gửi đầy đủ dữ liệu.

---

## 3. Việc phải làm khi đưa lên máy chủ thật

Em không tự làm được các việc này vì cần tài khoản của Anh:

**Máy chủ**
- [ ] Chạy ở chế độ thật: `NODE_ENV=production`.
  - Đã thử chạy bằng Node 22.23. Lệnh `npm start` cần Node 22.18 trở lên; bản gốc AI Studio cũng cần như vậy.
- [ ] Đặt các mã bí mật vào phần **Secrets**, không ghi vào tệp:
  - `GEMINI_API_KEY`
  - mã bot Telegram
- [ ] Đặt `TRUST_PROXY` để máy chủ nhận đúng địa chỉ IP của khách:
  - Chạy trên **Cloud Run**, không có Cloudflare: bỏ trống (máy chủ tự hiểu là 1).
  - **Cloudflare đứng trước Cloud Run**: thường là `2`.
  - **Cloudflare + máy chủ riêng có Nginx**: thường là `2`.
  - **Chỉ Cloudflare**: `1`.
  - Cách kiểm tra:
    - Sau khi chạy, mở thẻ Bảo mật. Các IP trong nhật ký phải là IP của khách thật, không phải IP của Cloudflare hay Google.
    - Nếu thẻ hiện dòng đỏ "chưa đặt TRUST_PROXY", máy chủ đã tự **tạm tắt** chặn theo IP. Việc này để tránh chặn nhầm tất cả khách.

**Tường lửa mạng bên ngoài: Cloudflare** (có gói miễn phí)
- [ ] Chuyển tên miền sang Cloudflare. Bật đám mây màu cam (proxy) cho tên miền web.
- [ ] Bật chế độ chống bot (Bot Fight Mode) và các luật tường lửa có sẵn.
  - Tùy gói dịch vụ, một số tính năng có thể phải trả phí.
- [ ] Khi bị tấn công dồn dập, bật chế độ "Under Attack". Cloudflare sẽ kiểm tra từng khách trước khi cho vào.
- [ ] Bật SSL ở chế độ "Full (strict)" để đường truyền luôn được mã hóa.

**Firebase / Google Cloud**
- [ ] Đưa quy tắc `firestore.rules` lên Firebase (Firestore → Rules).
- [ ] Firebase Authentication → Settings → **Authorized domains**: chỉ giữ tên miền thật của web. Xóa tên miền không dùng.
- [ ] Google Cloud Console → APIs & Services → Credentials: **giới hạn khóa API của web** để chỉ dùng được từ tên miền của mình (HTTP referrers).
- [ ] (Nên làm) Bật **App Check** với reCAPTCHA Enterprise trong Firebase. Việc này chặn bot gọi thẳng vào cơ sở dữ liệu.
  - Làm xong mới build web với `VITE_APP_CHECK=1`, rồi bật "Enforce" trong Firebase.
  - Nếu bật Enforce trước khi build, web sẽ không đọc được dữ liệu.
- [ ] Bật **cảnh báo ngân sách** (Billing → Budgets & alerts) để biết ngay nếu chi phí tăng bất thường.

**Tài khoản**
- [ ] Tài khoản quản trị gốc `son0942475909@gmail.com` (do bản AI Studio đặt): đổi mật khẩu và bật **xác minh 2 bước** của Google.
- [ ] Thêm quản trị viên khác bằng trang **Nhân sự & phân quyền**, không dùng chung một tài khoản.

**Dữ liệu dự án nội bộ**
- [ ] Khi chép mã lên máy chủ, nhớ chép cả thư mục `server/data/` (tệp `internal-projects.json`). Thiếu tệp này thì đối tác thấy dòng "Máy chủ chưa có dữ liệu dự án nội bộ".
- [ ] Giá căn trong tệp này là giá ssmneo.vn ghi ngày 14/12/2026. Giá có thể đã đổi: kiểm tra lại trước khi báo khách.

**Sau khi chạy**
- [ ] Bấm **Gửi thử** cảnh báo.
- [ ] Mở thẻ Bảo mật, kiểm tra các lớp đều "Bật".

---

## 4. Các biến cài đặt

Mẫu đầy đủ có trong tệp `.env.example`. Biến nào để trống thì dùng giá trị mặc định.

| Biến | Mặc định | Ý nghĩa |
|------|----------|---------|
| `TRUST_PROXY` | (Cloud Run: 1) | Số lớp proxy đứng trước máy chủ |
| `ALLOW_IPS` | trống | IP luôn được cho qua giới hạn và không bị tự chặn (ví dụ IP văn phòng), cách nhau bằng dấu phẩy |
| `ADMIN_EMAILS` | son0942475909@gmail.com | Email quản trị viên, giống trong `firestore.rules` |
| `RATE_LIMIT_PER_MINUTE` | 300 | Số lượt truy cập mỗi phút cho mỗi IP |
| `API_RATE_LIMIT_PER_MINUTE` | 30 | Số lần gọi máy chủ (API) mỗi phút cho mỗi IP |
| `AI_PER_MINUTE` / `AI_PER_DAY` | 10 / 200 | Số lượt Trợ lý AI cho mỗi tài khoản |
| `CSP_REPORT_ONLY` | trống | Đặt `1` thì lớp trình duyệt chỉ báo cáo, không chặn. Dùng tạm khi mới bật, nếu thấy trang bị lỗi |
| `SECURITY_LOG_DIR` | trống | Thư mục lưu nhật ký ra tệp, mỗi ngày một tệp |
| `ALERT_TELEGRAM_BOT_TOKEN` / `ALERT_TELEGRAM_CHAT_ID` | trống | Kênh Telegram (mục 2) |
| `ALERT_WEBHOOK_URL` / `ALERT_WEBHOOK_FORMAT` | trống / text | Kênh webhook (mục 2) |
| `ALERT_COOLDOWN_MINUTES` | 10 | Thời gian chờ trước khi nhắn lại cùng loại cảnh báo |
| `GEMINI_MODEL` | gemini-4-hydrogen | Tên model AI. Tên mặc định do bản AI Studio đặt, em chưa kiểm chứng |

**Biến đặt lúc build web** (lệnh `vite build`):

| Biến | Ý nghĩa |
|------|---------|
| `VITE_DEMO_MODE=1` | Bật lại chế độ xem thử không cần tài khoản (mặc định **tắt** ở bản chạy thật) |
| `VITE_BLOCK_DEVTOOLS=0` | Tắt chặn F12 (mặc định **bật** ở bản chạy thật) |
| `VITE_BLOCK_SCREENSHOT=0` | Tắt chống chụp màn hình và chữ in chìm (mặc định **bật** ở bản chạy thật) |
| `VITE_IDLE_LOGOUT_MINUTES` | Số phút tự đăng xuất (mặc định 30, tối thiểu 5) |
| `VITE_APP_CHECK=1` | Bật App Check, chỉ sau khi đã đăng ký trong Firebase |

---

## 5. Giới hạn cần biết

- **Không có lớp nào chặn được 100%.** Các lớp trên giảm rủi ro rất nhiều nhưng không thay được việc theo dõi và cập nhật thường xuyên.
- **Tấn công làm sập trang quy mô lớn** chỉ chặn được ở lớp ngoài (Cloudflare). Máy chủ web tự chặn được những đợt nhỏ.
- **Mỗi máy chủ đếm riêng.** Danh sách IP bị chặn và số lượt được giữ trong bộ nhớ của từng máy chủ:
  - Khởi động lại máy chủ thì danh sách được xóa.
  - Nếu chạy nhiều máy chủ cùng lúc (Cloud Run tự tăng khi đông khách), mỗi máy chủ đếm riêng.
- **Nhật ký ra tệp trên Cloud Run:** tệp nhật ký sẽ mất khi máy chủ tắt. Các cảnh báo vẫn được in ra nhật ký của Cloud Run.
- **Chặn F12, chống chụp màn hình và chống form rác** chạy trên trình duyệt của khách, nên chỉ cản được người thường và bot đơn giản (xem mục 1b). Phần bảo vệ thật nằm ở máy chủ và quy tắc cơ sở dữ liệu.
- **Tường lửa trên máy chủ** nhận ra các kiểu tấn công phổ biến theo mẫu có sẵn. Kiểu tấn công mới có thể chưa có trong danh sách.

---

## 6. Kiểm tra tự động

```bash
npm run test:security
```

Lệnh này chạy 11 bài kiểm tra cho các phần:
- tường lửa;
- giới hạn lượt truy cập;
- tự chặn IP;
- tiêu đề bảo mật;
- cảnh báo Telegram (dùng kênh giả lập, không gửi thật);
- kiểm tra mã đăng nhập.
