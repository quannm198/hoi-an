---
name: hoi-an-scene
description: Dựng hoặc đánh giá cảnh Hội An 3D chân thực từ bến sông tới Chùa Cầu, giữ bố cục và góc hé mái đã duyệt.
---

# Dựng cảnh Hội An

1. Đọc D20 trong [quyết định dự án](../../docs/decisions.md). Dùng ba ảnh ở [thư mục mỹ thuật](../../docs/art) để kiểm bố cục. Đối chiếu ảnh thật và Street View của Hội An cho tỷ lệ, chất liệu, ánh sáng và chi tiết địa phương. Giữ ảnh tham chiếu tách khỏi cảnh chơi, kể cả dãy nhà bên kia sông.
2. Dựng khối thô theo mét. Đặt bến, thuyền, bác lái đò, dãy nhà đối diện, một lối rẽ có dấu mốc, tường che và mô hình cầu riêng. Chừa đủ lối đi cho camera bám sau nhân vật.
3. Đánh dấu hai vị trí kiểm tra A và B trên lối đi. Từ A, thấy hàng chậu bờ bên kia và một đoạn mái sau tường vàng. Đi thêm vài bước đến B, thấy đủ hai đầu cầu mà không xoay tay. Kiểm cả hai góc nhìn trên màn hình ngang và dọc.
4. Sau khi tuyến khối thô đạt, thêm tường vôi vàng, cửa gỗ, mái ngói, phản chiếu mặt nước và ánh chiều. Ưu tiên đường nét mái và mảng màu lớn khi thu nhỏ trên điện thoại. Tái sử dụng vật liệu, đo tốc độ khung hình trước khi thêm chi tiết.
5. Xuất GLB và texture vào `public/assets`. Ghi nguồn và quyền sử dụng từng tài nguyên nhập ngoài. Đóng gói âm thanh và bộ giải mã cần thiết cùng bản phát hành.
6. Bàn giao ảnh chụp bến và cặp A/B ở hai góc nhìn, đường dẫn tài nguyên, dung lượng tải và kết quả chạy trên điện thoại thật. Đối chiếu [đặc tả](../../specs/001-hoi-an/spec.md) trước khi duyệt cảnh.
