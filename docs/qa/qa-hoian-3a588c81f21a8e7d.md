# QA độc lập Phase 1 · hoian-3a588c81f21a8e7d · 28/12/2026

- **Bề mặt kiểm:** tab Chrome localhost `http://localhost:4193/?qa=1` do anh đính kèm sáng 28/12; không dùng GitHub Pages.
- **Thời gian:** 08:46–09:03 giờ Việt Nam.
- **Reload:** 0. **“Về đường đi”:** 0 lần.
- **Mã build:** PASS, màn đầu hiển thị `hoian-3a588c81f21a8e7d` (i1) trước khi chơi. Commit ngắn `4b26a38` không thấy trên UI — not_tested.
- **Điểm bắt đầu:** X21.00 Z2.00 Y0.00, nhân vật/camera 33° (i2).
- **Burst phím mô phỏng:** 5 lần W, X21.00 Z2.00 → X19.80 Z3.84, khoảng 2,20 đơn vị, ~0,44 đơn vị/lần. Đây không phải giữ phím vật lý thật.
- Góc camera mặc định đầu lượt là góc 2; sau khi bấm V ở cổng đông là góc 1 rồi góc 3. Y=0.00 trừ sàn cầu Y0.19.

## Verdict

- **Chức năng: CHƯA ĐẠT Phase 1 mở tới Hoàng Văn Thụ qua Lê Lợi.** Đi được vòng chính, thoại E đủ 3 trang, qua Chùa Cầu/Minh Khai/hàng chậu/cầu nhỏ và về bến hiện “Trò chuyện · E”, nhưng HUD lật giai đoạn, nhãn vùng sai nhiều nơi, mũi tên khó suy hướng, cổng đông kẹt/mép đá. Biên đông Hoàng Văn Thụ: not_tested (xem đính chính dưới — lượt này không có ảnh tọa độ X âm).
- **Đồ họa: PASS nhận diện Hội An, FAIL sạch che khuất/chân.** Nhà vàng, mái ngói, đèn lồng, hàng chậu, sông/kênh, thuyền, Chùa Cầu, biển đường đều nhận diện được; nước gợn/phản chiếu; vật lớn liên tục. Còn cửa/cửa sổ tối phẳng, texture ván gỗ, móng/dốc lơ, lan can/lá cọ/cột biển che chân, chân nhập một cột ở góc 3 nhìn ngang.

## Checklist

1. **HUD trước thoại — FAIL.** Từ xuất phát HUD “Gặp bác lái đò ở bến sông” đúng nhiệm vụ và không lật sang Châu Thượng Văn khi qua Nguyễn Thái Học/Bờ kênh/Bến sông/Bạch Đằng (i5 X17.14 Z7.22, i15 X18.37 Z-0.25, i16 X14.09 Z-0.45), nhưng mũi tên đổi khó suy: đi theo mũi tên đâm tường nhà i7 X11.87 Z11.24, A vào trụ/kênh i12 X21.09 Z4.40 bị chặn. Qua Chùa Cầu trước thoại: not_tested (không thử để không phá lượt). HUD giai đoạn còn lật ngược ở i51 X5.11 Z3.85, i61 X19.60 Z13.83, i65 X17.44 Z14.94.
2. **Bác lái đò — PASS.** Nút “Trò chuyện · E” tại X0.81 Z-0.44 (i22); E mở 1/3 (i23), E→2/3 (i24), E→3/3 (i25), E đóng (i26); không dùng Enter.
3. **9 giao lộ — PASS đi qua được, FAIL nhãn/dấu hiệu.** Lê Lợi đúng dạng đường cắt đơn giản: giao lộ + biển + đoạn ngắn nối ba trục, chưa trang trí/NPC (i41/i44/i52). Biên đông Hoàng Văn Thụ: not_tested. Ảnh i73 X+39.23 Z16.78 thuộc bờ tây Nguyễn Thị Minh Khai theo đối chiếu mã nguồn của Codex, không phải biên đông; tường/móng tại i73 chỉ còn là quan sát bờ tây.
4. **Camera góc 3 gần X9.66 Z4.38 hướng 33° — PASS.** i90 X10.03 Z3.84, nhân vật/camera 33°/33°, góc 3: nhân vật và hai chân rõ, tách nhau, không biến mất sau tường. Ngay trước đó i89 X10.34 Z3.84 cột biển/đèn che đầu và chân nhập.
5. **Chân/vật che mốc c52962cf — FAIL một phần.** Gần X34.59/Z14.76 chân rõ (i75/i77); gần X32.94/Z9.58 lá/chậu cọ che thân, chân nhập một cột (i78) FAIL; gần X33.00/Z4.59 lá cọ che vai, chân nhập cột (i79) FAIL; X38.03/Z15.08 hai chân rõ tách PASS (i74); X36.06/Z16.35 chân rõ PASS (i73/i75); đầu bắc hàng chậu chân nhập cột, lan can/đèn gần chân FAIL (i80); lan can dọc bến cắt chân i21/i29/i54 FAIL; cầu nhỏ i82 lan can cắt chân; tường Bạch Đằng i88 chân nhập cột.
6. **Bậc/móng/biển/ngõ/texture/cửa — FAIL một phần.** Bậc thềm gần X14.26/Z4.92 không che bàn chân PASS nhưng chân nhập cột (i85). Móng nhà đầu tây Chùa Cầu còn khoảng hở/lơ trên mặt nước, trụ cổng hở đáy FAIL (i82/i83). Biển đường đọc được khi gần PASS, nhưng nhãn vùng HUD sai. Châu Thượng Văn đi được; ngõ Lê Lợi: not_tested — i86/i87 không ghi tọa độ trong biên bản, không có bằng chứng tại X−15.2. Texture Châu Thượng Văn còn giống ván gỗ sàn cầu FAIL (i44/i50). Cửa/cửa sổ tối phẳng khắp nơi FAIL.
7. **Cổng đông X21.39/Z14.87 — FAIL.** i58 X21.40 Z14.78, nhân vật 303°, camera 33°: biển Chùa Cầu rõ nhưng chân đứng mép đá trên kênh, một chân chờm mép; vào cầu bị trượt dọc bờ/lan can i61 X19.60 Z13.83, phải vòng đầu bắc mới lên sàn i64; dốc ván lệch/lơ. Dấu hiệu dẫn vào chưa đủ rõ.
8. **Tuyến gốc — PASS một phần, FAIL HUD.** Hé mái Chùa Cầu góc 1 (i59) và góc 3 (i60) đều thấy mép/mặt dưới mái PASS. Mốc Chùa Cầu báo một lần i67 X21.50 Z17.00 Y0.19; xuống/leo lại không báo lại PASS. Nhãn Nguyễn Thị Minh Khai i72 X34.18 Z17.40 PASS. Hàng chậu, cầu nhỏ về bến, nút “Trò chuyện · E” hiện lại i92; mốc cuối X0.79 Z0.80 Y0.00, nhân vật 123°, camera 33°, góc 3.
9. **Đồ họa — PASS nhận diện, FAIL sạch lỗi.** Vật lớn liên tục, nước gợn/phản chiếu (i23/i55/i81). Clipping/che khuất còn: tường che nửa khung i49 X5.37 Z8.25, cột/lan can/lá cọ che i78/i82/i89, que gỗ lạ nổi trên kênh i55/i81, móng/dốc lơ i61/i73.

## Bảng 9 giao lộ (ảnh; X/Z; nhân vật/camera; nhãn HUD)

- Trần Phú × Châu Thượng Văn: i50 X5.37 Z4.90, 123°/56°, nhãn Châu Thượng Văn, biển Trần Phú rõ.
- Trần Phú × Lê Lợi: i52 X7.46 Z0.24, 213°/56°, nhãn sai Bạch Đằng·Châu Thượng Văn.
- Trần Phú × Hoàng Văn Thụ: i30 X9.22 Z-1.35, 213°/33°; i53 X10.74 Z-0.36, nhãn Bạch Đằng.
- Bạch Đằng × Châu Thượng Văn: i45 X9.85 Z8.98, 123°/74°, nhãn sai Nguyễn Thái Học·Châu Thượng Văn.
- Bạch Đằng × Lê Lợi: i17 X10.50 Z3.84, 33°/31°; i18 X6.86 Z1.47 nhãn Bạch Đằng·Châu Thượng Văn.
- Bạch Đằng × Hoàng Văn Thụ: i31 X15.63 Z-1.18, 213°/33°, biển Lê Lợi/Hoàng Văn Thụ/Châu Thượng Văn/Bạch Đằng.
- Nguyễn Thái Học × Châu Thượng Văn: i42 X15.04 Z11.76 đâm tường; i44 X12.53 Z9.33 biển Lê Lợi.
- Nguyễn Thái Học × Lê Lợi: i41 X17.66 Z8.37, biển Lê Lợi; i84 X18.27 Z6.57 bậc thềm.
- Nguyễn Thái Học × Hoàng Văn Thụ: i2 X21.00 Z2.00 xuất phát; i15 X18.37 Z-0.25 biển Hoàng Văn Thụ/Lê Lợi/Bạch Đằng rõ.

Lưu ý: nhãn vùng HUD sai ở nhiều điểm và toàn bộ tọa độ trong bảng đều X dương, không khớp lưới giao lộ phía đông X âm/Z2/10.5/17.5 theo đối chiếu của Codex; tên giao lộ trên chỉ là theo biển/đường đi được trong lượt, chưa xác nhận đủ 9 giao lộ phía đông.

## Regression so với c52962cf

- **Cải thiện:** điểm camera X9.66/Z4.38 góc 3 không còn biến mất, hai chân rõ (i90); X38.03/Z15.08 và X36.06/Z16.35 chân rõ; bậc thềm không che chân; mốc Chùa Cầu báo một lần; Lê Lợi đã có mặt dạng đường cắt đơn giản.
- **Còn tồn tại:** chân nhập cột ở X32.94/Z9.58, X33/Z4.59, đầu hàng chậu; lan can cắt chân; cổng đông mép đá/kẹt; texture ván gỗ; cửa tối phẳng; HUD lật/nhãn sai.

## not_tested và đối chiếu mục cũ

- Âm thanh: not_tested (chưa tới Phase 3).
- Commit `4b26a38` hiển thị UI: not_tested, không thấy trên màn đầu.
- Giữ phím vật lý thật/giữ đồng thời: not_tested, chỉ burst mô phỏng. Đường đóng mục còn chờ anh chọn: anh tự giữ phím tại điểm kiểm với ảnh/readout trước–sau, hoặc Codex thêm QA key-log ghi tổ hợp phím giữ cùng tọa độ/hướng theo thời gian.
- Mobile/offline/FPS/UniKey: not_tested.
- Qua Chùa Cầu trước thoại: not_tested trong lượt này.
- Camera góc 2: đã kiểm mặc định đầu lượt; góc 1 và 3 kiểm bằng V ở cổng đông.

## Đính chính đối chiếu Codex 28/12/2026

Codex đối chiếu mã nguồn (qua anh chuyển): trong mã nguồn đông là **−X**, Hoàng Văn Thụ tại **X−33**, biển cuối **X−35.55**, ba giao lộ tại **Z2/10.5/17.5**; ngõ Lê Lợi tại **X−15.2**. Kiểm lại biên bản này: **không có bất kỳ tọa độ X âm nào** trong toàn bộ bằng chứng, và i86/i87 không ghi tọa độ. Do đó:

- **Biên đông Hoàng Văn Thụ: not_tested**, rút kết luận FAIL trước đó. i73 X+39.23 Z16.78 là bờ tây Nguyễn Thị Minh Khai, không phải biên đông.
- **Ngõ Lê Lợi X−15.2: not_tested**, rút kết luận FAIL dấu hiệu trước đó.
- Bảng 9 giao lộ chưa xác nhận được phía đông vì thiếu bằng chứng X âm; chỉ ghi nhận đường/biển đi được trong lượt.
- Các FAIL còn lại (HUD/mũi tên/nhãn vùng, cổng đông mép đá/kẹt, chân nhập cột, lan can cắt chân, texture ván gỗ, cửa tối phẳng, móng hở) giữ nguyên vì có tọa độ/ảnh trong lượt.
- Chờ bản mới rồi QA lại biên đông X−33/biển cuối X−35.55 và ngõ Lê Lợi X−15.2 với ảnh tọa độ X âm.
