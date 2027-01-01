# Nhật ký lựa chọn thẩm mỹ và thiết kế

Đây là những lựa chọn người triển khai tự đưa ra. Bản chạy được hoặc kết quả QA đạt chưa đồng nghĩa với việc chủ dự án đã duyệt thẩm mỹ. Xem [các quyết định đã chốt](decisions.md) để đối chiếu.

Khi có thay đổi, thêm dòng ngay lúc quyết định. Ghi ngày hoặc mã bản, chi tiết đã chọn, lý do, đánh đổi, bằng chứng và trạng thái. Nếu đổi ý, giữ dòng cũ và dẫn tới dòng thay thế.

## 01/01/2027 · Phase 2A · Dốc tây và đường đến quầy chè

- **Chủ dự án** yêu cầu A3 rồi W8 tại dốc tây cho cùng kết quả khi đi liền hoặc nghỉ 2 giây, W ngoài đường không bị kéo và chỉ dẫn qua cổng đông dẫn tới bà bán chè. Chỉ kiểm lại hai cách đi và một chuyến trọn việc. Các mục khác để 2B theo [brief](qa/codex-brief-hoian-after-7cd45751-20270101.md).
- **Muse** ghi nhận [điểm lỗi](qa/qa-hoian-7cd457518d34cc8f.md) ở X35,92 Z20,07, khác điểm 6 X35,14 Z20,74. W từ X35,93 Z15,09 lên mép dốc ở Y0,07. Biên bản không ghi hướng phím của phép đo W.
- **Codex chọn thử** dùng mép sân lát và ranh đường hiện có để nhận diện bước ngang vào cầu. Giữ ý định qua cầu khi đứng yên. Khi đi chéo dọc đường, thử trượt theo chân dốc thay vì bước lên mép đá. Hướng 33° cho W là suy luận từ độ dịch chuyển X−2,08 Z+3,20. Kiểm thêm hướng đi thẳng vào cầu để tránh chặn lối. Dùng điểm 7 trong chế độ đo riêng để lặp đúng phép thử đường phố.
- **Codex chọn thử** đổi cả đích của kim và chữ ngay khi rời sàn về phía đông. Tránh nhắc qua cầu nhỏ ở bờ đông. Giữ quyền đổi ý đi Minh Khai, từ chối lời nhờ và các chặng sau khi nhận chè.
- **Kết quả cục bộ · hoian-c431942ce9ad0db6** · Trước sửa, điểm 6 đã lên được sàn cả hai cách nhưng mốc lệch của Muse hụt cả hai. Loại bỏ hai ngưỡng X khác nhau để bắt đầu và duy trì bước vào cổng. Trên bản mới, cả [đi liền](qa/c431942c/west-w8-0.jpg) và [nghỉ 2 giây](qa/c431942c/west-w8-2000.jpg) đều lên sàn. Ở mốc lệch, thử chạm nhanh và giữ từng nhịp 112 ms, gồm [A3](qa/c431942c/offset-112-2000-a3.jpg) và [W8](qa/c431942c/offset-112-2000-w8.jpg). Sai số làm tròn ở chân dốc từng cho Y lớn hơn 0 rất nhỏ dù HUD ghi 0. Đã dùng cùng biên chân dốc cho va chạm và cao độ. W ở 33° từ [mốc 7](qa/c431942c/street-before.jpg) từng [leo mép](qa/c431942c/old-street.jpg), nay [đi dọc đường ở Y0](qa/c431942c/street-after.jpg). Vẫn chủ động đi thẳng lên cầu được.
- **Kết quả chỉ đường** · So [dốc đông cũ](qa/c431942c/old-east-ramp.jpg) với [dốc mới](qa/c431942c/east-ramp.jpg) và lúc [đổi ý sang Minh Khai](qa/c431942c/east-ramp-turn.jpg). Theo các phím gợi ý từ [đường bên cổng đông](qa/c431942c/shortcut-east-exit.jpg) đến [bà bán chè](qa/c431942c/shortcut-seller-by-hud.jpg). Chờ [Muse kiểm độc lập](qa/handoff-hoian-c431942ce9ad0db6.md) và chủ dự án chốt 2A. Không đổi bố cục hoặc mỹ thuật.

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

## 28/12/2026 · Brief 3a588c81

Muse yêu cầu sửa HUD, hướng đi, cổng đông và góc 3. Giữ các cảnh hé mái và chức năng đã đạt. Codex chọn các chi tiết dưới đây để thử.

- TK16 · Giữ một câu mục tiêu cho mỗi chặng. Mũi tên kèm phím tương ứng theo trục điều khiển, kể cả khi camera tự xoay. Dò lối trên lưới nửa đơn vị có va chạm để tránh chỉ xuyên nhà. Kiểm bằng cách bám chỉ dẫn từ các giao lộ.
- TK17 · Làm nền đá đỡ kín mép đông, kéo vệt đá sáng hình chữ L tới chân dốc và hạ các viên lát từng nổi trên dốc. Tách biển tên và dòng cuối tuyến ở X âm. Chưa chuyển biên theo i73, đã hỏi Muse về dấu tọa độ.
- TK18 · Dùng vùng tránh camera cho lá, biển và lan can thấp, giữ bàn chân lệch nhẹ theo chiều ngang khung khi nhìn nghiêng. Lát đá xám xen sắc thay vân nâu, thêm chớp cửa, chân trụ và kè đá. Kiểm lại ở cầu nhỏ, hàng chậu, cửa phố và bến.
- TK19 · Bỏ phương án hai biển giữa cửa. Ảnh edge-tran-v của bản 99ff1646 cho thấy đầu và vai che chữ. Chuyển tên phố lên xà trên, đặt dòng hết tuyến ngay dưới, cùng cao hơn nhân vật. Nới nhãn giao lộ trên máy tính để giữ trọn tên phố.
- TK20 · i58 đi chéo 303° trước sửa dừng ở X21,4 Z14,879. Chọn trượt theo mép khi chạm cột rồi đi vòng chân trụ ở dốc, chỉ tác động vùng tiếp giáp. Kiểm lại đầu đông và tuyến cũ.
- TK21 · Bản 30c59aa8 còn xà cắt ngang dòng dưới và góc 1 cắt đỉnh. Gộp thành một biển ngang cao 2,54 đặt trước xà tại X−35,18, kiểm lại ảnh cả hai góc từ X−33. Biên đi bộ không đổi.
- TK22 · Ảnh góc 1 ở Nguyễn Thái Học cho thấy nhãn HUD chạm chữ đầu. Hạ tâm biển từ 2,54 xuống 2,37 để chữ nằm giữa HUD và đầu nhân vật khi đứng tại X−33.

### Kết quả · hoian-d8454900b5eeb4a7

Muse đã đính chính i73 là bờ tây và rút kết luận về ngõ Lê Lợi do thiếu ảnh X âm (502d270). 15/15 test đạt, gồm các chặng bám phím HUD, i58 và kiểm khung tại tám điểm. Playwright Edge offline đi qua chín giao lộ, qua cầu rồi về bến, kiểm riêng tuyến cũ hai góc. [Ảnh hai góc ở Lê Lợi và Hoàng Văn Thụ](qa/d8454900) chụp bằng Playwright. Chữ trên biển đọc được từ X−33. Chờ Muse kiểm độc lập che khuất khi đi, chân, móng và vật nghi nổi i55/i81. Chưa đủ dữ liệu xác định vật này, giữ nguyên mái chèo bác lái đò.

## 28/12/2026 · Brief d8454900

Muse yêu cầu giữ tuyến chính, giảm che khuất và kiểm dốc đông. Các lựa chọn của Codex đang thử:

- TK23 · Đặt máy dọc lối khi đi giữa hàng chậu và dọc trục cầu nhỏ trong phạm vi lan can. Ưu tiên thấy cả đầu lẫn chân. Hướng phím giữ nguyên. So sánh ảnh dựng lại và kiểm cả hai chiều.
- TK24 · Thu tán cọ, dời chậu về mép kè, giữ số chậu và nhịp cũ để cảnh hé mái vẫn nhận ra. Bổ sung độ sâu cửa bằng chớp nan và bậu, dùng đá lát ngắn thay các vệt dài. Kiểm ảnh cận cảnh.
- TK25 · Tách kiểm tra đặt máy tại mốc báo lỗi trên máy chủ thử khỏi lượt chơi thật. Tọa độ nằm ngoài lối đi cần kiểm thêm điểm gần nhất tới được bằng phím.
- TK26 · Ảnh ban đầu i57–i59 cho thấy camera tự chuyển sát mắt, i60–i61 bị cắt chân. Bản thử 1 khắc phục nhưng ở mép dốc tây cũ mất căn giữa. Giữ căn giữa suốt bờ tây, chỉ ép máy dọc đường trong phạm vi chậu. Xóa các thanh trang trí rải ngẫu nhiên vượt khỏi bến, khép đầu hàng đá so le.
- TK27 · X9,66 Z4,38 đặt hướng 33° nhưng máy tự né thành 287°. Dời cột biển vào phía trong nút Bạch Đằng và thu mặt tiền sát góc để giữ hướng 33°. Biển chỉ Nguyễn Thái Học đặt trên cột sẵn có. Khi đứng nghiêng dùng khớp hông thay cho dịch cả chân.
- TK28 · Lượt A3/W8 qua cả hai phía nhưng kéo 76 px ở phố tây làm máy quay 86° thay vì khoảng 26°. Khi đủ chỗ giữ trọn người bằng khung cận, cho máy thu ngắn theo hướng kéo trước khi đổi góc. Kiểm lại hai lần kéo và các điểm cũ sát tường.

### Kết quả · hoian-c5f315a8503acaa5

TK23–28 đã thử trên Edge. Bản đầu ở i57, i58, i59 ẩn nhân vật, i60 và i61 cắt chân. [Ảnh sau sửa](qa/c5f315a8) thấy đầu và chân tại các mốc này. Hướng máy tự đổi trong đoạn hẹp, cần Muse đánh giá khi đi liên tục. Ở X9,66 Z4,38 máy giữ 33°. Sau chỉnh khung cận phố tây, cả hai lượt kéo 76 px và 200 px đạt. Đã dùng cùng công thức FOV của game trong kiểm thử phép chiếu.

Ảnh i*, walk, corner, east và chau do tests/camera-probes.mjs đặt tư thế trên máy chủ thử, không chứng minh người chơi tự đi được đến mọi tọa độ. Riêng X33,64 Z9,23 vượt mép đi bộ X33, có thêm ảnh walk tại X32,63. Thử phím A từ X21,40 Z14,78, hướng nhân vật 303° lên sàn X20,73 Z17,00 Y0,19. Ảnh corner-first/third, edge-* và chau-nguyen* thuộc các lượt Playwright trên bản đóng gói. Chờ Muse kiểm chất lượng khi di chuyển, các chi tiết móng, vệt gỗ và che khuất còn sót.

## 28/12/2026 · Nhóm A sau QA c5f315a8

Anh chốt tiêu chí A/B, xem [cổng Phase 1](qa/phase1-exit-gate-ab-20261228.md). Muse và Codex thống nhất X21,40 Z14,78 (hoặc Z14,59) là điểm bắt đầu Y0. Chỉ dùng A với hướng điều khiển 33° đến sàn X19,64–33,32 Z15,298–18,702 Y0,19. Mép X33 ở hàng chậu hợp lệ.

- TK29 · Bỏ ép hướng camera sang hai trục vuông góc ở cầu nhỏ và hàng chậu. Giữ hướng kéo, làm mờ cục bộ chậu hoặc đoạn lan can ở giữa ống kính và người chơi. Giữ nguyên va chạm vật lý. Kiểm góc 258° qua cả hai chiều, theo dõi đầu và chân.
- TK30 · Đặt biển Lê Lợi ở phía đối diện người đang nhìn đông. Chỉ hiện biển gần, mỗi mặt cột một tên, giữ một biển Hết tuyến ở Bạch Đằng và tên giao lộ ở hai điểm còn lại. Kiểm HUD ở i73, i34, i63.
- TK31 · Mũi tên biểu thị hướng đi trên màn hình, chữ biểu thị phím thật. Tách hướng điều khiển khỏi hướng camera trong bảng QA. Tại cổng đông chia bước bấm nhanh A thành các bước nhỏ liên tục để không phụ thuộc tốc độ khung hình. Kiểm hai điểm xuất phát với cả bấm và giữ.
- TK32 · Ảnh thử i34 tại X7,5 Z10,5 còn thấy Trần Phú phía trước. Chuyển bảng Nguyễn Thái Học qua mép đối diện, giới hạn tên hiện theo nút giao gần nhất để tránh đọc nhầm. i73 và i63 nhìn đông đã đọc được chữ. Gắn nhãn Cầu nhỏ theo đúng mép sàn khi về.

### Kết quả · hoian-888ab47c73507bd7

18/18 test đạt. [Ảnh kiểm tra của Codex](qa/888ab47c) gồm edge-* chụp bằng Playwright trên bản đóng gói và các mốc còn lại đặt tư thế trên máy chủ thử. Bài thử giữ A từ Z14,78 tới X20,81 Z17,00 Y0,19. Bấm rời từ Z14,59 tới X19,25 Z14,81 sau 6 lần, X19,76 Z16,98 Y0,19 sau 11 lần. Số lần chỉ để tham khảo. Thử camera dọc cầu nhỏ tới hàng chậu và ngược lại, giữ hướng phím 258°, ảnh i112–i116 giữ hướng máy 258°. Tại i140 gợi ý S về bến. Ảnh i34 và i73 đọc đúng tên. Kiểm riêng tuyến chơi offline, A3/W8 và chín giao lộ đạt. Chờ Muse xác minh độc lập chuyển cảnh, mũi tên, độ rõ của biển và che khuất khi di chuyển.
### 29/12/2026 · TK33 · Biển tại chín giao lộ

- Anh yêu cầu đọc được hai mặt, tránh che người và bị HUD cắt. Muse ghi nhận i20–i38, i90 và yêu cầu giữ một thông báo hết tuyến.
- Em chọn ghép hai tên thành hai dòng trên một biển xanh viền vàng, hai mặt có cùng nét chữ xuôi. Khi góc nhìn quá xiên, quá gần, khuất hoặc sát HUD, chuyển chính nội dung biển sang vị trí an toàn trong khung hình tại nút giao. Đánh đổi là biển có thể tách khỏi cột khi đổi hướng. Không đổi va chạm người chơi. Giữ một dòng phụ Hết tuyến ở Bạch Đằng × Hoàng Văn Thụ.
- Đang thử. Kiểm tra cả hai phía ở 9 nút, hai camera, màn hình hẹp và các tọa độ Muse, sau đó chạy lại tuyến cũ.
- TK34 · Ảnh tái hiện i30 hướng 33° cho thấy camera ép sát người. Em đưa cột biển vào nhóm vật cản mờ khi đứng giữa người và ống kính, bỏ riêng giới hạn camera của biển để tránh ép góc. Kiểm lại khung hình và hành trình sau sửa.
- TK35 · Bỏ phương án chọn bên trái/phải theo khoảng trống vì có thể nhảy bên khi xoay. Ở 390×844 biển dưới HUD đã chạm tóc i30. Chốt vị trí dự phòng bên phải dưới dãy nút, trên màn hẹp dành hàng chung cho tên nơi và biển, thu gọn tọa độ QA để tránh dòng chỉ đường. Kiểm lại trên màn dọc và ngang.
- TK36 · Màn dọc 390×844 còn 7 trường hợp chạm vùng người. Dành góc trên phải từ đầu màn cho biển, xếp nút thành hai hàng bên trái ở màn hẹp tại giao lộ. Không can thiệp góc quay hay di chuyển.
- TK37 · Bỏ giới hạn kích thước cứng cho biển tĩnh vì chỉ 2/312 góc đo giữ được biển trong cảnh. Giữ hai mặt chữ xuôi, hướng mặt đọc về người xem và co giãn theo khoảng cách, cho phép dịch trong phạm vi còn gắn với cột. Chỉ chuyển ra góc khi không đủ chỗ. Đánh đổi là góc biển phụ thuộc góc quan sát. Kiểm lại số góc bám cột và ảnh.
- TK37 bổ sung · Một mặt phẳng tự quay dùng chung chữ cho hai phía, tránh tạo hai lưới trùng nhau. Giữ khoảng an toàn cố định phía trên ở màn dọc để biển không đổi qua lại khi HUD đổi chiều cao.
- TK38 · Ảnh đóng gói tại X7,49 Z10,44 hướng 0° còn mất viền trái do tường dù chữ đủ. Trong phạm vi nút giao, vẽ biển sau cảnh sau khi đo vùng trống, tránh tường cắt nét. Ngoài nút vẫn kiểm tra độ sâu để không xuyên công trình. Bổ sung hướng 0° và tâm 9 nút.
- TK39 · Ở hướng 0° tại X7,09 Z1,11, đỉnh nhân vật cách mép trên 59,65 px trên màn dọc. Giới hạn biển dự phòng dọc ở 138 px rộng, cách mép trên 3 px để chừa khoảng trống.

### Kết quả TK33–39 · hoian-f0e0b48964a00355

Đạt kiểm tra nội bộ. [Ảnh](qa/f0e0b489) gồm before.jpg tái hiện i30 bản cũ, ảnh tên số đặt tư thế thử và ảnh tên phố từ bản đóng gói. Đã kiểm lại viền ở chau-nguyen.jpg. 660/660 phép đo nhãn và khung chiếu đạt, 71 bám cột và 589 ở góc dự phòng. Đây là các góc cố định, chưa đánh giá cảm giác chuyển vị trí trong lúc đi. Build, 18 test, 9 nút đi về, A3/W8, hành trình cảm ứng và offline đạt. Chờ Muse kiểm tra độc lập độ đọc chữ và chuyển vị trí. Chưa có bất đồng cần anh quyết.

### 29/12/2026 · TK40–41 · Tiếp cận giao lộ và cổng đông

- Anh yêu cầu xử lý cắt biển khi tới gần, đồng bộ HUD và kiểm mốc lệch. Muse ghi i55, i81, bổ sung i11 và cổng đông X21,22 Z14,59. Em tái hiện i55 hướng 74° với tường và đèn che chữ, 10 A tại điểm lệch chỉ Y0,134 và tại mốc chuẩn Y0,17 trong mô phỏng bước.
- TK40 · Em chọn dùng chung vùng ±3 theo X và ±2,5 theo Z cho biển và HUD hai tên. Ngoài vùng chỉ ghi tên đường, trong vùng luôn ưu tiên đủ chữ. Giữ X5,60 Z17,50 trong giao lộ vì cách trục Châu Thượng Văn 1,9, gần hơn i90 đã duyệt cách trục Lê Lợi 2,64. Đánh đổi là biển xuất hiện muộn hơn. Kiểm hai phía đường biên, 9 tâm và mốc cũ.
- TK41 · Thử tăng độ dài bước bấm nhanh chéo trong vùng dẫn vào cổng từ 0,42 lên 0,47 để đủ vòng qua cột trong 10 lần A. Giữ phím liên tục, hình học cột, va chạm và mặt sàn như cũ. Kiểm 16 điểm đầu, hai đợt A và hành trình cũ. Đang kiểm.
- TK41 bổ sung · Tăng bước riêng lẻ chưa đủ. Tại X19,1496, mép cột X19,5464 trừ bán kính 0,40 chỉ còn X19,1464. Ngưỡng trượt cũ 19,15 làm kẹt trong khe 0,0036. Đổi sang kiểm tra đường đi thực bằng cùng phép va chạm khi vòng cột, giữ hình học.

### Kết quả TK40–41 · hoian-989de04098386616

Đạt nội bộ. [Ảnh](qa/989de040) gồm i55-before, approach-12.4-0 và inside-17.2-0 trước/sau ranh giới, east-taps và east-offset ở 0/5/10 lần A trên máy chủ thử, ảnh tên phố từ bản đóng gói. Đo 750 tư thế, 42 lượt đặt khung kiểm ranh giới vào/ra. Mở rộng từ 16 lên 380 điểm đầu 303° đều lên sàn. Ở 2 mốc Playwright sau 10 A lần lượt X20,00 và 19,80, cùng Z17 Y0,19. Chưa đo bàn phím vật lý hay điện thoại thật. Chờ Muse đánh giá độc lập. Chưa có quyết định cần anh chốt.

### 29/12/2026 · TK42 · Phạm vi dự thảo Phase 2

- Chủ dự án đã nghiệm thu Phase 1, yêu cầu lập kế hoạch và chờ duyệt trước khi làm game.
- Muse đề xuất chuỗi năm NPC để người chơi khám phá nhiều phố. Em đề xuất thử một lượt giao chè với hai NPC mới trước, kết thúc khi về bến. Luồng ngắn giúp kiểm tra chọn đúng NPC, tác động lên phím E và khả năng bỏ qua trước khi đưa tương tác tới gần cầu. Đánh đổi là lượt đầu chưa đi hết ba trục.
- Chờ phản biện và duyệt. Kiểm bằng hai lượt nhận và bỏ qua, đối chiếu bản 989de040. Chưa thay đổi game.

### 29/12/2026 · TK43 · Bát chè cho người làm đèn

- Muse đồng ý thử hai NPC trước. Nếu mở rộng, Muse đề nghị treo đèn ở phía Minh Khai sau khi qua cầu, cách trục hàng chậu. Chưa đặt điểm treo trong đợt thử.
- Em đề xuất lời nhắn của người thợ làm đoạn kết ở bến. Bác xác nhận đã nhận lời nhắn rồi vẫn cho nghe lại chỉ đường. Giữ nhánh phụ độc lập để người chơi có thể ghé cầu trước hoặc sau khi giao chè. Chỉ lưu trong lượt, không thêm túi đồ hay mũi tên phụ. Đánh đổi là người chơi phải hỏi lại khi quên đường.
- Hai bên đã thống nhất phạm vi đề nghị, chưa kiểm game. [Kế hoạch và các tình huống nghiệm thu](phase-2-npc.md). Chờ anh duyệt 2A, chưa duyệt các vai còn lại.

### 29/12/2026 · TK44 · Từ khách lạ đến người quen

- Anh chọn hướng C và yêu cầu giữ khoảnh khắc hé mái. Dự thảo TK42–43 cho nhận việc ngay sau thoại bác có thể dẫn người chơi rẽ sớm lên Trần Phú.
- Em đề nghị chỉ mời sau mốc đến cầu. Giữ phố mở, không ép máy, không chấm điểm việc đã nhìn đúng hướng. Nhớ cuộc gặp trong lượt bằng lời chào khác nhau, không bắt trả lời đúng. Đổi lại, người đi thẳng về có thể bỏ qua cuộc gặp.
- Cần kiểm tuyến rẽ ở hai góc, người chơi tự đi tắt, lần chào đầu và quay lại. Đang đối chiếu với Muse, chưa triển khai.

### 29/12/2026 · TK45 · Người thợ kể chuyện và ký ức trong lượt

- Muse đề nghị thợ tự kể để người đi tắt không bị hỏi về cảnh chưa nhìn thấy, đặt bà trong tầm nhìn từ Z1–2,8 và kiểm lời chào bằng bảng trạng thái. Em tiếp thu và bỏ phương án yêu cầu chọn chi tiết trong đợt này.
- Em đề xuất để thợ liên hệ đường cong mái ngói với nan đèn đang uốn. Lời chào dựa trên điều từng NPC trực tiếp biết, không giả định bà biết chè đã giao. Khi mang chè, tạm ẩn gợi ý về bến nếu nó chỉ ngược hướng, cho phép xem lại tuyến chính. Không thay đổi đích thật hay vẽ mũi tên phụ. Kiểm hỏi lại, đi tắt, bỏ qua, và về bến. Chờ anh duyệt.
- Muse đã xác nhận không còn bất đồng về thời điểm mở, đi tắt, lời kể của thợ, vị trí bà, ghi nhớ riêng và các lượt QA. [Dự thảo 2A](phase-2-npc.md) ghi bảng lời chào và kiểm các nhánh độc lập. Lời thoại mẫu và cách tạm ẩn gợi ý ngược hướng là đề xuất của Codex, chưa được anh duyệt. Chưa có bản chơi mới.

## 30/12/2026 · Phase 2A

- Anh duyệt D15. Muse đề nghị tách năm lượt, ẩn hướng chính khi mang chè và chống E nhanh.
- Lựa chọn triển khai của Codex · Dùng lại nhân vật low-poly, áo tím và nón cho bà, áo xanh chàm cho thợ, bát và đèn làm dấu nhận diện ven đường. Đặt ở rìa phố, tránh luồng đi và cổng. Tái dùng thẻ thoại, chọn bằng nút hoặc Tab/Enter, E chỉ đọc. Cho xem lại hướng chính ngay cạnh mục tiêu. Giảm che cảnh và tránh xác nhận nhầm. Cần kiểm hai góc, biển, E nhanh, khung hẹp và tuyến cũ. Đang thử.

- Thử đầu tiên · Bà ở X6,05 Z3,80, thợ ở X6,05 Z19,05. Ảnh early-offer 390×844 cho thấy bà bị cắt mép phải khi mở thoại, nút giữa màn hình sát chân người chơi. Giữ vị trí vật lý để chừa trục đi. Thử hướng máy vào người đang nói chỉ khi người chơi chủ động mở thoại, trả hướng cũ khi đóng. Dời nút trò chuyện mới sang phải. Kiểm lại bằng ảnh và 5 lượt.

- Bản hoian-64b63f196272403c · Giữ khung thoại mới và nút lệch phải. Ảnh Playwright test-results/early-offer.jpg thấy đủ bà và hai lựa chọn ở 390×844, full-deliver.jpg thấy thợ ở góc 1, full-seller.jpg không che chân khi đi. Thẻ thoại che một phần người chơi khi dừng nói, nhất là màn dọc. Khi đóng trả máy về người chơi. 5 lượt mô phỏng đạt, chờ Muse đánh giá độc lập độ dễ nhận ra NPC và nhịp thoại.

## 30/12/2026 · Sửa theo QA 64b63f19

- Anh yêu cầu mũi tên trên đầu người chơi. Muse gặp khó khi tìm hai NPC và bắt đầu lượt mới. Kiểm mã chỉ thấy một bà và một thợ. Chưa có bằng chứng nhân bản NPC.
- Codex chọn mũi tên vàng viền xanh đậm theo bảng màu HUD, căn theo hướng nhìn thực, góc 1 đặt gần mép trên. Dùng đường đi được và ẩn lúc thoại hoặc đến nơi. Gợi ý ghé bà chỉ trên đường về gần ngã tư, đi qua hay từ chối vẫn tự do. Dùng tên và dấu hiệu tại chỗ thay cho mũi tên phụ trùng nhau. Thêm bắt đầu lại trong trợ giúp, cần xác nhận để tránh xóa nhầm lượt. Kiểm tra hai góc, khung hẹp, tọa độ Muse, đi tắt và 5 lượt. Đang thử.
- Thử camera · Agent tái hiện 4 góc ở ngõ và trước cột cửa bằng tia từ camera tới người chơi. Thử giới hạn cần camera bằng khối riêng trong camera.ts. Chọn kiểm tra lại bằng cách lấy giới hạn từ hình học cảnh để tránh lệch tọa độ khi sửa nhà. i68 thiếu hướng nhìn, i133/i238 thiếu điểm đứng. Thêm quầy bát men nhỏ và đôi đèn đỏ ở mép nhà bên phải khi đi từ sông vào, giữ lối giữa phố trống.
- Hồi quy phát hiện tường thấp chạy xuyên đường Nguyễn Thái Học tại X14,1 Z10,5. Thử thêm khối chặn camera làm mất góc 3 ở giữa đường, bỏ phương án này. Rút tường về rìa dãy nhà Z8,65 để mở đúng mặt đường đã cho phép đi, vẫn kiểm tia tới chân và đầu người chơi.
- Ảnh corner-glimpse-third cho thấy mũi tên bám sát đầu che đúng đoạn mái. Tại đoạn máy tự ngắm cầu, nâng mũi tên lên phía trên theo cùng trục ngang, giữ trống đường chân trời. Kiểm ảnh mới và thêm vùng bảo vệ mũi tên vào phép thử biển.

- Kết quả hoian-d26d1eed1f1644ac · Giữ mũi tên và nâng cao tại khúc rẽ. Khung biển dự phòng tránh mũi tên sau khi phát hiện trùng tại Hoàng Văn Thụ hướng 90°. Ảnh test-results/full-guide.jpg, early-guide.jpg và corner-glimpse-third.jpg. Đạt 750 góc biển, 55 tổ hợp điều hướng, bốn tia kiểm tra trong ngõ và năm lượt Playwright. Khi đến gần nhân vật đích, nút có tên thay thế mũi tên. Tầm tương tác thử 4,3 đơn vị theo hành lang phố. Chờ Muse đánh giá trên tuyến thực.

## 30/12/2026 · Sau QA d26d1eed

- Anh yêu cầu mũi tên 3D xoay trên đầu theo hướng nhân vật, đồng bộ HUD, gỡ kẹt và sửa trí nhớ. Muse báo i169 cạnh bà bị chỉ sang Minh Khai, i208 phím khó hiểu, i107/i219 trạng thái sau bến, i154 kẹt ở ngõ.
- Codex chọn la bàn nổi nhỏ, đế xanh có vạch trắng theo hướng nhân vật, kim nổi vàng chỉ bước cần đi tương đối với đế. Gắn trong cảnh ngay trên đầu thay vì đẩy lên trời. Góc 1 không thấy đầu nên đặt cùng mô hình sát hướng dẫn dưới màn hình. Tắt khi trò chuyện, đúng đích hoặc dạo tự do. Kiểm bằng hình chiếu hình học, thử xoay và 750 góc biển. Đang thử.
- Quay lại từ cầu tính là đường về khi ra khỏi lối đông, không ghi giả đã qua tây. Bác chủ động chào khách cũ, có thể nghe lại. Bà chỉ biết tin khi người chơi chọn báo đã đưa chè. Giữ việc báo bà tự nguyện, không tăng số lần giao. Kiểm ở năm lượt riêng, không tải trang.
- Chẩn đoán i154 · Khối bậc cũ chắn lối trượt, nắp tường X13,86–14,28 chồng lên điểm đứng. Rút bậc về trước nhà góc Bạch Đằng X12,14, giữ mái và hàng cây, bỏ tường chìa vào ngõ. Camera kiểm cả hai bên phần giữa khung hình khi chọn vị trí ở ngõ, giữ thuật toán cũ tại cầu. Thử 30 nhịp S+D và tia nhìn ở sáu vị trí.
- Nhãn tương tác · Khi đi đúng mục tiêu hiện tên và E. Khi ghé người khác gần bên dùng nút trò chuyện nhỏ không gắn chữ E, cho phép hỏi chuyện hoặc nghe lại. Không loại NPC vì mã chỉ tạo một người mỗi vai. Kiểm i229, i268 và nhánh ghé bến sớm.
- Sau lượt thử · Đế la bàn bị lệch do chọn sai phần tử khi thêm vạch trắng, đổi sang tham chiếu trực tiếp. Rút ngắn chữ nút tùy chọn để tránh đè tọa độ trên điện thoại. Thêm phím đặt mốc chỉ trong ?qa=1, đánh dấu rõ khi đang đo để Muse không nhầm với 5 lượt tự nhiên. Không mô phỏng đã hoàn thành nhiệm vụ bằng phím.
- Ảnh gate-1-0 ở 303° cho thấy la bàn trùng chữ trên biển gỗ Chùa Cầu, ngoài phạm vi bộ đo biển phố. Ảnh corner-glimpse-third còn chạm mép mái. Chọn né theo kích thước thật của biển khi chiếu lên màn hình và lệch nhẹ phía trên tóc theo góc máy ở khúc rẽ. Giữ nguyên góc máy để bảo toàn hai mốc ngắm cầu. Kiểm thêm vị trí sát nhãn thoại trong góc 1 trên màn hình hẹp.
- Bản hoian-aad2ac7e3e3248b0 · Đạt 37 kiểm thử, gồm 80 hướng la bàn, sáu vị trí camera ở ba hướng và 55 ca dẫn đường. Playwright đủ 5 nhánh, theo phím HUD từ thợ về bến ở 33°, 36 góc giao lộ, 750 tư thế biển, hai mốc 303° và đường qua cầu nhỏ 258°. Ảnh cục bộ trong test-results gồm full-guide.jpg, early-guide-first.jpg, corner-glimpse-third.jpg, corner-reveal-third.jpg và phase1-poses/gate-1-0.jpg, gate-2-0.jpg, wall-after.jpg. Biển cổng đã đọc được và thấy mép mái ở góc rẽ. Khi biển chiếm chỗ ngay trên đầu, kim lệch nhẹ sang bên hoặc chuyển sát HUD nếu hết chỗ. Chờ Muse kiểm cảm giác định hướng, mốc i208 thiếu tọa độ và dấu hiệu NPC dễ nhận nhầm. Chưa có quyết định mới cần anh duyệt.

## 30/12/2026 · Định hướng D và đề xuất 2B

- Anh chốt thứ tự A → C → B và yêu cầu lập kế hoạch trước. Muse đang QA 2A, chưa có phản biện riêng cho 2B.
- Codex giữ số các phase để các biên bản cũ vẫn đối chiếu được. Đề xuất ghép sinh hoạt và âm thanh theo vùng ở Phase 3, đưa phương tiện vào Phase 5 cùng kiểm thiết bị, giữ mở rộng và chơi cùng bạn ở Phase 6–7. Thử sinh hoạt trên đoạn phố ngắn và so xe đạp với đò trước khi chọn. Đối chiếu D12 và D18 ở roadmap. Đây là cách phân bổ đề xuất, chưa duyệt các tính năng cụ thể.
- Muse phản biện qua chat khi QA 2A đang ở lượt 4. Giữ góc ngắm lúc đứng, chỉ căn dần khi đi, lùi thật, giảm tốc ngắn, chỉ hiện tên khi chạy qua NPC. Tách hai ngón trái đi và phải nhìn. Muse chưa có bằng chứng về cảm giác giữ phím thật hoặc chạm máy thật. Đây là góp ý thiết kế, không dùng để chấm bản 2A.
- Codex đề xuất chỉ căn khi tiến, giữ vận tốc đi bộ cũ 3,7 đơn vị/giây, thử chạy gấp 1,5 lần và lùi 70% khi giữ. Giữ nhịp bấm ngắn, thả chạy cho phép nhấn E mới, dừng trong 0,4 đơn vị trên nền phẳng trống. Chọn mức này để dừng cạnh quầy và không trôi qua cột. Thử 30/60/120 khung hình mỗi giây, hai hướng cổng, hai ngón trên máy thật và so ảnh lúc hé mái. Các con số là đề xuất để thử, chưa phải số đo thực tế.
- Sau trao đổi lần hai, Muse đồng ý về nguyên tắc và yêu cầu tách hướng phím khỏi góc máy, bảo vệ khúc hé mái, đo riêng tiến/lùi, định nghĩa gõ ngắn và kiểm E sát ngưỡng. Codex đề xuất nhịp ngắn tối đa 100 ms, đo riêng phím lọt giữa hai khung, thử ngưỡng cần 90% để chạy và dưới 75% để trở về đi. Tạm bỏ phương án tự căn ngay khi thả kéo vì sẽ mất góc ngắm biển. Chờ anh duyệt ba lựa chọn và các thông số thử trong [kế hoạch 2B](phase-2b-controls.md).
- Rà tài liệu trước bàn giao · Đối chiếu điều khiển hiện hành và các bài walk, mobile, east-qa, phase1-poses, phase2a. Các lượt giữ S theo thời gian sẽ cần đo theo quãng đường nếu anh chọn lùi chậm. Đã kiểm đích liên kết nội bộ trong sáu tệp và xác nhận bản dựng vẫn là hoian-aad2ac7e3e3248b0. Chưa chạy thử 2B vì mới có kế hoạch.

## 30/12/2026 · D19 và kết quả kiểm bản 2A

- Anh duyệt giữ góc khi đứng, căn dần khi tiến, chạy qua chỉ hiện tên NPC, lùi 70% khi giữ và chạy 150%. Chờ 2A đạt mới triển khai.
- Muse đã kiểm xong năm lượt và đo riêng. Sau đối chiếu qua chat, Muse xác nhận thợ còn nhớ việc, nút hỏi lại mất do tầm tương tác. Khấc trắng nằm trên la bàn, cần đánh giá lại độ dễ nhìn. Mốc 303° thứ hai ở dốc. Xem [kết quả và tọa độ](../status.md).
- Codex giữ nguyên thiết kế đang chạy. Đề xuất kiểm tại cùng vị trí ngay trước và sau khi giao, rồi kiểm lại khi quay về và lúc có tường chắn. Không tự tăng bán kính hay đổi việc ghé bà thành bắt buộc. Ảnh cục bộ trong test-results gồm full-probe-i60.jpg, full-probe-i62.jpg, full-probe-i88.jpg, full-probe-nearby-news.jpg và full-probe-nearby-done.jpg. Chưa có bản 2B.

## 30/12/2026 · Khắc phục 2A sau biên bản aad2ac7e

- Anh yêu cầu hỏi lại thợ ngay sau giao, lên hẳn sàn sau 10 A từ mốc lệch, rồi sửa camera, HUD và NPC bị che. Muse báo i62, i88 và i249. Không thay điều khiển theo 2B.
- Codex giữ tầm 4,3 cho thợ sau khi đã giao và cho bà đã ngỏ lời, kể cả sau khi đổi đích. Người chưa gặp ngoài nhiệm vụ vẫn dùng tầm gần 2,95. Kiểm đường nhìn từ người chơi để tránh nói xuyên tường. Sau giao vẫn hướng về bác, cho phép hỏi lại thợ qua nút Ghé hoặc E.
- Bản cũ mất nút tại i62. Ở mốc lệch, chỉ cần A thứ sáu được giữ qua một khung 16 ms, nhịp 10 kết thúc tại X19,43 Z16,47 Y0,14. Dùng cùng bước mở đầu khi bấm A vào góc lan can dù phím được đọc trước hay sau lúc nhả. Vẫn chia nhỏ kiểm va chạm, không đổi độ cao, ranh giới sàn hay dịch chuyển tới đích. Đang kiểm.
- Codex chọn làm mờ cục bộ thân cây ngõ và đoạn lan can, cột ngoài cùng khi che người. Giữ va chạm đi bộ, mái và phần giữa cầu. Lùi hai mặt nhà đối diện hàng chậu và cầu nhỏ 1,9 đơn vị, thêm thềm thấp để giữ ranh đường. Mục đích là giữ hướng nhìn ở B2, B5 và chừa khoảng thở ở góc 1, không tự quay camera sang hướng khác.
- Theo góp ý của Muse, sau khi sang bờ tây, HUD gợi ý men hàng chậu qua cầu nhỏ ghé bà. Vẫn được bỏ qua và về thẳng bến. Khi nhắn bác qua ngõ, nêu mốc Bạch Đằng. Codex chọn thêm dòng phụ Hết tuyến ở đúng giao lộ, hiện tên cổng khi sát cầu và tránh vẽ phần chữ bị xén. Tăng tương phản khấc trắng trên vành la bàn, giải thích trong hướng dẫn.
- Codex chọn giữ góc người chơi lúc đi. Khi NPC ở ngoài khung hoặc khuất, dùng chân dung lấy từ mô hình trong game ngay trên nút tương tác để nhận ra người, chỉ chuyển góc thoại khi bấm. Tách quầy khỏi người khi làm mờ. Kiểm ảnh hai góc, bố cục hẹp và các mốc Muse trước bàn giao.
- Thử lùi riêng hai nhà đã hết vật cản trong hai đơn vị trước mắt, nhưng góc nhà kế tiếp làm khoảng cách góc 3 tại X32,90 Z9,53 còn 2,16. Codex lùi thêm góc nhà liền kề 0,25 để giữ khoảng cách trên 2,3 như trước.
- Sau khi xem ảnh, Codex giữ ô chân dung cố định ở cả ba nút để nút không đổi kích thước khi quay qua NPC. Kết xuất một lần từ chính cảnh 3D trước lượt chơi, không tải ảnh ngoài. Trên sàn, dòng phụ chỉ ghi tên cổng để tránh lặp tên Chùa Cầu. Góc 1 bờ tây vẫn nhìn đúng hướng 258° vào dãy nhà. Mở rộng nhẹ trường nhìn về phía nhà để thấy bậc và hai bên phố, giữ nguyên góc hé mái.
- Ảnh full-after-delivery cho thấy vai còn che một phần thợ dù đã có chân dung. Codex bổ sung dịch ngang nhẹ khi hai người đứng thẳng hàng ở góc 3, có giới hạn theo bề rộng màn hình và va chạm. Không xoay hướng phím hay camera. Nếu NPC ngoài tầm nhìn thì ghi vị trí tương đối trên nút. Kiểm cùng hướng phím ở i62, thợ nằm bên phải ở X9,92 khi nhìn dọc +Z và bác sau lưng tại bến.
- Bỏ bản edc025079f8dae39 trước bàn giao. Ở 390 × 844, X7,09 Z1,11 hướng 33°, mép la bàn chạm biển Bạch Đằng × Châu Thượng Văn và vai sát cạnh phải. Codex giảm giới hạn dịch trên màn dọc, chừa dải trên cho biển và công cụ. Nếu không còn chỗ trên đầu thì đưa la bàn về cạnh gợi ý như lúc sát mái. Kiểm lại sau khi camera dịch hết quãng.
- **Đã kiểm cục bộ trên hoian-ed74f9e7805a093a.** Build, 42 kiểm thử, 5 nhánh, cả hai mốc 10 A, ngõ 30 nhịp, A3/W8 hai phía, 36 ô giao lộ, 750 tư thế biển, offline và chạm mô phỏng đạt. Hai mốc đều lên Y0,19. Đã xem ảnh cục bộ trong test-results gồm full-after-delivery.jpg, full-revisit-maker.jpg, full-boat-prompt.jpg, full-maker-side.jpg, phase1-poses/gate-2-10.jpg, phase1-poses/planters-eye.jpg, phase1-poses/crossing-eye.jpg và signs/390_7.09_1.11_33_3.jpg. Kim đã rời khỏi biển, thấy cả khách và bà. Ở 258° vẫn nhìn về nhà theo hướng phím. Chờ [Muse kiểm độc lập](qa/handoff-hoian-ed74f9e7805a093a.md) độ thoáng, độ rõ NPC và cảm giác dịch ngang. Chưa có bất đồng mới cần anh quyết định.

## 31/12/2026 · Camera góc 3 dọc Bạch Đằng

- Anh yêu cầu sửa hướng 299° ở ba giao lộ và giữ các mục đã đạt. Muse báo K ở ba nút đầu lệch hướng, sáu nút sau đúng. Trên bản ed74f9e7805a093a, Codex đo được 298,59° ở X7,50, −15,20 và −33,00 cùng Z0,60. Bỏ riêng hai khối cao 2,2 dành cho camera trong phép thử thì cả ba về 0°.
- Codex chọn giữ nguyên kích thước, màu và va chạm đi bộ của lan can. Máy quay nhìn qua lan can thấp theo chiều cao thật của khối va chạm. Tách phần gỗ thành đoạn tối đa ba mét, dùng cơ chế làm mờ sẵn có khi che người, không làm biến mất toàn dải bờ sông. Giữ nguyên phím, góc 1, lối đi và mốc đo K. Kiểm tiến lùi sát lan can, đổi V hai lần, ảnh đầu và chân, biển và HUD trên ba tỷ lệ màn hình. Đang kiểm.
- **Đã kiểm cục bộ trên hoian-d738b94c45c4f3fc.** Ba phép thử ban đầu cùng thất bại ở 298,59°. Sau sửa, cả ba giữ 0° tại K, kể cả sau V hai lần. 45 kiểm thử đơn vị, 36 ô giao lộ, 840 tư thế biển và 5 nhánh tự động đạt. Ảnh trước và sau do Codex chụp ở cùng tọa độ trong chế độ đo. Đã kiểm thêm ảnh dọc 390 × 844 và ngang 844 × 390 mô phỏng. Chờ [Muse kiểm độc lập](qa/handoff-hoian-d738b94c45c4f3fc.md). Chưa có quyết định thiết kế mới cần anh duyệt.

| Giao lộ Bạch Đằng, Z0,60 | ed74f9e7 | d738b94c |
| --- | --- | --- |
| Châu Thượng Văn, X7,50 | [299°](qa/d738b94c/before-3.jpg) | [0°](qa/d738b94c/after-3.jpg) |
| Lê Lợi, X−15,20 | [299°](qa/d738b94c/before-7.jpg) | [0°](qa/d738b94c/after-7.jpg) |
| Hoàng Văn Thụ, X−33,00 | [299°](qa/d738b94c/before-11.jpg) | [0°](qa/d738b94c/after-11.jpg) |

## 31/12/2026 · Chuyển từ tranh 3D cách điệu sang 3D chân thực

- **Chủ dự án** chọn mức chân thực cao nhất có thể cho Hội An sau khi xem [video tham khảo](https://www.facebook.com/100005626842962/videos/pcb.4573995529582638/1839292773790629). Giữ bố cục bến sông, hàng chậu và nhịp hé mái rồi thấy trọn cầu. Xem [D20](decisions.md).
- **Đề xuất của Codex** là đối chiếu một đoạn ngắn tại bến trước khi làm cả phố. Cùng một góc có thể kiểm tỷ lệ bác và thuyền ở gần, chuyển động nước, bóng dưới mái hiên và chiều sâu của dãy nhà bên kia sông. Dùng ảnh thật để so tỷ lệ và chất liệu, dùng phác thảo cũ để so bố cục. Xem chuyển động khi đi ngang ở cả hai camera để phát hiện phông phẳng, chân trượt hoặc bóng rời vật.
- **Trạng thái** đã ghi định hướng vào tài liệu. Đoạn thử là đề xuất cho Phase 4. Chưa dựng lại cảnh, chưa đo chi phí hiển thị hay thay tiêu chí của vòng QA 2A. Muse đang được giao kiểm bản d738b94c45c4f3fc với phạm vi cũ.

## 31/12/2026 · Bến sông mẫu trước khi nâng cấp toàn phố

- **Chủ dự án** chốt [D21](decisions.md), lập kế hoạch theo [10 bước của An À Ha](https://www.tiktok.com/@anndaynee/video/7725086178319355144) và ưu tiên 3D chân thực. Anh duyệt kế hoạch trước khi dựng và xem bản chơi được trước khi nhân rộng.
- **Codex đề xuất, chờ duyệt** dùng một cảnh ban ngày có nắng xiên nhẹ, đá khô phía trên và vệt ẩm sát chân kè. Nhờ vậy có thể nhìn rõ sắc vôi, bóng mái hiên và mức phản sáng của từng chất liệu. Dùng gợn lan, nước rút khỏi mái chèo và chuyển động lá ở bước hiệu ứng. Không phủ sương để giấu cảnh xa, không lấy ánh đèn đua xe làm chuẩn màu. Kiểm khi đứng yên, đi ngang và áp sát mép kè ở cả hai góc.
- **Codex đề xuất, chờ duyệt** làm trước cụm nhà đối diện bác và chuyển tiếp sang các nhà bên cạnh. Giữ toàn bộ dãy nhà có chiều sâu. Dùng chung chuyển động của thuyền, bác và mái chèo để tránh chân trượt khỏi ván. Giữ điểm tương tác trên bờ tách khỏi mô hình ngoài nước để không đổi tầm trò chuyện. Trên máy yếu giảm độ phân giải phản chiếu và chi tiết xa trước. So cùng hành trình trên máy thật với mục tiêu thử 60 khung hình/giây trên máy tính và 30 trên điện thoại.
- **Bằng chứng và trạng thái** đối chiếu [cảnh](../src/world/scene.ts), [nước](../src/world/river.ts), [điểm gặp bác](../src/world/route.ts) và [camera](../src/main.ts). Xem [kế hoạch và cách đo](superpowers/plans/2026-12-31-ben-song.md). Mới lập kế hoạch, chưa có ảnh hay số đo bản mẫu. Góp ý của Muse cho 2A thuộc bản đang chơi, chưa có QA cho bến mẫu.
- **Phương án chi tiết của Codex** chọn cuối chiều khi còn đủ sáng. Thử mô hình GLB có khung xương cho người ở gần để nhìn rõ khuỷu tay, bàn tay, nếp áo và ánh mắt. So bản có mô hình này với bản gốc ở cùng khoảng trò chuyện. Chỉ chọn công cụ sau khi kiểm nguồn, dung lượng, dáng người, chất lượng chuyển động và khả năng mở offline. Chưa cài công cụ hay nhập mô hình.
- **QA 2A riêng** · [Muse](qa/qa-hoian-d738b94c45c4f3fc.md) nêu việc camera tự xoay. [Phép đo Codex](../status.md) tái hiện 33° → 116° gần Lê Lợi. Khi mở thoại với bác, phép đo trả góc cũ sau khi đóng. Giữ cách ngắm cầu đã duyệt, cần kiểm lại khung chuyển và quyền điều khiển khi kéo. Chưa thay đổi camera.

## 31/12/2026 · Ba lựa chọn bến mẫu và vòng sửa 2A sau d738b94c

- **Chủ dự án** duyệt [D22](decisions.md) cho Phase 4. Ưu tiên hiện tại là camera gần Lê Lợi, HUD và NPC bị khuất, giữ chuẩn đã đạt, gửi Muse đủ năm lượt.
- **Muse** ghi nhận máy đổi hướng, chỉ dẫn khó hiểu khi quay về, nút Ghé lúc khuất và mốc cầu nhỏ. Xem [brief](qa/codex-brief-hoian-after-d738b94c-20261231.md).
- **Codex thử** tách khối nhà trong lòng phố ra khỏi phép chọn góc camera. Chỉ làm mờ phần chắn người, giữ va chạm và phép xét tường khi nói chuyện. So đoạn S+D ở Lê Lợi và hình hai camera. Giữ ngoại lệ ngắm cầu và lúc nghe bác. Khi nhắn tin ngắn ở bến, thử giữ nguyên góc ngắm để tránh bật góc 160°.
- **Codex thử** dùng chiều đi thực trên sàn cầu để nhận biết quay về ngay, ghi chặng kế trên HUD. Kiểm lúc đổi hướng, thả phím và đi tiếp. Cho hai quầy cùng quy tắc khoảng cách và đường nhìn. Chỉ báo phía khi người trong tầm nhưng ngoài khung, kiểm vai và vật che ở cả hai góc. Đang kiểm, chưa giao Muse.
- **Kiểm hình lần đầu** · Bản thử f8e6e155 giữ 33° nhưng ở X10,10 Z17,25 góc 1, nút trò chuyện che chân thợ. Tại X8,22 Z14,69 màn 390 × 844, tên đường chạm nút âm thanh. Codex chọn đặt nút ở mép đối diện người nói trên màn rộng khi cần, xếp tên đường dưới thanh công cụ trên màn hẹp. Giữ chỗ cần cảm ứng và kiểm lại ảnh. Ở mốc cầu nhỏ 258°, A trượt dọc biên do hướng phím, S mới đi qua. Giữ hướng điều khiển, ghi tên chặng cạnh phím thay vì đổi va chạm.
- **Cách xử lý thử** · Giữ tường chặn bước chân và đường nhìn trò chuyện, tạm ẩn căn nhà thuộc dãy giữa khi chắn trực tiếp máy ở góc 3. Không áp dụng ở góc 1. Hai quầy cùng tầm dưới 5 đơn vị ở phía trước và bên cạnh, bỏ gợi ý khi đi sâu hơn 1 đơn vị phía sau quầy. Nghe đủ ba trang vẫn nhìn bác, nhắn tin ngắn giữ góc đã chọn.
- **Kiểm cục bộ trên hoian-dd726808e0217b0a** · Sáu ảnh chạy S+D giữ 33°. So [trước 116°](qa/dd726808/le-5-before.jpg) và [sau 33°](qa/dd726808/le-5.jpg), [trước 310°](qa/dd726808/le-6-before.jpg) và [sau 33°](qa/dd726808/le-6.jpg). Xem [mốc quay về](qa/dd726808/reverse.jpg), [nhắn bác](qa/dd726808/report.jpg), [sau quầy chè](qa/dd726808/seller-back-3.jpg), [thợ góc 1](qa/dd726808/maker-3-1.jpg) và [màn dọc](qa/dd726808/phone-maker.jpg). 47 kiểm thử đơn vị và tám bài Playwright đạt. Chờ Muse đánh giá độc lập việc ẩn nhà khi chắn máy, độ tự nhiên của nút trò chuyện và các khung cầu. Chưa kết luận hiệu năng thiết bị thật.
- **Bàn giao 31/12/2026** · Đã gửi Muse [phiếu năm lượt](qa/handoff-hoian-dd726808e0217b0a.md) trên bản dd726808. Cần đối chiếu khi đi thật xem có thấy căn nhà biến mất gây nhầm lối, nút Ghé che người hoặc khung ngắm cầu gây giật. Chưa có kết quả độc lập của vòng này.

## 01/01/2027 · Phase 2A sau QA dd726808

- **Chủ dự án** yêu cầu xử lý NPC, góc hé mái, HUD, E và cổng tây, thêm kiểm thử, giữ các mục đã đạt và bàn giao lại năm chuyến.
- **Muse** gặp nút Ghé khi khuất sau quầy, đối thoại không thấy người, tường che góc rẽ, HUD đổi hướng chậm, bấm E bỏ trang và chưa kiểm được dốc tây. Xem [biên bản](qa/qa-hoian-dd726808e0217b0a.md) và [brief](qa/codex-brief-hoian-after-dd726808-20261231.md).
- **Codex thử** bỏ khoảng dung sai một đơn vị sau quầy, chặn cả đường qua mặt quầy thấp. Khi mở lời thoại ngắn, dùng cận cảnh 3D của đúng người trong thế giới, đặt mặt ở phía trên thẻ thoại. Giữ hướng máy khi nhắn bác và khôi phục góc đi bộ khi đóng. Cách cũ để máy sau lưng người chơi có thể làm mất người nói. Kiểm E và Ghé, ảnh hai góc, điểm sau quầy và ba hướng tới thợ. Chưa nghiệm thu.
- **Kiểm NPC** · Bản cũ cho mở E cả hai góc tại X7,10 Z4,48 và X4 Z3,53 bên quầy chè, X7,25 Z19,34 và X4,60 Z18,90 bên thợ. Mặt bác nằm ngoài khung khi nhắn ở X2,44 Z0,02. Sau sửa các phép thử này đạt. Màn dọc còn nhãn đường đè lên tóc thợ, thử hạ người nói trong khung dọc.
- **Codex chọn thử** lùi nhẹ điểm nhìn góc 1 và nghiêng khỏi góc tường vàng khi vào sát khúc rẽ có dẫn khung. Giữ nguyên bước chân, va chạm, hướng phím, góc 3 và quyền xoay tay. Kiểm bằng tia nhìn tới mái và chậu ở X18 Z2, X20,35 Z4,32, X19,44 Z4,87 và hai đầu cầu tại X18,8 Z8,9. Trước sửa, ở hai điểm sát tường, lần lượt mất cả mái và cả hàng chậu. Theo dõi góc trước và sau V hai lần.
- **Codex thử HUD** · Người đi từ sàn xuống dốc đông ở X19,25 rồi đổi ý tại X19,31 vẫn bị chỉ về bến. Xét cả dốc khi chọn chiều đi, giữ trạng thái khi dừng hoặc đổi V. Từ ngõ X6,65 Z14,90, phím đổi 26 lần trong 90 nhịp do chênh lệch nhỏ giữa hai ô lưới. Ưu tiên phím vừa chỉ khi chi phí gần bằng và còn đi được. Phải đổi ngay nếu đổi đích, quay đầu hoặc bị chặn.
- **Codex thử E và cổng tây** · Cho mỗi trang của bác ít nhất 250 ms trước khi E chuyển tiếp. Giữ nút bấm và lựa chọn chủ động. Ở X35,14 Z20,74 việc dừng 1,2 giây sau A3 để chụp làm mất chuỗi sau 800 ms. Thay giới hạn thời gian bằng kiểm tra vị trí cùng hướng và thao tác xen giữa ở đầu tây. Thêm mốc 6 chỉ trong chế độ đo riêng để Muse tới đúng dốc. J/K vẫn là giao lộ phố. Kiểm cả W trên đường ngoài dốc để tránh kéo người đi bộ.
- **Kiểm thêm** · Phép thử mái và chậu đạt ở 960 × 600 nhưng khi dựng dọc 390 × 844 mất cả mái ở điểm rẽ và hụt một đầu cầu ở điểm mở. Codex thử bảo đảm góc mở ngang tối thiểu riêng cho đoạn dẫn khung. Màn máy tính giữ hình cũ. Ở góc 1 đi thẳng vào mặt tiền, thử nới ống kính và lùi có giới hạn để nhìn thấy nền lát, không xoay hướng phím hoặc làm xuyên nhà. Phải phân biệt K ở cuối Trần Phú × Hoàng Văn Thụ với cổng tây thật trên bờ Minh Khai.
- **Kiểm màn dọc** · Ở khung toàn cầu, số tọa độ QA cắt qua chân và mép chỉ dẫn sát bàn chân. Codex thử chuyển số lên dưới nhãn đường ở màn dọc cao, ngoài giao lộ và ngoài thoại. Thu khung góc 3 rộng hơn một chút ở điểm toàn cầu để giữ khoảng trống phía dưới. Kiểm chân, đầu và hai đầu mái bằng tọa độ chiếu và ảnh.
- **Điều chỉnh sau kiểm tra** · Phép chiếu phát hiện mất chân ngay cả ở 960 × 600 tại X18,8 Z8,9. Kiểm tra cũ chỉ xác nhận có nhân vật. Lùi nhẹ và hạ tâm ngắm khi mở toàn cầu góc 3 để giữ cả hai đầu mái lẫn chân phía trên chỉ dẫn.
- **Kết quả cục bộ · hoian-7cd457518d34cc8f** · Đã so [sau quầy trước sửa](qa/7cd45751/through-counter-before.jpg) và [sau sửa](qa/7cd45751/through-counter-1.jpg). Kiểm [bà](qa/7cd45751/seller-chat-1.jpg), [thợ](qa/7cd45751/maker-1-chat-3.jpg), [bác](qa/7cd45751/report.jpg) và [khung dọc](qa/7cd45751/phone-chat.jpg). Chặn E sau quầy, vẫn gọi được từ trước. Tia nhìn chạm người nói ở phía trên hộp thoại. [Sát tường trước sửa](qa/7cd45751/near-wall-before.jpg) và [sau sửa](qa/7cd45751/near-wall-1.jpg). [Góc 3 thấy cả chân và hai đầu cầu](qa/7cd45751/full-3.jpg), kể cả [màn dọc](qa/7cd45751/phone-full-3.jpg). Đã kiểm cả [cổng tây](qa/7cd45751/facade-west.jpg) và [cuối Trần Phú](qa/7cd45751/facade-tran.jpg). [Dốc tây trước](qa/7cd45751/west-w8-before.jpg) và [sau W8](qa/7cd45751/west-w8.jpg) khi dừng 1,2 giây. Tại bốn điểm đứng yên thử V hai lần, hướng góc 3 trở lại số cũ, chưa tái hiện được độ trôi 8° Muse nêu. 48 kiểm thử đơn vị và 8 bài Playwright đạt. [Phiếu kiểm độc lập](qa/handoff-hoian-7cd457518d34cc8f.md) cần xác nhận cảm giác đổi khung, độ dễ đọc và đường đi tự nhiên. Chưa có kết quả thiết bị thật.
