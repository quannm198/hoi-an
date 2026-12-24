# Hội An · Lộ trình dự án

**Hiện tại** · Tuyến chơi đơn đã đạt QA. Phase 1 đang chuẩn bị, phần tạo nhạc tạm hoãn. **Quyết định tiếp theo** · Chọn A, B hoặc C để xác định nội dung bản chơi thử kế tiếp.

[Trạng thái bản dựng](../status.md) · [Quyết định](decisions.md) · [Backlog](backlog.md) · [Biên bản QA](qa/)

## Tổng quan

Mục tiêu là cho người chơi tự tìm đường bằng những gì họ thấy và nghe ở Hội An. Trước mắt, một người có thể đi trọn chuyến trên trình duyệt dù mất mạng sau lần tải đầu. Về sau, bạn bè có thể cùng khám phá và nghe một câu chuyện.

| Phase | Người chơi trải nghiệm gì? | Trạng thái |
| --- | --- | --- |
| 0 · Tuyến chính | Nghe bác lái đò, tìm Chùa Cầu rồi trở về bến | Đã đạt trên Chrome Windows |
| 1 · Âm thanh | Nhận ra bến, bờ kênh và cầu qua âm thanh | Đang chuẩn bị theo D10–D11, hoãn tạo nhạc |
| 2 · Người phố cổ | Gặp thêm một người dân và làm một việc nhỏ | Đã chốt hướng, chờ chọn nội dung |
| 3 · Hình ảnh | Nhận ra Hội An từ màu tường, mái ngói, ánh sáng và cảnh xa | Đề xuất |
| 4 · Thiết bị và offline | Chơi bằng bàn phím hoặc cảm ứng, mở lại khi mất mạng | Đề xuất kiểm chứng trên máy thật |
| 5 · Tuyến mới | Rẽ khỏi tuyến quen thuộc và tìm được đường về | Chờ chọn địa điểm và ranh giới |
| 6 · Bạn đồng hành | Rủ bạn đi cùng và mời nghe chuyện NPC | Ý tưởng dài hạn, chưa triển khai online |

Số phase từ 2 trở đi minh họa thứ tự theo phương án A. Nếu chọn B hoặc C, đổi thứ tự thực hiện các phần còn lại. Không có lịch phát hành cố định.

## Ba lựa chọn cho bản tiếp theo

Codex và Muse cùng đề xuất **A** vì tuyến đi về đã ổn định. Có thể thử một tương tác mới trên tuyến cũ trong lúc nhạc tạm hoãn. Kiểm nhanh trên điện thoại ngay từ bản thử để phát hiện sớm vấn đề hiệu năng.

| Chọn | Bản thử đầu tiên | Thứ tự ưu tiên | Đánh đổi |
| --- | --- | --- | --- |
| **A · Phố sống động hơn** | Một NPC bên đường gợi ý chi tiết cần quan sát ở Chùa Cầu | Chuẩn bị âm thanh → NPC → hình ảnh → kiểm đa thiết bị | Có thêm lý do khám phá ngay, nhưng lời thoại dễ lặp và cảnh xa chưa cải thiện |
| **B · Chơi ổn trên nhiều máy** | Chạy cùng hành trình trên Windows, Mac và điện thoại, thử mở lại khi mất mạng | Thiết bị → âm thanh → NPC → hình ảnh | Phù hợp nếu sắp gửi nhiều người chơi thử, ít nội dung mới trong lượt đầu |
| **C · Nhận ra Hội An ngay từ bến** | So sánh ba góc trước và sau khi chỉnh nhà vàng, mặt nước và ánh hoàng hôn | Hình ảnh → âm thanh → NPC → thiết bị | Thấy thay đổi sớm, cần kiểm tra tốc độ khung hình và vật che camera |

Cả ba phương án đều giữ nguyên việc hoãn nhạc. Chưa chọn phương án nào để triển khai. Chữ A ở bảng này chỉ thứ tự phát triển, độc lập với tên phương án nhạc trong brief.

## Phase 0 · Tuyến chính đã nghiệm thu

Từ Nguyễn Thái Học, người chơi tới bến nghe bác lái đò bằng E qua ba trang, rẽ trước cầu nhỏ, đi dọc kênh tới Chùa Cầu, qua Nguyễn Thị Minh Khai rồi trở về bến bằng cầu nhỏ.

[Muse xác nhận bản hoian-4e8d4217c1428862](qa/qa-hoian-4e8d4217c1428862.md) đạt 8 mục và 3 điểm camera trong một lượt, không tải lại hay dùng nút Về đường đi. Hai góc che thoáng qua đã ghi trong backlog. Giữ phím vật lý và thiết bị khác cần kiểm riêng.

## Phase 1 · Âm thanh Hội An

Mục tiêu là giúp người chơi nhận ra từng khu vực bằng âm thanh và vẫn tập trung được vào lời chỉ đường. Bản gốc để đối chiếu là `hoian-4e8d4217c1428862`.

### Trình tự

1. Chuẩn bị tiêu chí nghe thử theo [brief phương án A](qa/codex-brief-hoian-music-a-20261224.md). Chưa tạo nhạc, tải gói âm thanh hay thay đổi game.
2. Khi anh cho tiếp tục, làm demo riêng 60–90 giây, lưu nguồn và quyền sử dụng. Anh nghe hai vòng liên tiếp để đánh giá âm lượng, độ thưa và điểm nối.
3. Sau khi anh duyệt demo, thử tích hợp và kiểm chuyển vùng. Giọng bác lái đò, NPC mới và mở rộng bản đồ nằm ngoài đợt này.

### Các điểm kiểm tra đề xuất khi tích hợp

| Vị trí X/Z | Điều cần kiểm |
| --- | --- |
| Bến 2/0 | Khi mở thoại, nền hạ nhẹ rồi phục hồi sau trang cuối. |
| Bờ kênh 19/7 | Đi tới rồi lùi qua ranh giới không làm nhạc khởi động lại. |
| Chùa Cầu 25/17 | Chuyển góc nhìn không làm đổi vùng hoặc phát chồng hai lớp nhạc. |
| Cầu nhỏ 28/2 → bến | Trở về đúng âm lượng ban đầu. Nếu người chơi đã tắt âm thì vẫn im lặng. |

Muse kiểm thao tác và tuyến đi trên Chrome localhost. Anh đánh giá phần nghe. Ghi riêng hai kết quả trong biên bản GitHub theo mã build.

**Đề xuất bổ sung của Muse** · Chuẩn bị điều chỉnh âm lượng theo vùng, lưu tùy chọn tắt âm. Tiếng bước chân và âm báo giao diện chờ duyệt riêng. Chưa tạo giọng bác lái đò.

## Phase 2 · Một chuyện nhỏ trên đường

Đề xuất thử một người làm đèn bên bến. Sau khi nghe bác lái đò, người chơi có thể nhận lời tìm hiểu một chi tiết trên mái Chùa Cầu. Khi quay về, chọn mô tả đã quan sát để nghe đoạn kết. Chi tiết văn hóa cần được kiểm chứng trước khi viết thoại.

**Đạt khi** có thể bỏ qua nhiệm vụ mà vẫn hoàn thành tuyến chính. Nếu nhận, người chơi có thể hỏi lại, trả lời sai rồi thử lại, hoàn tất một lần và chơi lại từ đầu. NPC không chắn lối hoặc chiếm nút E của bác lái đò. Không thêm sưu tầm ký ức hay chụp ảnh.

## Phase 3 · Nhà vàng, ánh sáng và cảnh xa

Dựng thử một đoạn ven sông bằng hình khối 3D đồng nhất. Dùng [hai clip tham chiếu](qa/codex-brief-hoian-after-24589b2-20261223.md) cho màu, ánh sáng và nhịp máy. Giữ khoảng cách và thứ tự mốc trong game. Chưa cần Blender.

**Đạt khi** so ảnh ở bến, lúc rẽ và sau vài bước trong cả hai góc nhìn. Khi rẽ thấy mái hé cùng hàng chậu, sau đó thấy đủ hai đầu cầu mà không xoay tay. Góc 3 vẫn thấy nhân vật. Kiểm lại ba điểm che khuất cũ và so tốc độ khung hình trên cùng thiết bị.

## Phase 4 · Kiểm chứng trên thiết bị thật

Thử Windows và macOS với bàn phím, Android và iPhone với cảm ứng. Ghi thiết bị, trình duyệt, thời gian vào game và tốc độ khung hình tại bến, trên cầu, cạnh hàng chậu. Đo bản gốc trước khi chốt ngưỡng hiệu năng.

**Đạt khi** từng máy đã kiểm có thể tải lần đầu có mạng, đóng tab, mở lại offline và đi trọn tuyến. Kiểm giữ phím thật, đổi góc, thoại, xoay màn hình và khả năng đọc chữ. Ghi rõ thiết bị chưa thử. Minimap vẫn ở mức ý tưởng.

## Phase 5 · Chọn một đoạn phố để mở rộng

| Phạm vi đề xuất | Giá trị cho người chơi | Việc cần chốt |
| --- | --- | --- |
| Quanh Chùa Cầu | Thêm một lối rẽ ngắn từ mốc đã quen | Ngõ nào mở, điểm quay lại ở đâu |
| Châu Thượng Văn | Đi xa hơn dọc bờ sông | Hai đầu đoạn mô phỏng và lối nối vào bến |
| Cầu An Hội | Thêm một điểm nhìn sang phố cổ | Chỉ tới đầu cầu hay đi qua cầu |

Theo D08, giữ bác lái đò trên sông và giữ nguyên phạm vi bờ tây Nguyễn Thị Minh Khai. Đối chiếu Street View trước khi chốt [brief mở rộng](expansion-brief-template.md). Có thể rút ngắn quãng đường.

**Đạt khi** người chơi nhận ra điểm rẽ, đi và về được bằng cả hai góc nhìn, thấy rõ biên khu vực, không kẹt hoặc mất tiến độ tuyến cũ.

## Phase 6 · Cùng khám phá

Thử với hai người tại cùng địa điểm. Họ nhìn thấy nhau, có thể rủ nhau đi cùng. Khi một người bắt chuyện với NPC, bạn đồng hành nhận lời mời. Ai đồng ý cùng nghe và nhận chỉ đường. Ai từ chối vẫn đi riêng.

**Đạt khi** kiểm được nhận lời, từ chối, rời nhóm và mất kết nối giữa cuộc thoại. Mỗi người nhận tiến độ đúng một lần. Chế độ chơi đơn offline vẫn độc lập. Trước khi triển khai cần chốt cách tạo nhóm và lưu tiến độ.

## Cách cập nhật

Sau khi chọn hướng, ghi quyết định vào [decisions.md](decisions.md) và cập nhật thứ tự ngay trong file này. Theo dõi từng bản ở [status.md](../status.md). Muse kiểm trên Chrome localhost theo [phiếu QA](qa-handoff.md), lưu kết quả theo mã build trên GitHub. Giữ riêng những ý tưởng chưa duyệt trong backlog.
