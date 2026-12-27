# Nhật ký lựa chọn thẩm mỹ và thiết kế

Đây là những lựa chọn người triển khai tự đưa ra. Bản chạy được hoặc kết quả QA đạt chưa đồng nghĩa với việc chủ dự án đã duyệt thẩm mỹ. Xem [các quyết định đã chốt](decisions.md) để đối chiếu.

Khi có thay đổi, thêm dòng ngay lúc quyết định. Ghi ngày hoặc mã bản, chi tiết đã chọn, lý do, đánh đổi, bằng chứng và trạng thái. Nếu đổi ý, giữ dòng cũ và dẫn tới dòng thay thế.

## Phase 1 · hoian-c52962cff061c0ad

Ghi hồi cứu từ mã và ảnh thử. [Brief](expansion-hoang-van-thu-20261224.md) quy định năm đường, ranh giới và khả năng đi vòng. Các chi tiết dưới đây là cách diễn giải tạm thời cho bản dựng thô, chưa duyệt.

| Mã | Lựa chọn | Lý do và điểm cần kiểm |
| --- | --- | --- |
| TK01 | Nắn phố thành hai vòng chữ nhật. Châu Thượng Văn và Hoàng Văn Thụ ở X 7,5 và −33. Bạch Đằng, Nguyễn Thái Học, Trần Phú ở Z 2, 10,5 và 17,5. | Dễ thử sáu nút giao. Độ cong, độ rộng và tọa độ là quy ước trong game, có thể khiến phố quá đều. |
| TK02 | Lát ba trục bằng màu cát sáng, xám nâu và đất nung. Hai đường ngang có vạch lát ngang, các trục chính có viền sáng. | Giúp nhận hướng khi chưa nhìn thấy biển. Cần xem màu có đủ khác trên màn hình nhỏ. |
| TK03 | Lặp các căn một và hai tầng, năm sắc vàng đất, cửa gỗ tối, chớp xanh xám, đèn lồng dưới mái. | Tạo nhịp mặt phố với ít mẫu nhà. Dãy nhà có thể trông lặp, nhất là khi nhìn dọc phố. |
| TK04 | Biển hai mặt xanh đậm, viền vàng, chữ kem. Tên đường ngang nằm cao hơn tên trục chính. Nhãn giao lộ ghép hai tên, thu nhỏ trên điện thoại. | Đọc được từ hai hướng. Cần kiểm tra biển gần camera và nhãn dài khi xoay màn hình. |
| TK05 | Dùng cánh cửa gỗ và biển “Hết tuyến” ở biên đông, lan can thấp ven sông. Đánh dấu Lê Lợi bằng cửa đóng ở X −15,2. | Giữ thứ tự giao cắt mà chưa mở thêm tuyến. Cửa và biển là ký hiệu giới hạn trò chơi, dễ bị hiểu nhầm là phố thật bị đóng. |
| TK06 | Dời cây gần lối Nguyễn Thái Học và thay một số mặt nhà cũ để mở đường ngang. | Thử đi lệch cho thấy cây chắn đường. Cần so lại khoảng trống và bóng cây với cảnh cũ. |
| TK07 | Thử camera tự do trên phố mới rồi thay bằng khung gần giống trên sàn cầu, ưu tiên thấy chân nhân vật. | Ảnh đầu bị cắt chân. Khung mới hạn chế ngắm dọc khi kéo chuột ở góc 3. Kiểm độ mượt khi vào và ra phố. |
| TK08 | Chọn tọa độ X/Z cho người làm đèn (6/6), hội quán (−22/18,9), chủ nhà cổ (−5/9,3), điểm ngắm cầu (9/1). | Để trống lòng đường. Đây là điểm dự kiến, chưa có NPC mới hoặc nhiệm vụ. |
| TK09 | Đổi đích mũi tên theo vị trí trong lưới và tiến độ gặp bác. Ưu tiên dẫn tới ngã rẽ trước khi trỏ về cầu hoặc bến. | Tránh hướng xuyên dãy nhà. Cần thử đi ngược và quay đầu giữa hai giao lộ. |

Đối chiếu mã bản dựng trên PC trong `src/world/district.ts`, `src/world/scene.ts`, `src/main.ts` và `src/style.css`.

### Đối chiếu sau [QA của Muse](qa/qa-hoian-c52962cff061c0ad.md)

- **TK05 · Thay thế riêng phần Lê Lợi.** [Brief cập nhật ngày 27/12](qa/codex-brief-hoian-after-c52962cf-20261226.md) ghi nhận yêu cầu mở đường cắt có nhãn nối ba trục. Biên đông vẫn là Hoàng Văn Thụ. Bản c52962cf vẫn có cửa đóng.
- **TK01, TK04, TK09 · Cần xem lại.** Kiểm thử theo tọa độ tới được sáu nút giao, nhưng Muse chưa tìm được Hoàng Văn Thụ qua chỉ dẫn trong game. Cần kiểm riêng khả năng tự tìm đường.
- **TK02, TK03 · Cần xem lại.** Muse thấy mặt đường Châu Thượng Văn giống ván cầu, cửa và cửa sổ thiếu chiều sâu.
- **TK07 · Chưa đạt.** Nhân vật mất sau tường ở X9,66 Z4,38, camera 33°. Khung gần còn cắt chân ở dốc tây và đầu hàng chậu.

## 27/12/2026 · Sửa theo brief Muse c52962cf

Anh duyệt Lê Lợi nối ba trục và giữ biên Hoàng Văn Thụ. Các lựa chọn dưới đây do Codex tự đưa ra, chờ kiểm tra.

- TK10 · Giữ tâm Lê Lợi tại X −15,2 của cửa đóng cũ. Chia lại hai dãy nhà, chừa lòng đường 4 đơn vị. Dùng biển xanh viền vàng ở chín nút, ghi hướng đi đông trên mặt biển nhìn từ phía cầu và tên phố ở cổng cuối để dễ nhận ra biên. Kiểm tra cả hai chiều.
- TK11 · Khi tường hoặc cột sát lưng, tìm góc trống gần hướng cũ, hạ tâm khung về thân người ở bờ tây. Rủi ro đổi hướng đột ngột. Kiểm tại mốc Muse và khi lùi.
- TK12 · Dùng đá sáng lát so le để phân biệt với cầu, gờ cửa và bậu nổi để bắt sáng, móng đá dưới nhà, chân nhân vật đứng hơi lệch. Kiểm ở góc nghiêng và sát bậc.
- TK13 · Giữ câu nhiệm vụ trước thoại, chỉ thay hướng mũi tên theo ngã rẽ. Dùng đá lát dẫn tới chân dốc đông và cho trượt dọc mép khi tiến vào lan can. Kiểm đi dọc phố, vào cầu và quay về.
- TK14 · Bỏ hộp va chạm bậc dài 4,9 vì chặn lượt về tại X15,61 Z2,35. Thu cả bậc cong còn 3,6 và chừa dải đi lệch trên Bạch Đằng. Kiểm lại bằng test lượt về.
- TK15 · Ảnh le-nguyen-v của bản 0bad2e1e cho thấy còn nền trơn giữa hai dãy mới. Áp cùng dải đá của hai đường ngang để dễ đọc hướng nối. Giữ Lê Lợi ở mức đường cắt.

### Kiểm tra trước bàn giao · hoian-3a588c81f21a8e7d

12/12 test đạt. TK10, TK13–15 đi được cả chín nút và về X2 Z−0,04 bằng Playwright offline, nút trò chuyện hiện lại. TK11 ở X9,66 Z4,38 hướng 33° trước sửa khoảng cách camera bằng 0, sau sửa khoảng 2,66. Test chiếu đầu và chân trong khung tại tám vị trí × năm hướng. Chưa xác nhận che khuất thực tế, độ mượt khi quay, tự tìm đường và hình ảnh TK12. Chờ Muse đánh giá độc lập trên Chrome.
