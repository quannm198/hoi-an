# QA độc lập Phase 2A — hoian-7cd457518d34cc8f

- Ngày chạy: 01/01/2027, 13:21–14:26 (Asia/Ho_Chi_Minh), cùng một tab. Màn đầu đúng nguyên văn mã i1.
- Đủ 5 lượt, không P, 0 tải lại, 0 "Về đường đi", giữa lượt ? → Bắt đầu chuyến mới.
- Phím tuần tự mô phỏng; giữ thật/cảm ứng/thiết bị/offline not_tested.

## Năm lượt

### Lượt 1 — PASS việc, thợ bị che một hướng
Bác 3/3 trang, người nói hiện trên hộp thoại, đóng trở camera/phím 33°; mốc cầu một lần X21.60 Z17.00 Y0.19; Minh Khai/hàng chậu/cầu nhỏ/nhận/giao/đóng/hỏi lại; nhắn bác, báo bà, hỏi lại đủ ba. Lúc giao đầu thợ bị lưng nhân vật che không thấy người nói; hỏi lại cuối lượt thợ hiện.

### Lượt 2 — PASS camera không trôi
Bỏ qua bà, quay lại nhận việc. Đứng yên 3→V→1→V→3 cùng tọa độ X19.97 Z−0.44, camera về đúng 340°, không kéo, không trôi; bước xen khớp dịch chuyển. Mái hé+hàng chậu+chân góc 3 rõ, hai đầu cầu rõ.

### Lượt 3 — PASS lựa chọn an toàn, bất đồng Tab/E spam
Đi ngang không tự mở thoại, chào chỉ chào; Esc đóng đúng; E×12 thật nhanh ở bác mở→3 trang→đóng→mở/đóng lặp, không debounce; E nhanh tại trang chọn không tự nhận/giao/nhắn; Tab/Enter từ chối, mở lại, × đóng, hoàn thành. Tab focus không rõ, không xác nhận tới × bằng Tab/Enter an toàn; × kiểm bằng nhấn trực tiếp.

### Lượt 4 — PASS quay đầu/kim, bất đồng nhãn HUD
Đi tắt, mốc sàn, quay đầu trên sàn, dừng đổi V, xuống dốc đông đổi ý lên tây rồi đông, kim/HUD đổi theo, không ghi bờ tây chưa qua. Sau qua cầu đông HUD ghi về bến dù giai đoạn tiếp là bà/chè.

### Lượt 5 — PASS
Thợ trước bà, mang chè ghé bến sớm đổi V cùng vị trí, xem đường chính/lời nhờ chuyển đúng, giao/hỏi lại, nghe lại bác, nhắn, báo bà. Ngõ chỉ dẫn đổi, kẹt tường trượt thoát được.

## E/Ghé hai camera

Trước quầy/sau quầy/hông quầy/trước thợ/sau nhà/bên đèn/nhắn bác đều thử. Ngoài hướng không vật ngăn người thật hiện; tường/quầy/cột ngăn vẫn che/ghost. Chân dung mặt trống, thường lưng/sau gáy. Cận cảnh mất kim trong hộp thoại, thẻ che chân, lọt/ghost tường. Nền đường slab hai tông ranh giới rõ.

## Đo riêng

- Điểm 1/2 cổng đông: chỉ A 5+5, sau A10 cả hai trên sàn X≥19.64 Y0.19 PASS; A5 chỉ ghi số; hai lần chênh 0.34 X sau A10.
- Điểm 3/4 hàng chậu/cầu nhỏ: qua được, không kẹt cứng, chỉ dẫn đổi theo vị trí.
- Điểm 5 S+D30 ra Bạch Đằng không kẹt PASS.
- **Điểm 6 dốc tây FAIL bản dừng:** trước A3 X35.92 Z20.07, sau A3 X35.97 Z20.71, dừng 2 giây, W8 tới X34.18 Z21.17 Y0.00 ngoài làn cầu, không đạt X<33.32/Y0.19, không tự căn lại. Lặp không dừng A3+W8 tới X31.20 Z17.14 Y0.19 sàn PASS. W ngoài đường X35.93 Z15.09 bị kéo về mép dốc X33.85 Z18.29 Y0.07, không lên sàn.
- J/K 9 giao lộ: biển/HUD khớp, góc 3 đầu/chân, góc 1 mất đầu/chân; K chỉ đổi hướng tại giao lộ, không đặt cổng tây. "Hết tuyến Bạch Đằng 0/0/0" không thấy nguyên văn trong ảnh J/K đã chụp.
- Lê Lợi S+D/W+A gần mốc so, trôi vòng khoảng 0.24. Đầu đông bờ kênh không đạt setup X18.3 Z23.7/315° nguyên văn, A3 gần kẹt chậu, W8 không lên cầu.

## Kết luận

5/5 lượt hoàn thành; PASS chính tuyến/camera không trôi/lựa chọn an toàn. FAIL/bất đồng: thợ bị che một số hướng, Tab focus/× không rõ, E spam không debounce ở thoại trang, dốc tây dừng rồi W8 không vào sàn, W ngoài đường bị kéo mép dốc, ghost/lọt tường, mặt trống/lưng chân dung, thẻ che chân, nhãn HUD sau cầu đông. Không chốt 2A, không mở 2B.

## Not_tested

Giữ phím thật, cảm ứng, thiết bị thật/mobile, offline, âm thanh, commit UI; setup đầu đông X18.3 Z23.7/315° nguyên văn; nguyên văn "Hết tuyến Bạch Đằng 0/0/0" trong ảnh J/K.
