# Brief mở rộng Hội An — lõi phố cổ tới Hoàng Văn Thụ

| Mục | Nội dung |
|---|---|
| Tên đợt và trạng thái | Mở rộng lõi phố cổ tới Hoàng Văn Thụ · anh chốt ranh giới và thứ tự ngày 24/12/2026 · Phase 1 của roadmap |
| Mục tiêu người chơi | Từ tuyến bến → Chùa Cầu hiện tại, người chơi rẽ vào một lưới phố khép kín, nhận ra ba trục phố cổ, gặp NPC và làm nhiệm vụ nhỏ, rồi tự tìm đường về bến |
| Phạm vi đã chốt | Đoạn Trần Phú, Nguyễn Thái Học và Bạch Đằng từ khu Chùa Cầu/kênh tới Hoàng Văn Thụ; hai đường ngang Châu Thượng Văn và Hoàng Văn Thụ nối cả ba trục |
| Ranh giới và phần để sau | Tây: kênh/Chùa Cầu và dải Nguyễn Thị Minh Khai hiện tại, chưa mở rộng bờ tây. Bắc: mặt phố Trần Phú, Phan Châu Trinh chỉ làm cảnh nền. Nam: Bạch Đằng/bờ sông Hoài. Đông: dừng tại Hoàng Văn Thụ; Lê Lợi, Trần Quý Cáp, chợ Hội An, cầu An Hội và An Hội để đợt sau |
| Đầu vào | Build gốc `hoian-4e8d4217c1428862`; `docs/roadmap.md`; `docs/decisions.md` D08/D10/D11; `docs/backlog.md`; mẫu `docs/expansion-brief-template.md`; đối chiếu bản đồ/Street View trước khi dựng |
| Đầu ra | Bản greybox/khu vực chơi được theo ranh giới trên, điểm neo NPC/nhiệm vụ, lối quay về, preview và bằng chứng QA theo mã build |

## Tuyến và trải nghiệm

- Giữ nguyên hành trình gốc: Nguyễn Thái Học/bến → bác lái đò → cầu nhỏ → bờ kênh → Chùa Cầu → Nguyễn Thị Minh Khai → quay về bến.
- Khu mở rộng tạo các vòng khép kín giữa Trần Phú, Nguyễn Thái Học, Bạch Đằng, Châu Thượng Văn và Hoàng Văn Thụ; người chơi không bị buộc vào một đường thẳng duy nhất.
- Khoảng cách có thể nén, nhưng giữ đúng thứ tự đường, vị trí tương đối của mốc và hướng nhìn để nhận ra phố cổ.
- Ranh giới phải đọc được trong cảnh bằng cổng phố đi bộ, hàng đèn lồng, ngõ đóng, mặt nhà, bờ sông hoặc vật chắn tự nhiên; không dùng tường vô hình.
- Điểm neo đề xuất, nội dung cụ thể chờ chốt: bác lái đò ở bến Bạch Đằng; người làm đèn gần Châu Thượng Văn; người trông hội quán trên Trần Phú; chủ nhà cổ trên Nguyễn Thái Học; điểm quan sát Chùa Cầu từ Bạch Đằng/Châu Thượng Văn.
- Nhiệm vụ nhỏ phải bỏ qua được mà vẫn hoàn thành tuyến chính; NPC không chắn lối và không chiếm tương tác E của bác lái đò.
- Giữ offline sau lần tải đầu. Không thêm sưu tầm ký ức hoặc chụp ảnh. Tạo nhạc vẫn tạm hoãn theo roadmap; chưa tạo giọng bác lái đò.

## Thứ tự đã chốt

1. **Phase 1 · Mở rộng một phần bản đồ:** dựng lưới đường tới Hoàng Văn Thụ, va chạm, ranh giới, lối về và điểm neo NPC/nhiệm vụ; chưa trang trí chi tiết.
2. **Phase 2 · NPC/nhiệm vụ nhỏ:** đặt NPC và nhiệm vụ vào các điểm neo để kiểm chứng tương tác.
3. **Phase 3 · Âm thanh:** anh đã cho phép chuyển sang tạo ngay khi Phase 2 hoàn thành; phủ nhạc/ambient theo tọa độ lên lõi bản đồ và điểm NPC, demo qua anh nghe duyệt trước khi tích hợp.
4. **Phase 4 · Hình ảnh:** hoàn thiện hình ảnh một lần cho tuyến cũ và khu mới.
5. **Phase 5 · Thiết bị/offline:** kiểm thiết bị thật, cảm ứng, FPS và mở lại offline.
6. **Phase 6 · Mở rộng tiếp theo:** chỉ khi lõi trên đạt mới xét mở tiếp về Lê Lợi/chợ hoặc An Hội.

## Tiêu chí nghiệm thu

| Kịch bản | Kết quả quan sát được | Bằng chứng cần nộp |
|---|---|---|
| Đi từ tuyến hiện có vào khu mới và quay lại | Vào/ra được bằng các vòng phố, không kẹt, không cần tải lại hay dùng “Về đường đi” | Mã build, tọa độ các mốc, ảnh hai góc nhìn |
| Nhận ra các mốc và ranh giới đã chốt | Phân biệt được Trần Phú, Nguyễn Thái Học, Bạch Đằng, Châu Thượng Văn, Hoàng Văn Thụ; biên đông/nam/bắc/tây đọc rõ trong cảnh | Ảnh tại các giao lộ và ranh giới |
| Tương tác và nhận phản hồi từ game | NPC/nhiệm vụ kích hoạt đúng, hỏi lại/thử lại được, hoàn tất một lần; bỏ qua vẫn qua tuyến chính | Ảnh/trạng thái trước–sau tương tác |
| Va chạm, camera và điều khiển trên tuyến mới | Không xuyên tường, không mất nhân vật kéo dài ở góc 3, không che khuất nghiêm trọng trên hướng đi chính | Tọa độ, hướng nhân vật/camera, ảnh điểm hẹp/giao lộ |
| Lượt bến → Chùa Cầu → bờ tây → về bến | Hoàn thành trong một lượt không tải lại, không regression tuyến gốc | Biên bản QA độc lập theo mã build |
| Offline và hiệu năng | Sau lần tải đầu, mở lại offline và đi trọn tuyến; ghi thiết bị, thời gian vào game và FPS tại bến/giao lộ/bờ sông | Kết quả từng thiết bị đã thử, ghi rõ thiết bị chưa thử |

Đính kèm phiếu bàn giao QA cho bản preview của đợt mở rộng.
