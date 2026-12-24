# Giai đoạn 1 · Âm thanh Hội An

Mục tiêu là giúp người chơi nhận ra từng khu vực bằng âm thanh và vẫn tập trung được vào lời chỉ đường. Bản gốc để đối chiếu là `hoian-4e8d4217c1428862`.

## Trình tự

1. Chuẩn bị tiêu chí nghe thử theo [brief phương án A](qa/codex-brief-hoian-music-a-20261224.md). Chưa tạo nhạc, tải gói âm thanh hay thay đổi game.
2. Khi anh cho tiếp tục, làm demo riêng 60–90 giây, lưu nguồn và quyền sử dụng. Anh nghe hai vòng liên tiếp để đánh giá âm lượng, độ thưa và điểm nối.
3. Sau khi anh duyệt demo, thử tích hợp và kiểm chuyển vùng. Giọng bác lái đò, NPC mới và mở rộng bản đồ nằm ngoài đợt này.

## Các điểm kiểm tra đề xuất khi tích hợp

| Vị trí X/Z | Điều cần kiểm |
| --- | --- |
| Bến 2/0 | Khi mở thoại, nền hạ nhẹ rồi phục hồi sau trang cuối. |
| Bờ kênh 19/7 | Đi tới rồi lùi qua ranh giới không làm nhạc khởi động lại. |
| Chùa Cầu 25/17 | Chuyển góc nhìn không làm đổi vùng hoặc phát chồng hai lớp nhạc. |
| Cầu nhỏ 28/2 → bến | Trở về đúng âm lượng ban đầu. Nếu người chơi đã tắt âm thì vẫn im lặng. |

Muse kiểm thao tác và tuyến đi trên Chrome localhost. Anh đánh giá phần nghe. Ghi riêng hai kết quả trong biên bản GitHub theo mã build.
