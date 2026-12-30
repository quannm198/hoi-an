# QA độc lập Phase 2A — hoian-d26d1eed1f1644ac

- Ngày chạy: 2026-12-30, 17:18–18:07 (Asia/Ho_Chi_Minh)
- Môi trường: tab localhost do chủ dự án chia sẻ, màn hình bắt đầu đúng hash `hoian-d26d1eed1f1644ac` (i1), xác nhận lại từng lượt (i85/i114/i148/i179). Commit d24922e không thấy trên UI.
- 5 lượt độc lập, mỗi lượt 0 tải lại, 0 "Về đường đi"; giữa lượt ? → Bắt đầu chuyến mới → Bắt đầu lại → Bắt đầu chuyến đi.
- Tự tìm NPC bằng lời thoại, dấu hiệu và mũi tên trước khi tra tọa độ. Phím tuần tự/burst; giữ phím thật, chạm thiết bị thật, kéo cảnh = not_tested.

## Kết luận chung

Logic việc chè phần lớn khép được, nhưng **dẫn đường bằng mũi tên/HUD FAIL rõ**: mũi tên thường tách khỏi đầu, bay trên mái/trời, bị mái/biển/tường che, có lúc chỉ ngược mục tiêu; HUD phím có lúc ngược hướng thật. Dấu hiệu quầy bát/đôi đèn đỏ không duy nhất vì người tím cầm bát và người cầm đèn đỏ lặp lại ở nhiều phố. E thay mũi tên khi tới đúng NPC mục tiêu, nhưng E của NPC không phải mục tiêu vẫn hiện cùng mũi tên gây nhầm.

Yêu cầu thiết kế của chủ dự án ghi nhận 30/12 17:20, đưa vào brief: **mũi tên định hướng dạng 3D, xoay trên đầu nhân vật theo hướng nhân vật nhìn** — tách khỏi lỗi, không phải kết luận QA.

## Năm lượt

### Lượt 1 — Việc PASS, dẫn đường FAIL
Bác 3 trang i10–i12; mốc Chùa Cầu một lần i35 X31.46 Z17.00 Y0.19; Minh Khai/hàng chậu/cầu nhỏ i37–i44; tự tìm bà từ Bạch Đằng Z1.30–2.28 i42–i50 được nhờ quầy bát/đèn đỏ khi đã gần, trước đó nhầm người tím phía đông, mũi tên tách/che mái i43–i49. Bà nói rõ người nhận và ngã tư Trần Phú × Châu Thượng Văn trước lựa chọn i51; E liên tiếp không tự xác nhận i52; Tab/Shift+Tab/Enter nhận i53–i54; hỏi lại i58, Esc i59; mang chè ẩn đường chính, Xem đường chính/Xem lời nhờ đúng i55–i57. Tới thợ i60–i66, thợ nhận chè, tự kể, nhắn lại i67–i68; đóng ×/hỏi lại i69–i70. Nhắn bác i78–i79. Tái ngộ: bác nhận ra không lặp i80, thợ không lặp giao i70, bà chỉ nói chung không nhắc chè đã giao i75 — nhận ra khi quay lại: bác/thợ có, bà yếu/không.

### Lượt 2 — FAIL nhận diện bác; bỏ qua/nhận lại PASS
Bác chào như mới i89 (lượt mới xóa trí nhớ), mốc cầu i99 X21.50 Z17.00, bỏ qua bà về bến E vẫn hiện i105 X2.30 Z0.80 không nhắc nợ, nhưng bác lặp nguyên thoại đầu 3 trang i106 thay vì nhận ra đã nghe/đã tới cầu; HUD bước biến mất i107. Quay lại bà vẫn nhờ việc i110, nhận được i111.

### Lượt 3 — PASS
Bà trước cầu chỉ chào i116 X8.80 Z2.40, chạm mô phỏng prompt được; thợ trước cầu chỉ chào i121 X9.72 Z17.97; đi ngang không tính gặp thêm. Sau cầu bà nhớ "cháu lúc nãy" i139, từ chối Tab+Enter đóng thoại i140, nhận lại i141, giao thợ, thợ nhớ "cháu quay lại" i145. Nhớ riêng từng người đạt.

### Lượt 4 — Việc khép PASS; dẫn đường/quay đầu FAIL
Đi tắt ngõ X15.65 Z5.07 i150 lên Z13.24 i151 rồi Trần Phú Z19.02 i152 không khóa. Kẹt tường/camera che nặng i154–i155 X14.25 Z7.21, nhân vật 123° camera 33° Phím 33°, sau burst S+D 30 phím không đổi vị trí, A thoát được. Nghe bác, mốc cầu i165, quay đầu trước Minh Khai: HUD vẫn "Qua cầu sang Minh Khai S+A" chỉ ngược cầu khi đã cạnh bà i169 X5.02 Z2.18, mũi tên trên mái hiên. Không tự đánh dấu đã sang Minh Khai; vẫn nhận chè i170, giao thợ, mang tin HUD S+D i174 không chỉ ngược cầu, nhắn bác khép i175–i176. HUD bước sau khép việc hiện lại khi đi đông i219.

### Lượt 5 — FAIL nhận diện bác khi về sớm; còn lại PASS
Thợ trước bà chỉ chào, chưa giao được i198 X10.00 Z19.47. Nhận chè về bến sớm i201, đổi góc 1 i202 mũi tên bay trên trời chỉ trái, HUD A, tầm thoáng nhưng không thấy bác; bác lặp thoại đầu i203, không nhận ra đang mang chè. Góc 3 bước mang chè giữ đúng i204, giao thợ, mang tin có lúc HUD S+A đông trong khi bác tây-nam i208, mũi tên chỉ trái đúng hơn HUD. Nghe lại bác khi mang tin: E liên tiếp không tự xác nhận, Tab chọn nghe lại 3 trang i212–i213, nhắn khép i214–i215.

## Đối chiếu tọa độ sau tự tìm

- Gần i229 cũ: thợ gọi được X9.74 Z18.64 i66 và X9.60 Z18.83 i144; X10.00 Z16.57 i194 chưa prompt, về ngã tư mới có E.
- Gần i268 cũ: X10.00 Z19.47 i197 prompt thợ hiện, HUD chính vẫn về bác; không thoại nói từ xa trước E.
- Lạc gần i272: X17.96 Z19.02 i152, quay về theo HUD được, sau kẹt tường X14.25 Z7.21 i154.
- Ngõ X15.65 thông bắc i150–i151; ngõ X9.9 Z19 tới X10.00 Z19.47 i197 không khóa.
- Camera bị che tái hiện: i62 X10.17 Z16.51, i72 X9.26 Z12.77, i117 X10.03 Z14.00, i134 X36.02 Z15.09, i142 X10.01 Z12.86, i154/i167 X14.25 Z7.21, i192–i194, i207; thường nhân vật 303°/123°, camera 33° hoặc 74°/95°, Phím 33°, sau burst sát tường/mái. Mũi tên che mái/biển/tên phố i13/i19/i26/i34/i46–i49/i63–i65/i132/i221–i223.

## Kiểm kèm

E liên tiếp không tự xác nhận tại bà i52 và bác mang tin i212; chỉ thấy tối đa 2 lựa chọn, "ba lựa chọn" not_tested. Tab/Enter đạt. Đóng × i68, Esc i59/i70, hỏi lại đạt. Mang chè ẩn hướng chính, xem lại/quay về lời nhờ đạt i55–i57. Mỗi hành động chính một lần; lượt mới xóa trí nhớ NPC i89. Không trắc nghiệm/mũi tên phụ; một mũi tên vàng nhưng hay tách/che/sai hướng. Mở/đóng thoại góc 1 i82 và góc 3 đạt; góc 1 thoáng i217, góc 3 đủ đầu chân i216, góc 1 mũi tên bay trên trời i202, có lúc không thấy i81.

## Giữ Phase 1

- Hàng chậu/cầu nhỏ thấy trọn cầu sau vài bước không xoay i25–i28, i101/i126/i189; mái hé khi sát nhà i26; hai chiều đã đi nhưng hướng 258° chính xác not_tested.
- Mốc cầu một lần sau nghe bác mỗi lượt, không kích lại khi quay đầu lượt 4.
- Biển phố đọc được ở các điểm đã đi: Bạch Đằng, Châu Thượng Văn, Nguyễn Thái Học, Trần Phú, Minh Khai, Chùa Cầu; mũi tên che biển Chùa i221–i223.
- Bảng biển/HUD 9 nút × 2 hướng × 2 góc: **not_tested đúng nghĩa bảng giao lộ** — lượt này chỉ ghi được trạng thái nút UI, không lập bảng 9×4 giao lộ, không suy đoán.
- Đông 90° biển Lê Lợi/Hoàng Văn Thụ: not_tested. Hai mốc cổng đông 303° chỉ A 2×5 đúng tọa độ + sai số: not_tested (không đặt được đúng điểm bằng phím tuần tự; gần cổng X20.35 Z14.71 i221, A trượt tây do lan can i222, vào cầu lại i223).

## Phản biện độ tự nhiên / cảm giác người quen

Bà/thợ nhớ riêng khi gặp trước cầu là điểm tốt nhất. Ngược lại bác quên/lặp intro ở lượt 2 và 5, bà không cảm ơn sau giao chè, người dân thường trùng mẫu bà/thợ, prompt E hiện từ xa và cho NPC không phải mục tiêu, mũi tên bay trên mái/trời phá cảm giác được dẫn đường bởi người quen. Thoại thợ tự kể giúp hiểu việc, nhưng người chơi vẫn phải đoán vì sao ghé thợ cho tới khi giao xong.

## Nhóm B — Phase 4 riêng

Mũi tên tách/che/sai hướng, HUD phím ngược, camera tường che/kẹt X14.25 Z7.21, mẫu NPC lặp, prompt E quá xa, HUD bước hiện lại sau khép việc. Lỗi trình bày/dẫn đường, tách khỏi logic việc Phase 2A.

## Not_tested tách khỏi lỗi

Giữ phím thật, chạm thiết bị thật, kéo cảnh, âm thanh, E tại đúng ba lựa chọn, bảng 9×4 giao lộ, đông 90°, A 2×5 đúng hai mốc cổng đông, hàng chậu/cầu nhỏ đúng 258°, commit UI, mobile/offline.
