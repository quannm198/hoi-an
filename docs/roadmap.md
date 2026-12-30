# Hội An · Lộ trình dự án

**30/12/2026 · Phase 1 đã hoàn thành.** Chủ dự án đã nghiệm thu bản hoian-989de04098386616. [Kế hoạch Phase 2](phase-2-npc.md) đã có bản 2A chờ Muse kiểm thử theo D15. Chưa mở Phase 3.

[Trạng thái bản dựng](../status.md) · [Quyết định](decisions.md) · [Backlog](backlog.md) · [Biên bản QA](qa/) · [Brief mở rộng Hoàng Văn Thụ](expansion-hoang-van-thu-20261224.md)

## Tổng quan

Mục tiêu là cho người chơi tự tìm đường bằng những gì họ thấy và nghe ở Hội An. Trước mắt, một người có thể đi trọn chuyến trên trình duyệt dù mất mạng sau lần tải đầu. Về sau, bạn bè có thể cùng khám phá và nghe một câu chuyện.

| Phase | Người chơi trải nghiệm gì? | Trạng thái |
| --- | --- | --- |
| 0 · Tuyến chính | Nghe bác lái đò, tìm Chùa Cầu rồi trở về bến | Đã đạt trên Chrome Windows |
| 1 · Mở rộng một phần bản đồ | Rẽ vào lưới phố Trần Phú – Nguyễn Thái Học – Bạch Đằng tới Hoàng Văn Thụ và tự tìm đường về | Đã nghiệm thu ngày 29/12/2026 |
| 2 · NPC và nhiệm vụ nhỏ | Gặp người phố cổ tại các điểm đã khoanh và làm một việc nhỏ | [Đợt 2A đã duyệt, chờ QA](phase-2-npc.md) |
| 3 · Âm thanh | Nhận ra bến, bờ kênh, phố và cầu qua âm thanh | Anh đã cho phép tạo ngay khi Phase 2 hoàn thành |
| 4 · Hình ảnh | Nhận ra Hội An từ màu tường, mái ngói, ánh sáng và cảnh xa | Đề xuất |
| 5 · Thiết bị và offline | Chơi bằng bàn phím hoặc cảm ứng, mở lại khi mất mạng | Đề xuất kiểm chứng trên máy thật |
| 6 · Mở rộng tiếp theo | Đi xa hơn về Lê Lợi/chợ hoặc sang An Hội | Chưa chốt phạm vi |
| 7 · Bạn đồng hành | Rủ bạn đi cùng và mời nghe chuyện NPC | Ý tưởng dài hạn, chưa triển khai online |

Không có lịch phát hành cố định. Thứ tự Phase 1–3 do anh chốt ngày 24/12/2026, thay cho việc chọn A/B/C trong bản roadmap trước.

## Phase 0 · Tuyến chính đã nghiệm thu

Từ Nguyễn Thái Học, người chơi tới bến nghe bác lái đò bằng E qua ba trang, rẽ trước cầu nhỏ, đi dọc kênh tới Chùa Cầu, qua Nguyễn Thị Minh Khai rồi trở về bến bằng cầu nhỏ.

[Muse xác nhận bản hoian-4e8d4217c1428862](qa/qa-hoian-4e8d4217c1428862.md) đạt 8 mục và 3 điểm camera trong một lượt, không tải lại hay dùng nút Về đường đi. Hai góc che thoáng qua đã ghi trong backlog. Giữ phím vật lý và thiết bị khác cần kiểm riêng.

## Phase 1 · Mở rộng một phần bản đồ tới Hoàng Văn Thụ

Mở lõi phố cổ chơi được gồm các đoạn **Trần Phú, Nguyễn Thái Học và Bạch Đằng** từ khu Chùa Cầu/kênh tới **Hoàng Văn Thụ**, nối bằng **Châu Thượng Văn** và **Hoàng Văn Thụ**. Chi tiết phạm vi, điểm neo và tiêu chí nghiệm thu nằm trong [brief mở rộng](expansion-hoang-van-thu-20261224.md).

- Tây: kênh/Chùa Cầu và dải Nguyễn Thị Minh Khai hiện tại; chưa mở rộng bờ tây.
- Bắc: mặt phố Trần Phú; Phan Châu Trinh chỉ làm cảnh nền.
- Nam: Bạch Đằng và bờ sông Hoài.
- Đông: dừng tại Hoàng Văn Thụ. Lê Lợi nối ba trục trong Phase 1. Trang trí và nhiệm vụ Lê Lợi, Trần Quý Cáp, chợ Hội An, cầu An Hội và An Hội để Phase 6.
- Dựng lưới đường, va chạm, ranh giới đọc được trong cảnh, lối quay về và điểm neo NPC/nhiệm vụ trước khi trang trí chi tiết.
- Khoảng cách có thể nén, nhưng giữ thứ tự đường, mốc và hướng nhìn; đối chiếu bản đồ/Street View trước khi dựng.

**Đã nghiệm thu ngày 29/12/2026.** [Muse xác nhận nhóm A đạt](qa/qa-hoian-989de04098386616.md) với 36 ô biển và HUD, hai lượt vào cổng đông 303° và hành trình về bến không tải lại. [Các ghi chú còn lại](qa/codex-brief-hoian-after-989de040-20261229.md) theo dõi ở Phase 4 và 5.

## Phase 2 · NPC và nhiệm vụ nhỏ · Chờ duyệt

**Anh đã chọn hướng C — [Từ khách lạ đến người quen](phase-2-npc.md).** Giữ nguyên chỉ đường của bác và góc rẽ thấy một đoạn mái cùng hàng chậu rồi thấy trọn cầu. Chưa mời làm việc trên lượt đi. Người chơi vẫn được tự chọn đường.

**Đợt 2A đã duyệt, chờ QA.** Sau mốc đến Chùa Cầu, bà bán chè bên Bạch Đằng có thể nhờ người chơi ghé thợ đèn trên Trần Phú. Thợ tự kể chuyện mái ngói và nhờ nhắn bác. Mỗi NPC nhớ những lần đã trò chuyện trong lượt. Đi thẳng về bến vẫn hoàn thành tuyến chính.

**Nghiệm thu** bằng các lượt riêng cho bỏ qua, gặp sớm rồi trở lại, hoàn thành, đi tắt và gặp thợ trước bà trên đường về. Kiểm lời chào thay đổi, không lặp giao việc, không chiếm E, giữ hai góc hé mái và các tiêu chí Phase 1. Không chấm câu trả lời, sưu tầm hoặc chụp ảnh.

Sau khi chơi thử, anh quyết định khép Phase 2 hoặc mở rộng với người gác cầu, cô bán vải và ông sửa xe đạp. Phương án chọn đáp án về mái cầu giữ ở [backlog](backlog.md). Chưa duyệt thêm NPC hay điểm treo đèn. Chỉ khởi động âm thanh sau khi Phase 2 hoàn thành.

## Phase 3 · Âm thanh Hội An

Mục tiêu là giúp người chơi nhận ra từng khu vực bằng âm thanh và vẫn tập trung được vào lời chỉ đường. Bản gốc để đối chiếu là `hoian-4e8d4217c1428862`; vùng âm thanh phải bao phủ cả lõi bản đồ Phase 1 và điểm NPC Phase 2.

### Trình tự

1. Chuẩn bị tiêu chí nghe thử theo [brief phương án A](qa/codex-brief-hoian-music-a-20261224.md). Trước khi Phase 2 hoàn thành, chưa tải gói âm thanh, tạo nhạc hay thay đổi game vì âm thanh.
2. Ngay khi Phase 2 hoàn thành, anh đã cho phép chuyển sang tạo Phase 3, không cần xin phép lại bước khởi động. Làm demo riêng 60–90 giây, lưu nguồn và quyền sử dụng. Anh nghe hai vòng liên tiếp để đánh giá âm lượng, độ thưa và điểm nối trước khi tích hợp.
3. Sau khi anh duyệt demo, thử tích hợp nhạc/ambient theo tọa độ và kiểm chuyển vùng. Giọng bác lái đò là quyết định riêng, chưa tự động thuộc Phase 3.

### Các điểm kiểm tra đề xuất khi tích hợp

| Vị trí | Điều cần kiểm |
| --- | --- |
| Bến Bạch Đằng | Khi mở thoại, nền hạ nhẹ rồi phục hồi sau trang cuối. |
| Bờ kênh/Châu Thượng Văn | Đi tới rồi lùi qua ranh giới không làm nhạc khởi động lại. |
| Trần Phú/Nguyễn Thái Học | Chuyển phố và đổi góc nhìn không phát chồng hai lớp nhạc. |
| Hoàng Văn Thụ → bến | Trở về đúng âm lượng ban đầu. Nếu người chơi đã tắt âm thì vẫn im lặng. |

Muse kiểm thao tác và tuyến đi trên Chrome localhost. Anh đánh giá phần nghe. Ghi riêng hai kết quả trong biên bản GitHub theo mã build.

**Đề xuất bổ sung của Muse** · Chuẩn bị điều chỉnh âm lượng theo vùng, lưu tùy chọn tắt âm. Tiếng bước chân và âm báo giao diện chờ duyệt riêng. Chưa tạo giọng bác lái đò.

## Phase 4 · Nhà vàng, ánh sáng và cảnh xa

Hoàn thiện hình ảnh một lần cho tuyến cũ và lõi bản đồ mới bằng hình khối 3D đồng nhất. Dùng [hai clip tham chiếu](qa/codex-brief-hoian-after-24589b2-20261223.md) cho màu, ánh sáng và nhịp máy. Giữ khoảng cách và thứ tự mốc trong game. Chưa cần Blender.

**Đạt khi** so ảnh ở bến, lúc rẽ, các giao lộ Châu Thượng Văn/Hoàng Văn Thụ và sau vài bước trong cả hai góc nhìn. Khi rẽ thấy mái hé cùng hàng chậu, sau đó thấy đủ hai đầu cầu mà không xoay tay. Góc 3 vẫn thấy nhân vật. Kiểm lại ba điểm che khuất cũ và so tốc độ khung hình trên cùng thiết bị.

## Phase 5 · Kiểm chứng trên thiết bị thật

Thử Windows và macOS với bàn phím, Android và iPhone với cảm ứng. Ghi thiết bị, trình duyệt, thời gian vào game và tốc độ khung hình tại bến, trên cầu, cạnh hàng chậu và tại giao lộ Hoàng Văn Thụ. Đo bản gốc trước khi chốt ngưỡng hiệu năng.

**Đạt khi** từng máy đã kiểm có thể tải lần đầu có mạng, đóng tab, mở lại offline và đi trọn tuyến. Kiểm giữ phím thật, đổi góc, thoại, xoay màn hình và khả năng đọc chữ. Ghi rõ thiết bị chưa thử. Minimap vẫn ở mức ý tưởng.

## Phase 6 · Mở rộng tiếp theo

Chỉ xét sau khi lõi tới Hoàng Văn Thụ, NPC/nhiệm vụ và âm thanh đã ổn định.

| Phạm vi đề xuất | Giá trị cho người chơi | Việc cần chốt |
| --- | --- | --- |
| Lê Lợi/Trần Quý Cáp tới mép chợ | Kéo dài ba trục phố cổ về phía đông và thêm điểm đến chợ | Dừng ở mép chợ hay vào trong chợ; điểm quay lại |
| Cầu An Hội/Nguyễn Hoàng | Thêm điểm nhìn sang phố cổ và dải chợ đêm | Chỉ tới đầu cầu, qua cầu hay mở một đoạn Nguyễn Hoàng |
| Quanh Chùa Cầu/bờ tây | Thêm lối rẽ ngắn từ mốc đã quen | Có mở Nguyễn Thị Minh Khai hay giữ nguyên phạm vi hiện tại |

Theo D08, giữ bác lái đò trên sông. Đối chiếu Street View trước khi chốt brief mở rộng tiếp theo. Có thể rút ngắn quãng đường.

**Đạt khi** người chơi nhận ra điểm rẽ, đi và về được bằng cả hai góc nhìn, thấy rõ biên khu vực, không kẹt hoặc mất tiến độ tuyến cũ.

## Phase 7 · Cùng khám phá

Thử với hai người tại cùng địa điểm. Họ nhìn thấy nhau, có thể rủ nhau đi cùng. Khi một người bắt chuyện với NPC, bạn đồng hành nhận lời mời. Ai đồng ý cùng nghe và nhận chỉ đường. Ai từ chối vẫn đi riêng.

**Đạt khi** kiểm được nhận lời, từ chối, rời nhóm và mất kết nối giữa cuộc thoại. Mỗi người nhận tiến độ đúng một lần. Chế độ chơi đơn offline vẫn độc lập. Trước khi triển khai cần chốt cách tạo nhóm và lưu tiến độ.

## Cách cập nhật

Quyết định thứ tự và ranh giới ghi trong [decisions.md](decisions.md); ý tưởng chưa duyệt giữ trong [backlog](backlog.md). Theo dõi từng bản ở [status.md](../status.md). Muse kiểm trên Chrome localhost theo [phiếu QA](qa-handoff.md), lưu kết quả theo mã build trên GitHub.
