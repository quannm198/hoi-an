# QA độc lập · hoian-c52962cff061c0ad · 26/12/2026

- **Bề mặt kiểm:** tab Chrome localhost `http://localhost:4193/?qa=1` do anh đính kèm; không dùng GitHub Pages.
- **Thời gian:** 08:53–09:13 giờ Việt Nam, khoảng 20 phút.
- **Reload:** 1 hard reload khởi đầu để loại cache, ghi riêng; **0 reload trong lượt QA**.
- **“Về đường đi”:** 0 lần.
- **Mã build:** PASS, màn mở đầu hiển thị `hoian-c52962cff061c0ad` trước và sau hard reload (i1, i2).
- **Điểm bắt đầu:** X21.00 Z2.00 Y0.00, nhân vật/camera 33°, góc 3, nhãn Nguyễn Thái Học (i3).
- **Burst phím mô phỏng:** 20 lần W đưa nhân vật X21.00/Z2.00 → X16.24/Z9.31, khoảng 8,72 đơn vị, tương đương 0,42–0,44 đơn vị/lần. Đây không phải giữ phím vật lý thật.

## Verdict

- **Chức năng tuyến gốc:** PASS có điều kiện. Vòng bến → thoại E 3 trang → cầu nhỏ/bờ kênh → Chùa Cầu → Nguyễn Thị Minh Khai/hàng chậu → cầu nhỏ → bến hoàn thành, mốc Chùa Cầu kích hoạt một lần, nút trò chuyện xuất hiện lại. FAIL độ rõ mục tiêu HUD và lối vào cổng đông; có thể qua Chùa Cầu trước khi gặp bác lái đò.
- **Phase 1 mở rộng:** FAIL/chưa xác nhận mở tới Hoàng Văn Thụ. Châu Thượng Văn, Nguyễn Thái Học và Bạch Đằng đi được một phần và tạo vòng, nhưng không thấy nhãn/tuyến Hoàng Văn Thụ rõ ràng; Trần Phú mới xác nhận biển/giao lộ, chưa xác nhận trục dài xuyên tới Hoàng Văn Thụ.
- **Đồ họa:** PASS nhận diện Hội An cơ bản; FAIL ổn định camera góc 3/clipping/che nhân vật và một số móng nhà, texture phố, mô hình chân.

## Tuyến gốc

| Mục | Kết quả | Bằng chứng |
|---|---|---|
| Tìm bến và bác lái đò | PASS | X0.17 Z0.17, nhân vật 213°, camera 33°, nút “Trò chuyện · E” (i60) |
| Thoại bằng E | PASS | E chuyển đủ 1/3 → 2/3 → 3/3 và đóng thoại, không dùng Enter (i61–i64) |
| Bến → cầu nhỏ/cửa kênh | PASS | Bạch Đằng/Châu Thượng Văn X11.80 Z-0.36; cầu nhỏ X17.80 Z-0.42 (i66, i67); lan can tiền cảnh có lúc che chân |
| Bờ kênh → Chùa Cầu | PASS | X18.33 Z5.71 rồi X19.80 Z11.49, mái cầu rõ (i68, i69) |
| Lối vào cổng đông | PASS đi được, FAIL độ rõ | Nhiều lần trượt/kẹt góc lan can X21.39 Z14.87–14.88, chân ở mép đá trên kênh (i70–i78); phải vòng xuống khoảng X16.28 Z15.62 rồi đi lên |
| Xuống/leo lại dốc đông | PASS | Cầu X21.50 Z17.00 Y0.19 → X18.04 Z14.75 Y0.00 → X23.23 Z17.51 Y0.19 (i80–i83); chân không lơ lửng rõ |
| Mốc Chùa Cầu | PASS | Kích hoạt một lần sau thoại (i80); xuống rồi leo lại không kích hoạt lại (i83) |
| Qua cầu/xuống dốc tây | PASS | X32.94 Z17.59 Y0.19 → X36.23 Z18.89 Y0.00, nhãn Nguyễn Thị Minh Khai (i84, i85); cột tiền cảnh che khoảng 1/4 màn hình |
| Hàng chậu | PASS | X34.14 Z12.81, X32.46 Z9.07, X32.99 Z4.84 (i86–i88) |
| Cầu nhỏ → về bến | PASS | X31.71 Z1.51 → X22.11 Z2.58 → X1.99 Z0.20, nút “Trò chuyện · E” xuất hiện lại (i88–i93) |
| Khóa tuyến/mục tiêu | FAIL | HUD lật giữa “Tới Châu Thượng Văn” và “Gặp bác lái đò ở bến sông” theo vùng; lượt khám phá đầu qua Chùa Cầu/hàng chậu/cầu nhỏ trước thoại. Mốc hoàn thành không kích hoạt trước thoại |

## Regression camera góc 3

- Quanh X34.59/Z14.76: tại X34.44 Z14.63, nhân vật/camera 123°/187°, nhân vật và hai chân rõ (i26) — PASS tại điểm kiểm. Gần đó X38.03 Z15.08 và X36.06 Z16.35, camera thu cận cắt chân/tường che (i20, i24, i25) — FAIL cục bộ.
- Quanh X32.94/Z9.58: tại X32.46 Z9.07, nhân vật/camera 213°/173°, hai chân rõ (i31) — PASS tại điểm kiểm; lá cọ cắt ngang hông/tay và đèn lồng tiền cảnh rất lớn.
- Quanh X33.00/Z4.59: tại X32.99 Z4.84, nhân vật/camera 213°/181°, nhân vật/hai chân rõ (i32) — PASS tại điểm kiểm. Gần đầu bắc X31.55–31.71 Z1.30–1.31, camera thu cận cắt chân (i34, i37) — FAIL cục bộ.
- V chuyển góc 3 → góc 1 → góc 3 hoạt động. Góc 1 tại đầu tây cầu và Bạch Đằng X2.80 Z4.22 khó định vị vì đối diện tường/cửa tối (i21, i97).

## Phase 1 mở rộng

- **PASS một phần:** Châu Thượng Văn đi được từ khoảng X15.73 Z10.95 tới nhãn Châu Thượng Văn X5.69 Z12.59 (i45–i47); biển/giao lộ Trần Phú–Nguyễn Thái Học tại X7.65 Z9.59 và X7.46 Z4.22 (i48, i94); Bạch Đằng đi dọc tới X-7.37 Z3.85 (i54–i57); giao lộ Bạch Đằng/Châu Thượng Văn khoảng X11.80 Z-0.36 có biển đường (i66). Đã khép vòng bến → Bạch Đằng → cầu nhỏ → bờ kênh → Chùa Cầu → Minh Khai/hàng chậu → cầu nhỏ → Bạch Đằng → bến và vòng phụ Châu Thượng Văn/Nguyễn Thái Học/Bạch Đằng.
- **FAIL Hoàng Văn Thụ:** không thấy nhãn đường Hoàng Văn Thụ và không tới được tuyến Hoàng Văn Thụ rõ ràng. Ranh giới phía -X tại X-7.37 Z3.85 bị tường nhà chặn, không có biển/dấu hiệu ranh giới đọc được (i57).
- **Trần Phú chưa xác nhận đủ:** chỉ thấy biển/giao lộ; đi -X từ giao lộ bị tường chặn/trượt về Bạch Đằng tại X5.37 Z5.91 rồi X2.80 Z4.22 (i95, i96).
- **Phan Châu Trinh:** not_tested/không thấy nhãn, chưa xác nhận chỉ là cảnh nền phía bắc.
- **Biên nam/tây:** Bạch Đằng/sông Hoài có lan can/bến/thuyền và không đi xuống nước; bờ tây không mở rộng ngoài Minh Khai/hàng chậu trong tuyến đã đi.
- **NPC/điểm neo:** chỉ xác nhận bác lái đò. Không thấy NPC/điểm nhiệm vụ riêng tại Châu Thượng Văn, Trần Phú hay ranh giới -X trong lượt này.
- **FAIL camera/va chạm mức cao:** tại giao lộ Nguyễn Thái Học/Châu Thượng Văn/Trần Phú X9.66 Z4.38, camera 33° góc 3, nhân vật biến mất chỉ còn vòng bóng, tường chiếm nửa trái màn hình (i49–i52). Thoát bằng A/D, không reload và không dùng “Về đường đi”.
- **FAIL điều hướng:** biển đường giúp ở một số giao lộ, nhưng HUD lật mục tiêu theo vùng, mũi tên khó suy ra hướng phím và góc 1 đối diện tường làm mất định hướng.

## Đồ họa

- PASS nhận diện nhà vàng, mái ngói đỏ, đèn lồng đỏ, hàng chậu, sông/kênh, thuyền, Chùa Cầu và biển đường.
- PASS vật thể lớn liên tục khi camera di chuyển trong đoạn đã đi; nước có gợn/phản chiếu thay đổi giữa các ảnh tại bến/cầu nhỏ.
- FAIL che nhân vật: tường giao lộ X9.66 Z4.38 làm nhân vật biến mất; tường/lan can/cột/lá/đèn tiền cảnh che chân hoặc một phần lớn màn hình tại cổng đông, dốc tây, Bạch Đằng và đầu bắc hàng chậu.
- FAIL chi tiết: một số nhà đầu tây Chùa Cầu có mép tường lơ lửng trên mặt nước/thiếu móng (i29, i85); phố Châu Thượng Văn dùng texture ván gỗ giống sàn cầu (i47, i48); cửa/cửa sổ là khối tối phẳng; hai chân nhân vật thường nhập một cột, bàn chân chồng trước/sau; bậc thềm X14.26 Z4.92 che bàn chân (i90).
- Ranh giới sông/hàng chậu đọc được một phần; ranh giới -X/Hoàng Văn Thụ và cổng đông chưa đọc được bằng dấu hiệu trong cảnh.

## not_tested và đối chiếu mục cũ

- Âm thanh: not_tested; Phase 3 chưa tới và chưa tạo âm thanh theo cổng đã chốt.
- Camera góc 2: not_tested trong lượt này; chỉ kiểm góc 1/góc 3.
- Commit hiển thị trong UI: not_tested; chỉ xác nhận mã build.
- Giữ phím vật lý thật và giữ đồng thời nhiều phím: not_tested vì công cụ chỉ gửi burst phím mô phỏng. Đường đóng mục còn chờ anh chọn: anh tự giữ phím tại các điểm kiểm với ảnh/readout trước–sau, hoặc Codex thêm QA key-log ghi tổ hợp phím giữ cùng tọa độ/hướng theo thời gian.
- Thiết bị di động thật, offline thật, FPS và UniKey/WASD trên Windows thật: not_tested.
- So sánh trực tiếp toàn bộ với `hoian-4e8d4217c1428862`: not_tested vì build cũ không có trong tab; chỉ regression ba tọa độ camera cũ như trên.
