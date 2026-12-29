# Brief cho Codex sau QA hoian-f0e0b48964a00355 (8352f11)

Biên bản đầy đủ: `docs/qa/qa-hoian-f0e0b48964a00355.md`. Verdict nhóm A: FAIL/chưa đạt. Chỉ nhóm A chặn Phase 1; nhóm B để Phase 4.

## Đã đóng / tiến bộ so với 888ab47c
- Biển quay mặt về người xem, chuyển ra góc khi thiếu chỗ: tại 3 nút Châu Thượng Văn kiểm đủ hai chiều + hai camera, biển đủ chữ, không che người, không chữ ngược. Điểm lỗi cũ Trần Phú × Châu Thượng Văn X8.38 Z16.95: i48 X8.41 Z16.28 biển góc phải đủ chữ — không tái hiện che kín nhân vật.
- Biển tại Bạch Đằng × Lê Lợi/Hoàng Văn Thụ và Nguyễn Thái Học × Lê Lợi/Hoàng Văn Thụ (kiểm chứng bổ sung) đủ chữ, không che người; "Hết tuyến" một biển tại nút đã tới.
- Thoại E 3/3 + đóng, mốc Chùa Cầu một lần, tuyến Minh Khai → hàng chậu → cầu nhỏ → bến hiện E: PASS giữ nguyên.
- Lưu ý đính chính: phố KHÔNG bị chặn về X âm (Bạch Đằng tới X-34.56). Báo cáo lượt chính "không tìm thấy 6/9 nút" là QA chưa đi đủ xa/lệch bắc chạm mặt nhà, không phải regression của build.

## Việc nhóm A cần sửa/xác nhận
1. **Biển cắt mép phải khi tiếp cận** (lỗi chặn chính): i55 X12.40 Z17.20, i81 X13.33 Z11.39, bổ sung i11 X-29.05 Z1.26. Biển góc cần giữ trọn trong khung ở các hướng tiếp cận chính, không bị đèn/hàng rào che mất đầu chữ; kiểm cả lúc biển đang chuyển vị trí.
2. **Biển/HUD dính xa nút + HUD thiếu tên phố thứ hai**: biển còn hiện tại X13.44/X13.33/X5.60 xa nút Châu Thượng Văn; HUD chỉ một tên phố tại i33, i47, bổ sung i5. Chốt bán kính hiện biển/HUD theo nút và đồng bộ hai tên phố.
3. **Cổng đông độ nhạy điểm bắt đầu**: từ X21.22 Z14.59 (lệch -0.15/-0.13 so với mốc X21.37 Z14.72), A hai đợt 5 lần chỉ tới Y0.12, đợt thứ ba mới lên Y0.19; vòng trước từ đúng mốc PASS hai đợt. Codex xác nhận đây là dung sai chấp nhận được hay cần nới hành lang vào mặt cầu; QA vòng sau sẽ căn đúng mốc tuyệt đối để tách lỗi thiết lập khỏi lỗi sản phẩm.

## QA vòng sau sẽ kiểm (chưa đủ bằng chứng vòng này, không phải lỗi đã xác nhận)
- Đủ 9 nút hai chiều + hai camera, gồm Trần Phú × Lê Lợi/Hoàng Văn Thụ; nhìn đông 90° tại Lê Lợi/Hoàng Văn Thụ.
- Góc 3 Phím 258° hai chiều hàng chậu/cầu nhỏ rõ đầu chân.
- Cổng đông đúng mốc X21.37 Z14.72 Y0, Phím 33°, nhân vật 303°, chỉ A hai đợt 5 lần.
- Lặp "Hết tuyến", giữ phím thật (chờ chủ dự án chốt cách đóng: tay chủ dự án hay key-log).

## Nhóm B (Phase 4, không chặn)
Camera Góc 3 ôm/xuyên tường i66/i76; nhân vật sát camera khi camera tự xoay i51/i67.
