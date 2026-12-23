# Công việc · Hội An chơi đơn

Theo dõi theo thứ tự phụ thuộc trong [kế hoạch](../../docs/superpowers/plans/2026-12-10-hoi-an.md). Mỗi dòng chỉ được đóng khi đạt phép thử tương ứng.

- [x] T001 [US1] Khởi động bản web. npm run build tạo dist; mở bản preview bằng hai kích thước màn hình và thử trường hợp WebGL bị tắt.
- [ ] T002 [US1] Dựng tuyến khối thô. Đi thử từ spawn đến entrance và quay lại. Tại spawn thấy dãy nhà đối diện và bác lái đò, không lọt xuống nước hoặc kẹt ở lối rẽ.
- [ ] T003 [US1] Đi bộ và đổi góc nhìn. So sánh vị trí và hướng trước/sau lúc chuyển. Thử vừa đi vừa vuốt, xoay điện thoại, nhả ngón ngoài nút và chuyển tab; nhân vật phải dừng đúng.
- [x] T004 [US2] Trò chuyện và tự tìm đường. Trong tests/journey.test.ts kiểm tra đến sớm rồi quay lại, đóng giữa chừng, nghe hết hai lần và bước vào vùng đích hai lần. Chỉ hoàn thành một lần sau khi đã nhận chỉ dẫn.
- [ ] T005 [US3] Hoàn thiện cảnh và nhịp hé lộ. Chụp bến và A/B trên desktop và điện thoại ở hai camera. Tại A chỉ thấy một đoạn mái, tại B nhận ra cả cầu. Nếu thân cầu lộ sớm, sửa tường hoặc giới hạn camera rồi chụp lại.
- [ ] T006 [US4] Đóng gói chuyến đi offline. Chặn một file mô hình lúc tải: không báo sẵn sàng. Khôi phục mạng rồi thử lại, sau đó bật chế độ máy bay, đóng tab, mở lại link và đi trọn tuyến. Lặp khi nâng phiên bản.
- [ ] T007 [US1–US4] Chơi thử và phát hành. Mỗi nền tảng hoàn tất một lượt có mạng và một lượt mở lại offline. Đề xuất mục tiêu 30 fps trên điện thoại thử. Hỏi “Bạn đã rẽ ở đâu theo lời bác?” và ghi vị trí cần sửa trước khi chia sẻ rộng.

## Kết quả bản chạy cục bộ

Build TypeScript/Vite và kiểm thử trạng thái đạt. Edge trên Windows đi trọn tuyến bằng bàn phím và bằng cảm ứng mô phỏng ở khung hình ngang 844 × 390. Cả hai lượt chạy sau khi tải lại offline. Đã thử WebGL bị tắt, tải thiếu chất liệu, tải lại thành công và mở tab mới khi mất mạng. Các ảnh chụp bến và hai điểm camera nằm trong thư mục test-results sau khi chạy bài kiểm thử.

Cần kiểm tiếp việc nâng phiên bản cache, Safari trên Mac/iPhone, Android thật và tốc độ khung hình trên máy cầm tay. Máy chủ preview hiện phục vụ trên máy phát triển. Link HTTPS để gửi bên ngoài thuộc bước phát hành.
