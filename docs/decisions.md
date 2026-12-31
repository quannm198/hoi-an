# Quyết định, đầu vào và đầu ra

| Quyết định | Đầu vào | Đầu ra cần thấy | Trạng thái |
|---|---|---|---|
| D01 · Chơi đơn trên web | Chia sẻ bằng link cho người dùng Windows, Mac và điện thoại có mạng | Mở lần đầu qua HTTPS, tải đủ tài nguyên, sau đó chơi và mở lại offline trên cùng trình duyệt khi cache còn nguyên | Phạm vi bản đầu |
| D02 · Một tuyến đi bộ | Bến sông, bác lái đò, chuyện phố cổ và lời chỉ đường | Người chơi tự tìm tới Chùa Cầu bằng các dấu mốc trong cảnh | Đã chốt |
| D03 · Camera | Góc thứ ba mặc định, chuyển góc thứ nhất giữa chuyến | Đổi tại chỗ, giữ hướng nhìn và tiến độ | Đã chốt |
| D04 · Mỹ thuật | Ba phác thảo, dãy nhà vàng, mái ngói, cầu có mái | Bến sông dễ nhận diện; ở góc rẽ thấy một đoạn mái rồi mới thấy cả cầu | Đã chốt |
| D05 · Điều khiển | Phím mũi tên trên máy tính, cảm ứng trên điện thoại | Đề xuất V đổi góc, E nói chuyện; trên điện thoại dùng cần trái, vuốt phải để nhìn và hai nút tương ứng | Phím mũi tên đã chốt; ánh xạ còn lại do người lập kế hoạch đề xuất |
| D06 · Công cụ | VS Code, Codex, Spec Kit, thiết bị có trình duyệt | Đề xuất Vite + TypeScript + Three.js, tài nguyên GLB đóng gói cùng game | Đã chốt VS Code, Spec Kit, TypeScript, Three.js và Vite |
| D07 · Chơi cùng bạn | Người chơi cùng địa điểm thấy nhau, gửi lời mời đi cùng; khi có người nói với NPC, bạn đồng hành nhận lời mời | Người chấp nhận cùng nghe chuyện và nhận chỉ dẫn; người khác tiếp tục chuyến riêng | Để dành cho giai đoạn online |

**Đầu vào khi sản xuất** gồm phác thảo trong `docs/art`, lời thoại tiếng Việt đã biên tập, hình tham chiếu kiến trúc có nguồn, mô hình và âm thanh có quyền sử dụng. Theo D20, phác thảo xác định bố cục. Đối chiếu tư liệu thực tế cho hình dáng, tỷ lệ và vật liệu. Kiểm chứng chi tiết lịch sử trước khi đưa vào lời bác.

**Đầu ra khi bàn giao bản chơi:** bộ web tĩnh và link HTTPS, tuyến chơi trọn vẹn, bản ghi thử offline trên thiết bị thật, phản hồi về chỗ rẽ người thử dễ bỏ lỡ.

Cảnh trong bản chơi dùng hình khối Three.js cho nhà, bờ đá, thuyền và cầu. Mặt nước phản chiếu trực tiếp cảnh 3D. Phác thảo chỉ xuất hiện ở màn hình mở đầu.

## Tham chiếu tuyến bờ kênh

Dựa vào ảnh Street View tháng 7/2021 anh gửi và [góc Chùa Cầu trong Google Maps](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=15.8769%2C108.3261&heading=0). Các dấu mốc đưa vào game gồm kênh hẹp với kè đá, lối đi rộng hơn ở bờ phải, dãy nhà vàng sát kè, hàng chậu cây và cầu gỗ có mái bắc ngang kênh. Có thể bước lên cầu nhỏ ở cửa kênh để nhìn mặt bên Chùa Cầu, rồi quay lại lối lát đá để đi tới đầu cầu. Tuyến từ bến sông được rút gọn theo bố cục của bản chơi.

## D08 · Mở rộng khu vực mô phỏng Hội An

Cập nhật 24/12/2026. Anh chốt đợt mở rộng đầu tiên tới Hoàng Văn Thụ: lõi chơi được gồm các đoạn Trần Phú, Nguyễn Thái Học và Bạch Đằng từ khu Chùa Cầu/kênh tới Hoàng Văn Thụ, nối bằng Châu Thượng Văn và Hoàng Văn Thụ. Bắc là mặt phố Trần Phú (Phan Châu Trinh chỉ làm cảnh nền), nam là Bạch Đằng/bờ sông Hoài, tây là kênh/Chùa Cầu và dải Nguyễn Thị Minh Khai hiện tại. Bờ tây chưa mở rộng. Lê Lợi, Trần Quý Cáp, chợ Hội An, cầu An Hội và An Hội để đợt sau. Chi tiết tại [brief mở rộng](expansion-hoang-van-thu-20261224.md). Bác lái đò vẫn ở trên sông và là điểm người chơi có thể đến trò chuyện.

Khi bắt đầu đợt mở rộng, đối chiếu vị trí, các chỗ rẽ và lối nối đi bộ với bản đồ và ảnh đường phố. Giữ bố cục và thứ tự các mốc để người chơi nhận ra địa điểm. Khoảng cách trong game có thể rút gọn. Tiếp tục kiểm tra được hành trình bến sông → Chùa Cầu → Nguyễn Thị Minh Khai → quay lại trong một lượt chơi.

## D09 · Bàn giao Muse và kết thúc phiên

Sau khi gửi bản dựng cho Muse, ghi mã bản, giờ bàn giao và trạng thái chờ QA vào status.md rồi kết thúc phiên. Khi anh gọi, kiểm tra phản hồi của Muse cho đúng mã bản và cập nhật kết quả vào status.md.

## D10 · Âm thanh và hoạt động khám phá · 15/12/2026

Anh chốt dùng âm thanh nền nhẹ nhàng. Các vị trí trong cảnh có âm thanh môi trường riêng, phát theo tọa độ của người chơi. Bổ sung NPC tĩnh và nhiệm vụ nhỏ để người chơi có thêm hoạt động khi khám phá Hội An.

Bỏ hai đề xuất tính năng dành cho người chơi gồm sưu tầm ký ức và chụp ảnh. Tiếp tục ưu tiên rà soát và sửa lỗi bản hiện tại trước khi triển khai các phần đã chốt.

## D11 · Nghiệm thu tuyến chính

Chấp nhận tuyến chơi đơn theo [biên bản Muse](qa/qa-hoian-4e8d4217c1428862.md). Hai điểm che khuất ngoài hướng đi chính được theo dõi trong backlog. Âm thanh theo D10 được chuyển xuống Phase 3 theo D12; chưa tạo nhạc/âm thanh trước khi Phase 2 hoàn thành.

## D12 · Thứ tự phase sau tuyến chính · 24/12/2026

Anh chốt: **Phase 1 mở rộng một phần bản đồ tới Hoàng Văn Thụ → Phase 2 NPC/nhiệm vụ nhỏ → Phase 3 âm thanh**, rồi mới tới hình ảnh, thiết bị/offline, mở rộng tiếp theo và bạn đồng hành. Phase 1 khoanh sẵn điểm neo để Phase 2 đặt NPC/nhiệm vụ; Phase 3 phủ âm thanh lên lõi bản đồ và điểm NPC đã có. Thứ tự này thay việc chọn A/B/C trong bản roadmap trước. Anh cho phép chuyển sang tạo Phase 3 ngay khi Phase 2 hoàn thành, không cần xin phép lại bước khởi động; demo vẫn phải qua anh nghe duyệt trước khi tích hợp, và giọng bác lái đò vẫn là quyết định riêng.

## D13 · Nghiệm thu Phase 1 · 29/12/2026

Chủ dự án chốt hoàn thành Phase 1 trên bản `hoian-989de04098386616` theo [biên bản Muse](qa/qa-hoian-989de04098386616.md). Phase 2 mới được phép lập kế hoạch cùng Muse. Phạm vi NPC, nhiệm vụ và vị trí tương tác cụ thể chờ chủ dự án duyệt trước khi triển khai. Giữ thứ tự ở D12.
## D14 · Hướng trải nghiệm Phase 2A · 29/12/2026

Anh chọn C — khách du lịch dần trở thành người quen của khu phố. Giữ trải nghiệm hé mái Chùa Cầu. Đây là quyết định về định hướng. [Dự thảo 2A](phase-2-npc.md) chờ anh duyệt trước khi triển khai.

## D15 · Duyệt và triển khai Phase 2A · 30/12/2026

Anh duyệt [2A](phase-2-npc.md) cùng điều chỉnh đã đối chiếu với Muse. Chỉ thêm bà bán chè và thợ đèn. Mở sau khi nghe bác và đến cầu, kể cả quay đầu trước Minh Khai. Nêu rõ người nhận và phố trước khi chọn. Giấu chỉ dẫn chính khi mang chè, cho xem lại. E liên tiếp không xác nhận thay. Năm lượt QA độc lập, giữ chuẩn Phase 1. Chưa mở 2B hay Phase 3.

## D16 · Chỉ đường tới NPC · 30/12/2026

Sau [lượt đầu chưa đạt](qa/qa-hoian-64b63f196272403c.md), anh yêu cầu thêm mũi tên trên đầu người chơi và xử lý các điểm còn lại. Thay quy ước cũ về chỉ đường phụ của D15. Một mũi tên đi theo mục tiêu đang xem, không tự nhận việc. Giữ đường tắt và mốc đến cầu. [Nhật ký lựa chọn](design-log.md).

## D17 · Chỉ đường 3D và trí nhớ trong chuyến · 30/12/2026

Anh ưu tiên mũi tên 3D xoay trên đầu nhân vật, đồng bộ HUD, xử lý ngõ kẹt, camera và trí nhớ theo [brief Muse](qa/codex-brief-hoian-after-d26d1eed-20261230.md). Giữ năm lượt độc lập và đo bổ sung các mục Phase 1 còn thiếu. Chưa nghiệm thu 2A.

Phương án Codex đưa vào kiểm thử dùng vạch trắng theo hướng nhân vật và kim vàng theo lối đi. Bác nhận ra khách cũ kể cả khi về sớm. Người chơi có thể kể cho bà biết mình đã giao chè. Việc báo bà không bắt buộc. Xem [nhật ký thiết kế](design-log.md).

## D18 · Thứ tự phát triển trải nghiệm thế giới mở · 30/12/2026

Anh chọn D, ưu tiên **A điều khiển và camera → C sinh hoạt và tương tác tự do trong phố → B hình ảnh**. Cập nhật [roadmap](roadmap.md) trước, phối hợp với Muse lập kế hoạch 2B để anh duyệt. Giữ bản 2A đang QA. Chưa triển khai 2B hay nghiệm thu 2A.

Giữ cam kết D12 về demo âm thanh sau khi anh khép Phase 2 và nghe duyệt trước tích hợp. Chưa chọn công nghệ mới, phương tiện hay phạm vi mở rộng. Không đổi hướng kể chuyện đã duyệt ở D14–D17.

## D19 · Duyệt điều khiển 2B, triển khai khi 2A đạt · 30/12/2026

Anh duyệt ba phương án trong [kế hoạch 2B](phase-2b-controls.md) và tốc độ chạy 150% tốc độ đi bộ.

1. Đứng ngắm giữ nguyên góc, chỉ căn dần khi tiến. Căn máy không tự đổi hướng phím.
2. Chạy qua NPC chỉ hiện tên. Hết chạy, còn trong tầm và chủ động nhấn mới thì có thể nói chuyện.
3. Khi giữ phím, đi lùi thật ở 70% tốc độ tiến. Gõ ngắn giữ chuẩn hiện có.

Chỉ triển khai sau khi 2A đạt. [Biên bản Muse](qa/qa-hoian-aad2ac7e3e3248b0.md) còn lỗi hỏi lại thợ đèn ở lượt 1. Việc duyệt thiết kế 2B không thay kết quả QA 2A.

## D20 · Hội An 3D chân thực · 31/12/2026

Anh chốt ưu tiên **3D chân thực nhất có thể** cho nhân vật, chuyển động và cảnh phố. Hướng này thay thế phong cách tranh 3D cách điệu. Giữ bố cục đã duyệt ở D04, dãy nhà vàng ven sông, góc rẽ thấy hàng chậu và một đoạn mái, rồi thấy đủ hai đầu Chùa Cầu sau vài bước.

Giữ thứ tự D18, điều kiện mở 2B của D19, nền tảng Three.js, hai góc nhìn và khả năng chơi offline. Mức chi tiết trên từng thiết bị sẽ được quyết định sau khi đo thực tế. [Video anh gửi](https://www.facebook.com/100005626842962/videos/pcb.4573995529582638/1839292773790629) là tham khảo về chuyển động, góc máy và mật độ chi tiết. Kiến trúc, trang phục và sinh hoạt lấy Hội An thực tế làm chuẩn. Xem [lộ trình](roadmap.md) và [nhật ký thiết kế](design-log.md).

## D21 · Làm mẫu tại bến sông trước khi nhân rộng · 31/12/2026

Anh chốt mở đầu phần hình ảnh của Phase 4 bằng **một bến sông chơi được**, ưu tiên mức chân thực cao nhất có thể. Dùng [video 10 bước của An À Ha](https://www.tiktok.com/@anndaynee/video/7725086178319355144) để chia việc. Tỷ lệ, kiến trúc và sinh hoạt vẫn đối chiếu Hội An thực tế. Giữ thứ tự D18 và phạm vi âm thanh D12.

Anh sẽ duyệt [kế hoạch chi tiết](superpowers/plans/2026-12-31-ben-song.md) trước khi triển khai, sau đó xem mẫu ở góc 1 và góc 3 trên máy tính và điện thoại trước khi quyết định nhân rộng. Ánh sáng, phạm vi chi tiết gần, công cụ dựng và mục tiêu hiệu năng đang ở mức đề xuất. Chưa có quyết định đổi công nghệ, mở rộng bản đồ hoặc tạo nhạc mới.

## D22 · Duyệt ba lựa chọn cho bến mẫu · 31/12/2026

Anh duyệt ánh sáng cuối chiều còn đủ nắng, mô hình GLB có khung xương cho người chơi và bác lái đò, mục tiêu 60 khung hình/giây trên máy tính và 30 trên điện thoại. Đây là mục tiêu cần đo trên thiết bị thật. Giữ thứ tự D18, xem mẫu trước khi nhân rộng và chưa chọn công cụ dựng. Công việc hiện tại là sửa và kiểm lại 2A.
