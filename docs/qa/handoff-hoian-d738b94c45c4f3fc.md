# Bàn giao Muse · QA bổ sung 2A · hoian-d738b94c45c4f3fc

31/12/2026 · [Chơi tại localhost trong ứng dụng](http://localhost:4196/?qa=1) · [Biên bản vòng trước](qa-hoian-ed74f9e7805a093a.md) · [Brief của Muse](codex-brief-hoian-after-ed74f9e7-20261231.md)

Mục tiêu là xác minh camera dọc Bạch Đằng và khép các mục còn thiếu bằng chứng. Chỉ dùng **hoian-d738b94c45c4f3fc**. Chụp mã ở màn đầu, không lấy kết quả tự động làm bằng chứng của Muse. Nếu chưa điều khiển được tab, báo anh chia sẻ. Không dùng GitHub Pages, không tải lại, không dùng “Về đường đi”. Giữa các lượt dùng ? → Bắt đầu chuyến mới → Bắt đầu lại → Bắt đầu chuyến đi.

## Bổ sung những gì chưa chứng minh ở lượt 1–4

Chơi tự nhiên trước, không bấm P. Giữ kết quả lượt 5 của bản cũ riêng. Không cần lặp toàn bộ lượt 5 nếu không có dấu hiệu lỗi mới. Ghi lại từng nhánh ngay khi xong để không mất kết quả khi đổi tab.

1. **Làm trọn việc.** Nghe bác, qua Chùa Cầu đến Minh Khai, hàng chậu, cầu nhỏ, ghé bà, mang chè, giao thợ và nhắn bác. Chụp HUD khi sang tây, đến cầu nhỏ và rẽ ra Bạch Đằng. Có tự tìm được bà rồi thợ không? Kiểm đường chính ↔ lời nhờ. So i62–63 gần X6,65 Z14,90, chụp trước giao, vừa đóng và ngay khi hỏi lại bằng E, đứng nguyên chỗ. Sau nhắn bác, tái ngộ cả ba, báo bà rồi hỏi lại, quay lại thợ gần X5,37 Z15,66 để kiểm i88.
2. **Bỏ qua bà.** Trở về bến, bác nhận ra khách, không tự lặp chuyện. Sau khi dạo tự do, quay lại vẫn nhận được việc. Trên lượt này hoặc lượt 1, chụp đủ bốn ảnh ở hai điểm cùng hướng, không kéo camera. Vừa rẽ thấy một đoạn mái và hàng chậu, đi thêm vài bước thấy đủ hai đầu cầu. Ở mỗi điểm đổi V tại chỗ, ghi ảnh góc 1 và góc 3.
3. **Gặp sớm.** So lời chào sau khi trò chuyện trước cầu với chỉ đi ngang ở lượt khác. Sau cầu thử từ chối, đóng rồi nhận lại. E nhanh không tự nhận, giao hay nhắn. Ghi hành vi Esc khi nghe bác.
4. **Đi tắt.** Nghe bác, qua Châu Thượng Văn lên Trần Phú, đến cầu rồi quay lại trước Minh Khai. Kiểm không bị chỉ ngược lên cầu, vẫn nhận được chè và khép việc. Khi qua ngõ, nếu HUD trông ngược bến, ghi mốc trung gian và ảnh trước/sau khi bấm đúng phím.

Ở cả hai camera, kiểm lúc nút E hoặc Ghé vừa xuất hiện gần bà, thợ và bác. Ghi rõ thấy người trong cảnh, khuất vai, sau tường hay ngoài khung. Chân dung không thay bằng chứng thấy người trong cảnh. Kiểm chỉ hướng trên nút, khấc trắng, kim vàng, phím HUD, đổi góc và khung thoại. Ghi vị trí nếu nói xuyên tường, che người hoặc mất nút.

## Đo riêng sau khi chơi

Mở chuyến mới, bấm P, xác nhận ĐO RIÊNG. Dùng dãy số trên bàn phím, không tự đi đến điểm gần đúng. Chụp số đo trước khi di chuyển.

| Mốc | Bằng chứng cần bổ sung |
| --- | --- |
| J, V, V, K, V, V tại ba nút đầu | Bạch Đằng lần lượt giao Châu Thượng Văn, Lê Lợi, Hoàng Văn Thụ. J nhìn đông 90°. Tại K, X7,50 / −15,20 / −33,00 cùng Z0,60. Chụp ngay khi đặt K, lúc đổi V và sau khi trở về góc 3. Đọc riêng nhân vật, camera và phím. Cả ba phải cùng 0°, không nhảy 299°. Kiểm sát lan can, chân, biển, Hết tuyến và HUD. |
| 3 rồi 4 | X32,88 Z8,28 và X32,95 Z1,55. Chụp cả dòng Camera và Phím 258° trước khi đi. Thử A/D dọc chậu và S/W qua cầu nhỏ, đổi V. |
| 1 rồi 2 | Đúng X21,37 Z14,72 và X21,22 Z14,59. Nhân vật 303°, phím và camera 33°. Chỉ A 5 + 5 ở từng mốc. Ảnh 0/5/10. Sau 10 A phải vào làn sàn X ≥ 19,64 và Y0,19. Y0,14 là độ cao trung gian trên dốc, không bắt buộc dừng tại đó. |
| 5 | Bắt đầu X14,25 Z7,21, phím 33°. Chụp trước/sau 30 nhịp S+D sát tường. Ghi nếu chỉ bấm tuần tự được. |

Lưu biên bản bổ sung và brief theo mã mới ở docs/qa trên GitHub. Ghi mã ảnh, X/Z/Y, hướng, thao tác, kết quả và điều chưa thử ngay sau từng nhánh. Nếu lưu được ảnh, đính kèm ảnh chỉ chứa game. Nếu mất bằng chứng, ghi rõ. Tách cảm ứng, giữ phím thật, thiết bị thật, offline và âm thanh khỏi mô phỏng. Báo anh điểm chưa thống nhất, không tự chốt 2A hay mở 2B.
