# Cổng thoát Phase 1 — tách lỗi chặn chơi khỏi backlog đồ họa Phase 4
Chuẩn bị 28/12/2026, sau QA hoian-c5f315a8503acaa5. **Chủ dự án chốt cổng A/B ngày 28/12/2026 16:36 VN.**

## Vì sao cần chốt
Roadmap anh chốt 24/12: Phase 1 mở bản đồ tới Hoàng Văn Thụ → Phase 2 NPC/quest nhỏ → Phase 3 âm thanh → Phase 4 đồ họa.
Nhưng verdict các bản gần nhất đều ghi FAIL đồ họa (cửa phẳng, texture gân ván, móng hở, lá cọ faceted, vệt gỗ mặt đường). Nếu các mục Phase 4 này chặn luôn Phase 1, Phase 1 sẽ không bao giờ "đạt sạch" dù bản đồ đã mở xong, và vòng sửa sẽ dồn vào trang trí trước NPC/quest.

## Cổng đã chốt: hai danh sách

### A. Chặn Phase 1 (phải PASS mới sang Phase 2)
- Đi liền mạch 0 reload / 0 "Về đường đi": xuất phát → bác lái đò E đủ 3 trang + E đóng → Chùa Cầu báo đúng một lần → Minh Khai qua cầu nhỏ về bến hiện "Trò chuyện · E".
- Đủ 9 giao lộ Trần Phú / Nguyễn Thái Học / Bạch Đằng × Châu Thượng Văn / Lê Lợi / Hoàng Văn Thụ, có ảnh HUD + biển + tọa độ.
- Biển cuối Hoàng Văn Thụ đọc rõ khi nhìn đông 90°; biển Lê Lợi không bị che.
- HUD không lật giai đoạn theo vùng; gợi ý hướng không ngược.
- Không kẹt vật lý trên tuyến chính, gồm cổng đông X21.40 Z14.78 lên được sàn Y0.19 hướng 303°.
- Che khuất làm mất nhân vật/chân trên tuyến chính (góc 3 hàng chậu, cầu nhỏ, lan can cắt chân) — đây là lỗi chơi được, không phải trang trí.
- Camera không tự swing mạnh khi chuyển đoạn trên tuyến chính.

### B. Backlog Phase 4 (ghi nhận, không chặn Phase 1)
- Cửa nan lặp, ít kính/tay nắm, cửa tối phẳng.
- Texture gân ván / vệt gỗ mặt đường, tường trống thiếu móng, móng hở.
- Lá cọ phẳng faceted; sàn cầu nhỏ không thấy chân/dầm dưới sàn (phần nhìn).
- Que gỗ nổi/kênh sàn nếu không cản di chuyển.

## Trạng thái theo cổng này, bản c5f315a8 (QA 28/12 11:39–12:02)
- Đã đạt phần lớn A: thoại E, 9 giao lộ, mốc một lần, về bến hiện E, biển cuối đọc rõ.
- Còn chặn A: cổng đông đúng tọa độ kẹt (X21.40 Z14.59, A trượt dọc lan can Y0.00, chưa lên Y0.19); biển Lê Lợi nhìn đông bị che; biển "Hết tuyến" lặp; gợi ý hướng có lúc ngược; camera góc 3 swing khi chuyển đoạn; che chân ở hàng chậu/cầu nhỏ.
- Nhóm B vẫn FAIL như cũ nhưng theo đề xuất này không còn chặn việc sang Phase 2 một khi A sạch.

## Áp dụng
Từ vòng QA tới, Phase 1 chỉ bị chặn bởi nhóm A. Nhóm B ghi vào backlog Phase 4, không chặn việc sang Phase 2 khi nhóm A sạch.
