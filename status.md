# Trạng thái dự án Hội An

## 01/01/2027 · Đã gửi Muse kiểm hai điều kiện chốt 2A · hoian-c431942ce9ad0db6

**Chờ QA độc lập và anh duyệt. Chưa chốt 2A, chưa mở 2B.** [Chơi trên máy](http://localhost:4196/?qa=1) · [Mã nguồn 9ef1156](https://github.com/quannm198/hoi-an/commit/9ef1156cc720b27f4a9db010ad50b083589e472c) · [Phiếu Muse](docs/qa/handoff-hoian-c431942ce9ad0db6.md) · [Nhật ký thiết kế](docs/design-log.md)

Muse đã hoàn thành [5/5 lượt trên bản 7cd45751](docs/qa/qa-hoian-7cd457518d34cc8f.md) trong cùng tab, không tải lại hay phục hồi. Theo [phạm vi anh đã chốt](docs/qa/codex-brief-hoian-after-7cd45751-20270101.md), chỉ còn dốc tây kèm W ngoài đường và HUD sau cổng đông cần đạt. Các mục còn lại chuyển sang 2B.

### Kết quả cục bộ trên bản mới

- **Dốc tây** · Trước sửa, điểm 6 chuẩn lên sàn được cả hai cách. Điểm lệch X35,92 Z20,07 hụt cả hai do giới hạn vị trí. Đã tách sân vào cầu khỏi đường phố và giữ chuỗi khi đứng yên. Trên bản mới, đặt lại X35,14 Z20,74 phím 0° trước từng lần, [A3/W8 đi liền](docs/qa/c431942c/west-w8-0.jpg) tới X31,33 và [nghỉ 2 giây](docs/qa/c431942c/west-w8-2000.jpg) tới X31,27. Cả hai Z17,12 Y0,19. Từ mốc lệch, thử bấm nhanh và [giữ từng nhịp 112 ms](docs/qa/c431942c/offset-112-2000-w8.jpg), cả hai cách đều lên sàn.
- **W ngoài đường** · Thêm phím 7 sau P để lặp từ [X35,93 Z15,09](docs/qa/c431942c/street-before.jpg). Hướng 33° suy ra từ quãng dịch chuyển của Muse. Giữ W 1,024 giây tới [X34,12 Z18,27 Y0,00](docs/qa/c431942c/street-after.jpg). Đã kiểm đi dọc qua chân dốc và chủ động đi thẳng lên cầu.
- **Cổng đông** · Khi chưa nhận hay từ chối việc, vừa rời sàn về đông, [HUD và kim](docs/qa/c431942c/east-ramp.jpg) chỉ bà bán chè. Từ [đường sau dốc](docs/qa/c431942c/shortcut-east-exit.jpg), Playwright đi theo phím trên HUD tới [đúng quầy](docs/qa/c431942c/shortcut-seller-by-hud.jpg) rồi hoàn thành nhiệm vụ. Đổi ý trên dốc trước khi sang tây vẫn chỉ Minh Khai.
- **Hồi quy** · Build đạt, 50/50 kiểm thử đơn vị và 8/8 bài Playwright trên Edge đạt, gồm năm nhánh 2A, cổng đông, 36 góc giao lộ, 840 vị trí biển, offline và cảm ứng mô phỏng. Chưa thử máy điện thoại thật. Vite còn cảnh báo gói JS 576,64 kB trước nén.

**Bàn giao** · Đã xác nhận đúng mã và trạng thái sẵn sàng offline ở màn đầu trong ứng dụng. Đã gửi phiếu cho Muse yêu cầu một chuyến trọn việc qua cổng đông, sau đó đo riêng hai lần từ cùng điểm 6 và W ở điểm 7. Cùng tab, không tải lại, không Về đường đi. Lưu biên bản và bằng chứng trên GitHub. Dừng sau bàn giao, không đặt hẹn.

## 01/01/2027 · Đã gửi Muse kiểm lại 5 lượt Phase 2A trên hoian-7cd457518d34cc8f

**Chờ biên bản độc lập. Chưa chốt 2A, chưa mở 2B.** [Chơi trên máy](http://localhost:4196/?qa=1) · [Mã nguồn aeea041](https://github.com/quannm198/hoi-an/commit/aeea0416cdeef234ea34c4fd0ce7c30724144d80) · [Phiếu Muse](docs/qa/handoff-hoian-7cd457518d34cc8f.md) · [Nhật ký](docs/design-log.md) · [Ảnh kiểm cục bộ](docs/qa/7cd45751/)

Muse đã hoàn thành cả năm chuỗi nhiệm vụ trên [bản dd726808](docs/qa/qa-hoian-dd726808e0217b0a.md), không tải lại hoặc phục hồi. [Brief sau đợt đó](docs/qa/codex-brief-hoian-after-dd726808-20261231.md) còn những lỗi sau, đã sửa và kiểm cục bộ trong bản mới.

- **NPC** · Chặn E và Ghé khi tường hoặc quầy chắn lối, kể cả phía sau và góc bên quầy. So [trước](docs/qa/7cd45751/through-counter-before.jpg) và [sau](docs/qa/7cd45751/through-counter-1.jpg). Khi giao, báo và nhắn, dùng cận cảnh người thật trong cảnh 3D. Đã kiểm [bà](docs/qa/7cd45751/seller-chat-1.jpg), [thợ](docs/qa/7cd45751/maker-1-chat-3.jpg), [bác](docs/qa/7cd45751/report.jpg) và hỏi lại ngay sau giao.
- **Camera** · Ở X20,35 Z4,32 và X19,44 Z4,87, [tường che góc 1](docs/qa/7cd45751/near-wall-before.jpg) đã nhường chỗ cho [mái hé và chậu](docs/qa/7cd45751/near-wall-1.jpg). X18,8 Z8,9 thấy đủ hai đầu cầu ở [góc 1](docs/qa/7cd45751/full-1.jpg) và [góc 3 có cả chân](docs/qa/7cd45751/full-3.jpg), gồm [màn dọc mô phỏng](docs/qa/7cd45751/phone-full-3.jpg). Góc 1 sát mặt tiền nới tầm nhìn để thấy đường. Chưa tái hiện được trôi 8° khi đứng yên đổi V hai lần. Muse cần so ảnh và hướng trước/sau ở cùng vị trí.
- **HUD và E** · [Quay về](docs/qa/7cd45751/east-ramp.jpg) rồi [đổi ý trên dốc đông](docs/qa/7cd45751/east-ramp-turn.jpg) cập nhật đích trước khi trở lên sàn. Giảm đổi phím liên tục trong ngõ. E không lướt qua trang bác vừa mở trong 250 ms đầu. Kiểm chuyển từng trang, Esc và các lựa chọn nhiệm vụ.
- **Cổng tây** · Đã tái hiện [mất chuỗi](docs/qa/7cd45751/west-w8-before.jpg) khi dừng 1,2 giây [sau A3](docs/qa/7cd45751/west-a3.jpg). Từ X35,14 Z20,74 hướng 0°, sau W8 tới [X31,33 Z17,12 Y0,19](docs/qa/7cd45751/west-w8.jpg). Lượt không dừng cũng lên sàn. W ngoài đường tại X36,77 Z15,09 không tự kéo lên cầu. P rồi 6 đặt đúng mốc dốc tây để đo riêng. J/K chỉ đặt ở giao lộ.

**Kiểm cục bộ** · Build đạt, 48/48 kiểm thử đơn vị và 8/8 bài Playwright trên Edge đạt. Đã chạy năm nhánh tự động, đi về, kiểm 36 góc giao lộ, 840 vị trí biển, ba nút Bạch Đằng, Lê Lợi, 258°, hai mốc 303° sau A10, A3/W8 hai đầu, offline và cảm ứng mô phỏng. Chưa thử điện thoại thật. Vite còn cảnh báo gói JS 576,47 kB trước nén.

**Bàn giao** · Đã làm mới bộ nhớ offline trước chuyến, xác minh màn đầu trong ứng dụng đúng mã và sẵn sàng chơi offline. Đã gửi Muse phiếu trong cuộc trò chuyện, yêu cầu chơi đủ năm lượt trong cùng tab, không tải lại, không phục hồi, chỉ đo riêng sau đó và lưu bằng chứng trên GitHub. Dừng sau khi cập nhật trạng thái, không đặt hẹn.

## 31/12/2026 · Đã gửi Muse kiểm lại đủ năm lượt Phase 2A

**Bản đang kiểm `hoian-dd726808e0217b0a` · Chờ biên bản độc lập. Chưa chốt 2A, chưa mở 2B.** [Chơi trong ứng dụng](http://localhost:4196/?qa=1) · [Mã nguồn 2bd370a](https://github.com/quannm198/hoi-an/commit/2bd370ae86b746920a25aaa1fcd194ea038af8ca) · [Brief trước](docs/qa/codex-brief-hoian-after-d738b94c-20261231.md) · [Phiếu mới](docs/qa/handoff-hoian-dd726808e0217b0a.md) · [Nhật ký thiết kế](docs/design-log.md)

### Đã sửa và kiểm cục bộ

- **Camera góc 3** · Từ X−12,20 Z10,50 ở Nguyễn Thái Học × Lê Lợi, đi S+D từng làm máy nhảy từ 33° đến [116°](docs/qa/dd726808/le-5-before.jpg) rồi [310°](docs/qa/dd726808/le-6-before.jpg). Cả sáu ảnh sau sửa giữ 33°, gồm [nhịp 5](docs/qa/dd726808/le-5.jpg) và [nhịp 6](docs/qa/dd726808/le-6.jpg). Khi nhà giữa phố chắn góc 3, tạm ẩn căn chắn máy, giữ tường va chạm và đường nhìn tương tác. [Nhắn bác](docs/qa/dd726808/report.jpg) giữ hướng đã chọn. Nghe chuyện ba trang và ngắm Chùa Cầu vẫn có khung riêng.
- **HUD** · Chỉ về phía tây dọc sông sau lời bác, ghi rõ chặng qua [cầu nhỏ](docs/qa/dd726808/small-bridge.jpg), [đổi chiều ngay trên sàn](docs/qa/dd726808/reverse.jpg) và [đường về bến](docs/qa/dd726808/return-junction.jpg). Quay đầu sớm không đánh dấu đã sang Minh Khai. Ở 258°, S đi qua, W trở lại, A dọc biên.
- **NPC** · Hai quầy dùng cùng điều kiện khoảng cách và tầm nhìn. Không hiện Ghé khi [đứng sâu sau quầy](docs/qa/dd726808/seller-back-3.jpg) hoặc bị tường ngăn. Đã kiểm thợ [góc 3](docs/qa/dd726808/maker-1-3.jpg), [góc 1](docs/qa/dd726808/maker-3-1.jpg) và [màn dọc mô phỏng](docs/qa/dd726808/phone-maker.jpg). Nút tránh che chân người nói và nhãn đường tránh thanh công cụ.
- **Hồi quy** · Build đạt, 47/47 kiểm thử đơn vị và 8/8 bài Playwright trên Edge đạt. Năm chuyến tự động không tải lại hay dùng Về đường đi. Đã kiểm 36 góc giao lộ, các mốc Bạch Đằng, ngõ, 258°, A3/W8 hai đầu và cổng đông 303° sau 10 A ở cả hai mốc (Y0,19). Mốc 5 A chỉ ghi số. Có ảnh [hé mái góc 1](docs/qa/dd726808/corner-glimpse.jpg), [góc 3](docs/qa/dd726808/corner-glimpse-third.jpg), [trọn cầu góc 1](docs/qa/dd726808/corner-reveal.jpg) và [góc 3](docs/qa/dd726808/corner-reveal-third.jpg). Chưa đo trên điện thoại thật. Vite còn cảnh báo tệp JS 575,25 kB trước nén.

### Bàn giao

Tab mới ban đầu hiện bản offline d738b94c. Đã cập nhật trước khi chơi, xác minh màn đầu hiện đúng `hoian-dd726808e0217b0a` và “Sẵn sàng chơi offline”. Đã gửi phiếu trong cuộc trò chuyện Muse, yêu cầu chơi lại **cả năm lượt** trên cùng bản, lưu bằng chứng từng lượt, chỉ đo riêng sau đó và ghi biên bản lên GitHub. Chưa có kết luận của Muse ở thời điểm bàn giao. Dừng tại đây, không hẹn giờ.

**Bến sông mẫu** · Đã ghi [D22](docs/decisions.md) và [lộ trình](docs/roadmap.md). Anh duyệt ánh sáng cuối chiều, mô hình GLB có khung xương cho người chơi và bác lái đò, mục tiêu 60 khung hình/giây trên máy tính và 30 trên điện thoại. Chưa dựng mẫu Phase 4.

## 31/12/2026 · Đã nhận QA bổ sung 2A và lập kế hoạch bến sông mẫu

**Bản đang kiểm vẫn là `hoian-d738b94c45c4f3fc`. Chưa chốt 2A, chưa mở 2B.** [Phiếu giao](docs/qa/handoff-hoian-d738b94c45c4f3fc.md) · [Biên bản Muse](docs/qa/qa-hoian-d738b94c45c4f3fc.md) · [Brief mới](docs/qa/codex-brief-hoian-after-d738b94c-20261231.md) · [Commit QA](https://github.com/quannm198/hoi-an/commit/15928bf8fb2cc4c1944a72967a5a917489ae3226)

**Bến sông** · Anh đã chốt hướng làm mẫu trước theo [D21](docs/decisions.md). [Roadmap](docs/roadmap.md) và [kế hoạch 10 bước](docs/superpowers/plans/2026-12-31-ben-song.md) chờ anh duyệt phần chi tiết. Giữ thứ tự 2B → 3 → 4. Chưa dựng, chưa thay game, chưa thêm âm thanh.

### Kết quả độc lập của Muse

- Muse hoàn thành phần việc nhánh 1–4 trong hai phiên. Giao chè và hỏi lại thợ tại chỗ đạt. Bỏ qua bà rồi quay lại, gặp sớm, từ chối rồi nhận lại, E nhanh và đi tắt đều hoàn thành. Phiên đầu mất tab, phần còn lại của nhánh 3 chạy trong chuyến mới. Không tải lại hoặc dùng Về đường đi trong các chuyến. [Nhánh 5 đạt trên bản ed74f9e7](docs/qa/qa-hoian-ed74f9e7805a093a.md), không lặp trên bản này theo phiếu. Chi tiết ảnh nhánh 1 còn thiếu.
- Ba nút Bạch Đằng giữ nhân vật, camera và phím cùng 0° ở K sau đổi V. Không còn 299°. Hai mốc 258° đúng hướng trước khi đi, S+D 30 nhịp di chuyển được. Kim vàng và khấc trắng quan sát khớp. Chưa có kiểm độc lập đủ 36 ô giao lộ trên bản này.
- Cổng đông 303° **đạt cả hai mốc sau 10 A**. Kết thúc X22,63 Z17,51 và X22,63 Z17,50, cùng Y0,19. [Phiếu](docs/qa/handoff-hoian-d738b94c45c4f3fc.md) yêu cầu lên sàn sau 10 A. Sau 5 A ở mốc đầu, X19,61 Y0,18 là số đo trung gian, không phải lỗi nghiệm thu.
- Muse báo có bốn ảnh i90–i93 hé mái và trọn cầu nhưng máy tự đổi góc. Commit QA chỉ có biên bản và brief. Chưa trực tiếp so được bốn ảnh hoặc ảnh chi tiết nhánh 1. Cảm ứng, giữ phím thật, thiết bị thật, offline và âm thanh chưa được Muse kiểm lượt này.

### Đối chiếu của Codex sau khi đọc brief

Chạy lại `npm test` đạt 45/45. Các phép đo dưới đây gọi trực tiếp hàm trong mã nguồn của bản đang kiểm, không phải lượt chơi mới của Muse. Chưa sửa mã.

| Điểm cần phân biệt | Điều đã kiểm và việc còn lại |
| --- | --- |
| Camera ở Lê Lợi | **Tái hiện được hiện tượng.** Với cảnh thật trong `buildWorld`, camera góc 3 tỷ lệ 1,6, góc phím 33,09°, từ X−12,20 Z10,50 đi S+D qua `streetStep` và `follow`, mỗi bước 1/60 giây. Hướng máy lần lượt 33,09° → 73,59° → 94,50° → 116,21° tại bước 24 ở X−12,505 Z9,052. Bước 34 nhảy sang 309,98°. Đây là mốc Codex tìm được, chưa biết có trùng đường Muse đi. Ưu tiên kiểm lại lúc máy né tường bằng video trước khi sửa. |
| Camera ở bến và lúc hé mái | Tại X2,44 Z0,02, mô phỏng mở/đóng thoại với bác cho 33,09° → 159,51° → 33,09°. Máy hướng về người nói trong thoại. [Kế hoạch 2A](docs/phase-2-npc.md) yêu cầu không cần xoay tay. [2B](docs/phase-2b-controls.md) giữ hai khung ngắm cầu có chủ đích. Cần tách chuyển cảnh đó khỏi giật máy, mất góc khi đổi V hoặc máy giằng lại sau khi kéo. |
| HUD sau nghe bác và quay đầu | Hướng đông trong game là X giảm. Từ X2 Z0, hướng phím 33°, `navigatorFor` cho A làm X tăng về phía tây, cùng phía bác chỉ khi nhìn ra sông. Ở X12,86 Z−0,45, mô phỏng theo HUD bắt đầu bằng W rồi W+D vẫn tới vùng bác. X8,76 Z11,61 khi đã ở trạng thái về bến cũng tới bác. Chưa kết luận hình trên màn hình dễ hiểu. Trường hợp quay đầu trên cầu đáng kiểm riêng vì `turnedBack` chỉ bật khi đã đến, chưa sang tây, ra khỏi sàn và X < 18,8. Cần ghi ảnh, hướng phím, mục tiêu và trạng thái trước/sau khi quay. |
| Nút Ghé và vật che | Tia từ người chơi tới bà tại X5,86 Z5,72 và X5,40 Z6,41 không gặp tường ở cao độ 1,5 trong phép đo. Máy nhìn bị che và nhân vật nói xuyên tường là hai phép kiểm khác nhau. Với thợ, hai mốc cách 4,87 và 4,43 vượt tầm tối đa 4,30. Mốc X8,70 Z15,80 cách 4,19 cần biết có đang mang chè hoặc đã quen thợ. Chụp cùng vị trí, trạng thái nhiệm vụ và hai góc trước khi đổi tầm. |
| Lối cầu nhỏ ở 258° | Từ X32,95 Z1,55, A hướng về biên vùng đi bộ Z1,50. Mô phỏng một giây A ở 60 bước/giây tới X32,18 Z1,55. Một giây S từ mốc gốc qua cầu tới X29,33 Z2,32. Chưa thấy tắc đường qua cầu theo S/W. Tách cảm giác khó đọc hướng khỏi lỗi va chạm. |

**Đề nghị trước khi chốt 2A** · Xử lý cú giật camera, đối chiếu chỉ dẫn lúc quay đầu và các mốc NPC theo cùng trạng thái, bổ sung bằng chứng ảnh còn thiếu. Giữ chuẩn 10 A, ba nút Bạch Đằng và góc hé mái. Không tự giao vòng mới hoặc mở giai đoạn tiếp theo.

## 31/12/2026 · Đã sửa camera Bạch Đằng và gửi Muse QA bổ sung 2A

**hoian-d738b94c45c4f3fc** · [Mã nguồn](https://github.com/quannm198/hoi-an/commit/6c44b5709d21f1dc413423e370c526c4b2b7e325) · [Phiếu gửi Muse](docs/qa/handoff-hoian-d738b94c45c4f3fc.md) · [Nhật ký thiết kế](docs/design-log.md) · [Game trong ứng dụng](http://localhost:4196/?qa=1)

**Chưa chốt 2A, chưa mở 2B.** Đã xác nhận màn đầu trong ứng dụng hiện đúng mã và sẵn sàng offline. Đã gửi liên kết cùng phiếu cho Muse qua chat. Chưa xác nhận Muse điều khiển được tab hoặc đã chơi bản mới. Nếu ứng dụng yêu cầu chia sẻ lại, dùng đúng tab Hội An ở trên. Dừng sau bàn giao, không hẹn giờ.

### Kết quả kiểm cục bộ của Codex

Khối chắn camera cao 2,2 ở lan can thấp đã làm camera xoay 298,59° tại K dù phím và nhân vật đều 0°. Giữ va chạm đi bộ và chiều cao lan can, chỉ làm mờ đoạn gỗ chắn tầm nhìn. Không thay hướng phím hay tư thế đo. Sau khi đổi góc 1 rồi quay về góc 3, camera vẫn giữ 0° ở cả ba nút.

| Giao lộ Bạch Đằng ở Z0,60 | X | Ảnh trước | Ảnh sau |
| --- | --- | --- | --- |
| Châu Thượng Văn | 7,50 | [299°](docs/qa/d738b94c/before-3.jpg) | [0°](docs/qa/d738b94c/after-3.jpg) |
| Lê Lợi | −15,20 | [299°](docs/qa/d738b94c/before-7.jpg) | [0°](docs/qa/d738b94c/after-7.jpg) |
| Hoàng Văn Thụ | −33,00 | [299°](docs/qa/d738b94c/before-11.jpg) | [0°](docs/qa/d738b94c/after-11.jpg) |

Build, 45 kiểm thử đơn vị và 7 bài Playwright đạt. Đã kiểm 36 ô giao lộ, 840 tư thế biển trên ba kích thước, 5 nhánh 2A, offline, chạm mô phỏng, đường đi về và A3/W8. Sau 10 A ở 303°, hai mốc đến X20,00 và X19,80, cùng Z17,00 Y0,19. Kiểm 258° và S+D 30 nhịp đạt. Chưa thử trên điện thoại thật. Vite vẫn cảnh báo tệp JavaScript vượt 500 kB trước nén.

### Phần cần Muse xác nhận độc lập

[Biên bản ed74f9e7](docs/qa/qa-hoian-ed74f9e7805a093a.md) và [brief](docs/qa/codex-brief-hoian-after-ed74f9e7-20261231.md) ghi nhận bốn lượt đầu hoàn thành nhưng thiếu ảnh chi tiết, lượt 5 chạy lại đạt. Lần này cần lưu bằng chứng theo từng nhánh 1–4, nhất là NPC trong cảnh khi hiện E/Ghé, i62–63 và i88, HUD sau cầu và bốn ảnh hé mái rồi thấy trọn cầu ở cả hai góc. Đo riêng ba giao lộ Bạch Đằng, 258°, ngõ sát tường và đúng hai điểm xuất phát 303°. Y0,14 là độ cao dốc, không bắt buộc dừng tại đó.

## 30/12/2026 · 2A đã sửa sau QA aad2ac7e · Đã gửi Muse kiểm lại năm lượt

**hoian-ed74f9e7805a093a** · [Phiếu kiểm](docs/qa/handoff-hoian-ed74f9e7805a093a.md) · [Mã nguồn](https://github.com/quannm198/hoi-an/commit/b952d806f7e0bb791ffbc0b043e5cdd6822064d4) · [Nhật ký thiết kế](docs/design-log.md) · [Chơi trong ứng dụng](http://localhost:4196/?qa=1)

Anh yêu cầu xử lý dứt điểm 2A trước. Chưa chốt 2A. Giữ D19, chưa triển khai 2B. Đã xác nhận mã trên màn đầu, trạng thái sẵn sàng offline trong ứng dụng và gửi yêu cầu QA độc lập cho Muse, chưa ghi nhận biên bản của bản này. Dừng tại bàn giao, không đặt lịch hoặc chờ phản hồi.

### Kết quả kiểm cục bộ của Codex

- **i62–63 và i88.** Ở X6,65 Z14,95, giao chè xong đứng nguyên chỗ vẫn bấm E hoặc Ghé thợ được và nghe đúng lời nhắn. Sau khi báo bác, trở lại X5,39 Z15,66 vẫn có E, thợ nhớ chè. Giữ tầm trò chuyện cho người quen, kiểm đường nhìn qua tường. Nút ghé người bên đường không thay kim hướng đến đích chính.
- **Cổng đông.** Nhân vật 303°, phím và camera 33°. Sau đúng 10 A, mốc 1 đạt X20,00 Z17,00 Y0,19 và mốc lệch 2 đạt X19,80 Z17,00 Y0,19. Cả hai nằm trên sàn, qua mép X19,64. Đã thử gõ nhanh, giữ lần bấm thứ 6 hoặc 10 qua một khung hình và từng nhịp qua một khung hình. Camera giữ 33° tại các bước kiểm. Không đổi ranh sàn và va chạm đi bộ.
- **Camera và chỉ dẫn.** S+D 30 nhịp trượt đến X14,25 Z5,47. Kiểm hai góc ở 258°, góc hé mái, hàng chậu, toàn cầu, A3/W8 hai đầu và qua lại. Gợi ý sau cầu nhắc ghé bà qua cầu nhỏ, vẫn được bỏ qua. Nhắn bác qua ngõ có mốc Bạch Đằng. Đã sửa chồng biển và la bàn ở 390 × 844. Người ngoài khung có chân dung và hướng tương đối. Cần Muse đánh giá lại độ rõ ngay trong cảnh, nhất là góc 1 và lúc sát cột.
- **Kiểm thử.** Build thành công, 42 kiểm thử đơn vị, 5 nhánh Playwright, 36 ô đo giao lộ và 750 tư thế biển đạt. Đã kiểm tải lại offline, đi về, điều khiển chạm mô phỏng và dự phòng WebGL. Năm nhánh tự động chạy ở các trang độc lập, mỗi nhánh không tải lại. Không thay cho năm lượt liên tục của Muse. Chưa kiểm trên điện thoại thật hoặc phím giữ vật lý trong đợt này. Vite cảnh báo tệp JavaScript vượt 500 kB trước nén.

## 30/12/2026 · Đã QA đủ năm lượt 2A · Chưa đạt trọn vẹn · 2B đã duyệt, chưa triển khai

**hoian-aad2ac7e3e3248b0** · [Biên bản Muse](docs/qa/qa-hoian-aad2ac7e3e3248b0.md) · [Brief](docs/qa/codex-brief-hoian-after-aad2ac7e-20261230.md) · [Tiêu chí 2A](docs/phase-2-npc.md) · [D19](docs/decisions.md)

Muse xác nhận đúng mã bản, hoàn thành năm lượt tự nhiên không tải lại, không dùng “Về đường đi”, không bấm P. Phần đo riêng thực hiện sau đó. Lượt 2–5 đạt. Lượt 1 khép được việc giao chè và nhắn bác, nhưng mất nút hỏi lại thợ tại chỗ ở i62–i63 và khi trở lại ở i88. Tiêu chí đóng thoại rồi hỏi lại trong lượt 1 vẫn còn lỗi.

### Đối chiếu với Muse sau biên bản fcb9b81

- **Thợ nhớ đúng, tầm trò chuyện bị thu hẹp.** Playwright trên đúng bản 2A cho thấy tại X6,65 Z14,89 có E khi mang chè, sau giao ở nguyên chỗ thì nút biến mất và E không mở thoại. Đến X6,65 Z17,08 thợ nhắc đúng lời nhắn. Sau khi báo bác, ở X5,41 Z15,65 không có E, tới X5,41 Z17,13 thợ vẫn nhớ chè. Trong [hàm within](src/main.ts), bán kính đổi từ 4,3 xuống 2,95 khi đích chuyển từ thợ sang bác. Muse xác nhận lại qua chat và rút nhận định mất trí nhớ. Bài tự động cũ hỏi lại ở gần hơn nên chưa bắt được trường hợp này.
- **Cổng đông 303°.** Sau 2 × 5 A, mốc 1 i246 X19,74 Z16,94 Y0,19 đã lên sàn. Mốc 2 i249 X19,41 Z16,43 Y0,14 đã đi lên dốc nhưng chưa tới mép sàn X19,64 theo [hình học cầu](src/world/route.ts). Muse đồng ý cách đọc này. Độ cao đúng với dốc. Chưa xác nhận đủ hai mốc đạt Y0,19 bằng nhịp bấm của Muse. Kiểm riêng lần xoay camera 33° → 352° ở mốc 2.
- **La bàn.** Vạch trắng là khấc trên vành [la bàn 3D](src/player/compass.ts). Muse rút kết luận thiếu vạch sau khi nhận ra đã đối chiếu với vạch dưới chân. Khả năng phân biệt khấc với kim vàng khi quay và né biển còn cần kiểm.
- **Giữ được** i107, i169, i219, mốc đến cầu một lần sau nghe bác, trượt tường i154, đi hai chiều ở 258°, đủ 36 ô biển đọc được và hướng đông 90°. Chưa tái hiện rõ i208. Còn lưu ý về biển Hết tuyến, góc cắt biển Chùa Cầu, camera B2/B5, nút trò chuyện khi NPC khuất và chỉ dẫn về bến dễ làm bỏ qua bà. Chưa kiểm giữ phím thật, chạm thật, mobile, offline và âm thanh trong lượt Muse này.

### Điều kiện mở 2B

Anh đã duyệt [ba lựa chọn và tốc độ chạy 150%](docs/phase-2b-controls.md). Đề xuất ưu tiên giữ được tương tác tại chỗ sau giao, đối chiếu lại góc khuất và mốc 303° thứ hai. Giữ việc ghé bà tự nguyện. Chưa thay mã game hoặc gửi bản 2B đi QA. Không đặt lịch kiểm tra.

## 30/12/2026 · Đã cập nhật roadmap và lập kế hoạch 2B · Chờ anh duyệt

- Anh chọn D theo thứ tự điều khiển và camera → sinh hoạt khu phố → hình ảnh. [Roadmap](docs/roadmap.md) đã cập nhật trước ở [babc9af](https://github.com/quannm198/hoi-an/commit/babc9af). Xem [D18](docs/decisions.md).
- [Dự thảo 2B](docs/phase-2b-controls.md) đã tích hợp hai lượt phản biện của Muse. Ba lựa chọn chờ anh duyệt gồm cách căn camera khi tiến, điều kiện hiện E khi chạy qua NPC và tốc độ lùi khi giữ phím. Không có bất đồng nguyên tắc. Các thông số thử chưa được đo trên máy thật.
- Trong lúc trao đổi, Muse đã nhận được tab game và đang chạy lượt 4 của 2A. Đây là trạng thái quan sát lúc lập kế hoạch. Chưa dùng trao đổi thiết kế để thay biên bản QA. Giữ nguyên bản `hoian-aad2ac7e3e3248b0`. Chỉ thay tài liệu, chưa triển khai 2B.

## 30/12/2026 · Phase 2A · Đã gửi Muse kiểm lại năm lượt và phần còn thiếu của Phase 1

**hoian-aad2ac7e3e3248b0** · [1c53940](https://github.com/quannm198/hoi-an/commit/1c53940) · [Mở game](http://localhost:4196/?qa=1) · [Phiếu QA](docs/qa/handoff-hoian-aad2ac7e3e3248b0.md) · [D17](docs/decisions.md) · [Nhật ký](docs/design-log.md)

- [Muse vòng trước](docs/qa/qa-hoian-d26d1eed1f1644ac.md) đã chạy 5 lượt. Đợt sửa này đồng bộ kim vàng 3D và HUD, vạch trắng theo hướng nhân vật. Góc 1 đặt kim sát chỉ dẫn. Kim né biển cổng và mái ở khúc rẽ. Quay lại trước Minh Khai vẫn về được, không đánh dấu đã qua tây. Bác nhớ khách và bát chè. Có thể báo bà đã giao chè. Sau khi khép việc không tự bật lại hướng dẫn.
- Đã sửa va chạm bậc thềm, tường và góc máy. Từ i154 X14,25 Z7,21 sau 30 nhịp S+D tới X14,25 Z5,47. Hai mốc 303° sau 10 A tới X20,00 và X19,80, cùng Z17 Y0,19. Đã theo phím HUD ở 33° từ thợ về bến. Chưa có đủ tọa độ để khẳng định đã tái hiện đúng i208.
- Windows cục bộ đạt build, 37/37 kiểm thử và Playwright 5 lượt độc lập, 0 tải lại trong lượt, 0 phục hồi. Đạt đi về, A3/W8, 36 góc giao lộ, 750 tư thế biển, 90°, 258°, hai mốc 303°, offline và cảm ứng mô phỏng. Phím P trong tab QA mở chế độ ĐO RIÊNG cho chuyến bổ sung. Không tính thay lượt tự tìm. Chưa xác nhận thiết bị thật khác hoặc kết quả Actions.
- Đã kiểm mã bản và trạng thái sẵn sàng offline trên tab trong ứng dụng. Đã gửi Muse yêu cầu 5 lượt tự nhiên và đo riêng Phase 1, lưu biên bản và brief trên GitHub. Chưa xác nhận Muse điều khiển được tab hoặc có kết quả. Phase 1 giữ nguyên quyết định đã duyệt, Phase 2A chưa nghiệm thu. Dừng sau bàn giao, không đặt lịch.

## 30/12/2026 · Sửa chỉ đường Phase 2A · Đã gửi Muse kiểm lại

**hoian-d26d1eed1f1644ac** · [d24922e](https://github.com/quannm198/hoi-an/commit/d24922e) · [Mở game](http://localhost:4196/?qa=1) · [Phiếu 5 lượt](docs/qa/handoff-hoian-d26d1eed1f1644ac.md) · [D16](docs/decisions.md)

- [Lượt Muse trước](docs/qa/qa-hoian-64b63f196272403c.md) dừng khi mang chè, 4 lượt chưa thử. Đã thêm mũi tên theo lối đi, quầy chè, đôi đèn đỏ, tên ngã tư, tăng tầm tương tác và sửa tường/cột. Giữa lượt dùng ? → Bắt đầu chuyến mới → Bắt đầu lại → Bắt đầu chuyến đi.
- Máy Windows · build đạt, 27/27 kiểm thử, gồm 55 tình huống dẫn đường và 4 góc camera. Playwright đạt 5 lượt và đặt lại không tải trang, 750 góc biển có kiểm chồng mũi tên, offline, mobile mô phỏng, đi về và A3/W8. i229 mở thoại, i268 chỉ đường. Chưa tái hiện chính xác i68/i133/i238 do thiếu hướng hoặc tọa độ. Chưa xác nhận máy thật khác hay kết quả CI.
- Đã mở tab đúng hash và gửi Muse QA độc lập. Chưa xác nhận quyền điều khiển tab hay kết quả 5 lượt của Muse. Không chốt phase, không đặt lịch chờ.

## 30/12/2026 · Phase 2A đã triển khai và gửi Muse · Chờ QA

Anh duyệt [D15](docs/decisions.md). Bản **hoian-64b63f196272403c** · [dcd05b9](https://github.com/quannm198/hoi-an/commit/dcd05b9) · [localhost](http://localhost:4196/?qa=1) · [Phiếu 5 lượt](docs/qa/handoff-hoian-64b63f196272403c.md) · [Nhật ký thiết kế](docs/design-log.md).

- Hai agent phụ thực hiện logic NPC và kiểm thử độc lập. Đã nối bà bán chè, thợ đèn và lời nhắn tới bác với tuyến cũ. Từng NPC nhớ riêng trong lượt. Nhận việc sau mốc cầu, có thể bỏ qua, quay đầu trước Minh Khai hoặc hỏi lại. E không tự xác nhận lựa chọn, dùng nút hoặc Tab/Enter. Hướng chính có thể xem lại.
- Kiểm cục bộ trên Windows · build và 22/22 test đạt. Edge Playwright đạt cả 5 lượt riêng, không tải lại trong lượt, không phục hồi. Bốn lượt khép việc, lượt bỏ qua giữ idle. Lượt tắt kết thúc arrived/east/done. Đạt offline, đi về qua cầu, A3/W8 hai bờ, cảm ứng mô phỏng và 750 tư thế biển trên máy chủ kiểm thử. Đã thêm phase2a vào CI. Chưa xác nhận kết quả Actions, máy thật khác hay nghiệm thu Muse. Không dùng A3/W8 thay chứng cứ hai mốc 303°.
- Đã mở tab trong app đúng mã và thấy sẵn sàng offline, gửi Muse yêu cầu QA năm lượt và hồi quy Phase 1, lưu biên bản cùng brief trên GitHub. Chưa xác nhận Muse điều khiển được tab. Nếu bị chặn cần chia sẻ tab cho Muse. Dừng sau bàn giao, không hẹn giờ. Chưa chốt 2A, chưa làm 2B hoặc Phase 3.

## 29/12/2026 · Phase 1 hoàn thành · Hướng C đã chốt · 2A chờ duyệt

Chủ dự án đã nghiệm thu **hoian-989de04098386616** ([1533a50](https://github.com/quannm198/hoi-an/commit/1533a50)). Đây là bản đối chiếu cho các lượt sau. [Quyết định D13](docs/decisions.md) · [Lộ trình](docs/roadmap.md) · [Kế hoạch Phase 2](docs/phase-2-npc.md)

- [Muse xác nhận nhóm A đạt](docs/qa/qa-hoian-989de04098386616.md) trong một lượt không tải lại và không dùng Về đường đi. Đủ 36 ô biển và HUD, gồm 9 nút × hai trục tiếp cận × hai camera. Thoại E, báo đến cầu một lần và quay về bến qua hàng chậu, cầu nhỏ ở 258° đều đạt.
- Cổng đông 303° lên sàn Y0,19 sau 2 × 5 A. Muse xuất phát gần hai mốc, Playwright kiểm đúng hai tọa độ. [Brief kết thúc](docs/qa/codex-brief-hoian-after-989de040-20261229.md).
- Phase 4 theo dõi camera góc 1 sát tường và vị trí biển thay đổi theo camera. Giữ phím thật còn chờ thử trên thiết bị. Không chặn nghiệm thu theo [tiêu chí A/B](docs/qa/phase1-exit-gate-ab-20261228.md).
- Anh chọn hướng C theo [D14](docs/decisions.md). Codex và Muse đã thống nhất [dự thảo 2A](docs/phase-2-npc.md). Mở lời nhờ sau mốc đến cầu, giữ hé mái trên tuyến bác chỉ và cho đi tắt tự do. Không còn bất đồng cần phân xử.
- **Chờ anh duyệt dự thảo** trước khi làm game. Chưa có bản mới hay QA Phase 2A, chưa tạo âm thanh.

## Lịch sử bàn giao Phase 1

**29/12/2026 · hoian-989de04098386616 · Phiếu giao Muse trước nghiệm thu** · [localhost](http://localhost:4193/?qa=1)

- Theo [biên bản](docs/qa/qa-hoian-f0e0b48964a00355.md) và [brief Muse](docs/qa/codex-brief-hoian-after-f0e0b489-20261229.md), dùng chung vùng giao lộ cho biển và HUD. Ngoài vùng chỉ hiện tên phố trên HUD. Trong vùng biển đọc đủ hai tên. Sửa bước nhanh chéo và xử lý vướng chân cột đông bằng kiểm tra va chạm. [Nhật ký](docs/design-log.md) · [Ảnh đối chiếu](docs/qa/989de040).
- Build, 19/19 kiểm thử, 750 khung biển và HUD, 42 khung qua ranh giới, 380 điểm đầu 303° đạt. Playwright 2×5 A từ X21,37 Z14,72 và X21,22 Z14,59 cùng lên sàn Y0,19. Bản đóng gói đạt 9 nút, về bến, A3/W8 hai đầu, hai camera, cảm ứng mô phỏng và offline.
- Đã mở tab mới, xác minh mã và gửi Muse trong app. Yêu cầu 9 nút × 2 hướng × 2 camera, 2 mốc cổng đông, đi về trọn lượt không tải lại hay dùng Về đường đi, kiểm lại E, mốc một lần, HUD, hướng 258° hai chiều và biển đông 90°. Kết quả nghiệm thu ở đầu trang.

### Lịch sử · Bản f0e0b489

**29/12/2026 · Muse đã QA, còn lỗi tiếp cận biển** · hoian-f0e0b48964a00355 · [8352f11](https://github.com/quannm198/hoi-an/commit/8352f11) · [localhost](http://localhost:4193/?qa=1)

- [QA trước](docs/qa/qa-hoian-888ab47c73507bd7.md) chỉ còn lỗi biển che hoặc cắt. Theo [brief](docs/qa/codex-brief-hoian-after-888ab47c-20261228.md), biển dùng chung chữ xuôi cả hai hướng và chuyển sang góc khi thiếu chỗ. Giữ va chạm đi bộ, bỏ giới hạn camera riêng của biển. [Nhật ký](docs/design-log.md) và [ảnh đối chiếu](docs/qa/f0e0b489).
- Build, 18/18 test đạt. Playwright đo 660/660 khung tại 13 mốc và 9 tâm giao lộ, 5 hướng, 2 camera, 3 kích thước. 71 biển trong cảnh, 589 dùng góc dự phòng. Đã qua district, east-qa, walk, mobile và offline. Màn điện thoại mô phỏng. Chưa kết luận cảm giác chuyển biển khi di chuyển.
- Đã xác minh hash màn đầu sau cập nhật cache và gửi Muse trong app. Một lượt bến, nghe bác, 9 nút chụp biển hai chiều cùng HUD và tọa độ, cổng đông 303° chỉ A, Chùa Cầu một lần, Minh Khai, hàng chậu và cầu nhỏ 258° hai chiều, về bến hiện E. Không tải lại hoặc dùng Về đường đi trong lượt. Chờ biên bản độc lập trước khi đóng Phase 1. Nhóm B giữ ở Phase 4. Không hẹn giờ.

### Lịch sử · Bản 888ab47c

**Muse đã QA, còn lỗi biển** · 28/12/2026 · `hoian-888ab47c73507bd7` · [0907b5f](https://github.com/quannm198/hoi-an/commit/0907b5f). Đã kiểm hash trên màn đầu [localhost](http://localhost:4193/?qa=1) và gửi Muse qua tab trong app. Một lượt đi về không tải lại, không dùng Về đường đi.

- [Cổng A/B](docs/qa/phase1-exit-gate-ab-20261228.md) và [brief](docs/qa/codex-brief-hoian-after-c5f315a-20261228.md). Giữ hướng camera giữa cầu nhỏ và hàng chậu, làm mờ vật cản tầm nhìn, tách hướng phím và mũi tên màn hình, chỉnh biển theo nút giao và xử lý bấm nhanh A ở cổng đông. Nhóm B chuyển [backlog Phase 4](docs/backlog.md).
- Muse xác nhận điểm đầu X21,40 Z14,78 hoặc Z14,59 Y0. Chỉ A với hướng điều khiển 33°, nhân vật đi 303° vào sàn X19,64–33,32 Z15,298–18,702 Y0,19. X33 là mép hợp lệ ở hàng chậu.
- Build, 18/18 test và các lượt Playwright Edge A3/W8, 9 nút, tuyến cũ offline đều đạt. Thử riêng trên máy chủ kiểm tra, bấm rời A từ Z14,59 lên sàn sau 11 lần, giữ A từ Z14,78 cũng lên sàn. i112–i116 giữ góc 258°. [Ảnh Codex](docs/qa/888ab47c) và [nhật ký](docs/design-log.md).
- Biên bản đã có ở liên kết QA trước phía trên.

### Lượt trước · 28/12/2026

[QA c5f315a8](docs/qa/qa-hoian-c5f315a8503acaa5.md) đi trọn tuyến nhưng còn vướng camera, mũi tên, biển và cổng đông.

### Lượt trước · 27/12/2026

**Đã có [QA của Muse](docs/qa/qa-hoian-3a588c81f21a8e7d.md)** · 27/12/2026 · `hoian-3a588c81f21a8e7d` · [4b26a38](https://github.com/quannm198/hoi-an/commit/4b26a38). Đã đối chiếu mã bản trên [Chrome localhost](http://localhost:4193/?qa=1) và gửi phiếu qua Muse. Chrome còn hiện nút cho phép điều khiển tab. Chưa xác nhận Muse đã bắt đầu. Dừng sau bàn giao, không hẹn giờ.

- Theo [brief Muse](docs/qa/codex-brief-hoian-after-c52962cf-20261226.md) và [QA trước](docs/qa/qa-hoian-c52962cff061c0ad.md), sửa camera góc 3 ở góc hẹp và bờ tây, lối sát lan can đông, HUD trước thoại, bậc, nền nhà, cửa, dáng đứng. Mở Lê Lợi nối ba phố, biển thông tới Hoàng Văn Thụ. Xem [nhật ký thiết kế](docs/design-log.md).
- Build và 12/12 test đạt. Playwright Edge offline bản trên đi chín nút, qua cầu, quay về X2 Z−0,04, hiện nút thoại. Nạp lại để kiểm cache trước khi bắt đầu, không tải lại trong lượt. Ảnh cục bộ ở `test-results/district`. Kiểm tra phép chiếu không thay thế đánh giá che khuất thực tế.
- Đề nghị Muse tự tìm đường, kiểm đủ mốc góc 3, hai góc hé mái, thoại E, báo đến một lần và về bến qua cầu nhỏ trong một lượt không tải lại, không dùng Về đường đi. Chờ biên bản trên GitHub.

Đã đóng Phase 0 cho tuyến chính ở bản `hoian-4e8d4217c1428862`. Anh chốt thứ tự mới ngày 24/12/2026: Phase 1 mở rộng lõi Trần Phú – Nguyễn Thái Học – Bạch Đằng tới Hoàng Văn Thụ, Phase 2 NPC/nhiệm vụ nhỏ, Phase 3 âm thanh. Xem [lộ trình toàn dự án](docs/roadmap.md) và [brief mở rộng](docs/expansion-hoang-van-thu-20261224.md). Anh đã cho phép chuyển sang tạo Phase 3 ngay khi Phase 2 hoàn thành; trước mốc đó chưa tạo nhạc/âm thanh.

## Camera bờ tây · hoian-4e8d4217c1428862

[Biên bản Muse ngày 24/12](docs/qa/qa-hoian-4e8d4217c1428862.md) xác nhận cả 8 mục của tuyến và 3 điểm camera đều đạt. Muse chơi trên [Chrome cục bộ](http://localhost:4193/?qa=1) từ 09:03 đến 09:15, không tải lại hoặc dùng Về đường đi. Về bến tại X2,50 Z−0,45, nút trò chuyện hiện lại. Đã đóng lỗi che khuất dọc hàng chậu. Build và 8/8 kiểm thử tự động đạt.

Hai quan sát bổ sung chưa tính là lỗi trên tuyến chính. Lá che thoáng qua tay trái tại X32,31 Z4,47. Cột che nhân vật khi chủ động xoay tới 206° tại X20,02 Z14,79. Giữ phím vật lý chưa kiểm. Tạm hoãn demo nhạc theo yêu cầu của anh.

Khi máy quay sát mặt nhà, khoảng lùi quá ngắn khiến game ẩn nhân vật. Đã cho camera góc 3 xoay dọc lối đi dưới mái hiên và giữ nhân vật ở giữa khung. Không đổi va chạm di chuyển, tuyến đường hay vị trí chậu. Hướng điều khiển giữ nguyên.

Ảnh Edge 800×500 tại vị trí cố định, hướng điều khiển 95°. Đây là kiểm tra từng khung hình, chưa phải lượt đi liên tục của Muse.

| X / Z | Trước | Sau |
|---|---|---|
| 34,66 / 14,89 | [Góc tường](docs/qa/4e8d4217/before0.jpg) | [95°](docs/qa/4e8d4217/after0.jpg) |
| 32,90 / 9,53 | [Hàng chậu](docs/qa/4e8d4217/before1.jpg) | [179°](docs/qa/4e8d4217/after1.jpg) |
| 33,00 / 4,80 | [Gần cầu nhỏ](docs/qa/4e8d4217/before2.jpg) | [181°](docs/qa/4e8d4217/after2.jpg) |

## Kết quả Muse · hoian-24589b2763e1e288

[Biên bản](docs/qa/qa-hoian-24589b2763e1e288.md) và [brief](docs/qa/codex-brief-hoian-after-24589b2-20261223.md) đã đồng bộ từ GitHub. Muse hoàn tất lượt Chrome localhost trong khoảng 7 phút, không tải lại hay dùng Về đường đi. Đạt thoại E, mốc đến một lần, hai dốc, nhãn Nguyễn Thị Minh Khai và về bến qua cầu nhỏ tại X2,53 Z−0,29. Còn lỗi che nhân vật ở ba mốc trên. Chưa xác minh giữ phím vật lý, chưa thêm nhật ký phím. Hai clip chỉ tham chiếu nhịp máy và màu sắc, giữ kích thước tuyến trong game.

## Lượt Pages đã dừng · hoian-a6828241115c7dc7

Muse xác nhận đã dừng lúc 17:39, chưa có tọa độ cuối hay biên bản. Không tính đạt. Job test của Actions kết thúc ở trạng thái cancelled. Nội dung dưới đây là lịch sử bàn giao.

[Preview QA](https://quannm198.github.io/hoi-an/?qa=1) đã triển khai đúng commit `0f9299d`. Mã trên Pages khác mã build cục bộ bên dưới, cùng tệp JS và CSS. [Actions](https://github.com/quannm198/hoi-an/actions/runs/51277083250) đã đạt npm test, build và triển khai Pages. Khi bàn giao, Playwright trên Edge vẫn đang chạy.

Đã gửi Muse yêu cầu chơi liên tục từ bến, thoại E đủ ba trang, qua Chùa Cầu tới nhãn Nguyễn Thị Minh Khai, men bờ tây qua cầu nhỏ về đến khi hiện Trò chuyện. Không tải lại hoặc dùng Về đường đi. Kiểm chân nhân vật góc 3 khi lùi xuống dốc đông và xuống dốc tây. Chờ biên bản độc lập trong docs/qa/.

## Sửa theo [brief Muse](docs/qa/codex-brief-hoian-after-56022a6e-20261223.md) · hoian-24589b2763e1e288

Giai đoạn 0 vẫn mở, chờ QA độc lập. [Preview QA](https://quannm198.github.io/hoi-an/?qa=1). Tọa độ dưới đây theo X/Z.

- Cổng đông ở X19,64. Từ bến đi (18/2) → (18,7/17) → tăng X dọc sàn tới cổng tây X33,32 → (34,6/17) trên Nguyễn Thị Minh Khai. Với camera 95° ở X20,16, dùng S để tăng X. Đi ngược qua đầu đông thì giảm X xuống dưới 18,84.
- Lượt về qua bờ tây trên Edge đi qua (36,90/17,01) → (34,60/14,52) → (32,70/14,51) → (32,72/2,02) → qua cầu nhỏ giảm X → (3,13/−0,21), hiện lại nút trò chuyện. [Ảnh bờ tây](docs/qa/west-quay.jpg) · [Ảnh về bến](docs/qa/return-dock.jpg).
- Trước đây X < 16,4 làm chỉ dẫn quay về bến bất kể Z, còn đích X20 làm mũi tên đảo ngay trên sàn. Đã tách chỉ dẫn theo từng đoạn. Góc (15,80/21,07) là biên đường, thêm tường thấp và chỉ lối ra tăng X, giảm Z. Dời chậu và lùi mặt nhà để thông lối bờ tây. Không thay vị trí miếu đỏ.
- Các mốc X18,87–19,61 ở dốc **đông**. Giữ khung góc 3 của sàn qua cả hai dốc, kể cả sau khi kéo camera. [Ảnh X19,44 Z16,97 Y0,14, camera 95°](docs/qa/east-ramp.jpg). Tự xoay lúc đi tới là chủ ý để hé mái, đã ngăn kích hoạt lại sau khi tới cổng đông. Camera vẫn có thể tránh vật cản.
- Build và 7/7 kiểm thử đạt, gồm phép chiếu chân tại mốc Muse và đi theo mũi tên từ ngõ về bến. Playwright Edge cục bộ kiểm thoại E, V, tới cầu và về bến không tải lại trong lượt sau bước chuẩn bị offline. Giới hạn vẽ ngoài các khung chụp, chưa đo FPS. Mái hé có ảnh nhưng cần Muse chấm lại. Chưa kiểm độc lập trên điện thoại, UniKey, A3/W8 giữ thật, chưa thêm nhật ký phím. Chưa mở rộng nội dung.

## Mẫu bàn giao QA và brief mở rộng

Muse đã kết thúc QA bản `hoian-56022a6e6cf8a3e2` trên preview công khai. Về tận bến theo bờ kênh tại X3.37 Z-0.44, trong cùng một lượt, không tải lại hoặc dùng **Về đường đi**.

- Đạt: dùng E qua đủ ba trang thoại, góc 3 thấy đủ chân trên sàn, đi được qua cổng và dốc tây theo hai chiều.
- Lỗi: chân bị cắt ở mép khung hoặc banner khi lùi và xuống dốc. Muse ghi hai mốc X19.61 Z16.94 Y0.18 và X18.87 Z16.89 Y0.01.
- Tuyến Nguyễn Thị Minh Khai chưa đạt. Chỉ dẫn đổi về tuyến bến–cầu nhỏ khi qua khe cát, rồi Muse kẹt ở ngõ Trần Phú tại X15.80 Z21.07. Muse thoát về phía đông và về bến theo bờ kênh. Tuyến về qua bờ tây Nguyễn Thị Minh Khai và lối ra đầu đông ngoài sàn vẫn chưa xác minh.

Đã gửi Muse [phiếu bàn giao QA](docs/qa-handoff.md) và [mẫu brief mở rộng](docs/expansion-brief-template.md) để dùng từ vòng sau. Hai mẫu nằm trên GitHub tại commit `eae288b`.

## GitHub và preview QA

Repo công khai [quannm198/hoi-an](https://github.com/quannm198/hoi-an) đã nhận mã game và workflow. [Bản preview](https://quannm198.github.io/hoi-an/?qa=1) đã xuất bản và hiện mã `hoian-56022a6e6cf8a3e2`. Đã gửi Muse link để chơi từ bến qua cầu tới bờ tây rồi về bến trong một lượt, không tải lại.

[Lượt GitHub Actions](https://github.com/quannm198/hoi-an/actions/runs/51230187100) đã xuất bản thành công. Job kiểm thử đã qua bài offline, phần hành trình Playwright đang chạy tại thời điểm bàn giao. Preview QA xuất bản sau khi build đạt và chạy song song với job test.

## 22/12/2026 14:52 · Đã giao Muse hoian-d1ba3144bbd6835e

Camera góc 3 giữ ống kính trong lan can và điều chỉnh khung hình khi sát nhân vật. Đã kiểm ảnh đi ngang, lùi và quay lại sàn trong test-results/bridge-deck-third.jpg, bridge-back-third.jpg và bridge-return-third.jpg. Đều thấy hai bàn chân. E mở thoại, chuyển từng trang và nhận chỉ dẫn ở trang cuối.

Build, 4 bài unit, walk, east-qa và mobile giả lập đạt. Đã xác nhận mã trên tab QA cổng 4174, gửi ZIP và yêu cầu Muse kiểm trọn lượt về tận bến, không tải lại. Chờ Muse xác nhận truy cập tab và kết quả độc lập.

## 22/12/2026 · QA Muse · hoian-3dd3e377f177bd8f

Muse đi từ bến qua cầu rồi về bến trong một lượt, nghe đủ ba trang, không tải lại. Mốc hoàn thành một lần, cao độ, W trên phố tây, lan can và hai góc nhìn tại chỗ rẽ đều đạt theo biên bản. Còn hiện tượng che chân ở góc 3 trên sàn và việc chuyển trang thoại bằng E cần kiểm lại.

Anh xác nhận khối gạch đỏ chắn đường Muse khi thử A3/W8. Ghi nhận là vướng vật cản. Muse chưa kiểm được chuỗi giữ phím liền hai đầu. Cần đối chiếu vị trí khối gạch với lối đi hiện có khi xử lý va chạm.

Các ý tưởng mở rộng nằm trong [backlog](docs/backlog.md). Bờ tây Nguyễn Thị Minh Khai chưa có định hướng mở rộng.

## 18/12/2026 · Ba mục Graphify · hoian-3dd3e377f177bd8f

Đến cầu sau khi nghe đủ bác và đi sâu 1,85 đơn vị từ một trong hai mép sàn. Cao độ, vùng đi được, logic cổng, nhãn và chế độ camera dưới mái dùng chung kích thước sàn/dốc. A3 hết hiệu lực sau 0,8 giây nghỉ hoặc đổi hướng nhìn ngang.

Kiểm cục bộ đạt build, 4 bài unit, lượt desktop qua cầu và quay lại, cảm ứng giả lập. Sau A3/W8, đầu đông X22.78 Z17.00 và đầu tây X31.30 Z17.12 đều Y0.19. Lượt desktop tự động quay lại sàn qua giữa cổng; trường hợp lùi lệch, mái hé và hình ảnh nhân vật cần Muse chấm trực quan.

Đã gửi Muse ZIP, địa chỉ tab QA và brief kiểm trọn lượt đi về bến không tải lại. Chưa có xác nhận Muse chạy đúng bản mới. Dừng sau bàn giao.

## 18/12/2026 · Đã giao Muse bản hoian-f710c19aa4a3b17d

Muse xác nhận bản f09de755 đã qua chuỗi đi phố i83–i88, đầu đông A3/W8, mái hé và hàng chậu. Ở lượt tây, ảnh sau W8 vẫn có Y0 trên phố nên chưa đủ bằng chứng lên sàn. Muse ghi thêm một nhịp W đổi Z bất thường, sai cao độ, camera sát đầu khi lùi và độ xoay thiếu nhất quán.

Bản mới giới hạn cao độ theo mặt sàn gỗ, nối hai dốc tới mặt đường và để nhịp W đầu sau A3 đi theo phím. Chỉnh khoảng cách chuyển camera sát vật cản và hướng nhìn khi kéo chuột. Ở chỗ quá hẹp, camera vẫn có thể chuyển tới tầm mắt và ẩn nhân vật, cần Muse kiểm trực quan lúc lùi.

Kiểm cục bộ đã đạt build, 4 bài unit, lượt đi về desktop, cảm ứng giả lập, giữ đồng thời W+D/S+D, một W sau A3 đầu tây và hai quãng kéo 76/200 px trên phố. Trên trình duyệt, A3/W8 đầu đông từ X18.31 Z23.68 hướng 315° tới X22.78 Z17 Y0.19, đầu tây từ X35.11 Z20.77 tới X31.36 Z17.12 Y0.19. Chưa xác nhận trên thiết bị di động thật.

Đã gửi ZIP và brief QA trong chat Muse, SHA-256 3742047300C7C7976E9F83E3FCA63A753748219BF0DE844F6BAB37E252CE6735. Chờ lượt độc lập đi và về từ bến, không tải lại. Kiểm tiếp khi anh gọi.

## Bàn giao Muse · 22:52 giờ Việt Nam · `hoian-f09de755429609b0`

Đã gửi ZIP và xác nhận mã trên cổng 4174. SHA-256 `59cba05445923939a341f53a3698a39d8f192fe0c79fefabeba0d25542b469b7`. Chờ QA độc lập.

- Sửa bước đi thường ở hai đầu cầu. Trước đây vùng hỗ trợ bao trùm cả phố và hai nhịp A có thể bật chế độ tự dẫn. Bản mới chỉ căn hướng bước thường ở dốc sát cổng khi đi vào, giữ hỗ trợ riêng cho chuỗi ba nhịp A ở lối tiếp cận.
- Kiểm chuyển động với vật cản của cảnh tại ba vị trí i83–i88, X33.07 Z20.25 và X18.55 Z20.07. Lượt bàn phím trên trình duyệt gần i83 cho W2 từ X36.91 Z15.09 tới X36.95 Z15.20, Y vẫn 0. Các vị trí i85/i87 và đường phố đầu đông đã kiểm bằng phép thử chuyển động, chờ Muse đối chiếu lại toàn chuỗi phím khi chơi.
- A3/W8 trên trình duyệt lên sàn cả hai đầu. Đầu đông bắt đầu X18.29 Z23.70 hướng 315°, sau A3 X18.41 Z23.58, sau W8 X22.77 Z17.00 Y0.18. Đầu tây từ X35.17 Z20.77 tới X31.35 Z17.18 Y0.18. Hai ảnh tại X17.62 Z3.95 trong `test-results/east-qa` thấy mái và hàng chậu khi chỉ bấm V; tường vàng vẫn che giữa khung góc 1.
- Bốn bài kiểm thử tự động, lượt đi về desktop offline và bài cảm ứng điện thoại giả lập đều đạt. Đã giao Muse chơi từ bến nghe bác đủ ba trang, qua cầu rồi quay về không tải lại, không dùng “Về đường đi”, kiểm đúng các mốc nêu trên. Dừng sau bàn giao.

## Muse kiểm trọn lượt · 22:25–22:38 ngày 15/12/2026 · `hoian-21c8dc21400b2ea6`

Muse xác nhận đúng mã, nghe đủ ba trang thoại của bác lái đò, qua cầu rồi quay về gần điểm xuất phát trong một lượt, không tải lại và không dùng “Về đường đi”. Các số đo dưới đây lấy từ biên bản Muse.

- **W ở đầu tây — tái hiện 3 lần.** Sau phím A, hai nhịp W kéo nhân vật từ góc phố X36.77 Z15.09 Y0.00 (i83, camera 291°) lên sàn X34.09 Z17.00 Y0.18 (i84). Hai lần tiếp theo cũng bị kéo về sàn (i85–i88). Mốc cũ X33.07 Z20.25 vẫn chưa kiểm được vì nhân vật bị chặn hoặc bị kéo về cầu trước khi tới. Muse cũng ghi nhận D bị kéo về dốc tây và W bị kéo về dốc đông. Nguyên nhân trong mã còn cần xác minh.
- **A3/W8 đầu đông — đạt trong dung sai.** Từ vỉa hè X18.44 Z23.58, nhân vật và camera đều 315°. Sau A3 ở X18.75 Z22.75. Ngay sau W8 ở X22.75 Z17.67 Y0.18, cả hai chân trên sàn gỗ tối, không cần căn thêm. Trong chuỗi W8, Muse vẫn thấy hướng đi bị kéo theo trục cầu.
- **Góc hé mái — đạt tại X17.61 Z3.98.** Đứng yên đổi góc bằng V, cả hai khung đều thấy mái hé và hàng chậu. Muse ghi nhận nhãn “Góc 2” trước khi chuyển sang “Góc 1” và không gọi lại được nhãn ban đầu bằng V. Ở góc 1, trụ vàng che giữa khung.
- **Còn mở.** Tán cây che nhân vật dọc bờ kênh, camera góc ba dí vào đầu ở dốc tây, cao độ Y đôi lúc lệch với mặt sàn nhìn thấy. Muse dùng Enter để chuyển trang thoại, hành vi phím E cần đối chiếu thiết kế. Giữ đồng thời hai phím trên bàn phím thật chưa được Muse kiểm.

## Phạm vi đã chốt cho giai đoạn sau QA · 15/12/2026

Đã ghi [quyết định D10](docs/decisions.md): dùng âm thanh nền nhẹ nhàng và âm thanh riêng theo vị trí, thêm NPC tĩnh và nhiệm vụ nhỏ. Loại tính năng sưu tầm ký ức và chụp ảnh trong game khỏi kế hoạch. Công việc hiện tại vẫn là rà soát và sửa lỗi.

## Kết quả Muse được kiểm tra ngày 15/12 · `hoian-21c8dc21400b2ea6`

Muse xác nhận mã tại màn hình mở đầu. Trong lượt chơi, Muse không tải lại, không dùng “Về đường đi” và không mất tab. Các tọa độ dưới đây lấy từ báo cáo của Muse.

- **Đầu đông, di chuyển sang phải đạt.** D×6 từ X14.37 Z17.63, camera 294°, tới X13.40 Z18.98, vượt qua ranh từng gây kẹt ở Z17.84–17.85. Theo Muse, trượt ở Z18.98 khi thử tiếp là do hàng rào kênh.
- **Đầu tây, bấm từng nhịp đạt.** Quanh X34.58 Z21.20, camera 275°, S, D và S+D xen kẽ đi đúng hướng. Giữ hai phím đồng thời trên bàn phím thật chưa kiểm. Khi bấm W quay lại mốc, Muse thấy nhân vật từ X33.07 Z20.25 bị kéo lên sàn tại X31.30 Z17.00 Y0.18. Nguyên nhân còn mở.
- **Bác lái đò đạt.** Mở hội thoại tại X3.21 Z0.17 và nghe đủ 3/3 trang.
- **A3/W8.** Ở đầu tây, từ vỉa hè X35.14 Z20.74 Y0.00 lên dốc ván sáng X34.68 Z17.07 Y0.18 ngay sau W8. Muse chấm đạt chiều lên dốc, chân chưa vào sàn tối. Ở đầu đông, đường vòng bị chặn nên Muse chưa tới mốc X18.3 Z23.7 hướng 315° để kiểm trên bản này.
- **Góc hé mái.** Chỉ bấm V tại X15.81 Z14.49, Muse thấy mái hé và hàng chậu cùng khung ở cả hai góc. Mốc vừa rẽ chuẩn X17.61 Z3.98 chưa được kiểm trên bản này.

## QA độc lập của Muse · 14/12 · `hoian-018252d68278ce44`

Muse xác nhận mã trong tab QA, hoàn thành lượt 09:45–10:57 không tải lại hoặc dùng “Về đường đi”. Hội thoại bác lái đò chưa kích hoạt trong lượt này.

| Mốc đầu đông | Ảnh Codex đã xem (X, Z) | Theo biên bản Muse (X, Z) |
| --- | --- | --- |
| Trước A3 | 18.29, 23.67 · Y 0 · nhân vật/camera 315° | i312 · 18.59, 23.74 · Y 0 · nhân vật 296°, camera 320° |
| Sau A3 | 18.41, 23.55 · vỉa hè | i313 · 18.72, 22.87 · vỉa hè |
| Ngay sau W8 | 22.86, 17.08 · Y 0.18 · sàn tối | i314 · 22.98, 17.65 · Y 0.18 · sàn tối, không phím căn |

Đầu đông đạt ở mốc chuẩn trong lượt Codex. Muse lên sàn từ mốc gần đó, X vượt dung sai 0.04 và hướng nhân vật lệch chuẩn 19°. Chưa xác nhận độc lập đúng mốc sau 3/3 trang thoại. Đã yêu cầu ảnh gốc i312–i314 và lượt bổ sung.

- **Đầu tây.** Muse ghi A3/W8 từ sàn xuống bờ đạt. Chiều từ vị trí lệch trên bờ lên sàn còn thiếu bằng chứng. Lượt 15:00–15:09 tái hiện S+D xen kẽ trượt về cầu từ X34.54 Z21.20 tới X34.22 Z17.72. Giữ đồng thời bằng bàn phím thật chưa kiểm độc lập.
- **Góc hé mái.** Chưa kiểm tại cùng vị trí vừa rẽ bằng V để thấy mái và chậu ở cả hai góc. Muse xác nhận khung góc ba sau vài bước thấy toàn mái, hai đầu cầu và nhân vật.
- **Va chạm đầu đông.** Lượt 14:46–14:52 tái hiện D và mũi tên phải bị chặn ở Z khoảng 17.84–17.85 trên đoạn X khoảng 11.94–15.39. Đây là phép thử riêng với A3/W8.

## Bàn giao theo brief Muse 14/12 · `hoian-018252d68278ce44`

Đã gửi Muse ZIP game và ba ảnh từ trình duyệt. Cổng 4174, đường dẫn QA `/?qa=1`. SHA-256 ZIP game `779ed37b3372d1b0e4615f0a391c47d194407a12c6c6de8799f01890270b4c27`.

- Mốc chuẩn mới trên vỉa hè cạnh miếu hồng: X 18.3, Z 23.7 (±0.25), nhân vật và camera góc ba 315° (±5°). Đây là điểm tái lập cho vòng mới. Tọa độ thực của i101 cũ chưa biết.
- Bản nền có gắn số đo dừng tại X 19.47, Z 17, Y 0 khi nhật ký mở giữa W8. Bản sửa duy trì hỗ trợ qua mép dốc, mở nhật ký khi đã lên sàn và cho nhân vật quay theo bước đi khi được hỗ trợ.
- Hai lượt thử tự động bằng bàn phím qua giao diện sau khi nghe bác đủ 3 trang đều lên sàn với đúng A3/W8. Khi đã đóng nhật ký từ trước, ba ảnh trong `test-results/east-qa` lần lượt ghi X/Z/Y 18.29/23.67/0, 18.41/23.55/0 và 22.86/17.08/0.18. Khi lần đầu đến cầu, kết thúc ở 22.77/17/0.18.
- Ba bài kiểm thử đơn vị, lượt đi về desktop offline và bài chạm điện thoại giả lập đều đạt. Muse chưa chấm bản mới. Đã giao kiểm đầu đông, các mục khóa và mảnh be ở chân cột. Chi tiết đồ họa này chưa xác định có liên quan đến lỗi di chuyển.

## Muse kiểm đầu đông · 08:36–08:54 ngày 14/12/2026 · `ef68589551338610`

**Chưa đạt.** Muse xác nhận đúng bản, nghe đủ 3/3 trang chỉ đường của bác lái đò, không tải lại và không dùng “Về đường đi” trong lượt.

- Trước A3 (i101), nhân vật đứng trên vỉa hè phía đông nam miếu, camera góc ba nhìn tây bắc. Miếu ở trước bên trái, nước và lối vào cũng bên trái khung hình. Điểm này khác góc i102 của bản trước, nơi các mốc nằm bên phải.
- Ngay sau A3 (i102), nhân vật gần như đứng nguyên trên vỉa hè.
- Ngay sau W8 (i103), nhân vật mới tới mép ván sáng của dốc lên cầu. Chân chưa lên sàn gỗ tối, còn phải căn về tây hoặc tây bắc.

Ba mốc ghi theo báo cáo của Muse. Chưa đối chiếu ảnh gốc. Lượt này kiểm riêng đầu đông.

## Bàn giao sửa đầu đông · 14/12/2026 · `ef68589551338610`

- Mở vùng hỗ trợ bước tiến tới vỉa hè sát miếu hồng. Từ vị trí lệch, bước hỗ trợ đi vòng phía đường của miếu rồi theo bờ tới cổng đông, dùng cùng kiểm tra va chạm của cảnh.
- Bài thử va chạm với hình học của cảnh đạt ở bốn vị trí quanh miếu sau ba bước ngang và tám bước tiến hỗ trợ. Các bài thử cổng tây, lượt đi về trên desktop và điện thoại giả lập đều đạt.
- Đã gửi Muse bản dựng để kiểm độc lập ngay sau khi nghe bác lái đò chỉ đường. Yêu cầu ảnh trước A3, sau A3 và ngay sau W8 trước phím bổ sung, trong lượt không tải lại và không dùng “Về đường đi”. Chờ anh chủ động gọi kiểm tra.

## Kết quả Muse kiểm riêng đầu đông · 00:07–00:31 ngày 13/12/2026 · `94f620e9302c66cd`

**A3/W8 chưa đưa nhân vật lên sàn từ vị trí lệch Muse đã thử.** Muse xác nhận mã bản dựng và ghi ba mốc trong biên bản:

- i102, trước A3. Nhân vật đứng trên vỉa hè bờ kênh sát miếu hồng, lối vào cầu ở bên phải sau tường. Camera góc ba hướng dọc dãy nhà.
- i103, sau A3. Nhân vật gần như đứng nguyên chỗ, vẫn sát tường miếu.
- i104, ngay sau W8. Nhân vật đi dọc vỉa hè tới cạnh nhà vàng, vẫn ở bờ kênh. Cần thêm phím để căn hướng vào cầu.

Lượt thử chưa gặp bác lái đò và đã dùng “Về đường đi” một lần khi dò tuyến. Ba mốc trên lấy từ mô tả của Muse trong cuộc trò chuyện, chưa xem được ảnh gốc. Lượt đi theo tuyến sau khi nghe bác chỉ đường vẫn cần xác minh.

## Kiểm riêng đầu đông · 13/12/2026 · `94f620e9302c66cd`

**Chưa kiểm.** Muse báo cửa sổ QA chưa được chia sẻ tab game 4174 nên chưa xác nhận mã bản dựng hay thực hiện A3/W8 từ vị trí lệch sát miếu. Cả ba ảnh (trước A3, sau A3, ngay sau W8) đều chưa có. Chờ gắn tab game vào tin nhắn Muse để tiếp tục. Kết quả đầu tây đã đạt ở lượt trước.

## QA Muse · 17:06–17:24 ngày 12/12/2026 · `94f620e9302c66cd`

- Đầu tây đạt: i32 trước A3, i33 sau A3, i34 ngay sau W8 đã trên sàn cạnh lan can bắc. Đầu đông chưa xác lập được vị trí thử sát miếu, chưa có kết luận. Đã nhờ Muse kiểm riêng trên cùng bản từ bờ miếu ở lượt đi.
- Vừa rẽ, mái và hàng chậu bờ đối diện cùng khung ở cả hai góc (i21–i22). Sau vài bước góc ba thấy rõ nhân vật, toàn mái và hai đầu cầu (i21–i23).
- Chuỗi từ khoang tây bắc i34 qua cổng đông ở D20 (i38), kết thúc trong ngõ Trần Phú (i44). Vị trí cuối lượt i60 trên sàn Chùa Cầu. Không tải lại hoặc dùng “Về đường đi”.

## Bàn giao Muse · 12/12/2026 · `94f620e9302c66cd`

- Lối vào lệch ở hai bờ có hỗ trợ bước tiến sau khi người chơi dịch ngang gần cổng. Mỗi bước kiểm tra va chạm với cột và lan can. Bài thử trên hình học của cảnh kiểm tra bốn vị trí lệch sau tám bước hỗ trợ, không thêm bước căn.
- Tại góc rẽ, góc một hướng thêm về hàng chậu và mở rộng khung nhìn. Ảnh `test-results/corner-glimpse.jpg` thấy hàng chậu đối diện và mái lộ sau tường. Góc ba dùng cách đặt camera cũ.
- Build, ba bài kiểm thử (gồm chuỗi cổng tây), lượt đi về desktop và kiểm thử mobile giả lập đạt.
- Đã gửi Muse ZIP và yêu cầu QA từ bác lái đò tới bờ bên kia rồi về liên tục. Chờ Muse chụp ngay sau A3/W8 ở mỗi bờ, kiểm hai camera, xác nhận chuỗi cổng tây từ đúng khoang. Anh sẽ chủ động gọi kiểm tra.

## Muse kiểm lại · 16:37–16:53 · 12/12/2026 · `370f100d88128438`

- Đúng khoang tây bắc giữa hai cột ở i42, camera nhìn đông bắc. Chạy lại chuỗi i44–i54 cũ ở i43–i52, đến D20 (i46) đã qua cổng đông tới phố bờ đông, không cần zíc-zắc. Hết chuỗi ở chậu ngõ Trần Phú (i52). Sau đó mới zíc-zắc trở lại sàn cầu (i54). Không tải lại hoặc dùng “Về đường đi”.
- Lối vào lệch đầu tây chưa đạt: A3/W8 không lên thẳng, phải căn D15 (i40–i41). Đầu đông cũng cần căn theo lượt trước.
- Ngay chỗ rẽ, góc ba thấy mái hé và hàng chậu đối diện (i24/i26). Góc một thấy mái nhưng thiếu hàng chậu (i25).
- Sau vài bước không xoay, cả hai góc thấy toàn mái và hai đầu cầu. Góc ba thấy nhân vật rõ ở tiền cảnh, chỉ phần dưới chân cắt mép khung (i28–i29).

## QA Muse · 15:04–15:52 · 12/12/2026 · `370f100d88128438`

- Lan can đủ thanh và song dọc tới cả bốn cột, va chạm khớp hình. Còn mảnh đá/ván be răng cưa ở chân cột và vệt tối ở ngưỡng đông.
- Đi lệch đầu đông chưa đạt (i113–i114), phải căn lại. Đầu tây chưa được kiểm riêng.
- Muse bắt đầu chuỗi i44–i54 ở ngưỡng sàn thay vì khoang tây bắc. Hết chuỗi ở ngõ Trần Phú (i138), sau đó đi zíc-zắc trở lại sàn (i140). Lượt dừng trên cầu, không tải lại hoặc dùng “Về đường đi”.
- Nhân vật góc ba hiện rõ. Chưa xác minh đồng thời nhân vật và toàn cầu ở điểm sau rẽ, cũng như mái hé và hàng chậu ở đúng góc rẽ.
- Đã yêu cầu Muse kiểm lại cùng bản, chụp điểm đầu và cuối chuỗi rồi đi về tới bờ ban đầu.

## Bàn giao Muse · `370f100d88128438` · 12/12/2026

- Đã nối thanh trên và song dọc tới cột cổng ở cả bốn góc. Vùng va chạm chạy theo lan can. Chỉnh bước đi cạnh lan can tây bắc và hướng tiếp cận khi người chơi đi lệch ở hai đầu cầu.
- Bài thử trên các khối va chạm của cảnh bắt đầu ở (33.1, 15.93), mô phỏng chuỗi i44–i54 và kiểm tra nhân vật vượt khỏi cổng về phía giữa cầu. Sau chuỗi chỉ cần tiếp tục thẳng. Đã thử thêm bốn vị trí vào lệch. Vị trí bắt đầu là điểm dựng lại từ mô tả của Muse.
- Ảnh `test-results/corner-reveal-third.jpg` cho thấy nhân vật, toàn mái và hai đầu cầu trong cùng khung. Build, ba bài kiểm thử, lượt đi về desktop và bài thử mobile giả lập đều đạt.
- Đã gửi ZIP và kịch bản QA độc lập cho Muse. Chờ kết quả lượt đi về liên tục, đặc biệt vị trí ngay sau i54 trước mọi thao tác bổ sung. Anh sẽ chủ động gọi kiểm tra.

## Kết quả Muse · 14:01–14:32 ngày 12/12/2026 · `7b88650ac090a3d3`

- Hoàn thành lượt về ở i141, không tải lại và không dùng “Về đường đi”. Chuỗi i44–i54 của lượt trước vẫn kẹt khi thử lại ở i122–i131, trong khoang lan can tây bắc. Muse thoát bằng cách đi zíc-zắc S/D sau chuỗi.
- Vào lệch với A3/W8 vẫn phải căn lại ở cả đầu đông (i91–i97) và đầu tây (i117–i121).
- Sau vài bước, toàn mái và hai đầu cầu vào khung ở cả hai camera mà không cần xoay (i87–i89). Nhân vật khuất khỏi khung góc ba. Ngay lúc rẽ, cả hai góc thấy hàng chậu đối diện và mái, nhưng góc một bị sát/cắt đầu mái và không thấy tường che (i81–i84).
- Lan can hở cả bốn góc đầu cầu. Khoang hở tây bắc trùng nơi kẹt, chưa xác định nguyên nhân va chạm. Lan can giữa cầu liền. Banner đã hết đọng trong lượt này.

## Bàn giao Muse · 13:59 ngày 12/12/2026 · `7b88650ac090a3d3`

- Đã gửi ZIP và kịch bản QA từ bác lái đò đến bờ bên kia rồi trở về bờ ban đầu, không tải lại hoặc dùng “Về đường đi”. Chờ anh chủ động gọi kiểm tra.
- Kiểm thử lớp bàn phím với chuỗi i45–i54, mô phỏng nhấn và nhả giữa hai khung hình. Trước sửa nhận 0/158 nhịp, sau sửa nhận 158/158. Phép thử này chưa xác minh vị trí, hướng camera và va chạm chính xác ở i44. Lỗi kẹt sàn vẫn mở đến khi Muse đi qua được.
- Chỉnh hướng bước ở lối vào lệch cạnh miếu hai đầu. Điều chỉnh vị trí camera thứ ba sau góc hé mái. Ảnh kiểm tra `test-results/corner-reveal-third.jpg` cho thấy toàn mái và hai đầu cầu ở điểm đi thử.
- Build, kiểm thử bàn phím và nhiệm vụ, lượt đi về offline trên desktop và bài thử điện thoại giả lập đều đạt. Muse sẽ đối chiếu lại các góc đã đạt, hai lối vào lệch và toàn bộ lượt về.

## Kết quả Muse · 10:59–11:09 ngày 12/12/2026 · `3b5818b64a448391`

- **Sàn cổng tây vẫn kẹt.** i44 lên bậc hướng đông. Muse gõ W/D luân phiên 20 nhịp, A6, D10, D20, D6, W20, S6, D20, ArrowRight20 (i45–i53), rồi D30 (i54). Nhân vật vẫn giữa hai cột, mặt hướng nam, camera nhìn bắc. Lượt về dừng tại đây, 0 tải lại, 0 lần dùng “Về đường đi”.
- **Vào lệch hai đầu chưa đạt.** i29–i31 đi ra Trần Phú, i38–i40 đi tới đối diện tường miếu. Cả hai đầu đều phải căn lại trục mới vào cầu.
- **Toàn cảnh góc ba chưa đạt.** Ở i21/i23, tường và cây vẫn che đầu cầu xa. Góc một thấy toàn mái và đủ hai đầu ở i22. Góc hé mái cùng hàng chậu đối diện vẫn đạt ở cả hai camera (i15–i17). Banner vẫn hiện chậm.

## Bàn giao Muse · 10:59 ngày 12/12/2026

Đã gửi Muse gói `hoian-3b5818b64a448391.zip`. Đang chờ QA độc lập. Anh sẽ chủ động gọi kiểm tra lại.

- Đối chiếu va chạm với `883d9d8c` và `b3e66ffb`, tái hiện được kẹt khi vào lệch từ sát mép nước. Bản mới mở rộng vùng đi được ở hai đầu và chỉnh hướng di chuyển quanh cột. Phép thử từ cả hai bờ đã vào được giữa sàn.
- Chưa tái hiện chính xác điểm kẹt trên sàn cổng tây ở i44–i53. Đã đề nghị Muse lặp lại lượt về và ghi vị trí, hướng nhìn, phím cùng thời lượng nếu còn kẹt.
- Chỉnh khoảng cách camera thứ ba ở đoạn nhìn toàn cầu. Giữ cách đặt camera ở góc hé mái và ở góc thứ nhất.
- Build, bộ test, lượt đi về trên trình duyệt desktop và kiểm tra điện thoại giả lập đều đạt. Muse sẽ kiểm tra trong một lượt liên tục từ bác lái đò, góc hé mái cùng hàng chậu, điểm thấy đủ hai đầu cầu ở cả hai camera, đến lối vào lệch và lượt về qua cổng tây.

## QA mới nhất · 10:12–10:21 ngày 12/12/2026

Bàn giao bản `hoian-b3e66ffbcdacdc3c` lúc 10:12 ngày 12/12/2026 (giờ Việt Nam). Muse đã xác minh mã bản và hoàn tất kiểm tra.

Đã lùi mặt tiền gần đầu cầu, mở rộng lối bên hông cổng và chỉnh chuyển động dọc lan can khi trở về từ đầu tây. Trên tuyến thử tự động, sau góc rẽ đã chụp được [góc một](test-results/corner-reveal.jpg) và [góc ba](test-results/corner-reveal-third.jpg) từ cùng vị trí, không xoay camera. Kiểm thử nhiệm vụ, lượt đi và về offline và cảm ứng giả lập đều đạt. Kết quả độc lập nằm trong biên bản `qa-hoian-b3e66ffbcdacdc3c.md` của Muse.

- Góc hé mái cùng hàng chậu đối diện đạt ở cả hai góc (i15–i17). Sau vài bước, góc một thấy toàn bộ mái, hai đầu cầu và vòm kênh mà không kéo camera (i22). Góc ba còn bị tường/cây che một phần mái trái và đầu cầu xa (i21/i23).
- Vào lệch sát miếu ở cả hai đầu vẫn phải căn lại (i29–i31, i38–i44). Chiều về đã vào được sàn cổng tây tại i44 nhưng chuỗi W/D/A/mũi tên phải không đưa người chơi sang đông. Mốc cuối i53 ở giữa hai cột đầu tây, nhìn về nam. Lượt chơi có 0 tải lại và 0 lần dùng “Về đường đi”.
- Ưu tiên tái hiện i44–i53 và so sánh va chạm với bản 883d9d8c từng đi về thành công. Muse cũng ghi nhận banner cũ ở i3 và banner cập nhật chậm một thao tác. Kế hoạch mở rộng còn chờ QA đạt.

## QA của Muse ngày 12/12/2026, 09:57–10:07

Muse xác minh mã bản trên màn hình đầu. Biên bản trong chat Muse mang tên `qa-hoian-d9173c081e5dae97.md`.

- **Góc hé mái đạt ở cả hai góc nhìn.** Hàng chậu bờ đối diện và đoạn mái cùng khung ngay khi rẽ, chỉ bấm V tại chỗ (i16–i18).
- **Toàn cảnh đạt một phần.** Sau vài bước cả hai góc đều thấy trọn mái và hai đầu mái cong, nhưng đầu cầu xa còn khuất sau trụ/tường (i19–i20). Đi tiếp thì mái trái cũng bị che (i22–i23).
- **Cả hai lối vào lệch còn cần căn lại.** Ở đầu phía Trần Phú, bấm A ba nhịp rồi W tám nhịp đưa nhân vật dọc nhà vàng (i29–i31). Ở cổng tây, thao tác tương tự đưa nhân vật ra mép nước (i39–i40).
- **Lượt về chưa đạt.** Sau khi căn lại, Muse đã lên được sàn cổng tây (i44), nhưng nhiều lần thử đi tiếp về phía đông vẫn dừng ở đoạn sàn đầu tây (i45–i52). Tổng cộng 0 tải lại và 0 lần dùng “Về đường đi”. Cần tái hiện từ chính vị trí này với camera hướng bắc về lan can.

## Giai đoạn tiếp theo

Sau khi Muse xác nhận các mục trên đạt, lập kế hoạch mở rộng khu Chùa Cầu, đường Châu Thượng Văn, đường Nguyễn Thị Minh Khai và Cầu An Hội. Bác lái đò trên sông tiếp tục là điểm tương tác.

Các quyết định đã chốt nằm trong [nhật ký quyết định](docs/decisions.md). Các đầu việc triển khai ban đầu nằm trong [danh sách công việc của Spec Kit](specs/001-hoi-an/tasks.md).
