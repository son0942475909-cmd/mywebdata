# Kiến trúc 13 lớp bảo vệ — Vinhomes Mỹ Lâm

Tài liệu tóm tắt 13 lớp bảo vệ từ ngoài vào trong áp dụng cho trang công khai, cổng Khách hàng, cổng Đối tác và trang Quản trị.

1. **Tường lửa mạng bên ngoài (Cloudflare)**: Chặn tấn công DDoS lưu lượng lớn trước khi tới máy chủ ứng dụng (cấu hình tại nhà cung cấp tên miền/CDN).
2. **Tường lửa trên máy chủ (`server/firewall.ts`)**: Chặn dò `.env`/`.git`, `wp-login.php`, `phpMyAdmin`, SQLi, XSS, Log4j, Command Injection và nhận diện công cụ quét tự động.
3. **Giới hạn lượt truy cập theo IP**: Mặc định 300 lượt/phút toàn trang và 30 lượt/phút cho `/api/*` (cấu hình qua `RATE_LIMIT_PER_MINUTE`, `API_RATE_LIMIT_PER_MINUTE`).
4. **Tự động chặn IP vi phạm**: 5 lần vi phạm trong 10 phút → chặn 30 phút; công cụ quét tự động bị chặn ngay. Ở bản chạy thật yêu cầu cấu hình `TRUST_PROXY` để tránh khóa nhầm.
5. **Tiêu đề bảo mật trình duyệt & CSP**: Chặn nhúng iframe (`frame-ancestors 'none'`), bắt buộc HTTPS (`HSTS`), hạn chế nguồn script/connect tin cậy và ghi nhận báo cáo vi phạm CSP.
6. **Xác thực Quản trị & hạn mức Trợ lý AI**: Máy chủ tự xác minh chữ ký RS256 của Firebase ID token, kiểm tra `ADMIN_EMAILS`, áp dụng hạn mức AI theo tài khoản (`AI_PER_MINUTE`, `AI_PER_DAY`).
7. **Tự động đăng xuất khi không thao tác**: Tự đăng xuất phiên Quản trị / Đối tác sau 30 phút nhàn rỗi (`VITE_IDLE_LOGOUT_MINUTES`).
8. **Tắt chế độ xem thử ở bản chạy thật**: Bản production ẩn lối vào xem thử và chặn truy cập trực tiếp `#quan-tri` nếu chưa đăng nhập (chỉ bật lại khi đặt `VITE_DEMO_MODE=1`).
9. **Chống spam form đăng ký tư vấn**: Ô bẫy bot ẩn (honeypot), tối thiểu 3 giây điền form và tối đa 3 lần gửi / 10 phút mỗi thiết bị.
10. **Quy tắc bảo mật cơ sở dữ liệu (`firestore.rules`)**: Mặc định chặn toàn bộ, tách biệt chặt quyền đọc/ghi giữa Quản trị viên, Đối tác đã kích hoạt và Khách hàng.
11. **Chống chụp màn hình, in/lưu & Watermark nội bộ (`src/security/screenGuard.ts`)**:
    - Che màn hình tạm thời khi phát hiện `PrintScreen`, `Win+Shift+S`, `Cmd+Shift+3/4/5`; chặn `Ctrl+P`, `Ctrl+S`, kéo ảnh và ẩn nội dung khi in (`@media print`).
    - Riêng khu vực Quản trị & Đối tác: gắn watermark chéo mờ ghi email người xem & thời gian, tự che màn hình khi chuyển cửa sổ (`blur`/`visibilitychange`). Không gắn watermark trên trang khách công khai.
    - Tắt ở bản chạy thật bằng `VITE_BLOCK_SCREENSHOT=0`.
12. **Chống mở F12 / DevTools (`src/security/devtoolsGuard.ts`)**:
    - Chặn chuột phải, `F12`, `Ctrl+Shift+I/J/C`, `Ctrl+U` ở bản chạy thật.
    - Kiểm tra độ lệch kích thước cửa sổ kết hợp `debugger` timing (giữ `debugger` khi build) và che màn hình cho tới khi đóng DevTools.
    - Tắt ở bản chạy thật bằng `VITE_BLOCK_DEVTOOLS=0`.
13. **Dữ liệu nội bộ tách riêng trên máy chủ (`/api/internal/projects`)**:
    - 15 dự án chỉ thành viên, 13 quỹ căn nổi bật và tin dự án lưu trong `server/data/internal-projects.json`, không đóng gói vào bundle trình duyệt.
    - Máy chủ xác minh Firebase ID token và chỉ cấp dữ liệu cho Quản trị viên hoặc Đối tác đã kích hoạt; khách vãng lai/khách hàng bị từ chối (HTTP 401/403) và ghi vào nhật ký cảnh báo.
