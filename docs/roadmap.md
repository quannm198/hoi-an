# Hội An · Lộ trình dự án

**31/12/2026 · Anh đã duyệt ba lựa chọn cho bến sông mẫu theo [D22](decisions.md).** Giữ thứ tự A → C → B. Phase 1 đã nghiệm thu. Ngày 01/01/2027 đã gửi Muse [năm lượt QA 2A trên bản 7cd45751](qa/handoff-hoian-7cd457518d34cc8f.md). Chỉ triển khai thiết kế 2B đã duyệt sau khi 2A đạt.

[Trạng thái bản dựng](../status.md) · [Quyết định](decisions.md) · [Backlog](backlog.md) · [Biên bản QA](qa/) · [Brief mở rộng Hoàng Văn Thụ](expansion-hoang-van-thu-20261224.md)

## Tổng quan

Người chơi tự do khám phá Hội An, từ bước chân đầu tiên bên sông đến những lần quay lại gặp người quen trong phố. Chơi đơn trên trình duyệt và mở lại khi mất mạng vẫn là nền tảng. Về sau, bạn bè có thể cùng khám phá và nghe một câu chuyện.

| Thứ tự đã chốt | Trải nghiệm cần đạt | Cách nhận biết |
| --- | --- | --- |
| **A · Điều khiển và camera** | Đi, chạy, rẽ, nhìn quanh và đổi góc trong cùng một chuyến | Dừng đúng chỗ bên NPC, nhìn sang sông rồi đi tiếp, qua cầu và trở lại mà không phải cứu camera |
| **C · Khu phố có sinh hoạt** | Người dân có hoạt động, phản ứng và các cuộc gặp tự nguyện | Quay lại cùng một đoạn phố thấy có thay đổi, vẫn tìm được ba người quen và lối về |
| **B · Hình ảnh** | Tái hiện Hội An chân thực từ tỷ lệ người và nhà đến chất liệu, ánh sáng và nước | Nhận ra địa điểm từ cả hai góc máy, thấy chiều sâu khi di chuyển, đọc được biển và chơi ổn trên thiết bị mục tiêu |

Đây là thứ tự ưu tiên trải nghiệm. Phạm vi từng đợt cần được duyệt riêng. Hướng C về **người quen** của 2A vẫn giữ nguyên. Các nhãn A/C/B ở đây thuộc quyết định mới [D18](decisions.md).

| Phase | Người chơi trải nghiệm gì? | Trạng thái |
| --- | --- | --- |
| 0 · Tuyến chính | Nghe bác lái đò, tìm Chùa Cầu rồi trở về bến | Đã đạt trên Chrome Windows |
| 1 · Mở rộng một phần bản đồ | Rẽ vào lưới phố Trần Phú – Nguyễn Thái Học – Bạch Đằng tới Hoàng Văn Thụ và tự tìm đường về | Đã nghiệm thu ngày 29/12/2026 |
| 2A · Người quen trong phố | Gặp bà bán chè, thợ đèn và bác lái đò | [Đã sửa theo brief dd726808, chờ Muse kiểm lại năm lượt](qa/handoff-hoian-7cd457518d34cc8f.md) |
| 2B · Điều khiển và camera (A) | Đi bộ, chạy, xoay nhìn, đổi góc và tương tác tự nhiên | [Đã duyệt, chờ 2A đạt](phase-2b-controls.md) |
| 3 · Sinh hoạt khu phố (C) và âm thanh | Quan sát nhịp sống trên phố, nhận biết từng nơi bằng âm thanh | Sinh hoạt chờ brief. Âm thanh giữ mốc D12 sau khi khép Phase 2 |
| 4 · Hình ảnh (B) | Thử bến sông 3D chân thực, sau đó mới xét nhân rộng | [Đã duyệt ba lựa chọn cho mẫu](superpowers/plans/2026-12-31-ben-song.md), chưa dựng |
| 5 · Phương tiện, tương tác và thiết bị | Khám phá theo cách khác đi bộ, kiểm chứng trên máy thật và offline | Chưa chọn phương tiện hoặc địa điểm |
| 6 · Mở rộng tiếp theo | Đi xa hơn về Lê Lợi/chợ hoặc sang An Hội | Chưa chốt phạm vi |
| 7 · Bạn đồng hành | Rủ bạn đi cùng và mời nghe chuyện NPC | Ý tưởng dài hạn, chưa triển khai online |

Không ấn định lịch phát hành. Giữ mốc kiểm thiết bị và offline trong từng đợt. Phương tiện, mở rộng bản đồ và chơi cùng bạn vẫn cần brief trước khi làm.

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

## Phase 2A · NPC và nhiệm vụ nhỏ · Chưa nghiệm thu

**Anh đã chọn hướng C — [Từ khách lạ đến người quen](phase-2-npc.md).** Giữ nguyên chỉ đường của bác và góc rẽ thấy một đoạn mái cùng hàng chậu rồi thấy trọn cầu. Chưa mời làm việc trên lượt đi. Người chơi vẫn được tự chọn đường.

Sau mốc đến Chùa Cầu, bà bán chè bên Bạch Đằng có thể nhờ người chơi ghé thợ đèn trên Trần Phú. Thợ tự kể chuyện mái ngói và nhờ nhắn bác. Mỗi NPC nhớ những lần đã trò chuyện trong lượt. Đi thẳng về bến vẫn hoàn thành tuyến chính.

**Nghiệm thu** bằng các lượt riêng cho bỏ qua, gặp sớm rồi trở lại, hoàn thành, đi tắt và gặp thợ trước bà trên đường về. Kiểm lời chào thay đổi, không lặp giao việc, không chiếm E, giữ hai góc hé mái và các tiêu chí Phase 1. Không chấm câu trả lời, sưu tầm hoặc chụp ảnh.

Muse đã [hoàn thành nhánh 1–4 trên bản d738b94c](qa/qa-hoian-d738b94c45c4f3fc.md), xác nhận ba nút Bạch Đằng đã giữ hướng và cả hai mốc 303° lên sàn sau 10 A. [Nhánh 5 đạt trên bản trước](qa/qa-hoian-ed74f9e7805a093a.md). Muse đã [hoàn thành năm lượt trên dd726808](qa/qa-hoian-dd726808e0217b0a.md). Bản 7cd45751 đã sửa tương tác, góc nhìn, chỉ dẫn, phím E và cổng tây theo [brief](qa/codex-brief-hoian-after-dd726808-20261231.md). Chờ Muse kiểm độc lập cả năm lượt và các mốc Phase 1. Xem [trạng thái](../status.md). Các vai mới và điểm treo đèn tiếp tục nằm trong [danh sách ý tưởng](phase-2-npc.md).

## Phase 2B · Điều khiển nhân vật và camera

**[Kế hoạch chi tiết và ba lựa chọn đã duyệt](phase-2b-controls.md).** Kiểm theo ba chặng trên cùng tuyến hiện tại sau khi 2A đạt.

1. Đi bộ, chạy, quay người và dừng đúng chỗ. Bàn phím và cảm ứng đều dùng được. Giữ nhịp bấm ngắn ở hai đầu cầu.
2. Góc 3 mặc định bám nhân vật, nhìn quanh 360°, chuyển góc 1 bằng V hoặc chạm. Đi sát tường, đi lùi và xuống dốc vẫn kiểm soát được hướng.
3. Thử trọn chuyến bến → Chùa Cầu → Minh Khai → cầu nhỏ → bến với các nhánh NPC. Giữ mái hé và hàng chậu khi vừa rẽ, sau vài bước thấy đủ cầu. Kiểm kim 3D, HUD, hai camera và thoại trong cùng lượt.

Theo [D19](decisions.md), giữ góc ngắm khi đứng, chỉ hiện tên NPC khi chạy, lùi 70% khi giữ phím và chạy 150% tốc độ đi bộ. Phải tách lỗi có sẵn ở 2A và giữ chuẩn gõ ngắn của hai đầu cầu. Chưa thêm người đi đường, phương tiện, nhạc, minimap hay thay công nghệ ở 2B.

## Phase 3 · Sinh hoạt khu phố và âm thanh Hội An

### Sinh hoạt khu phố

Đề xuất thử trên đoạn Bạch Đằng – Châu Thượng Văn trước. Một người đi bộ nhường lối khi người chơi tới gần, một chủ quầy thay đổi hoạt động khi người chơi quay lại. Người chơi có thể dừng trò chuyện hoặc đi qua. Không làm mất điểm gặp bác, bà và thợ, không chặn góc hé mái hay đường về. Cần thử trước khi tăng mật độ hoặc mở thêm tương tác trong nhà.

### Âm thanh theo địa điểm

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

Muse kiểm thao tác và tuyến đi trên tab localhost trong ứng dụng. Anh đánh giá phần nghe. Ghi riêng hai kết quả trong biên bản GitHub theo mã build.

**Đề xuất bổ sung của Muse** · Chuẩn bị điều chỉnh âm lượng theo vùng, lưu tùy chọn tắt âm. Tiếng bước chân và âm báo giao diện chờ duyệt riêng. Chưa tạo giọng bác lái đò.

## Phase 4 · Nhân vật và phố cổ 3D chân thực

Theo [D20](decisions.md), đối chiếu ảnh thật và Street View tại cùng điểm đứng. Ba phác thảo trong [thư mục mỹ thuật](art/) giữ vai trò xác định bố cục và thời điểm lộ mái. [Hai clip Hội An](qa/codex-brief-hoian-after-24589b2-20261223.md) giúp đối chiếu màu, ánh sáng và nhịp máy.

### Bến sông mẫu · Đã duyệt ba lựa chọn

Theo [D21 và D22](decisions.md), dựng bến trước khi áp dụng cho cả khu phố. [Kế hoạch 10 bước](superpowers/plans/2026-12-31-ben-song.md) chuyển các bước trong [video tham khảo](https://www.tiktok.com/@anndaynee/video/7725086178319355144) thành các lần kiểm trực tiếp trong game. Anh duyệt ánh sáng cuối chiều, nhân vật GLB có khung xương và mục tiêu 60 hình/giây trên máy tính, 30 trên điện thoại. Giữ thứ tự 2B → 3 → 4.

| Lần xem | Các bước | Anh có thể kiểm ngay trong game |
| --- | --- | --- |
| Hình khối và chuyển động | 1. Phố và kè · 2. Người và thuyền · 3. Vật lý | Đi ngang thấy nhà có chiều sâu. Bác đứng vững, cầm chèo và trò chuyện được từ bờ. |
| Chất liệu và ánh sáng | 4. Vật liệu · 5. Bóng đổ · 6. Ánh sáng dội | Đến gần thấy vân gỗ và vệt ẩm, dưới nón vẫn nhìn được mặt bác. |
| Mặt sông và không khí | 7. Phản chiếu · 8. Hiệu ứng môi trường | Nhà phản chiếu đúng vị trí, gợn lan từ mạn thuyền, không che người hoặc bờ. |
| Chuyến đi hoàn chỉnh | 9. Camera · 10. Âm thanh theo vùng | Đổi góc, nghe bác, đi tới cầu rồi về bến. Kiểm âm thanh đã duyệt ở Phase 3, offline và thiết bị thật. |

**Quyết định nhân rộng.** Anh xem mẫu chạy trực tiếp trên máy tính và điện thoại cùng ảnh đối chiếu, số đo trước/sau và biên bản Muse. Nếu chưa đạt, giữ thay đổi trong phạm vi mẫu và sửa lớp có vấn đề. Chỉ áp dụng sang Chùa Cầu và các trục phố sau khi anh duyệt mẫu.

### Tiêu chí hình ảnh cho bến và các khu vực tiếp theo

- **Người và thuyền.** Kiểm tỷ lệ cơ thể so với mái chèo, tư thế giữ thăng bằng, bàn chân đặt trên ván, tay cầm chèo và bóng tiếp xúc. Khi đi, chạy, dừng hoặc rẽ, chân người chơi bám mặt đường.
- **Nhà phố và cầu.** Cửa gỗ có hốc sâu, mái ngói có lớp, vôi vàng bạc màu khác nhau theo nắng và ẩm. Dựng cả dãy nhà đối diện bằng hình khối 3D để thấy góc cạnh thay đổi khi đi ngang. Không chèn ảnh nền thay nhà.
- **Ánh sáng và nước.** So hướng bóng của người, cây, mái hiên và thuyền. Kiểm phản chiếu thay đổi theo góc nhìn, gợn nước quanh mạn và chỗ nước tiếp giáp bờ kè.

Đo tốc độ khung hình, dung lượng tải và khả năng mở lại offline trên cùng thiết bị trước và sau khi tăng chi tiết. Ưu tiên giữ hình dáng, tỷ lệ và chuyển động ở mọi máy. Có thể giảm chi tiết cảnh xa và chất lượng phản chiếu trên điện thoại nếu cần. Blender, chu kỳ ngày đêm và thời tiết vẫn là các lựa chọn chưa chốt.

**Đạt khi** so ảnh ở bến, lúc rẽ, các giao lộ Châu Thượng Văn/Hoàng Văn Thụ và sau vài bước trong cả hai góc nhìn. Khi rẽ thấy mái hé cùng hàng chậu, sau đó thấy đủ hai đầu cầu mà không xoay tay. Góc 3 vẫn thấy nhân vật. Kiểm lại ba điểm che khuất cũ và so tốc độ khung hình trên cùng thiết bị.

## Phase 5 · Phương tiện, tương tác và kiểm chứng trên thiết bị thật

So sánh một chuyến xe đạp ngắn với chuyến đò có thể lên xuống tại bến. Chọn một phương án thử trước. Kiểm lên, xuống, dừng, đổi camera, trở lại đi bộ và giữ lời nhờ của NPC. Xe máy và vào cửa hàng là ý tưởng để xét sau.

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

Quyết định thứ tự và ranh giới ghi trong [decisions.md](decisions.md). Ý tưởng chưa duyệt giữ trong [backlog](backlog.md). Theo dõi từng bản ở [status.md](../status.md). Muse kiểm trên tab localhost trong ứng dụng theo [phiếu QA](qa-handoff.md), lưu kết quả theo mã build trên GitHub.
