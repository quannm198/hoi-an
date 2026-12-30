# Brief cho Codex — sau QA Phase 2A hoian-64b63f196272403c (2026-12-30)

Biên bản: `docs/qa/qa-hoian-64b63f196272403c.md`

## Kết quả

FAIL/chưa khép vòng ở Lượt 1: bác 3 trang, mốc Chùa Cầu một lần, Minh Khai/hàng chậu/cầu nhỏ, gặp bà, E nhanh không tự chọn, Tab/Enter nhận chè, ẩn gợi ý chính + xem lại đường chính/quay lại lời nhờ, Esc + hỏi lại đều PASS trong phần đã đi. Nhưng không tìm được prompt thợ đèn khi mang chè (quét Trần Phú X9–17, Z14–19.5), và tìm bà dọc Bạch Đằng Z1–2.8 rất lâu vì NPC nhiệm vụ trùng mô hình NPC nền áo tím/cầm đèn, prompt chỉ hiện rất gần. Lượt 2–5 và phần lớn kiểm giữ Phase 1 not_tested, không suy đoán PASS. Chưa kết luận logic giao chè/nhắn bác hỏng.

## Việc cần xử lý trước lượt QA sau

1. Phân biệt NPC nhiệm vụ với NPC nền: dấu hiệu thị giác nhẹ tại bà/thợ (không mũi tên phụ, không trắc nghiệm), và/hoặc giảm NPC nền trùng mô hình gần tuyến Bạch Đằng Z1–2.8 và Trần Phú quanh xưởng đèn.
2. Bán kính prompt: hiện prompt/tên ở khoảng cách người chơi đi tuyến về có thể nhận ra; kiểm chứng điểm NPC cầm đèn cách ~2–3 đơn vị không prompt (i229) và trước cửa xưởng đèn X12.78 Z19.47 E không mở thoại (i268) — xác nhận vị trí thật của thợ và vùng tương tác.
3. Cơ chế bắt đầu lượt mới: xác nhận cách quay về màn hình bắt đầu trong game để chạy 5 lượt độc lập không tải lại trang giữa lượt; nếu bắt buộc tải lại giữa các lượt thì ghi rõ trong phiếu bàn giao để QA tách "tải lại giữa lượt" khỏi "tải lại trong lượt".
4. Camera góc 3 bị tường che trong ngõ (i133/i238) và góc 1 che tầm nhìn (i68) — backlog Phase 4, ghi nhận không chặn trừ khi che prompt/NPC.

## Lượt QA sau cần chạy đủ

5 lượt độc lập theo phiếu handoff 64b63f19, xác nhận hash từng lượt, mỗi lượt 0 tải lại trong lượt, 0 "Về đường đi"; kiểm kèm E nhanh ba lựa chọn, Tab/Enter, đóng ×/Esc hỏi lại, HUD ẩn/xem lại; giữ Phase 1: hai góc hé mái/trọn cầu, biển HUD 9×4, đông 90°, hai mốc 303° 2×5 A, Phím 258° hai chiều; phản biện cảm giác thành người quen. Giữ phím thật/chạm thiết bị thật/âm thanh/mobile/offline vẫn not_tested tách riêng.

Không tự chốt phase; báo bất đồng cho chủ dự án.
