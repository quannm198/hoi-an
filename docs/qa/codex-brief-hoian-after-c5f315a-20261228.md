# Brief cho Codex sau QA hoian-c5f315a8503acaa5 — 28/12/2026

Biên bản: `docs/qa/qa-hoian-c5f315a8503acaa5.md`. Một lượt localhost 11:39–12:02, mã build khớp màn đầu, 0 tải lại, 0 "Về đường đi", không test nhạc.

## Giữ nguyên (đã đạt)

- Thoại E 1/3→2/3→3/3→đóng; 9 giao lộ tới nơi gồm Châu Thượng Văn × Nguyễn Thái Học gần X7.5 Z10.5; biển cuối "Hoàng Văn Thụ · Hết tuyến" đọc được nhìn đông 90° i63; mốc Chùa Cầu một lần; Minh Khai/cầu nhỏ/về bến hiện "Trò chuyện · E" i146 X1.98 Z−0.05.

## Ưu tiên sửa

1. **Cổng đông collision.** Bằng chứng: i18 X21.40 Z14.59 Y0.00 nhân vật 303° camera 33° một chân mép đá; A trượt dọc lan can i19/i24/i27 Y0.00, không lên Y0.19 tại X21.40 Z14.78. Yêu cầu: tâm nhân vật tới được X21.40 Z14.78 Y0.19 hoặc sửa mốc/tọa độ nghiệm thu; chống trượt kẹt lan can/trụ/cột biển. Nghiệm thu: ảnh trước/sau lên sàn đúng tọa độ/hướng 303°.
2. **Camera góc 3.** Swing mạnh hàng chậu i114 (259°→282°→168°→186° khi điều khiển 258°); xuyên/che tường/trụ, cắt đầu i54/i95/i102/i103; gợi ý W+A ngược hướng bến i140. Yêu cầu: chống xuyên vật thể, hết tự swing khi chuyển đoạn, gợi ý hướng đúng.
3. **Biển phố.** Biển Lê Lợi nhìn đông bị che i73 X−15.60 Z17.70; biển "Hết tuyến" lặp i60/i64/i70/i71; cột Châu Thượng Văn nhiều tên cùng lúc i36/i40/i86/i87, biển Trần Phú tại Nguyễn Thái Học·Châu Thượng Văn i34; HUD che biển i79. Yêu cầu: mỗi giao lộ đúng tên, bỏ lặp, biển không bị HUD/cây che.
4. **Cầu nhỏ/hàng chậu.** Sàn cầu nhỏ không thấy chân/dầm dưới sàn i113/i137; lá cọ phẳng faceted, chậu không đất i133/i137; mép đi bộ cap X33.00 (điểm gần nhất i116 X33.00 Z9.37) trong khi mốc cũ X33.64. Yêu cầu: chân cầu/dầm, lá có độ dày/biến thể, đất trong chậu, lan can không che chân; xác nhận mép X33 là chủ đích hay lỗi.
5. **Nhà/mặt đường.** Móng phần lớn không có; cửa nan lặp ít kính/tay nắm, tường trống; vệt gỗ còn i28/i43/i57/i73/i74/i78/i118; hé mái i80/i130/i131. Yêu cầu: móng/bệ nhất quán, cửa/cửa sổ biến thể, bỏ vệt gỗ khỏi gạch đường, xử lý hé mái/tường trống.

## not_tested

Commit b920d54 UI; giữ phím thật/giữ đồng thời (burst mô phỏng không thay thế; anh tự giữ phím với ảnh/readout hoặc QA key-log); mobile/offline/FPS/UniKey; qua cầu trước thoại; nhạc/âm thanh; tổ hợp exact X9.66 Z4.38 hướng 33° (gần nhất i92 X9.39 Z4.80).
