# Brief cho Codex — sau QA Phase 2A hoian-d26d1eed1f1644ac (2026-12-30)

Biên bản: `docs/qa/qa-hoian-d26d1eed1f1644ac.md`

## Yêu cầu thiết kế của chủ dự án (30/12 17:20, tách khỏi lỗi QA)

**Mũi tên định hướng dạng 3D, xoay trên đầu nhân vật theo hướng nhân vật nhìn.** Đây là yêu cầu sửa của chủ dự án cho vòng sau, không phải kết luận QA.

## Kết quả QA

5 lượt độc lập, mỗi lượt 0 tải lại, 0 "Về đường đi", hash xác nhận từng lượt. Logic việc chè phần lớn khép được: lượt 1 trọn vòng PASS phần việc, lượt 3 PASS, lượt 4 khép việc, lượt 2/5 bỏ qua/nhận lại và nghe lại bác đạt. Dẫn đường mũi tên/HUD FAIL rõ; nhận diện bác FAIL ở lượt 2 và 5.

## Việc cần sửa

1. Mũi tên: hiện thường tách khỏi đầu, bay trên mái/trời, bị mái/biển/tường che, có lúc chỉ ngược mục tiêu, góc 1 bay trên trời hoặc không thấy. Sửa theo yêu cầu 3D trên đầu xoay theo hướng nhân vật nhìn ở trên; kiểm lại không che mái/biển/tên phố, tới đích E thay mũi tên, E của NPC không phải mục tiêu không hiện cùng mũi tên gây nhầm.
2. HUD phím ngược hướng thật ở nhiều điểm: quay đầu trước Minh Khai HUD vẫn chỉ qua cầu ngược hướng (i169), mang tin HUD S+A đông trong khi bác tây-nam (i208), HUD bước biến mất sau thoại bác lượt 2 (i107) và hiện lại sau khép việc (i219).
3. Nhận diện bác: lượt 2 về bến sau khi tới cầu và lượt 5 về bến sớm đang mang chè, bác lặp nguyên thoại đầu 3 trang, không nhận ra đã nghe/đang mang chè. Bà tái ngộ sau giao chè chỉ nói chung, không nhắc việc đã xong (i75).
4. Dấu hiệu NPC: người tím cầm bát/người cầm đèn đỏ lặp ở nhiều phố, quầy bát/đôi đèn đỏ không duy nhất; prompt E hiện từ xa và cho NPC không phải mục tiêu.
5. Kẹt tường/camera che: X14.25 Z7.21 kẹt 30 phím sau S+D (i154), camera che tái hiện nhiều điểm ghi trong biên bản; ngõ X15.65 và X9.9 Z19 thông, i229/i268 đối chiếu đạt như biên bản.

## Lượt QA sau

Chạy lại 5 lượt độc lập, tự tìm NPC bằng lời thoại/dấu hiệu/mũi tên 3D trước khi tra tọa độ; kiểm nhận diện bác lượt 2/5, bà tái ngộ, HUD không ngược, mũi tên không che mái/biển. Giữ Phase 1 còn thiếu: bảng biển/HUD 9×4 giao lộ đúng nghĩa, đông 90° Lê Lợi/Hoàng Văn Thụ, hai mốc cổng đông 303° chỉ A 2×5 đúng tọa độ + sai số, 258° chính xác — vòng này not_tested các mục đó. Giữ phím thật/chạm thiết bị thật/âm thanh/mobile/offline vẫn not_tested tách riêng.

Không tự chốt phase; báo bất đồng cho chủ dự án.
