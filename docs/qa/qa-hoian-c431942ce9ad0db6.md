# QA hai điều kiện cổng 2A — hoian-c431942ce9ad0db6

- Ngày chạy: 01/01/2027, 21:22–21:38 (Asia/Ho_Chi_Minh), cùng một tab. Màn đầu đúng nguyên văn mã i1.
- Một lượt trọn nhiệm vụ, không P trong chuyến, 0 tải lại, 0 "Về đường đi". Không chạy 5 lượt theo phiếu.
- Phím tuần tự mô phỏng; giữ thật/cảm ứng/thiết bị/offline not_tested.

## Lượt trọn nhiệm vụ — PASS

Nghe bác đủ 3 trang, mốc Chùa Cầu một lần tại X31.43 Z17.00 Y0.19, quay về qua cổng đông trước khi nhận chè. Rời sàn X33.89 Z16.84 Y0.05 HUD "Men hàng chậu qua cầu nhỏ · Ghé bà bán chè · ↓ S"; vừa xuống dốc X34.20 Z16.37 Y0.00 HUD ghé bà S+D; đứng hẳn đường đông X35.51 Z16.27 Y0.00 HUD ghé bà D. Theo chỉ dẫn tới đúng quầy bà X8.96 Z2.68, nhận chè, giao thợ X8.14 Z15.75, hỏi lại ngay, nhắn bác, báo bà.

Bất đồng nhãn đoạn: ba ảnh rời sàn/xuống dốc/đứng đường ghi "Men hàng chậu qua cầu nhỏ · Ghé bà bán chè", chưa ghi "Bạch Đằng × Châu Thượng Văn"; nhãn giao lộ xuất hiện sau tại X18.92 Z0.27. Trước khi rời sàn, đầu tây sàn HUD còn ghi về bến gặp bác.

## Đo riêng — PASS

- Lần 1: phím 6 đúng X35.14 Z20.74 Y0.00 phím 0°; A3+W8 liền không ngắt; sau W8 X32.01 Z17.57 Y0.19, đạt X<33.32, Y0.19, Z làn cầu.
- Lần 2: phím 6 đặt lại đúng mốc; A3 tới X35.94 Z20.74; thả phím chờ 2,0 giây tọa độ không đổi (độ trễ chuyển lượt gọi không đủ mịn để khẳng định tổng đúng tuyệt đối 2,000 giây); W8 tới X32.01 Z17.51 Y0.19, đạt cùng điều kiện. Z lệch 0.06 giữa hai lần.
- Phím 7: X35.93 Z15.09 Y0.00 phím 33°; chỉ W 9 nhịp tới X34.12 Z18.30 Y0.00; X không xuống dưới chân dốc 34.12, Y giữ 0, không bị kéo lên cầu.

## Kết luận hai điều kiện cổng

1. HUD rời sàn/xuống dốc/đứng đường PASS theo đích chỉ dẫn: từ rời sàn chỉ ghé bà, không về bến, tới đúng quầy. Bất đồng nhãn đoạn như trên.
2. Dốc tây điểm 6 PASS cả đi liền và nghỉ 2 giây; W ngoài đường không bị kéo lên dốc.

Không tự chốt 2A, không mở 2B; chờ chủ dự án quyết định.

## Not_tested

Giữ phím thật, cảm ứng, thiết bị thật/mobile, offline, âm thanh, commit UI; năm lượt đầy đủ không chạy theo phiếu kiểm hẹp này.
