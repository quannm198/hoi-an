# Biên bản QA hoian-888ab47c73507bd7 (0907b5f)

- Ngày: 28/12/2026, 16:47–17:05 VN. Tab Hội An localhost `http://localhost:4193/?qa=1` người dùng chia sẻ, màn đầu i1 đúng mã build; commit 0907b5f không hiện trên UI: not_tested.
- Một lượt liên tục, 0 tải lại, 0 "Về đường đi", không preview, không test nhạc. Phím tuần tự/burst mô phỏng; giữ phím thật/giữ đồng thời: not_tested.
- Cổng A/B (chủ dự án chốt 28/12): chỉ nhóm A chặn Phase 1, nhóm B backlog Phase 4.

## Verdict nhóm A: FAIL tổng thể (chỉ vì biển che/cắt)

### PASS
1. Thoại: prompt i9 X1.85 Z-0.15 Y0; E trang 1/2/3 i10–i12, E đóng i13, Phím 33°.
3. Cổng đông A-only: trước i51 X21.37 Z14.72 Y0, nhân vật 303°, Phím 33°. Chỉ A, không căn lại: burst 1 (5×A) i52 X19.24 Z14.76 Y0; burst 2 (5×A) i53 X19.77 Z17.00 Y0.19 — vào vùng sàn X19.64–33.32, Z15.298–18.702. Tổng 10 lần A/2 burst. **Mốc cổng đông đóng.**
4. Chùa Cầu báo một lần i44 X21.52 Z16.84 Y0.19; ra/vào lại i48, i53 không báo lặp.
5. Về bến: Minh Khai i55 X35.21 Z17.19, hàng chậu i61 X32.97 Z10.13, cầu nhỏ i67 X26.92 Z2.28, cuối i83 X2.15 Z0.46 hiện "Trò chuyện · E", góc 3, Phím 258°.
6. Góc 3 Phím 258° hàng chậu/cầu nhỏ hai chiều i74–i80: đầu và hai chân rõ, không che mất, không camera tự giật/swing. X33 mép hợp lệ (i76 X32.99 Z7.35, i77 X32.99 Z9.94).
- HUD không lật giai đoạn ngược; gợi ý hướng về bến i80–i82 không ngược; biển Lê Lợi nhìn đông 90° đọc rõ i91 X-17.84 Z2.33; biển Hoàng Văn Thụ nhìn đông 90° đọc rõ trọn, một biển, không lặp i94 X-33.45 Z3.94; không thấy biển sai tên ở phần đọc được, không biển trùng lặp.

### FAIL nhóm A (biển che/cắt)
- Trần Phú × Châu Thượng Văn i30 X8.38 Z16.95: mặt sau biển xanh lấp gần toàn khung, che mất nhân vật. i31 X7.45 Z16.34 biển cắt trái chồng HUD; i32 mặt sau trống che ~1/3 khung.
- Nguyễn Thái Học × Lê Lợi i38 X-14.64 Z10.93: chỉ thấy mặt sau biển trống cắt góc, không đọc được tên từ hướng nam.
- Biển bị cắt bởi khung/nút UI: Bạch Đằng × Hoàng Văn Thụ i20 X-32.99 Z1.36; Nguyễn Thái Học × Hoàng Văn Thụ i22 X-33.58 Z10.97 chỉ đọc chắc "Nguyễn Thái Học · Hoàng…"; Trần Phú × Hoàng Văn Thụ i23 X-33.30 Z18.67 chỉ đọc chắc "Trần Phú · Ho…".
- Trần Phú × Lê Lợi i27 X-16.83 Z16.56 biển tiền cảnh rất lớn, "Trần P…" cắt/che, che cạnh đầu nhân vật.
- Nguyễn Thái Học × Châu Thượng Văn i33 X6.95 Z9.32 đúng tên nhưng biển Nguyễn Thái Học cắt trái; thăm lại Bạch Đằng × Châu Thượng Văn i34 biển cắt mép trái chạm HUD; Lê Lợi nhìn đông i90 X-17.84 Z0.41 biển cắt trái, cột chồng mép HUD (lùi tới i91 thì đọc rõ).

9 giao lộ bằng chứng: Bạch Đằng × Châu Thượng Văn i7 X7.09 Z1.11; Bạch Đằng × Lê Lợi i17 X-15.30 Z1.72 (i36 rõ trọn); Bạch Đằng × Hoàng Văn Thụ i19 X-34.00 Z0.69; Nguyễn Thái Học × Hoàng Văn Thụ i22; Trần Phú × Hoàng Văn Thụ i23; Trần Phú × Lê Lợi i25/i27; Trần Phú × Châu Thượng Văn i30–i32; Nguyễn Thái Học × Châu Thượng Văn i33; Nguyễn Thái Học × Lê Lợi i38.

## Nhóm B (Phase 4, không chặn)
Lan can/cột bán trong suốt tiền cảnh i67/i78; tường tiền cảnh che một phần nhân vật khi đứng sát i93; xà/đèn lồng sau đầu i75–i77; camera góc 3 Phím 33°→11° tại i66 X32.97 Z1.52 nhưng đầu/chân rõ.

## Not_tested
Commit 0907b5f trên UI; giữ phím thật/giữ đồng thời; tốc độ burst; nhạc; nguyên văn thoại; số góc camera mặc định.
