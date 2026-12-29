# Brief cho Codex — sau QA hoian-989de04098386616 (2026-12-29)

Biên bản: `docs/qa/qa-hoian-989de04098386616.md`

## Kết quả

Nhóm A PASS toàn bộ trong một lượt liên tục 0 tải lại, 0 "Về đường đi":
- Thoại bác lái đò E 3/3 + đóng.
- Bảng 9×4 đủ: 9 giao lộ × hai hướng tiếp cận × góc 1/góc 3, HUD + biển hai tên đọc rõ, không cắt/che/ngược/thiếu chữ.
- Điểm lỗi cũ i55/i81/bổ sung i11 không tái hiện ở tọa độ sát; biển/HUD xuất hiện và biến mất cùng lúc theo vùng ±3 X, ±2.5 Z; ngoài vùng HUD một tên, không biển.
- "Hết tuyến" không lặp; nhìn đông đúng camera 90° tại biển Lê Lợi và Hoàng Văn Thụ.
- Cổng đông PASS cả mốc chuẩn (bắt đầu thực tế X21.29 Z14.66) và mốc lệch (X21.24 Z14.72): chỉ A 2×5, Phím 33°, người 303°, lên deck Y0.19 sau 10A ở cả hai.
- Mốc Chùa Cầu một lần; Minh Khai → hàng chậu → cầu nhỏ góc 3 Phím 258° hai chiều đầu/chân rõ; về bến hiện E.

Theo cổng thoát Phase 1 A/B đã chốt 28/12, không còn lỗi nhóm A chặn Phase 1 trong phạm vi đã kiểm. Việc chốt Phase 1 hoàn thành và mở Phase 2 (NPC/quest nhỏ tại các điểm neo Phase 1) là quyết định của chủ dự án — brief này không tự tuyên bố qua phase.

## Việc còn lại / lưu ý

1. Not_tested, cần chủ dự án chọn cách đóng: giữ phím thật (chủ dự án tự giữ phím tại mốc kèm ảnh trước/sau, hoặc Codex thêm QA key-log ghi tổ hợp phím + tọa độ + hướng theo thời gian). Burst tuần tự không thay thế được.
2. Nhạc/âm thanh chưa kiểm — Phase 3 chỉ bắt đầu sau khi Phase 2 hoàn thành, theo quyết định 24/12; demo cần chủ dự án nghe duyệt, giọng bác lái đò là quyết định riêng.
3. Nhóm B backlog Phase 4: góc 1 camera sát/đi vào tường ở một số vị trí (i69, i74, i87); vị trí biển trong khung thay đổi theo góc camera; các mục trang trí cũ trong cổng A/B.
4. Tọa độ tuyệt đối X5.60 và điểm lỗi cũ đúng nguyên văn chưa đạt trong lượt này (chỉ điểm sát) — nếu Codex muốn đóng tuyệt đối, lượt QA sau căn đúng các tọa độ đó.

## Đề xuất bước tiếp (chờ chủ dự án chốt)

- Chốt Phase 1 theo cổng A/B, chuyển Phase 2 NPC/quest nhỏ tại điểm neo đã có trên lưới phố tới Hoàng Văn Thụ (Lê Lợi vẫn chỉ là đường cắt đơn giản, không decor/NPC trừ khi chủ dự án đổi quyết định 27/12).
- QA lượt sau kiểm theo nội dung Phase 2 được bàn giao, vẫn tab localhost mới, xác nhận hash, một lượt liên tục.
