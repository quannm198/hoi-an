# Brief cho Codex — sau QA Phase 2A hoian-aad2ac7e3e3248b0 (2026-12-30)

Biên bản: `docs/qa/qa-hoian-aad2ac7e3e3248b0.md`

## Kết quả

5 lượt tự nhiên + đo riêng Phần B, hash xác nhận từng chuyến, 0 tải lại/0 "Về đường đi" trong 5 lượt. Lượt 2–5 PASS; lượt 1 việc khép nhưng tái ngộ thợ FAIL. i107/i169/i219 PASS, i208 không tái hiện rõ (waypoint, không kết luận sai phím). Đo riêng: hai mốc 303° chỉ A 2×5 đều lên sàn cầu Y0.14–0.19; 258° hàng chậu/cầu nhỏ hai chiều sai lệch nhỏ; S+D 30 nhịp sát tường trượt không kẹt; bảng 9×4 biển không cắt chữ 36 ô, đông 90° camera thực 90°.

## Việc cần sửa / bất đồng báo chủ dự án

1. Thợ tái ngộ: sau giao chè hỏi lại ngay không E/ghé (i62–i63), tái ngộ sát thợ X5.37 Z15.66 không E/ghé (i88) — thiếu nhất quán trí nhớ so với bà/bác.
2. HUD chính sau cầu nhảy "Về bến gặp bác", bà chỉ là "Ghé bà" phụ khi gần — người chơi tự nhiên dễ bỏ qua việc chè.
3. Vạch trắng không phải chỉ dẫn riêng theo hướng nhân vật; thực tế ô lát sáng theo hướng phố. Cần chủ dự án xác nhận ý định thiết kế.
4. NPC không thấy/bị che khi E hiện, E/ghé bà hiện sau tường; nút Ghé thay mắt, giảm cảm giác người quen.
5. Camera tự xoay trong đo riêng B2 (33°→352°) và B5 (94°→33°) dù Phím giữ nguyên; góc 1 kín tường ở hàng chậu/cầu nhỏ; kim vàng nhỏ dễ lẫn đèn/cây/mái, đôi lúc bị che.
6. Biển "Hết tuyến" ở Bạch Đằng × Hoàng Văn Thụ lệch HUD tên phố; biển Chùa Cầu cắt trên/che cột một số góc.
7. HUD waypoint S+A (i149) trông ngược bến nếu không biết waypoint — cân nhắc làm rõ đích trung gian.

## Lượt QA sau

Kiểm tái ngộ thợ sau giao, HUD tuyến sau cầu, vạch trắng theo quyết định chủ dự án, NPC hiện trong khung khi E, camera không tự xoay ngoài ngoại lệ đã chốt. Giữ hồi quy 5 lượt + đo riêng. Giữ phím thật/chạm thật/mobile/offline/âm thanh vẫn not_tested tách riêng.

Không tự chốt Phase 2A; báo bất đồng cho chủ dự án.
