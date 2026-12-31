# QA độc lập Phase 2A — hoian-ed74f9e7805a093a

- Lượt 1–4: chạy đêm 30/12/2026, mã đúng mọi lượt, hoàn thành; lượt 5 bị gián đoạn khi trình duyệt/tab mất tại bà X11.88 Z−0.29. Chi tiết từng ảnh của lượt 1–4 không còn trong tay khi viết biên bản này — ghi rõ giới hạn, không suy đoán PASS/FAIL chi tiết cho lượt 1–4 ngoài việc hoàn thành.
- Lượt 5 chạy lại + Phần B đo riêng: 31/12/2026 03:19–03:45 (Asia/Ho_Chi_Minh), tab chia sẻ lại, màn đầu đúng nguyên văn `hoian-ed74f9e7805a093a` i6 (tab ban đầu giữa game, về màn đầu bằng ? → Bắt đầu chuyến mới, không tải lại). Commit b952d80 không thấy trên UI.
- Phím tuần tự mô phỏng; giữ phím thật/chạm thật/mobile/offline/âm thanh not_tested.

## Lượt 5 — PASS vòng nhiệm vụ

0 tải lại, 0 "Về đường đi", không P.
- Bà trước bác chỉ chào i16 X6.98 Z1.04; thợ trước khi giao chỉ chào i38 X7.09 Z17.23, Tab/Enter đóng i39–i40, chân dung khớp NPC thật.
- Bác đủ 3/3 i50–i52; Esc đóng i53 không xác nhận nhiệm vụ, mở lại E/E/Enter "Đã hiểu" i55 mới sang mục tiêu Chùa Cầu.
- Qua cầu i65–i69, Minh Khai, hàng chậu, cầu nhỏ, Bạch Đằng. Nhận chè i79–i82 X8.06 Z3.90, bà nhận ra "cháu lúc nãy".
- Về bến sớm mang chè: góc 1 i85, góc 3 i86 X3.99 Z0.38; bác nhận ra bát chè i88 X2.96 Z−0.29.
- Giao thợ i95–i97 X9.06 Z16.03; đóng i98 rồi E hỏi lại ngay tại chỗ i99 cùng tọa độ, thợ nhắc lại tin đèn đã sửa — i62–63 của bản trước không tái hiện ở điểm này, trí nhớ và nút đều đạt.
- Theo HUD về nhắn bác, nghe lại chỉ dẫn i109–i110, nhắn i111–i112, đóng i113 "Dạo phố tự do".
- Kiểm phụ PASS: khấc trắng vành la bàn + kim vàng rõ (i44 phóng to, i78/i85/i90/i101/i132/i160/i206); chân dung khớp NPC thật; tường che không giấu nhân vật/la bàn; mốc Bạch Đằng; mái hé góc 1 i222, trọn cầu góc 3; E nhanh, Tab/Enter, Esc, × đạt.
- Ngõ trước/sau bấm: Châu Thượng Văn i103 X7.90 Z2.67 → i104 X7.59 Z2.47; Nguyễn Thái Học sát tường i123 X15.46 Z5.31 → i124 X15.19 Z5.36. Mã i149/i208 phiên trước không có trong tab nên đo lại hai ngõ, không khẳng định trùng vị trí cũ.

## Phần B đo riêng

Chuyến mới mã đúng i116, P thấy ĐO RIÊNG i118.
- Mục 1: mốc 0 i129 X21.38 Z14.64 Y0.00 303°/33°/33°; A5 i130 X19.25 Z16.17 Y0.10; A10 i131 X22.43 Z17.37 Y0.19. PASS sàn cầu.
- Mục 2: mốc 0 i140 X21.37 Z14.46 Y0.00 (lệch đích +0.15/−0.13); A5 i141 X19.10 Z15.72 Y0.06; A10 i142 X22.11 Z17.17 Y0.19. Sàn X≥19.64 Y0.19 PASS; không đáp đúng Y0.14 ở mốc 0/5/10 nên Y0.14 PARTIAL, không FAIL sàn.
- Mục 3/4 PARTIAL readout 258°: readout không hiện 258°; di chuyển chéo xấp xỉ hướng 258° i231→i232; A/D hàng chậu đầu/chân không xuyên chậu; S/W cầu nhỏ i220–i221; góc 3 lùi, góc 1 thềm/cửa/phố i222.
- Mục 5 PASS: S+D 30 nhịp sát tường Phím 33°, i223 X19.15 Z4.89 → i225 X17.04 Z−0.42, đầu/chân rõ không xuyên tường.
- Mục 9 PASS đủ 36 ô, 9 giao lộ × J V V K V V, biển/HUD mọi ô i162–i215; J đông 90° góc 3; K camera 299° giao lộ 1–3, 0° giao lộ 4–9; đầu tuyến tây giao lộ 3/6/9 nhìn đông vào cổng đóng/biển Hết tuyến.

## Kết luận và bất đồng

Lượt 5 PASS; Phần B mục 1/2/5/9 PASS, mục 3/4 PARTIAL readout 258°, Y0.14 PARTIAL do không đáp mốc. Lượt 1–4 hoàn thành nhưng chi tiết ảnh không còn trong tay — giới hạn bằng chứng ghi rõ. Không tự chốt 2A, không mở 2B.

## Not_tested tách riêng

Giữ phím thật, chạm thật/mobile, offline, âm thanh, commit UI; chi tiết lượt 1–4 ngoài hoàn thành.
