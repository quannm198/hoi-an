# Brief sửa sau QA hoian-3a588c81f21a8e7d · 28/12/2026

Nguồn: [biên bản QA độc lập Phase 1](qa-hoian-3a588c81f21a8e7d.md). QA trong tab localhost đính kèm, 08:46–09:03 giờ Việt Nam, 0 reload, 0 “Về đường đi”, mã build khớp màn đầu.

## Đã đạt, không được regression

- Thoại bác lái đò chỉ bằng E đủ 3 trang và E đóng.
- Camera góc 3 gần X9.66 Z4.38 hướng 33°: nhân vật/hai chân rõ (i90), không còn biến mất sau tường như c52962cf.
- Lê Lợi có mặt dạng đường cắt đơn giản: giao lộ + biển + đoạn ngắn nối ba trục, chưa trang trí/NPC — đúng phạm vi anh chốt 27/12, biên đông vẫn Hoàng Văn Thụ.
- Mốc Chùa Cầu báo một lần tại X21.50 Z17.00 Y0.19, không báo lại khi xuống/leo lại.
- Hé mái Chùa Cầu thấy ở góc 1 và góc 3; nhãn Nguyễn Thị Minh Khai; hàng chậu/cầu nhỏ về bến hiện lại “Trò chuyện · E”.
- Bậc thềm gần X14.26/Z4.92 không che bàn chân; X38.03/Z15.08 và X36.06/Z16.35 chân rõ.

## P0 — sửa trước

1. **HUD giai đoạn/mũi tên/nhãn vùng**
   - Bằng chứng: mũi tên khó suy, đi theo mũi tên đâm tường i7 X11.87 Z11.24; HUD lật giai đoạn i51 X5.11 Z3.85, i61 X19.60 Z13.83, i65 X17.44 Z14.94; nhãn vùng sai i30/i45/i52 và i80 X32.20 Z2.34 ghi Nguyễn Thái Học tại hàng chậu.
   - Yêu cầu: mục tiêu theo trạng thái nhiệm vụ, không lật ngược theo vùng; mũi tên suy ra được hướng phím thực tế; nhãn vùng đúng phố/giao lộ tại cả 9 giao lộ Trần Phú/Nguyễn Thái Học/Bạch Đằng × Châu Thượng Văn/Lê Lợi/Hoàng Văn Thụ.
   - Nghiệm thu: đi blind từ xuất phát qua 9 giao lộ, chụp HUD + biển từng điểm, nhãn khớp biển, không lật giai đoạn.

2. **Cổng đông Chùa Cầu**
   - Bằng chứng: i58 X21.40 Z14.78 chân mép đá trên kênh, một chân chờm mép; trượt dọc bờ/lan can i61 X19.60 Z13.83; phải vòng đầu bắc mới lên sàn; dốc ván lệch/lơ i61/i65.
   - Yêu cầu: lối vào tự nhiên từ bờ kênh, hết mép đá chờm kênh/kẹt góc lan can, dốc khớp sàn, dấu hiệu dẫn vào rõ.
   - Nghiệm thu: vào cổng đông bằng hướng tự nhiên, chân trên lối/dốc, không kẹt, ảnh tại X21.39 Z14.87.

3. **Biên đông Hoàng Văn Thụ — not_tested, chưa phải lỗi**
   - Đính chính 28/12: đông là −X, Hoàng Văn Thụ X−33, biển cuối X−35.55, ba giao lộ Z2/10.5/17.5 (Codex đối chiếu mã nguồn). Lượt QA 3a588c81 không có ảnh tọa độ X âm nào; i73 X+39.23 Z16.78 là bờ tây Nguyễn Thị Minh Khai. Rút kết luận FAIL biên đông trước đó.
   - Nghiệm thu vòng sau: chụp biên đông/nhãn Hoàng Văn Thụ tại X−33 và biển cuối X−35.55 ở Z2/10.5/17.5 với readout X âm, người chơi mới đọc được đây là biên; không mở biên qua chợ/An Hội.

## P1 — chân và che khuất góc 3

4. **Chân nhập một cột nhìn ngang**
   - Bằng chứng: i78 gần X32.94/Z9.58, i79 gần X33/Z4.59, i80 đầu bắc hàng chậu, i85 bậc thềm, i88 Bạch Đằng, i92 về bến; trên cầu i69–i71.
   - Yêu cầu: hai chân tách rõ ở góc 3 trên hướng đi chính.
   - Nghiệm thu: ảnh tại các mốc trên thấy hai chân tách.

5. **Lan can/lá cọ/cột biển cắt chân**
   - Bằng chứng: lan can bến i21/i29/i54, cầu nhỏ i82, lá/chậu cọ i78/i79, cột biển/đèn i89 X10.34 Z3.84.
   - Yêu cầu: vật tiền cảnh không cắt chân/che đầu kéo dài trên hướng đi chính.
   - Nghiệm thu: kiểm lại bến, hàng chậu, cầu nhỏ, giao lộ X9.66 Z4.38 bằng góc 3.

## P2 — đồ họa/chi tiết

6. Texture Châu Thượng Văn còn giống ván gỗ sàn cầu (i44/i50): đổi mặt phố phân biệt với cầu gỗ.
7. Cửa/cửa sổ tối phẳng khắp nơi: tăng độ sâu/chi tiết tối thiểu.
8. Móng nhà đầu tây Chùa Cầu hở/lơ trên mặt nước, trụ cổng hở đáy (i82/i83): bổ sung móng/kè chạm nước hợp lý.
9. Que gỗ lạ nổi trên kênh (i55/i81): kiểm tra vật thể thừa.
10. Ngõ Lê Lợi X−15.2: not_tested (i86/i87 không ghi tọa độ, không có bằng chứng X âm) — vòng sau chụp readout tại X−15.2 rồi mới kết luận mở rõ hay ngõ cụt.

## not_tested cần đóng ở vòng phù hợp

- Giữ phím vật lý thật/giữ đồng thời: QA chỉ gửi burst mô phỏng. Đề xuất Codex thêm QA key-log ghi tổ hợp phím giữ, tọa độ và hướng theo thời gian; hoặc anh tự giữ phím tại điểm kiểm với ảnh/readout trước–sau.
- Âm thanh: chờ Phase 3 sau Phase 2.
- Commit hiển thị UI, mobile/offline/FPS/UniKey, qua Chùa Cầu trước thoại: chưa kiểm trong lượt này.

- Biên đông Hoàng Văn Thụ X−33/biển cuối X−35.55 và ngõ Lê Lợi X−15.2: not_tested trong lượt 3a588c81, chờ bản mới QA với ảnh X âm.
