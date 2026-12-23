---
name: hoi-an-scene
description: Dựng hoặc đánh giá cảnh 3D chơi được của tuyến bến sông đến Chùa Cầu theo phác thảo đã duyệt.
---

# Dựng cảnh Hội An

1. Mở ba ảnh trong [thư mục mỹ thuật](../../docs/art). Dùng ImageGen để thử biến thể màu hoặc chất liệu khi cần. Giữ ảnh tham chiếu tách khỏi mô hình có thể đi quanh.
2. Dựng khối thô theo mét. Đặt bến, thuyền, bác lái đò, dãy nhà đối diện, một lối rẽ có dấu mốc, tường che và mô hình cầu riêng. Chừa đủ lối đi cho camera bám sau nhân vật.
3. Đánh dấu hai vị trí kiểm tra A và B trên lối đi. Từ A, căn tường để thấy một đầu mái và che thân cầu. Từ B sau vài bước, mái và thân cầu lọt khung. Kiểm tra cả camera thứ nhất và thứ ba ở hai tỷ lệ màn hình.
4. Sau khi tuyến khối thô đạt, thêm tường vôi vàng, cửa gỗ, mái ngói, phản chiếu mặt nước và ánh chiều. Ưu tiên đường nét mái và mảng màu lớn khi thu nhỏ trên điện thoại. Tái sử dụng vật liệu, đo tốc độ khung hình trước khi thêm chi tiết.
5. Xuất GLB và texture vào `public/assets`. Ghi nguồn và quyền sử dụng từng tài nguyên nhập ngoài. Đóng gói âm thanh và bộ giải mã cần thiết cùng bản phát hành.
6. Bàn giao ảnh chụp bến và cặp A/B ở hai góc nhìn, đường dẫn tài nguyên, dung lượng tải và kết quả chạy trên điện thoại thật. Đối chiếu [đặc tả](../../specs/001-hoi-an/spec.md) trước khi duyệt cảnh.
