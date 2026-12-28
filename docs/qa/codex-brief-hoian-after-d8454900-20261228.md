# Brief cho Codex sau QA hoian-d8454900b5eeb4a7 — 28/12/2026

Biên bản: `docs/qa/qa-hoian-d8454900b5eeb4a7.md`. Một lượt localhost 09:36–09:49, mã build khớp màn đầu, 0 reload trong lượt, 0 "Về đường đi". Đông là −X; Châu Thượng Văn X7.5, Lê Lợi X−15.2, Hoàng Văn Thụ X−33, biển cuối quanh X−35.55, Z2/10.5/17.5.

## Giữ nguyên (đã đạt vòng này)

- HUD ghi rõ phím cần bấm, không lật giai đoạn ngược, nhãn vùng khớp hơn; ArrowRight di chuyển như D.
- Thoại bác lái đò E đủ 3 trang, E đóng.
- Lưới phố tới Hoàng Văn Thụ qua Lê Lợi dạng đường cắt đơn giản; biển cuối "Hoàng Văn Thụ · Hết tuyến" đọc được i27 X−35.35 Z16.18 camera 64°.
- Mốc Chùa Cầu báo một lần, không báo lại khi leo lại; Minh Khai/hàng chậu/cầu nhỏ/về bến hiện "Trò chuyện · E"; lan can bến không cắt chân.

## Ưu tiên sửa

1. **Che khuất góc 3 hàng chậu.** Bằng chứng: i56 X33.64 Z9.23 lá cọ che toàn bộ nhân vật; i58 X31.85 Z7.31 tường che toàn bộ; i57 X32.41 Z5.72 trụ che đầu/thân. Yêu cầu: camera tránh vật thể giữa camera và nhân vật tại hàng chậu. Nghiệm thu: góc 3 dọc hàng chậu nhân vật/hai chân rõ.
2. **Chân góc ngang/cầu nhỏ.** Bằng chứng: chân nhập cột i38 X−24.24 Z11.63, i40 X−1.19 Z16.95, i43 X11.47 Z15.40, i51 X29.29 Z16.83, i63 X10.92 Z3.85; lan can cầu nhỏ cắt chân i60, đáy khung cắt chân i61. Nghiệm thu: hai chân tách ở góc ngang, cầu nhỏ không cắt chân.
3. **Cửa/texture/móng/que gỗ.** Cửa/cửa sổ tối phẳng i9/i17/i21/i22/i53/i65; texture gân ván gỗ i35/i38/i40/i41/i43; móng/trụ hở nước i44/i47/i51/i54/i61; que gỗ kênh/sàn i47 X15.93 Z14.47, i59 X31.96 Z3.89, i60 X26.03 Z1.42 (hướng nhìn trong biên bản). Yêu cầu: gỡ que gỗ, móng chạm nước/đất tự nhiên, mặt phố hết gân ván, cửa có chiều sâu.
4. **Biển/dẫn đường còn thiếu bằng chứng.** Biển Châu Thượng Văn tại Trần Phú bị đèn che i41; bổ sung điểm dẫn rõ tới Châu Thượng Văn × Nguyễn Thái Học X7.5/Z10.5 và dốc đông Chùa Cầu để vòng sau chụp đúng tọa độ.

## not_tested vòng này — vòng sau kiểm đúng tọa độ, không suy thành lỗi

- Châu Thượng Văn × Nguyễn Thái Học X7.5/Z10.5; X9.66 Z4.38 hướng 33° góc 3; chéo 303° tại X21.4 Z14.78 lên dốc đông; nhìn đông đúng 90° tại biển cuối; i7 X11.87 Z11.24.
- Âm thanh; commit c349ee7 trên UI; giữ phím thật/giữ đồng thời (burst mô phỏng không thay thế; đóng bằng anh tự giữ phím với ảnh/readout hoặc QA key-log); mobile/offline/FPS/UniKey; qua cầu trước thoại.
