# Brief chuyển Codex — sau QA bản hoian-24589b2763e1e288, chiều 23/12/2026

Thay brief sau bản 56022a6e (`codex-brief-hoian-after-56022a6e-20261223.md`) cho vòng sửa tiếp theo. Biên bản đầy đủ: `qa-hoian-24589b2763e1e288.md` cùng thư mục `docs/qa/`.

## Đoạn dán gửi Codex

> **QA độc lập bản hoian-24589b2763e1e288 (commit giao 0f9299d) trong đúng tab Chrome localhost `http://localhost:4193/?qa=1` anh đính kèm, 17:41–17:48 VN 23/12/2026 — trọn tuyến PASS trong một lượt 0 tải lại, 0 "Về đường đi", kết thúc tại bến X2,53/Z-0,29/Y0,00 hiện lại "Trò chuyện · E". Còn mở một lỗi che khuất camera góc 3 gần dọc hàng chậu.**
>
> **Cách QA từ lượt này (anh chốt 23/12, phiếu `docs/qa-handoff.md` đã ghi):** Muse điều khiển trực tiếp tab game localhost trên Chrome máy Windows của anh, không QA trên GitHub Pages; biên bản và brief vẫn lưu GitHub `docs/qa/` theo mã build. Giới hạn cũ trên Pages (~0,18 đơn vị/nhịp, trọn lượt hàng giờ) không còn: trong tab localhost, chuỗi nhịp phím liên tiếp cho chuyển động liền mạch ~0,38–0,56 đơn vị/nhịp, trọn lượt ~7 phút. Giữ phím vật lý thật vẫn not_tested — chuỗi nhịp không phải giữ phím thật. Lượt Pages build hoian-a6828241115c7dc7 đã dừng theo lệnh anh, không có biên bản đạt/lỗi cho bản đó.
>
> **Đã đạt / khóa không hồi quy:**
> 1. **Thoại E đủ 3 trang tại bến:** X2,00/Z-0,14, E qua 1/3 → 2/3 → 3/3 → đóng, không Enter.
> 2. **Cầu nhỏ → bờ kênh → cổng đông:** rẽ X19,03/Z3,16; bờ kênh X19,56/Z6,06, X20,23/Z9,06; chân cổng X19,53/Z17,15/Y0,16.
> 3. **Chân góc 3 lùi dốc đông rồi lên lại (camera 95°):** X19,53/Z17,00/Y0,16 → X18,98/Z16,95/Y0,03 → X18,49/Z16,91/Y0,00, chân tiếp xúc ván dốc, không lơ lửng/lún (i40–i45). Lỗi chân bị cắt ở bản 56022a6e không tái hiện ở các mốc này.
> 4. **Qua sàn + mốc một lần:** "Đã đến Chùa Cầu" đúng một lần tại X21,50/Z17,00/Y0,19; qua X25,55/Z17,33 và X29,79/Z17,64 không hiện lại.
> 5. **Xuống dốc tây + nhãn Nguyễn Thị Minh Khai:** X33,23/Z17,00/Y0,19 → X33,72/Z17,03/Y0,09 → X34,09/Z17,07/Y0,01, chân trên ván; nhãn hiện tại X33,72–34,09/Z≈17,0 (i51, i52). P0 chưa tới được Nguyễn Thị Minh Khai ở bản trước đã đóng ở lượt này.
> 6. **Về tận bến qua hàng chậu/cầu nhỏ:** (34,6/17) X34,46/Z17,10 → (34,6/14,5) X34,71/Z14,34 → (32,7/14,5) xấp xỉ X32,49/Z14,14 → dọc hàng chậu X33,00/Z2,10 → cầu nhỏ X28,14/Z1,67 → bến X2,53/Z-0,29, "Trò chuyện · E" hiện lại. Không kẹt, không thay tuyến.
>
> **Còn mở, sửa vòng này:**
> 1. **Che khuất camera góc 3 gần dọc hàng chậu:** tường che nhân vật một phần/toàn phần tại X34,66/Z14,89; lá cọ che tại X32,90/Z9,53 và X33,00/Z4,80. Tuyến không kẹt. Xử lý để nhân vật vẫn nhìn thấy ở góc 3 gần khi đi dọc hàng chậu (làm mờ/cắt vật che giữa camera và nhân vật, hoặc chỉnh va chạm camera), không phá các mục khóa 1–6. Báo bằng chứng ảnh/readout tại đúng ba tọa độ trên.
>
> **not_tested lượt này (không suy ra đã sửa):** hiển thị commit trên giao diện; giữ phím vật lý thật (hai đường đóng vẫn là anh giữ thật kèm readout/ảnh trước–sau, hoặc Codex thêm nhật ký phím — anh chưa chọn); đáp đúng tuyệt đối từng tọa độ thập phân của phiếu (sai số một nhịp ~0,5 đơn vị); góc hé mái ghi riêng, đổi V, audio, UniKey/WASD Windows thật, mobile touch/offline/FPS.
>
> **Thứ tự giữ nguyên:** đóng giai đoạn 0 trước khi chuyển giai đoạn sau theo lộ trình đã chốt; không tự mở audio/NPC/nhiệm vụ khi chủ sở hữu chưa chốt vòng mở rộng.
>
> **Clip tham chiếu nhịp bờ tây / bờ đông (quanku1 tạo 23/12, anh duyệt):** hai clip 10 giây, 1280×720, 24fps — bờ tây `hoi-an-song-hoai-chua-cau.mp4`, bờ đông `hoi-an-bo-dong-song-hoai-chua-cau.mp4`. Chỉ lấy làm chuẩn **nhịp máy quay, ánh sáng hoàng hôn, màu nhà vàng/đèn lồng/hàng chậu** khi render 3D. **Không lấy làm thông số không gian:** trong clip bờ đông kéo dài liên tục, Chùa Cầu chỉ hiện rõ ở cuối, trong khi game mô phỏng đoạn bờ đông ngắn hơn nhiều (cổng đông tới cầu nhỏ là một đoạn bờ kênh). Kích thước, khoảng cách, bố cục và vị trí mốc vẫn theo tọa độ/tuyến trong game; render theo độ dài bờ trong clip sẽ làm phố dài hơn thiết kế và lệch nhịp đi bộ.
>
> Báo lại vòng sau: mã build + commit, thay đổi theo mục che khuất kèm bằng chứng tại X34,66/Z14,89, X32,90/Z9,53, X33,00/Z4,80, trạng thái nhật ký phím nếu có, mục chưa kiểm ghi not_tested. Sau khi nhận biên bản, cập nhật `status.md` theo đúng mã build hoian-24589b2763e1e288.

## Ghi chú cho anh
- Biên bản và brief này soạn sẵn để đẩy lên `docs/qa/` GitHub theo đúng chỉ thị 17:41 của anh; đẩy xong gửi anh link từng file và đọc lại để xác nhận.
- P0 của vòng trước (chưa tới Nguyễn Thị Minh Khai, chân bị cắt xuống dốc) không tái hiện ở lượt localhost này; còn một lỗi che khuất camera dọc hàng chậu.
- Cách QA localhost đã ghi trong phiếu `docs/qa-handoff.md` trên repo, nên Codex đọc phiếu là hiểu quy trình mới; brief vẫn nhắc lại để không lệch.
