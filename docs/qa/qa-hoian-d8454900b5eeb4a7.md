# Biên bản QA độc lập — hoian-d8454900b5eeb4a7

- **Thời gian:** 09:36–09:49 +07, 28/12/2026, tab localhost Hội An `http://localhost:4193/?qa=1`.
- **Mã build:** màn đầu i1 hiển thị đúng `hoian-d8454900b5eeb4a7`; commit `c349ee7` không thấy trên UI — not_tested.
- **Lượt chơi:** reload của anh trước lượt không tính; trong lượt **0 reload, 0 "Về đường đi"**, không preview thay thế.
- **Điểm bắt đầu:** X21.00 Z2.00 Y0.00, nhân vật 33°, camera 19°→33°, góc 2 mặc định (i2).
- **Burst mô phỏng:** 5 lần ArrowRight, X21.00 Z2.00 → X18.97 Z0.68 (i3), ~2,42 đơn vị, ~0,48 đơn vị/lần. Không phải giữ phím vật lý thật.
- **Tọa độ:** đông là −X; Châu Thượng Văn X7.5, Lê Lợi X−15.2, Hoàng Văn Thụ X−33, biển cuối quanh X−35.55, ba trục dọc Z2/10.5/17.5. Thiếu bằng chứng ghi not_tested, không suy thành lỗi.

## Kết luận

- **Chức năng: GẦN ĐẠT, chưa đạt sạch.** HUD ghi rõ phím, thoại E đủ, lưới phố đi được tới Hoàng Văn Thụ qua Lê Lợi, biển cuối đọc được, qua Chùa Cầu/Minh Khai/hàng chậu/cầu nhỏ về bến có nút "Trò chuyện · E". Còn thiếu bằng chứng đúng tọa độ tại Châu Thượng Văn × Nguyễn Thái Học, X9.66 Z4.38 hướng 33° và chéo 303° tại dốc đông X21.4 Z14.78 — các điểm đó not_tested.
- **Đồ họa: PASS nhận diện Hội An, FAIL sạch che khuất.** Nước gợn/phản chiếu, vật lớn liên tục; còn lá cọ/tường che toàn bộ nhân vật góc 3 tại hàng chậu, chân nhập cột góc ngang, lan can cầu nhỏ cắt chân, cửa/cửa sổ tối phẳng, texture gân ván gỗ vài đoạn, móng/trụ hở nước, que gỗ trên kênh/sàn.

## Checklist

1. **HUD/phím mũi tên — PASS.** HUD ghi rõ phím: "→ D" i2, "↓ S+D" i4 X15.65 Z5.41, "↑ W" i8 X12.85 Z0.07, "← A" i15, "W+D/S+D/S+A/W+A" các chặng sau; mục tiêu đúng trạng thái, không thấy lật giai đoạn ngược, nhãn vùng khớp hơn (Bạch Đằng·Châu Thượng Văn i10, Lê Lợi i17–i20, Hoàng Văn Thụ i22–i30, Minh Khai i53, Hàng chậu hoa i59, Bến sông i66). ArrowRight di chuyển như D i3. Qua gần i7 cũ nhưng không đúng X11.87 Z11.24 (i5 X15.84 Z5.41, i6 X15.65 Z5.79): đúng tọa độ i7 not_tested.
2. **Bác lái đò — PASS.** "Trò chuyện · E" i11 X3.12 Z-0.44 Y0, nhân vật 123°, camera 33°; E mở 1/3 i12, E 2/3 i13, E 3/3 i14, E đóng i15; không Enter.
3. **9 giao lộ — PASS 8/9 có ảnh, 1 not_tested đúng tọa độ** (bảng dưới). Ngõ Lê Lợi X−15.2 readout riêng i18 X−15.29 Z4.03 Y0, nhân vật 303°, camera 33°, góc 2: ngõ đơn giản, mặt đá, biển Lê Lợi/Hoàng Văn Thụ/Bạch Đằng, chưa trang trí/NPC. Biển cuối Hoàng Văn Thụ: i24 X−35.37 Z13.03 chữ mờ/đèn che nhìn xiên; i25 X−35.35 Z16.18 camera 185° biển rõ; i27 cùng điểm camera 64° đọc rõ "Hoàng Văn Thụ · Hết tuyến" — dấu hiệu biên PASS. Nhìn đúng đông 90° not_tested (camera đạt 64°/185°).
4. **Hé mái/góc 3 — FAIL che khuất hàng chậu, PASS nhiều giao lộ.** Hé mái góc 3 i44/i47 X15.93 Z14.47, nhân vật/camera 242°; góc 1 i45/i46 mặt dưới mái, chậu/kênh phía trước. Góc 3 Bạch Đằng × Hoàng Văn Thụ i32 X−32.03 Z1.71, nhân vật 175°, camera 195°: nhân vật/hai chân rõ tách PASS. Hàng chậu góc 3: i56 X33.64 Z9.23 lá cọ che toàn bộ nhân vật FAIL; i58 X31.85 Z7.31 tường che toàn bộ FAIL; i59 X31.96 Z3.89 chân tách rõ PASS. X9.66 Z4.38 hướng 33° đúng tọa độ/hướng not_tested; gần điểm i62 X11.35 Z3.53 đèn che đầu, hai chân tách; i63 X10.92 Z3.85 chân nhập cột, đèn/tường che nửa người.
5. **Dốc đông/mốc — PASS sàn/mốc, not_tested đúng chéo 303° tại X21.4 Z14.78.** Vào cầu i44 X15.93 Z14.47 lên sàn Y0.19 i48 X18.68 Z15.99, nhân vật 332°, camera 242°, góc 3, không kẹt lan can, chân không chờm mép đá trong ảnh này. Mốc Chùa Cầu báo một lần i49 X25.24 Z18.50 Y0.19; xuống Minh Khai rồi leo lại i54 X29.98 Z15.78 Y0.19 không báo lại PASS.
6. **Minh Khai/hàng chậu/cầu nhỏ/bến — PASS.** Nhãn Nguyễn Thị Minh Khai i53 X34.28 Z17.26 Y0, nhân vật 332°, camera 242°, góc 3. Hàng chậu i56–i59, cầu nhỏ i60 X26.03 Z1.42 → i61 X17.96 Z0.32, "Trò chuyện · E" hiện lại i66. Mốc cuối X−1.07 Z0.56 Y0.00, nhân vật 152°, camera 242°, góc 3.
7. **Che chân/cột/móng/cửa/mặt phố — FAIL.** Lan can bến không cắt chân i64 X4.60 Z0.22/i66; lan can cầu nhỏ cắt chân i60, chân cắt đáy khung i61. Lá cọ che toàn bộ i56, tường che toàn bộ i58, trụ che đầu/thân i57 X32.41 Z5.72, đèn che đầu i38/i39/i62. Chân nhập cột i38 X−24.24 Z11.63, i40 X−1.19 Z16.95, i43 X11.47 Z15.40, i51 X29.29 Z16.83, i63. Móng/trụ hở nước: trụ cổng i44/i47, móng cầu nhỏ i61, móng xám trong nước i51/i54. Cửa/cửa sổ tối phẳng i9/i17/i21/i22/i53/i65. Texture gân ván gỗ i35 X−25.02 Z4.57, i38, i40, i41 X2.56 Z18.41, i43. Que gỗ kênh/sàn còn: i47 X15.93 Z14.47 nhân vật/camera 242° góc 3 que tối trên kênh trái khung; i59 X31.96 Z3.89 nhân vật 152° camera 242° vệt que trên nước/sàn trái; i60 X26.03 Z1.42 nhân vật 62° camera 242° vệt que trên sàn cầu nhỏ.
8. **Đồ họa — PASS nhận diện, FAIL sạch lỗi.** Nhà vàng/mái ngói/đèn lồng/hàng chậu/sông-kênh/thuyền/Chùa Cầu/biển đường rõ i12/i44/i53/i59/i66; vật lớn liên tục; nước gợn/phản chiếu i12/i31/i48/i64/i66. Tường che nửa khung i33/i37, lá cọ/tường che toàn bộ i56/i58, nhà cao tầng hiện đại nền i17, mặt nước chân trời phẳng chấm i53/i55.

## Bảng 9 giao lộ

Y0.00, góc 2 trừ khi ghi góc 3.

- Bạch Đằng × Châu Thượng Văn X7.5/Z2: i10 X7.66 Z0.64, nhân vật 123°, camera 33°, HUD/biển rõ — PASS.
- Nguyễn Thái Học × Châu Thượng Văn X7.5/Z10.5: **not_tested đúng tọa độ**; gần nhất i41 X2.56 Z18.41 và i62 X11.35 Z3.53.
- Trần Phú × Châu Thượng Văn X7.5/Z17.5: i41 X2.56 Z18.41, nhân vật/camera 242°, góc 3, biển bị đèn che một phần, chân tách — PASS đi qua, biển chưa sạch.
- Bạch Đằng × Lê Lợi X−15.2/Z2: i17 X−15.29 Z0.64, nhân vật 123°, camera 33°, biển Lê Lợi/Hoàng Văn Thụ/Bạch Đằng — PASS.
- Nguyễn Thái Học × Lê Lợi X−15.2/Z10.5: i19 X−15.20 Z10.50, nhân vật 303°, camera 33°, biển Trần Phú — PASS.
- Trần Phú × Lê Lợi X−15.2/Z17.5: i20 X−15.20 Z17.50, nhân vật 303°, camera 33°, biển Trần Phú/Lê Lợi — PASS.
- Bạch Đằng × Hoàng Văn Thụ X−33/Z2: i30 X−32.03 Z1.71, nhân vật 175°, camera 195°; i32 góc 3 chân tách — PASS.
- Nguyễn Thái Học × Hoàng Văn Thụ X−33/Z10.5: i29 X−32.92 Z10.48, nhân vật 175°, camera 195°, biển rõ — PASS.
- Trần Phú × Hoàng Văn Thụ X−33/Z17.5: i22 X−33.00 Z17.50, nhân vật 123°, camera 33°, biển một phần, cửa tối phẳng — PASS đi qua.

## Regression so với 3a588c81 đã đính chính

- **Cải thiện:** HUD ghi rõ phím, không thấy lật giai đoạn ngược; nhãn vùng khớp hơn; biển cuối "Hết tuyến" đọc được i27; Lê Lợi đúng readout X−15.2 tại Z2/10.5/17.5; mốc Chùa Cầu một lần; lan can bến không cắt chân i64/i66.
- **Còn tồn tại:** chân nhập cột góc ngang; lá cọ/tường che toàn bộ hàng chậu; lan can cầu nhỏ cắt chân; cửa/cửa sổ tối phẳng; texture gân ván gỗ; móng/trụ hở nước; que gỗ kênh/sàn; đèn/cột biển che đầu.
- **Chưa đủ bằng chứng regression:** X9.66 Z4.38 hướng 33°, chéo 303° dốc đông X21.4 Z14.78, Châu Thượng Văn × Nguyễn Thái Học X7.5/Z10.5 — not_tested.

## not_tested

Âm thanh; commit c349ee7 trên UI; giữ phím thật/giữ đồng thời (phân biệt giữ phím thật với mô phỏng — burst không thay thế; đóng bằng anh tự giữ phím với ảnh/readout trước–sau hoặc Codex thêm QA key-log); mobile/offline/FPS/UniKey; qua cầu trước thoại; đúng tọa độ i7 X11.87 Z11.24; Châu Thượng Văn × Nguyễn Thái Học; X9.66 Z4.38 hướng 33°; chéo 303° tại X21.4 Z14.78; nhìn đông đúng 90° tại biển cuối.
