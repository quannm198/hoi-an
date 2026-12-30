# Phase 2A · Từ khách lạ đến người quen

**30/12/2026 · Đã duyệt triển khai hướng C theo D15.** [D14](decisions.md) · [Bản đối chiếu 989de040](qa/qa-hoian-989de04098386616.md) · [Nhật ký thiết kế](design-log.md)

## Một lần qua cầu, một lần ghé phố

Người chơi đến Hội An vì muốn tìm Chùa Cầu. Khi trở về, họ có thể nhận ra một người từng chào mình, giúp bà một việc và mang về cho bác lái đò một câu chuyện. **Dấu hiệu thành công là người chơi nhận ra người trong phố cũng nhớ mình**, kể cả khi họ chưa nhận việc.

### Lượt đi · Giữ nguyên bất ngờ ở khúc rẽ

1. Nếu chủ động ghé bà bán chè hoặc thợ đèn sớm, người chơi chỉ nghe lời chào ngắn. Không tiết lộ việc giao chè, vị trí thợ hoặc chi tiết mái. Không tự mở thoại hay hướng người chơi rẽ khỏi bờ sông.
2. Tại bến, giữ nguyên ba trang chỉ đường của bác. Theo bờ sông, rẽ phải ngay trước cầu nhỏ. Vừa rẽ thấy hàng chậu bờ bên kia cùng một đoạn mái sau tường vàng. Đi thêm vài bước thấy đủ hai đầu cầu, không cần xoay tay. Góc 3 vẫn thấy nhân vật.
3. Giữ nguyên mốc **Đã đến Chùa Cầu** sau khi nghe bác và lên cầu. Chỉ sau mốc này bà mới có thể ngỏ lời. Không hiện thông báo nhiệm vụ tại cầu, không đặt NPC hay điểm treo đèn ở cổng đông.
4. Tuyến bác chỉ giữ cảnh hé mái. Người tự đi tắt qua Trần Phú vẫn được đi, kể cả lần đầu. Không khóa đường, tự xoay máy về cảnh cũ hoặc yêu cầu chứng minh đã nhìn thấy mái. Đến cầu trước khi nghe bác vẫn theo quy tắc Phase 1.

### Lượt về · Một lời nhờ, không bắt buộc

- **Bà bán chè** ở lề Bạch Đằng gần Châu Thượng Văn, nhìn thấy từ tuyến về dọc sông Z1–2,8. Dùng E hoặc chạm khi ở gần. Bà nói rõ người nhận và tên phố trước khi chọn. Bà chỉ mời khi người chơi chủ động nói chuyện. Đi thẳng về bến là kết thúc hợp lệ, không nhắc nợ, không phạt. Quay lại vẫn có thể nhận.
- **Thợ đèn** ở lề Trần Phú gần Châu Thượng Văn. Bà chỉ người chơi đi theo Châu Thượng Văn, qua Nguyễn Thái Học tới Trần Phú. Người chơi dựa vào biển phố, có thể hỏi lại. Thợ nhận chè rồi tự kể về con kênh và chiếc đèn của bác. Không có câu đố hoặc điều kiện chọn đúng. Không giả định người chơi đã đi qua kênh.
- **Bác lái đò** vẫn ở bến. Người chơi chọn nhắn bác chiếc đèn đã sửa xong hoặc nghe lại chỉ đường. Bác cảm ơn, sau đó nhớ lời nhắn trong các lần gặp tiếp theo. Không lặp cảnh kết hay báo đến cầu lần nữa.

## Lời thoại tham chiếu và điều mỗi người nhớ

| Tình huống | Bà bán chè | Thợ đèn | Bác lái đò |
| --- | --- | --- | --- |
| Lần đầu, chưa tới cầu | “Chào cháu, đi dạo sớm thế?” | “Chào cháu, chú đang uốn nan.” | Giữ ba trang gốc |
| Đã chào, ghé lại trước cầu | “Cháu lại ghé đấy à?” | “Lại ghé xem chú làm à?” | Vẫn nghe lại chỉ đường |
| Đã tới cầu, chưa nhận việc | Nếu từng gặp, “À, cháu lúc nãy! Bà nhờ chút được không?” Nếu mới gặp, “Chào cháu, bà nhờ chút được không?” | Chào theo lần gặp, không tự nhận chè | Chào khi trở về, hỏi thăm Chùa Cầu |
| Đang mang chè | “Cháu cứ theo Châu Thượng Văn, qua Nguyễn Thái Học…” | Nếu từng gặp, “À, cháu quay lại rồi!” Chỉ nhận khi chọn giao chè | Nhớ bát chè và nhắc chỗ thợ đèn, không nhận lời nhắn sớm |
| Đã giao chè | Bà hỏi đã gặp chú chưa. Có thể báo đã đưa chè, kể cả sau khi nhắn bác. Bà cảm ơn và nhớ việc ấy | Nghe lại lời nhắn, không giao lần hai | Chọn nhắn bác hoặc nghe lại chỉ đường |
| Đã nhắn bác | Vẫn nhận ra khách cũ | “Chè bà nấu ngon thật đấy.” | “À, cháu báo tin cái đèn cho bác đây rồi! Đi dạo thêm à?” |

**Đoạn nối câu chuyện của thợ đèn**, lời hư cấu để duyệt giọng kể

> “Từ hàng chậu bên kia kênh nhìn sang, mái cầu cong lên một chút ở hai đầu. Hồi mới học uốn nan, chú hay ra đấy ngồi ngắm. À, gặp bác lái đò thì nhắn giúp chú, cái đèn trên thuyền sửa xong rồi nhé.”

Trước khi chốt thoại, đối chiếu hướng nhìn và dáng mái với cảnh thực sự dựng trong game. Không biến ký ức nhân vật hư cấu thành tư liệu lịch sử.

## Quy tắc tương tác đã duyệt

- Hai NPC tĩnh mới. Chỉ hiện nút trò chuyện khi ở gần. Bà chỉ nhờ sau mốc đến cầu và khi người chơi mở thoại, không gọi từ xa. Chọn “Để cháu mang giúp” hoặc “Để lúc khác”. Không hiện hai nút E, không tự chọn khi bấm nhanh. Thoát giữa chừng không xác nhận thay người chơi.
- Mỗi NPC nhớ riêng lần trò chuyện thực sự, không tính đi ngang. Bà không tự biết chuyện ở tiệm. Thợ không biết bác đã nhận tin. Lời chào nhận ra khách chỉ dùng khi từng gặp. Ghi nhớ trong một lượt chơi, bắt đầu lượt mới thì xóa. Chưa lưu qua phiên.
- Tiến độ phụ tách khỏi tuyến chính. Chưa nhận → mang chè → mang lời nhắn → đã nhắn. Chỉ chuyển một lần khi xác nhận. Nếu đóng sau khi giao, có thể hỏi lại thợ. Đổi camera, đi lạc, ghé bến sớm hoặc quay lại cầu không làm mất bước.
- Giữ biển và tên phố. Theo D16, một mũi tên chỉ lối theo camera và đường đi thực tế. Khi quay về gần Châu Thượng Văn, gợi ý ghé bà, vẫn có thể bỏ qua. Khi mang chè, ẩn toàn bộ hướng chính, cho xem lại. Nếu chưa qua Minh Khai, khi mang tin cũng không mặc định chỉ ngược ra cầu. Khi mang lời nhắn, tiếp tục dùng hướng về bến nếu tuyến chính đang ở bước đó. Không tự đánh dấu đã qua Minh Khai.
- Không thêm túi đồ, chụp ảnh, sưu tầm, điểm thân thiết, âm thanh, đường mới hoặc NPC Lê Lợi. Bà cầm bát chè, việc mang chè được thể hiện qua lời thoại và HUD. Không cần làm cả năm NPC để thử câu chuyện.

Theo [D17](decisions.md), bản thử dùng một la bàn 3D trên đầu ở góc 3, phía trên chỉ dẫn khi ở góc 1. Vạch trắng theo hướng nhân vật, kim vàng và HUD cùng chỉ bước đi được. Đến đúng đích thì hiện tên và E. Có thể trò chuyện với người bên đường bằng nút tên. Sau khi nhắn bác hoặc về bến trò chuyện mà chưa nhận chè, hiện “Dạo phố tự do”. Bỏ qua bà vẫn có thể quay lại xin nhận việc.

## Thứ tự triển khai

1. Codex đối chiếu điểm đứng ở hai camera, thử cả đường sát sông và sát nhà. Bản thử đặt bà tại X6,05 Z3,80, thợ ở X6,05 Z19,05 thay cho X6 Z6. Tránh cột, biển, vùng E của bác và góc hé mái.
2. Làm lời chào và lựa chọn E/chạm, sau đó nối các bước giao chè và nhắn bác. Kiểm tiến độ chính độc lập, chơi đơn offline.
3. So bản gốc bằng ảnh và kiểm thử. Gửi Muse [phiếu QA](qa-handoff.md) với mã bản mới trên localhost. Giữa các lượt chọn ? → Bắt đầu chuyến mới → Bắt đầu lại → Bắt đầu chuyến đi. Mỗi nhánh độc lập đi một lượt liên tục, không tải lại, không dùng “Về đường đi” trong lượt. Ghi riêng phần chưa thử.
4. Anh chơi thử xem có tự tìm được bà, có nhớ vì sao ghé thợ và có muốn gặp lại bác không. Anh quyết định khép Phase 2 hay mở rộng. Chưa tự mở 2B hay Phase 3.

## Tiêu chí nghiệm thu

| Lượt | Cần chứng minh |
| --- | --- |
| Đi theo bác, bỏ qua bà | Cả góc 1 và 3 có ảnh vừa rẽ và sau vài bước, không xoay tay. Không có gợi ý phụ che mái hay hàng chậu. Qua Minh Khai, về bến hiện E dù chưa gặp bà |
| Gặp sớm, trở lại | Trước cầu chỉ chào. Sau cầu bà nhận ra người đã nói chuyện. Người chỉ đi ngang nhận lời chào lần đầu. Thử từ chối, quay lại và nhận |
| Nhận và hoàn thành | Gặp bà từ đường về, hỏi lại đường, giao chè, nghe thợ kể, đóng và hỏi lại, nhắn bác đúng một lần. Trò chuyện lại với cả ba và đối chiếu bảng trên |
| Đi tắt lần đầu | Nghe bác, rẽ Châu Thượng Văn lên Trần Phú. Đến cầu rồi quay đầu trước Minh Khai, vẫn nhận được chè. Thử ẩn và xem lại hướng chính. |
| Gặp thợ trước bà trên đường về | Chưa có chè thì chỉ chào. Nhận chè rồi ghé bến sớm, đổi camera, sau đó tiếp tục. Không khóa tiến độ, không yêu cầu biết chi tiết ở kênh, không lặp mốc cầu |
| Kiểm kèm 5 lượt | Góc 1 không che tầm nhìn, góc 3 đủ đầu chân. E nhanh tại bà, thợ và bác không được tự nhận, giao, nhắn. Giữ 9 nút × 2 hướng × 2 góc, 90° nhìn đông, hai mốc 303° sau 2×5 A, 258° qua hàng chậu và cầu nhỏ. Thử E, chạm và chơi lại. Ghi riêng kiểm thử mô phỏng, giữ phím thật và thiết bị thật |

Bằng chứng gồm ảnh trước/sau ở khúc rẽ và từng tương tác, tọa độ, góc máy, lựa chọn, bước chính và bước phụ. Lưu biên bản theo mã bản trên GitHub.

## Ý tưởng Muse cho đợt sau, chưa xin triển khai

| Vai hoặc việc | Vị trí dự kiến | Điều cần cân nhắc |
| --- | --- | --- |
| Thợ nhờ treo đèn, gặp người gác cầu | Phía Nguyễn Thị Minh Khai sau khi qua cầu | Tránh cổng đông 303°, vùng báo đến cầu và đường về qua hàng chậu |
| Cô bán vải | Nguyễn Thái Học gần số 134 | Muse gợi ý hỏi bà bán chè giá vải nhuộm. Cần lý do tự nhiên hơn và tránh làm rối điểm xuất phát |
| Ông sửa xe đạp | Hoàng Văn Thụ gần cuối tuyến | Nhờ lấy bơm ở tiệm vải. Cần giải thích mối liên hệ giữa hai tiệm và giữ biển Hết tuyến |

Gói ban đầu của Muse có năm NPC mới. Đợt 2A chỉ dùng hai vai, chưa yêu cầu đi hết ba trục. Các vai người trông hội quán và chủ nhà cổ trong [brief cũ](expansion-hoang-van-thu-20261224.md) vẫn là ý tưởng. Chưa mở thêm đường, chưa làm online. Âm thanh theo [D12](decisions.md) chỉ bắt đầu sau khi hoàn thành toàn bộ Phase 2.
