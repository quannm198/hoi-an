# Biên bản QA độc lập — hoian-c5f315a8503acaa5

- **Thời gian:** 11:39–12:02 +07, 28/12/2026, tab localhost Hội An `http://localhost:4193/?qa=1` anh chia sẻ.
- **Mã build:** màn đầu i1 khớp `hoian-c5f315a8503acaa5`; commit `b920d54` không thấy trên UI — not_tested.
- **Lượt chơi:** một lượt đi-về liên tục, **0 tải lại, 0 "Về đường đi"**, không preview thay thế, không test nhạc/âm thanh.
- **Điểm bắt đầu:** i2 X21.00 Z2.00 Y0.00, nhân vật 33°, camera 13°, góc 3.
- **Burst mô phỏng:** 10 lần W, X21.00 Z2.00 → i3 X18.77 Z5.42 Y0.00, nhân vật 33°, camera 25°, góc 3, ~0,41 đơn vị/lần. Không phải giữ phím vật lý thật.

## Kết luận

- **Chức năng: FAIL có điều kiện.** Lộ trình chính đi được: thoại bác lái đò, 9 giao lộ, cầu nhỏ sang Minh Khai, mốc Chùa Cầu một lần, về bến hiện prompt. Nhưng cổng đông đúng tọa độ kẹt lan can, cột biển/trụ gây kẹt, gợi ý hướng có lúc ngược, camera xuyên/che tường.
- **Đồ họa: FAIL.** Lá cọ phẳng faceted, sàn cầu nhỏ như tấm nổi không thấy chân cầu dưới sàn ở góc 3, cửa/biển lặp, tường trống, thiếu móng, vệt gỗ mặt đường còn, hé mái và camera clipping còn.

## Checklist

1. **Hàng chậu/cầu nhỏ góc 3 — FAIL đồ họa, PASS qua cầu.** i112 X25.01 Z1.48 Y0.00 nhân vật 258° camera 259° góc 3 qua cầu nhỏ, lan can che mép nước. i113 X30.14 Z2.58 nhân vật 348° camera 282°: sàn phẳng dài, hai chân thấy, chân cầu dưới sàn không thấy. i114 X32.16 Z4.38 camera 168°: camera tự giật/swing mạnh khi chuyển đoạn 259°→282°→168°→186° trong khi điều khiển vẫn 258°. Điểm gần nhất đi được tới i56 cũ: i116 **X33.00 Z9.37** Y0.00 nhân vật 348° camera 186° góc 3; i56 cũ X33.64 Z9.23 vẫn vượt mép đi bộ X33, chênh 0,64 theo X. i133 X32.81 Z8.93, i137 X28.00 Z2.11: lá cọ phẳng faceted, không thấy đất trong chậu, cột/lan can che, dưới sàn cầu nhỏ không thấy đỡ. i102 X20.81 Z7.59, i103 X21.10 Z7.12: trụ che khung, đầu bị cắt bởi camera gần.
2. **Cổng đông X21.40 Z14.78 — FAIL đúng tọa độ/Y.** Trước: i18 X21.40 Z14.59 Y0.00 nhân vật 303° camera 33° góc 3, một chân mép đá trên vòm, sát trụ/lan can. Sau các lần A: i19 X21.22 Z14.72, i24 X21.03 Z14.73, i27 X20.84 Z14.73, đều Y0.00 nhân vật 303° camera 33° góc 3; trượt dọc lan can, chân mép đá, không lên Y0.19 tại X21.40 Z14.78. Sàn Y0.19 chỉ đạt trong lòng cầu i127 X21.33 Z16.71, i128 X21.50 Z16.38; lan can bắc chặn, không tới Z14.78 từ sàn.
3. **HUD/phím i7 và bác lái đò — PASS thoại, FAIL che khuất HUD.** i79 X11.95 Z11.11 Y0.00 nhân vật 270° camera 90° góc 3 gần i7 X11.87 Z11.24: HUD đọc được nhưng nút trên phải che biển Châu Thượng Văn, trụ/bàn tiền cảnh che khung, không prompt phím tại điểm này. Prompt i48 X2.18 Z−0.14 Y0.00 nhân vật 93° camera 183° góc 3 hiện "Trò chuyện · E"; E i49 1/3, i50 2/3, i51 3/3, i52 E đóng prompt hiện lại; không Enter.
4. **9 giao lộ — PASS tới nơi, FAIL biển lặp/che** (bảng dưới). Biển Lê Lợi nhìn đông i73 X−15.60 Z17.70 Y0.00 nhân vật 270° camera 90° góc 3 bị che/không đọc được, tường trống chiếm phải khung — FAIL. Biển cuối nhìn đông 90° i63 X−32.82 Z1.75 nhân vật 3° camera 90° đọc rõ "Hoàng Văn Thụ · Hết tuyến" — PASS đọc, nhưng biển "Hết tuyến" lặp i60/i64/i70/i71 — FAIL lặp. Cột biển Châu Thượng Văn mang nhiều tên phố cùng lúc i36/i40/i86/i87; i34 tại Nguyễn Thái Học·Châu Thượng Văn thấy biển Trần Phú.
5. **X9.66 Z4.38, hé mái, mốc, về bến.** Điểm gần nhất i92 X9.39 Z4.80 Y0.00 nhân vật/camera 258° góc 3; không đạt đồng thời đúng X9.66 Z4.38 và hướng 33° — tổ hợp exact not_tested/FAIL, tới khu vực PASS. Hé mái: i80 X7.54 Z11.02 nhân vật/camera 90° góc 3 khe trời giữa hai mái trên tường trống; i130 X31.05 Z16.71 Y0.19, i131 X31.86 Z16.58 Y0.19 khe mái đầu cầu. Mốc Chùa Cầu báo một lần i119 X31.45 Z17.00 Y0.19 nhân vật 78° camera 257°; xuống i124 X20.44 Z15.98 Y0.17, i125 X18.59 Z16.73 Y0.00; leo lại i126 X20.10 Z16.58 Y0.19 không báo lại — PASS. Minh Khai i132 X34.55 Z16.75, cầu nhỏ i136 X32.59 Z2.03, bờ tây i139 X21.08 Z2.58, cuối i146 **X1.98 Z−0.05 Y0.00** nhân vật 168° camera 258° góc 3 hiện "Trò chuyện · E" — PASS.
6. **Cửa/móng/mặt đường/vệt gỗ — FAIL đồ họa.** Cửa nan gỗ lặp, ít tay nắm/kính; cửa sổ tối nan tầng trên, nhiều tường vàng trống: i4 X19.90 Z6.50, i34, i66 X−24.15 Z10.81, i68, i79, i133. Móng phần lớn không có, tường chạm vỉa hè; bệ đá thấp Minh Khai i117 X33.31 Z14.33, i118 X35.52 Z16.12. Trụ khung cửa che camera i29 X13.62 Z10.03, i79, i102, i141 X15.64 Z4.97, i144 X6.18 Z3.48. Mặt đường gạch lớn lặp, vệt gỗ còn i28 X17.42 Z12.25, i43, i57 X−23.74 Z1.62, i73, i74 X−24.56 Z17.73, i78 X11.52 Z10.71, i118, ramp gỗ i124/i125. Camera clipping/giật i9, i15 X20.29 Z14.73, i32 X10.43 Z9.38 camera 73°, i44 X4.52 Z2.10, i54 X−7.25 Z1.80, i95 X19.82 Z9.56, gợi ý W+A ngược hướng bến i140.

## Bảng 9 giao lộ

Y0.00, góc 3. Tọa độ thực tế trong lượt.

| Hàng | Châu Thượng Văn X7.5 | Lê Lợi X−15.2 | Hoàng Văn Thụ X−33 |
|---|---|---|---|
| Z2 Bạch Đằng | i43 X7.05 Z2.22, nhân vật/camera 183° | i56 X−15.38 Z2.00, nhân vật 3°, camera 183° | i59 X−32.82 Z1.75, nhân vật 3°, camera 183° |
| Z10.5 Nguyễn Thái Học | i35 X7.35 Z10.90, nhân vật 303°, camera 33° | i67 X−14.98 Z10.82, nhân vật 270°, camera 90° | i65 X−32.83 Z10.79, nhân vật 0°, camera 90° |
| Z17.5 Trần Phú | i76 X7.07 Z17.74, nhân vật 270°, camera 90° | i68 X−14.99 Z17.71, nhân vật 0°, camera 90° | i71 X−32.87 Z17.68, nhân vật/camera 90° |

## Regression so với d8454900

- **Không có bằng chứng sửa ở điểm được giao:** mép chậu vẫn cap X33.00 thay vì X33.64; cổng đông vẫn kẹt lan can/Y0 tại tọa độ exact; vệt gỗ còn; HUD/biển che còn; biển "Hết tuyến" lặp còn; lá cọ phẳng và camera che/trượt còn.
- **PASS giữ được:** thoại E 1/3→2/3→3/3→đóng, mốc Chùa Cầu một lần, về bến hiện prompt, 9 giao lộ tới nơi, biển cuối đọc được nhìn đông 90°.

## not_tested

Commit b920d54 trên UI; giữ phím thật/giữ đồng thời (phân biệt giữ phím thật với mô phỏng — burst không thay thế; đóng bằng anh tự giữ phím với ảnh/readout trước–sau hoặc Codex thêm QA key-log); mobile/offline/FPS/UniKey; qua cầu trước thoại; nhạc/âm thanh theo yêu cầu không test; tổ hợp exact X9.66 Z4.38 hướng 33°.
