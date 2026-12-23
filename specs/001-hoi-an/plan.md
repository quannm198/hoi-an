# Phương án kỹ thuật · 001-hoi-an

Game web tĩnh viết bằng TypeScript và Three.js, đóng gói bằng Vite. Logic hành trình tách khỏi camera và vòng render. Một nguồn dữ liệu đi bộ phục vụ cả bàn phím và cảm ứng. Mỗi bản phát hành có danh sách tài nguyên cùng phiên bản để service worker chuẩn bị chơi offline.

**Luồng dữ liệu:** thao tác → ý định di chuyển → vị trí đã xử lý va chạm → camera và vùng tương tác. Hội thoại gửi sự kiện nhận chỉ dẫn; vùng cửa cầu gửi sự kiện đến nơi. Bộ nhớ cache chứa tài nguyên phát hành, độc lập với trạng thái chuyến đi.

**Đối chiếu nguyên tắc:** một người chơi trên một máy, gợi đường bằng hình và lời, có đường kiểm thử cảm ứng, không cần dịch vụ mạng trong lượt chơi đã tải đủ. Xem [kế hoạch theo mốc](../../docs/superpowers/plans/2026-12-10-hoi-an.md).
