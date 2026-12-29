# Phase 2 · Bát chè cho người làm đèn

**Dự thảo trình duyệt ngày 29/12/2026.** Codex và Muse đề nghị anh duyệt riêng đợt 2A. Chưa có thay đổi trong game. Bản đối chiếu là [hoian-989de04098386616](qa/qa-hoian-989de04098386616.md).

## Đề nghị duyệt 2A

Thêm **hai NPC tĩnh, một việc nhỏ tự nguyện**. Người chơi có lý do đi từ bờ sông qua Châu Thượng Văn tới Trần Phú, rồi tự chọn đường về. Bác lái đò là người quen ở cả đầu và cuối câu chuyện. Mục tiêu là xem người chơi có tìm được người thợ qua lời chỉ đường và muốn quay về kể cho bác nghe hay không.

| Điểm dừng | Người chơi làm gì | Game phản hồi thế nào |
| --- | --- | --- |
| Bến sông | Nghe bác kể đủ ba trang rồi đóng thoại | Giữ chỉ dẫn Chùa Cầu. Việc giao chè mới có thể nhận |
| Bạch Đằng gần Châu Thượng Văn | Ghé bà bán chè bên lề, chọn “Để cháu mang giúp” hoặc “Để lúc khác” | Bà chỉ đường qua Nguyễn Thái Học đến Trần Phú. Từ chối vẫn có thể quay lại |
| Trần Phú gần Châu Thượng Văn | Tìm người làm đèn và chọn giao chè | Thợ cảm ơn và nhờ nhắn bác lái đò. Giao một lần, hỏi lại vẫn nghe được lời nhắn |
| Bến sông | Tự quay về hoặc đi qua Chùa Cầu, sang Minh Khai rồi về theo cầu nhỏ | Chọn nhắn bác để khép chuyện. Có thể nghe lại chỉ đường. Không thay đổi mốc đến cầu |

**Lời thoại thử để anh hình dung nhịp điệu**

> Bà bán chè — “Cháu đi lên phố không? Mang giúp bà bát chè cho chú làm đèn nhé. Cứ theo Châu Thượng Văn, qua Nguyễn Thái Học, tới Trần Phú thì tìm chú.”
>
> Người làm đèn — “Vừa khéo, chú đang nghỉ tay. Cháu về bến thì nhắn bác lái đò là cái đèn trên thuyền sửa xong rồi nhé.”
>
> Bác lái đò — “Vậy tối nay bác lại có đèn đi đò rồi. Cảm ơn cháu!”

Đây là tình tiết hư cấu, chưa phải thoại chốt. Bát chè và lời nhắn chỉ là trạng thái câu chuyện. Không thêm vật phẩm, đổi ánh sáng, chụp ảnh, sưu tầm hay thu âm. Không cần tới cầu để giao chè, cũng không cần giao chè để tới cầu.

## Cách triển khai sau khi được duyệt

1. **Bố trí và thử tương tác.** Khảo sát hai vị trí trên bản đồ hiện tại. Đặt bà và người thợ lùi khỏi lối đi, tránh biển và vùng E của bác. Không dùng mặc định điểm X6 Z6 của bản phác thảo cũ cho người thợ vì nay đề xuất gặp trên Trần Phú. Kiểm cả hai camera trước khi cố định tọa độ. Không đặt NPC tại Lê Lợi hoặc cửa cầu.
2. **Hội thoại và tiến độ.** Dùng E hoặc chạm để trò chuyện, mỗi lần 2–3 trang ngắn. Chỉ hiện một lời mời có tên người nói. Trong thoại, thao tác chuyển trang không tự nhận nhiệm vụ. Chỉ chuyển bước khi xác nhận. Trước khi nghe bác hoặc gặp thợ quá sớm, NPC chỉ chào. Cho phép hỏi lại, thoát và quay lại bất kỳ lúc nào.
3. **Tách tuyến chính và phụ.** Theo dõi riêng các bước chưa nhận → đang mang chè → đang mang lời nhắn → đã nhắn bác. Không ghi đè hướng dẫn chính, không thêm mũi tên phụ. Tại bến giữ E của bác, cho chọn nhắn lời hoặc nghe lại. Đổi camera, đi lạc, qua cầu hay dùng Về đường đi không đặt lại nhiệm vụ. Lượt mới bắt đầu từ đầu. Chưa lưu qua phiên.
4. **Bàn giao.** Codex kiểm trạng thái, thao tác E và cảm ứng, đường đi và góc nhìn. Gửi Muse tab localhost mới, mã bản và [phiếu QA](qa-handoff.md). Mỗi kịch bản có lượt riêng, không tải lại hay dùng Về đường đi trong lượt. Lưu biên bản GitHub kèm ảnh, tọa độ, camera, bước nhiệm vụ và phần chưa thử.

## Nghiệm thu 2A

| Lượt | Kết quả cần thấy | Bằng chứng |
| --- | --- | --- |
| Bỏ qua | Từ chối hoặc không gặp NPC mới vẫn nghe bác, tới cầu đúng một lần, qua Minh Khai, về bến hiện E | Ảnh thoại, đến cầu, về bến |
| Làm trọn việc | Nhận chè, hỏi lại, giao, đi qua cầu, nhắn bác. Trò chuyện lại không lặp giao chè hay đoạn kết | Ảnh trước và sau từng lần chuyển bước |
| Đi khác thứ tự | Gặp thợ trước, đóng thoại, nhận muộn sau khi đã tới cầu hoặc quay về trước khi giao. Vẫn làm tiếp được và không báo đến cầu lần hai | Bảng trạng thái chính và phụ |
| Điều khiển | Bấm nhanh không bỏ trang hay chọn hộ. Đổi góc không mất tiến độ. Góc 1 đọc được thoại, góc 3 không che đầu chân. NPC không chắn đường, không giành E | Ảnh hai góc và thao tác chạm mô phỏng, tách riêng thiết bị thật |
| Giữ Phase 1 | Kiểm 9 giao lộ × hai trục × hai camera, hướng đông 90°, cổng 303° hai mốc 2×5 A, hàng chậu và cầu nhỏ 258° hai chiều | So với [biên bản gốc](qa/qa-hoian-989de04098386616.md), ghi sai số thực |

Sau 2A, anh chơi thử và quyết định có mở rộng trước khi chốt Phase 2. Đề nghị đánh giá riêng liệu bà có dễ gặp, lời chỉ đường có đủ rõ và đoạn kết có đáng để quay lại bến.

## Ý tưởng Muse cho đợt sau, chưa xin triển khai

| Vai hoặc việc | Vị trí dự kiến | Điều cần cân nhắc |
| --- | --- | --- |
| Thợ nhờ treo đèn, gặp người gác cầu | Phía Nguyễn Thị Minh Khai sau khi qua cầu | Tránh cổng đông 303°, vùng báo đến cầu và đường về qua hàng chậu |
| Cô bán vải | Nguyễn Thái Học gần số 134 | Muse gợi ý hỏi bà bán chè giá vải nhuộm. Cần lý do tự nhiên hơn và tránh làm rối điểm xuất phát |
| Ông sửa xe đạp | Hoàng Văn Thụ gần cuối tuyến | Nhờ lấy bơm ở tiệm vải. Cần giải thích mối liên hệ giữa hai tiệm và giữ biển Hết tuyến |

Gói ban đầu của Muse có năm NPC mới. Đợt 2A chỉ dùng hai vai, chưa yêu cầu đi hết ba trục. Các vai người trông hội quán và chủ nhà cổ trong [brief cũ](expansion-hoang-van-thu-20261224.md) vẫn là ý tưởng. Chưa mở thêm đường, chưa làm online. Âm thanh theo [D12](decisions.md) chỉ bắt đầu sau khi hoàn thành toàn bộ Phase 2.
