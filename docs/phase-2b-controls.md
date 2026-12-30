# Phase 2B · Đi bộ, chạy và nhìn quanh Hội An

**30/12/2026 · Anh đã duyệt ba lựa chọn và chạy 150%. Chờ 2A đạt mới triển khai.** [Roadmap](roadmap.md) · [D19](decisions.md) · [Nhật ký thiết kế](design-log.md) · [Kết quả năm lượt 2A](qa/qa-hoian-aad2ac7e3e3248b0.md)

## Một phút chơi thử

Đứng ở bến, kéo nhìn dọc sông rồi thả tay. Khung hình giữ nguyên để ngắm thuyền. Nghe bác lái đò chỉ đường, đi dọc phố, chạy một đoạn và dừng trước cầu nhỏ. Vừa rẽ thấy hàng chậu và một đoạn mái. Đi thêm vài bước thấy cả hai đầu Chùa Cầu. Bấm V để ngắm mái ở tầm mắt, trở về góc 3 rồi đi lùi ra khỏi cổng. Máy không vòng ra trước mặt. Trên đường về, chạy ngang quầy chè, dừng lại và tự chọn có bắt chuyện hay không.

## Ba lựa chọn đã duyệt

| Tình huống | Phương án anh chọn | Lựa chọn khác và đánh đổi |
| --- | --- | --- |
| 1. Buông tay sau khi nhìn quanh | Đứng yên giữ góc. Chỉ căn nhẹ sau khi đi tới, giữ quyền kéo nhìn bất cứ lúc nào | Căn ngay sau khi buông tay dễ trở lại sau lưng, nhưng cắt ngang lúc ngắm sông hoặc đọc biển |
| 2. Chạy qua NPC | Chỉ hiện tên khi chạy. Hết chạy và còn trong tầm thì hiện E hoặc nút chạm. Cần thao tác mới để trò chuyện | Cho E ngay khi chạy giúp nói chuyện nhanh hơn, dễ mở nhầm khi lướt ngang |
| 3. Giữ phím lùi | Lùi thật ở 70% tốc độ tiến, giữ hướng mặt, gõ ngắn vẫn như 2A. Chỉ chạy khi có hướng tiến | Lùi bằng tốc độ tiến giữ thời gian đi về đối xứng, khó căn bước sát bờ kênh |

**Đã chốt** thứ tự A → C → B, ba lựa chọn trên và tốc độ chạy bằng 150% tốc độ đi bộ. Muse phản biện hai lượt và đề nghị các phép đo ở phần nghiệm thu. Thời gian tăng giảm tốc, độ trôi và các ngưỡng cảm ứng là thông số Codex đề xuất để thử, chưa có số đo trải nghiệm mới trên máy thật.

## Cách điều khiển đề xuất

| Việc | Windows và macOS | Điện thoại |
| --- | --- | --- |
| Di chuyển | WASD hoặc bốn phím mũi tên. A/D đi ngang, S lùi. Đi chéo không nhanh hơn đi thẳng | Cần trái. Đẩy nhẹ để đi chậm, tăng dần đến tốc độ đi bộ |
| Chạy | Giữ Shift khi tiến, kể cả tiến chéo. Shift với ngang hoặc lùi vẫn đi bình thường | Kéo cần về phía trước đến ít nhất 90% bán kính trong 150 ms. Rút xuống dưới 75% hoặc hết hướng tiến thì dừng chạy |
| Nhìn | Kéo chuột xoay ngang đủ 360° và ngẩng/cúi có giới hạn. Không buộc khóa con trỏ | Bắt đầu vuốt ở nửa phải ngoài nút. Hai ngón độc lập, vuốt đi qua nút không tính là chạm nút |
| Đổi góc | V đổi giữa góc 3 mặc định và góc 1 | Chạm nút đổi góc, giữ vị trí và hướng nhìn như V |
| Trò chuyện | E mở và chuyển trang kể. Chọn câu trả lời bằng nút hoặc Tab/Enter. Esc đóng | Chạm tên hoặc nút thoại ngoài vùng cần. Khi đang chạy tên chỉ là nhãn |

### Cảm giác bước chân

- Giữ tốc độ đi tới 3,7 đơn vị game/giây. Thử chạy 5,55, lùi 2,59 khi giữ. Tăng từ đi lên chạy trong 0,25 giây. Đo tốc độ ổn định sau đoạn tăng tốc trên đường trống. Tốc độ theo thời gian thực, không phụ thuộc số khung hình.
- Khi nhả hết hướng sau chạy, giảm tốc ngắn và dừng trong 0,4 đơn vị. Chỉ thả Shift mà vẫn giữ W thì về đi bộ. Gõ ngắn không có đà dư. Khi mở thoại, mất tiêu điểm, hủy chạm hoặc bắt đầu lượt mới, xóa đà và lệnh cũ ngay.
- Xoay thân theo cung ngắn khi đổi hướng. Chân và tay chuyển nhịp theo quãng đường thực đi được. Đứng trước tường không chạy tại chỗ. Giữ lùi không quay thân hay máy 180°. Không rung đầu ở góc 1, không thêm hiệu ứng nhòe hoặc đổi độ rộng khung hình vì chạy.
- **Gõ ngắn** trong bài thử là một lần nhấn rồi thả trong tối đa 100 ms, không tính sự kiện lặp khi giữ. Đo riêng nhịp hoàn toàn giữa hai khung và nhịp đã được đọc khi đang giữ. Phản hồi từ khung đầu, không chờ 100 ms mới di chuyển, không cộng thêm bước khi thả. Giữ nguyên quãng gõ của 2A ở cùng lịch khung hình. Chỉ áp dụng giảm tốc lùi sau ngưỡng này.

### Camera, kim 3D và HUD

1. **Hướng điều khiển** theo hướng người chơi chủ động chọn. **Góc máy thực** có thể lệch khi né tường hoặc ngắm cầu. Việc căn máy tự động chỉ đổi khung hình. Giữ cùng một phím không được làm nhân vật tự rẽ do máy né tường. Kim vàng chỉ bước đi trên màn hình, HUD ghi phím tạo ra bước ấy, vạch trắng theo hướng mặt nhân vật.
2. **Ưu tiên thao tác tay.** Kéo mới ngắt căn máy ngay. Khi đứng, lùi hoặc đi ngang thì giữ góc nhìn. Khi tiến liên tục và đã ngừng kéo 0,6 giây, căn dần về sau lưng, tối đa 60°/giây. Góc 1 không tự căn. Khi vướng vật cản, thu khoảng cách trước, chỉ dịch ngang nếu cần, trả dần về góc trước đó khi đường thoáng. Luôn kiểm va chạm cả đoạn chuyển.
3. **Ngoại lệ Chùa Cầu.** Sau khi nghe bác, tạm dừng chức năng căn sau lưng trên tuyến tới khi thấy trọn cầu. Giữ nguyên hai khung ngắm có chủ đích của 2A nếu người chơi đi tự nhiên. Nếu đã kéo trong đoạn ngắm, tôn trọng lựa chọn đó. Kiểm thêm kéo lệch trước khi rẽ để phát hiện máy giằng lại. Đi tắt qua Trần Phú thì kết thúc ngoại lệ khi tới cầu, không kéo máy về điểm ngắm cũ.
4. **V và thoại.** Đổi từ góc máy thực đang thấy, không đổi X/Z/Y hoặc tự phát sinh bước. Ở chỗ trống, đổi V hai lần phải nhìn về cùng hướng. Nếu vướng mái thì ưu tiên vị trí an toàn. Đóng thoại trả góc đang dùng và giữ nguyên hướng phím. Giữ E từ lúc chạy không được mở thoại khi vừa giảm tốc. Trong tầm, thả chạy rồi bấm E mới phải mở được ngay, kể cả lúc còn hãm. Ra khỏi tầm thì tắt gợi ý, không tự kéo người chơi lại.

## Trình tự thực hiện sau khi 2A đạt

Giữ TypeScript, Three.js, Vite, chơi đơn offline và cấu trúc hiện có. Không thêm thư viện, thay mô hình, dựng phố, tạo nhạc, thêm NPC, phương tiện hoặc minimap trong 2B. Bản `hoian-aad2ac7e3e3248b0` tại [1c53940](https://github.com/quannm198/hoi-an/commit/1c53940) còn lỗi hỏi lại thợ sau khi giao chè. Đối chiếu bản 2A đạt nghiệm thu trước khi thay đổi.

| Chặng | Công việc và tệp dự kiến | Điều kiện đi tiếp |
| --- | --- | --- |
| 0 · Lấy mốc | Lưu ảnh, góc phím, camera, hướng mặt và quãng đường của bản đối chứng. Rà biên bản 2A, tách lỗi có sẵn khỏi lỗi mới | Có mã bản, thiết bị, ảnh hai góc và đường đi lặp lại được |
| 1 · Bước chân | Thêm ca kiểm trước trong `tests/gate-input.test.ts`, `tests/district.test.ts`. Điều chỉnh `src/player/input.ts`, `src/world/route.ts` và `src/main.ts`. Dùng lại va chạm, chia bước chạy lớn thành bước nhỏ, giữ hỗ trợ cổng. Đồng bộ tay chân trong `src/world/scene.ts` | Đạt kiểm soát tốc độ, dừng, lùi, ngõ và hai đầu cầu trước khi đổi máy |
| 2 · Khung nhìn | Bổ sung phép đo trong `tests/alley.test.ts`, `tests/return.test.ts`, `tests/compass.test.ts`. Dùng lại `follow` trong `src/player/camera.ts` và các mốc ngắm trong `src/main.ts`. Kiểm `src/player/compass.ts` và `src/world/navigation.ts` với góc nhìn lệch | Không tự lái người chơi, không che nhân vật ở các mốc đã đạt, đủ hai khung ngắm |
| 3 · Điện thoại và thoại | Kiểm hai ngón trong `tests/mobile.mjs`, thử chạy qua NPC trong `tests/phase2a.mjs`. Cập nhật vùng chạm, hướng dẫn và nhãn bằng `src/player/input.ts`, `src/main.ts`, `index.html`, `src/style.css` | Đổi góc, chạy, mở thoại đúng ý, không mất tiến độ hoặc kích hoạt nút dưới ngón kéo |
| 4 · Hồi quy và bàn giao | Chạy bộ kiểm bên dưới, so ảnh với mốc 0, cập nhật [nhật ký](design-log.md) và [trạng thái](../status.md). Muse chơi độc lập đúng mã bản trên tab localhost trong ứng dụng | Anh xem bằng chứng và quyết định nghiệm thu. Chưa tự chuyển sang phần C |

## Cách kiểm và bằng chứng cần có

| Bài thử | Đạt khi |
| --- | --- |
| Tốc độ, gia tốc và dừng | Đo từng hướng trên nền trống ở 30/60/120 khung hình mỗi giây. Trong 1 giây ổn định, quãng đường sai lệch tối đa 5% so với tốc độ đề xuất. Đo từ lúc thả hết điều khiển khi chạy tối đa tới khi đứng hẳn, cả bàn phím và cần trái. Thử lại cạnh tường |
| Kéo, lùi, đổi góc | Xoay đủ vòng khi đứng và khi đi. Thả khi đứng 3 giây không tự căn. Đổi V 10 lần trên nền trống, sai số hướng cuối tối đa 1°, không trôi vị trí. Lùi dưới mái và xuống dốc thấy đầu chân, không đổi góc ngoài ý muốn |
| Cổng và va chạm | X21,37 Z14,72 và X21,22 Z14,59, nhân vật 303°, phím 33°. Ghi trước, sau 5 và 10 A. Đạt Y0,19, phím vẫn 33°. Thử riêng máy lệch, A3/W8 hai đầu, trở về từ khoang tây bắc i44–i54, đi ngoài đường không bị hút lên dốc. X14,25 Z7,21 thử 30 nhịp S+D không kẹt |
| Cầu nhỏ và biển | Hướng phím 258° tại hàng chậu và cầu nhỏ, ghi riêng quãng đường và thời gian tiến/lùi. Đọc biển trùng HUD ở 9 giao lộ × 2 hướng × 2 camera, gồm đông 90° Lê Lợi và Hoàng Văn Thụ. Kim không che biển hoặc mái |
| NPC và hai ngón | Chạy ngang cả ba NPC, giảm tốc giữa vùng và ở mép vùng, giữ E trước khi vào, nhấn mới sau khi dừng. Dao động cần trong khoảng 75–90% trong 3 giây không làm nhãn nhấp nháy. Vừa chạy vừa vuốt qua nút, đổi chiều màn hình và rời tab không kẹt phím |
| Trọn chuyến | Bến → cầu → Minh Khai → cầu nhỏ → bến. Chụp mái hé cùng hàng chậu và trọn cầu sau vài bước, cả hai góc không xoay tay. Kiểm đủ [năm nhánh 2A](qa/handoff-hoian-aad2ac7e3e3248b0.md), mỗi lượt không tải lại, không dùng “Về đường đi”, không dùng P. Mốc đến cầu một lần sau khi nghe bác |

**Kiểm tự động sau khi có bản thử.** Chạy `npm test` và `npm run build`. Trên preview riêng, chạy Playwright với `GAME_URL` trỏ đúng bản qua các tệp `tests/walk.mjs`, `east-qa.mjs`, `phase1-poses.mjs`, `phase2a.mjs`, `mobile.mjs`, `offline.mjs`. Chạy `node tests/signs.mjs` trên máy chủ riêng của bài kiểm. Các bài hiện dùng thời gian giữ S để trở về cùng vị trí cần đo lại theo quãng đường. Giữ nguyên đích, góc, tọa độ và số nhịp gõ. Không nới tiêu chí để bài cũ qua.

**Kiểm trải nghiệm.** Muse ghi riêng từng lần bấm, giữ thật, thao tác mô phỏng và phần chưa thử. Dành chuyến đo P riêng sau các lượt tự nhiên. Cần một lượt giữ phím thật, một lượt hai ngón trên điện thoại thật và nhận xét của anh về cảm giác dừng, lùi và nhìn quanh. Mỗi lỗi kèm mã bản, vị trí, hướng phím, hướng mặt, góc máy, thao tác và ảnh hoặc đoạn quay. Khi kết quả hai bên khác nhau, đối chiếu cùng mốc và trình anh phần còn bất đồng.
