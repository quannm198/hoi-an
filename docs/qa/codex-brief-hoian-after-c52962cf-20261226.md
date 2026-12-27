# Brief sửa sau QA hoian-c52962cff061c0ad · 26/12/2026

Nguồn: [biên bản QA độc lập](qa-hoian-c52962cff061c0ad.md). QA trong tab Chrome localhost `http://localhost:4193/?qa=1`, 08:53–09:13 giờ Việt Nam, 0 reload trong lượt, 0 lần “Về đường đi”.

## Kết luận cần giữ

- Tuyến gốc hoàn thành: bến → thoại E đủ 3 trang → cầu nhỏ/bờ kênh → Chùa Cầu → Nguyễn Thị Minh Khai/hàng chậu → cầu nhỏ → bến; mốc Chùa Cầu một lần; nút trò chuyện xuất hiện lại.
- Phase 1 chưa đạt tiêu chí mở tới Hoàng Văn Thụ: Châu Thượng Văn/Nguyễn Thái Học/Bạch Đằng đi được một phần, nhưng không thấy nhãn/tuyến Hoàng Văn Thụ rõ ràng và Trần Phú chưa chứng minh được trục dài.
- Không regression ba điểm camera cũ tại đúng tọa độ kiểm, nhưng camera góc 3 vẫn FAIL cục bộ ở các điểm lân cận và giao lộ mới.

## P0 — sửa trước

1. **Camera góc 3 làm mất nhân vật tại giao lộ mới**
   - Bằng chứng: X9.66 Z4.38, camera 33°, nhân vật biến mất sau tường, chỉ còn vòng bóng (i49–i52).
   - Yêu cầu: camera không xuyên/ẩn sau tường tại giao lộ Nguyễn Thái Học/Châu Thượng Văn/Trần Phú; nhân vật và hai chân phải nhìn thấy trên hướng đi chính.
   - Nghiệm thu: ảnh/readout tại X9.66 Z4.38 và các hướng vào giao lộ, góc 3 thấy nhân vật + hai chân, không cần xoay tay để cứu khung.

2. **Hoàn thiện và chứng minh trục tới Hoàng Văn Thụ**
   - Bằng chứng: không thấy nhãn Hoàng Văn Thụ; ranh giới -X tại X-7.37 Z3.85 là tường nhà không dấu hiệu (i57). Trần Phú mới có biển/giao lộ, đi -X bị chặn/trượt về Bạch Đằng X5.37 Z5.91 → X2.80 Z4.22 (i95, i96).
   - Yêu cầu: nối rõ đoạn Trần Phú, Nguyễn Thái Học, Bạch Đằng tới Hoàng Văn Thụ; Châu Thượng Văn và Hoàng Văn Thụ là hai trục ngang đọc được bằng nhãn/giao lộ/dấu hiệu trong cảnh. Biên đông tại Hoàng Văn Thụ phải có dấu hiệu tự nhiên, không chỉ tường nhà.
   - **Quyết định bổ sung của anh ngày 27/12/2026:** thêm **Lê Lợi như đường cắt đơn giản** trong Phase 1, vì thứ tự thật dọc Trần Phú từ Chùa Cầu đi đông là Châu Thượng Văn (~84m) → Lê Lợi (~287m) → Hoàng Văn Thụ (~436m); muốn nối liên tục tới Hoàng Văn Thụ bắt buộc cắt qua Lê Lợi. Phạm vi Lê Lợi ở Phase 1 chỉ gồm giao lộ, nhãn đường và đoạn ngắn nối ba trục Trần Phú/Nguyễn Thái Học/Bạch Đằng — chưa trang trí, chưa NPC/nhiệm vụ. **Biên đông vẫn là Hoàng Văn Thụ**; chợ Hội An, Cầu An Hội và An Hội vẫn để đợt sau. Mục này thay cho ghi chú cũ “Lê Lợi để đợt sau” chỉ ở nghĩa đường cắt, không mở rộng biên.
   - Nghiệm thu: đi vòng khép kín qua cả ba trục và các đường ngang Châu Thượng Văn, Lê Lợi, Hoàng Văn Thụ, chụp nhãn Lê Lợi, nhãn Hoàng Văn Thụ, giao lộ hai đầu và biên đông; quay về bến không reload/“Về đường đi”.

3. **Camera thu cận cắt chân**
   - Bằng chứng: gần X38.03 Z15.08, X36.06 Z16.35 và đầu bắc hàng chậu X31.55–31.71 Z1.30–1.31.
   - Yêu cầu: góc 3 giữ nhân vật và hai chân trong khung khi đi dọc tường/đầu bắc hàng chậu/dốc tây.
   - Nghiệm thu: ảnh tại các tọa độ trên và ba điểm cũ X34.59/Z14.76, X32.94/Z9.58, X33.00/Z4.59, tất cả thấy hai chân trên hướng đi chính.

## P1 — điều hướng và lối đi

4. **HUD mục tiêu lật theo vùng**
   - Bằng chứng: mục tiêu đổi giữa “Tới Châu Thượng Văn” và “Gặp bác lái đò ở bến sông”; người chơi có thể qua Chùa Cầu trước thoại.
   - Yêu cầu: mục tiêu theo trạng thái nhiệm vụ, không chỉ theo vùng; trước thoại phải dẫn về bác lái đò hoặc khóa/chỉ rõ tuyến qua cầu chưa phải mục tiêu. Mũi tên cần suy ra được hướng đi thực tế.
   - Nghiệm thu: từ điểm xuất phát và từ Châu Thượng Văn, HUD luôn chỉ đúng bước tiếp theo; không còn lật mục tiêu khi qua lại ranh giới vùng.

5. **Lối vào cổng đông dễ kẹt**
   - Bằng chứng: trượt/kẹt góc lan can X21.39 Z14.87–14.88, chân mép đá trên kênh (i70–i78); phải vòng xuống X16.28 Z15.62.
   - Yêu cầu: mở rõ cổ chai/lan can hoặc thêm dấu hiệu dẫn vào dốc; không để nhân vật đứng mép đá trên kênh.
   - Nghiệm thu: từ bờ kênh vào cổng đông bằng hướng tự nhiên, không kẹt góc lan can, chân trên lối/dốc rõ ràng.

6. **Vật tiền cảnh che nhân vật**
   - Bằng chứng: lan can dọc bến, cột dốc tây che khoảng 1/4 màn hình, lá cọ/đèn tại hàng chậu, tường tại Bạch Đằng/giao lộ.
   - Yêu cầu: giảm che khuất kéo dài trên hướng đi chính; vật trang trí không chiếm khung hoặc cắt qua nhân vật.
   - Nghiệm thu: kiểm lại bến, cổng đông, dốc tây, hàng chậu và giao lộ Châu Thượng Văn bằng góc 3.

## P2 — đồ họa/chi tiết

7. Nhà đầu tây Chùa Cầu thiếu móng/mép tường lơ lửng trên mặt nước (i29, i85): bổ sung móng/kè hoặc hạ tường chạm mặt đất/nước hợp lý.
8. Texture phố Châu Thượng Văn giống ván gỗ sàn cầu (i47, i48): đổi mặt phố để phân biệt với cầu gỗ.
9. Cửa/cửa sổ tối phẳng và hai chân nhân vật nhập cột: tăng độ sâu/chi tiết tối thiểu, tách hai chân khi đứng/đi ở góc nghiêng.
10. Bậc thềm X14.26 Z4.92 che bàn chân (i90): kiểm va chạm/cao độ và khung camera tại điểm này.

## Không được regression

- Thoại bác lái đò chỉ bằng E đủ 3 trang và E đóng thoại.
- Mốc Chùa Cầu kích hoạt một lần, không kích hoạt lại khi xuống/leo lại dốc đông.
- Ba điểm camera cũ vẫn thấy nhân vật/hai chân.
- Vòng về bến qua hàng chậu/cầu nhỏ và nút “Trò chuyện · E” xuất hiện lại.
- Offline-first; không thêm sưu tầm ký ức/chụp ảnh; chưa tạo âm thanh trước khi Phase 2 hoàn thành.

## not_tested cần đóng ở vòng phù hợp

- Giữ phím vật lý thật/giữ đồng thời: công cụ QA chỉ gửi burst mô phỏng. Đề xuất Codex thêm QA key-log ghi tổ hợp phím giữ, tọa độ và hướng theo thời gian để đóng mục này bền vững; hoặc anh tự giữ phím tại điểm kiểm với ảnh/readout trước–sau cho vòng nhanh.
- Âm thanh: chờ Phase 3 sau Phase 2.
- Camera góc 2, commit hiển thị trong UI, thiết bị di động thật, offline thật, FPS, UniKey/WASD Windows thật: chưa kiểm trong lượt này.
