# QA bổ sung Phase 2A — hoian-d738b94c45c4f3fc

- Ngày chạy: 31/12/2026, hai phiên 08:03–08:26 (nhánh 1–2, nhánh 3 một phần, mất tab) và 11:02–11:31 (nhánh 3 còn lại, nhánh 4, đo riêng), Asia/Ho_Chi_Minh.
- Mã đúng nguyên văn `hoian-d738b94c45c4f3fc` ở màn đầu các chuyến. Commit 6c44b57 không thấy trên UI.
- Chơi tự nhiên không P, 0 tải lại, 0 "Về đường đi" trong các nhánh; giữa nhánh ? → Bắt đầu chuyến mới. Lượt 5 bản cũ đã có biên bản, không lặp.
- Phím tuần tự mô phỏng; cảm ứng/giữ phím thật/thiết bị thật/offline/âm thanh not_tested.

## Nhánh 1 — PASS trọn việc, bất đồng HUD

Hoàn thành trọn việc giao chè, hỏi thợ tại chỗ, tái ngộ sau nhắn bác trong phiên sáng. Bất đồng HUD ghi nhận ở i31–i44 phiên đó. Chi tiết từng ảnh nhánh 1 không còn đầy đủ trong tay khi viết biên bản bổ sung này ngoài kết quả và khoảng ảnh đã báo — ghi rõ giới hạn.

## Nhánh 2 — PASS, camera tự xoay

Bỏ qua bà, bác nhận ra, quay lại nhận việc PASS; bốn ảnh mái hé/trọn cầu hai góc i90–i93 phiên sáng chụp đủ, nhưng camera có tự xoay trong lúc chụp — bất đồng với yêu cầu không tự xoay.

## Nhánh 3 — PASS

Phần đầu phiên sáng: đi ngang/chào sớm/E nhanh/Esc tới hàng chậu. Phần còn lại phiên 11:02, chuyến mới:
- Chào sớm bà X8.33 Z2.30, thợ góc 1 X8.02 Z17.44.
- Bác, qua cầu X21.52 Z17.00 Y0.19, Minh Khai, hàng chậu/cầu nhỏ, bà nhận ra "cháu lúc nãy"; từ chối đóng thoại HUD về bến, mở lại vẫn nhận được, nhận mang chè.
- E nhanh giao chè E×3 X8.10 Z15.78 không tự giao; E nhanh nhắn bác E×3 X2.44 Z0.02 không tự xác nhận; nhắn khép việc "Dạo phố tự do".
- Bất đồng: HUD sau bác chỉ đông tới cầu trong khi lời bác đi tây/tay phải; camera tự xoay nhiều lần, ví dụ 33°→116° tại Lê Lợi, 33°→160° khi nhắn bác.

## Nhánh 4 — PASS có ghi nhận HUD

Đi tắt Châu Thượng Văn lên Trần Phú, tới đầu cầu quay đầu không chỉ đông qua cầu; nghe bác, đi tắt lần hai, vào cầu trước Minh Khai quay đầu: HUD tại đầu cầu còn chỉ đông ngược cầu tại thời điểm đó, đi tây Trần Phú mục tiêu đổi về bến, không còn chỉ ngược. HUD ngược bến tại mốc trung gian Nguyễn Thái Học × Châu X8.76 Z11.61, bấm V không đổi HUD. Nhận/giao/nhắn khép việc.

## E/Ghé hai camera

PASS tương tác, hai ghi nhận:
- Bà sau tường/ngoài khung vẫn hiện Ghé X5.86 Z5.72 và X5.40 Z6.41 — FAIL nếu kỳ vọng không hiện qua tường.
- Thợ khuất vai chưa hiện Ghé ở X8.22 Z14.69, X8.70 Z15.80, X10.10 Z17.25; tiến sát hơn thì hiện.
- Bác phía sau/ngoài khung hiện Ghé "Phía sau", góc 1 bác thật trên thuyền E nghe được.
- Kim vàng chỉ lối, khấc trắng chỉ hướng nhân vật góc 3/hướng nhìn góc 1, quan sát khớp.

## Đo riêng Phần B

- Ba nút Bạch Đằng × Châu Thượng Văn/Lê Lợi/Hoàng Văn Thụ, J V V K V V: PASS cả ba. J đông 90°/90°/90°, K tại X7.50/−15.20/−33.00 Z0.60 nhân vật/camera/phím 0°/0°/0° không 299°, đổi V qua lại giữ số. Biển Hết tuyến, đầu/chân, HUD rõ. Lùi sát lan can S×10 tới X−33.00 Z−0.34, S×10 nữa không đổi, không xuyên.
- Preset 3: X32.88 Z8.28, 258°/258°/258° trước đi, A/D/S/W theo phím 258° PASS.
- Preset 4: X32.95 Z1.55, 258°/258°/258° PASS; A gần như không tiến do vật cản gần cầu nhỏ.
- Preset 5: X14.25 Z7.21 phím 33°, S+D 30 nhịp tới X12.86 Z−0.45 PASS di chuyển; HUD ↑W bất đồng với bác ở tây-nam.
- Preset 1: 0 X21.37 Z14.72; A5 X19.61 Z16.81 Y0.18 — dưới ngưỡng sàn X≥19.64/Y0.19 đúng 0.03 tại mốc 5; A10 X22.63 Z17.51 Y0.19 sàn PASS.
- Preset 2: 0 X21.22 Z14.59; A5 X19.77 Z17.00 Y0.19 PASS; A10 X22.63 Z17.50 Y0.19 PASS.

## Kết luận và bất đồng

Nhánh 1–4 PASS phần việc; đo riêng PASS trừ preset 1 mốc A5 sát dưới ngưỡng sàn. Bất đồng còn lại: HUD sau cầu/ngược bến tại mốc trung gian và trên cầu khi quay đầu, camera tự xoay kể cả lúc chụp bốn ảnh và khi nhắn bác, bà sau tường vẫn hiện Ghé, thợ khuất vai chưa hiện Ghé, HUD preset 5 ngược hướng bác. Không tự chốt 2A, không mở 2B.

## Not_tested tách riêng

Cảm ứng thật, giữ phím thật, thiết bị thật/mobile, offline, âm thanh, commit UI; chi tiết ảnh nhánh 1 ngoài kết quả đã báo.
