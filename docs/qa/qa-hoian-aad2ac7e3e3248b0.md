# QA độc lập Phase 2A — hoian-aad2ac7e3e3248b0

- Ngày chạy: 2026-12-30, 21:20–22:16 (Asia/Ho_Chi_Minh)
- Môi trường: tab localhost do chủ dự án chia sẻ, màn hình bắt đầu đúng hash `hoian-aad2ac7e3e3248b0` (i1), xác nhận mã mỗi chuyến mới (lượt 2 i106, lượt 3 i139, lượt 4 i171, lượt 5 i197, Phần B i242). Commit 1c53940 không thấy trên UI.
- 5 lượt tự nhiên: 0 tải lại, 0 "Về đường đi", không bấm P. Giữa lượt ? → Bắt đầu chuyến mới → Bắt đầu lại → Bắt đầu chuyến đi. Sau 5 lượt mới mở chuyến đo riêng, bấm P thấy "ĐO RIÊNG" i243.
- Tự tìm bằng mắt/thoại/kim vàng/HUD trước tọa độ. Phím tuần tự/burst mô phỏng; giữ phím thật/chạm thật/mobile/offline/âm thanh not_tested riêng.

## Kết luận chung

Lượt 2–5 PASS, lượt 1 việc chính khép nhưng tái ngộ thợ FAIL. Kim vàng 3D và E thay kim khi tới đích hoạt động; "vạch trắng" không tồn tại như chỉ dẫn riêng theo hướng nhân vật. Bất đồng chính: HUD chính nhảy "Về bến" sau cầu khiến bà chỉ là gợi ý phụ dễ bỏ qua; NPC thường không thấy/bị che khi E hiện; camera tự xoay trong đo riêng dù Phím giữ nguyên.

## Chỉ dẫn chung

Kim vàng 3D: tam giác la bàn nhỏ trên đầu (góc 3) hoặc la bàn dưới giữa màn hình (góc 1), chỉ lối đi, đôi lúc bị đầu/cây/mái che (i207/i212/i214); tới đúng đích E thay kim (i163/i221/i228/i235), nút "Ghé …" người khác không mang nhãn E. Vạch trắng: thực tế là ô lát sáng/mạch vữa vỉa hè, ở cổng cầu là ô vàng nhạt xúc giác; hướng theo phố, không đổi theo nhân vật khi quay lưng — phản biện chính. Góc 3 bám đầu, thường né biển, đầu/chân rõ; góc 1 thứ nhất, không thấy nhân vật, biển gần hơn nhưng dễ kín tường (i90/i223/i253/i257). Đi sát tường có trượt tường và nhân vật mờ xuyên tường; che đầu/chân khi thoại che chân, cột/lan can/đèn che một phần, NPC bị nhân vật che. Biển phố thường đọc được; biển Chùa Cầu bị cắt trên/che cột ở một số góc. E nhanh không tự nhận/giao/nhắn; Tab/Enter, Esc, đóng × đạt. Mốc cầu một lần sau nghe bác mỗi lượt. Xem đường chính ↔ lời nhờ đổi HUD. Nhầm NPC: E/ghé bà hiện khi bà sau tường/không thấy; bác không thấy trong khung khi E ở bến.

## Năm lượt

### Lượt 1 — FAIL một phần
Việc chính khép, tái ngộ thợ fail. Bác 3 trang i7–i10, cầu i16–i21, Minh Khai i25, hàng chậu i27–i29, cầu nhỏ i30–i37, bà nhận i44 X10.27 Z2.97 + hỏi lại i49, thợ giao i60 X6.64 Z14.90 nhưng hỏi lại ngay không E/ghé i62–i63, nhắn bác i72–i74, ra khỏi bến i75 Dạo phố tự do (i219 PASS), tái ngộ bà báo đã giao i78–i79 rồi nói nữa i81 PASS, tái ngộ bác i103 PASS, tái ngộ thợ FAIL sát thợ X5.37 Z15.66 i88 không E/ghé. Bất đồng HUD: ra Minh Khai X34.89 Z16.98 i25 HUD nhảy "Về bến gặp bác" thay vì tìm bà/hàng chậu; bà chỉ hiện HUD phụ "Ghé bà" khi gần.

### Lượt 2 — PASS
Bỏ qua bà, về bến bác nhận ra khách không lặp 3 trang, có Nghe lại i113; nghe lại lặp trang 1/3 i114, đóng × HUD/kim khôi phục i115 (i107 PASS). Dạo phố, qua cầu, bỏ bà về bến bác nhận ra i133, quay lại bà nhận việc i135–i136.

### Lượt 3 — PASS
Gặp sớm bà/thợ chỉ chào i143/i147; sau cầu bà nhớ "cháu lúc nãy" i164; từ chối đóng ngay i165, nhận lại i167–i168. Trí nhớ riêng đạt. Chạm chỉ click chuột mô phỏng.

### Lượt 4 — PASS
Đi tắt lên Trần Phú i178 X17.52 Z19.12, nghe bác, mốc cầu i186, quay đầu trước Minh Khai, cạnh bà X5.38 Z5.43 HUD ↓S i188 không chỉ ngược cầu, không ghi giả sang tây (i169 PASS), nhận/giao/nhắn khép i189–i194.

### Lượt 5 — PASS
Thợ trước bà chỉ chào i204–i205; nhận chè về bến sớm đổi góc 1 i223 rồi góc 3, bác nhận ra đang mang chè i224, giao thợ i228–i229, theo phím HUD mang tin về bến i229–i235, nghe lại i236–i237 rồi nhắn i238–i239.

### Điểm cũ
i107 PASS, i169 PASS, i219 PASS. i208 không tái hiện rõ: cạnh tường X5.37 Z4.42 nhân vật 123° camera 33° Phím 33° HUD ↙S+A i149; bấm S,A,S,A → X6.56 Z4.58 nhân vật 303° camera 33° Phím 33° HUD ↓S i150. Waypoint đông ra phố chính rồi nam, không kết luận sai phím; bất đồng là HUD S+A trông ngược bến nếu không biết waypoint.

## Đo riêng Phần B

1. Phím 1 cổng đông: 0 nhịp i244 X21.37 Z14.72 Y0.00 nhân vật 303° camera 33° Phím 33°; A5 i245 X19.30 Z14.76 Y0.00 (ΔX−2.07 ΔZ+0.04); A5 nữa i246 X19.74 Z16.94 Y0.19 (tổng ΔX−1.63 ΔZ+2.22), sàn cầu.
2. Phím 2 độc lập: 0 nhịp i247 X21.22 Z14.59 Y0.00; A5 i248 X19.34 Z14.72 Y0.00 (ΔX−1.88 ΔZ+0.13); A5 nữa i249 X19.41 Z16.43 Y0.14 (tổng ΔX−1.81 ΔZ+1.84), camera tự xoay 33°→352° ở nhịp cuối, sàn cầu.
3. Phím 3 hàng chậu: i250 X32.88 Z8.28 nhân vật/camera/Phím 258°; A5 i251 X32.43 Z6.17; D5 i252 X32.87 Z8.22 sai lệch ΔX−0.01 ΔZ−0.06; V góc 1 i253 tường kín.
4. Phím 4 cầu nhỏ: i254 X32.95 Z1.55 258°; S5 i255 X30.96 Z1.97; W5 i256 X32.95 Z1.51 sai lệch ΔZ−0.04, góc 3 lùi đầu/chân rõ; V góc 1 i257 tường/cửa kín.
5. Phím 5 i154: i258 X14.25 Z7.21 nhân vật 123° camera 94° Phím 33°; S+D 30 nhịp tuần tự xen kẽ mô phỏng i259 X13.02 Z−0.43, camera xoay 94°→33°, trượt nam sát tường không kẹt, kim trên mái. PASS trượt; camera tự đổi hướng cần lưu ý.

## Bảng biển/HUD 9×4

Thứ tự Bạch Đằng, Nguyễn Thái Học, Trần Phú × Châu Thượng Văn, Lê Lợi, Hoàng Văn Thụ; mỗi giao lộ J V V K V V. HUD chính mọi ô "Gặp bác lái đò ở bến sông"; biển khớp HUD phố trừ ô Hết tuyến. Biển không cắt chữ ở 36 ô, không che người/kim nghiêm trọng ở góc 3; góc 1 biển đọc tốt nhất nhưng mất nhân vật. Đông 90° Lê Lợi + Hoàng Văn Thụ camera thực đều 90° ở J cả ba phố.

| Giao lộ | J góc 3 | J góc 1 | K góc 3 | K góc 1 |
|---|---|---|---|---|
| Bạch Đằng × Châu Thượng Văn | i260 X8.90 Z2.00 90/90/90 biển rõ | i261 biển rõ | i262 X7.50 Z0.60 0/299/0 biển rõ | i263 biển rõ |
| Bạch Đằng × Lê Lợi | i264 X−13.80 Z2.00 90/90/90 biển rõ | i265 biển rõ | i266 X−15.20 Z0.60 biển rõ | i267 biển rõ |
| Bạch Đằng × Hoàng Văn Thụ | i268 đông 90° biển "Hết tuyến" lệch HUD tên phố | i269 Hết tuyến rõ | i270 biển rõ | i271 biển rõ |
| Nguyễn Thái Học × Châu Thượng Văn | i272 90/90/90 biển rõ | i273 biển rõ | i274 biển rõ | i275 biển rõ |
| Nguyễn Thái Học × Lê Lợi | i276 camera thực 90° biển rõ | i277 camera 90° biển rõ | i278 biển rõ | i279 biển rõ |
| Nguyễn Thái Học × Hoàng Văn Thụ | i280 camera thực 90° biển rõ | i281 camera 90° biển rõ | i282 biển rõ | i283 biển rõ |
| Trần Phú × Châu Thượng Văn | i284 90/90/90 biển rõ | i285 biển rõ | i286 biển rõ | i287 biển rõ |
| Trần Phú × Lê Lợi | i288 camera thực 90° biển rõ | i289 camera 90° biển rõ | i290 biển rõ | i291 biển rõ |
| Trần Phú × Hoàng Văn Thụ | i292 camera thực 90° biển rõ | i293 camera 90° biển rõ | i294 X−33.00 Z16.10 biển rõ | i295 biển rõ, tường/cửa kín |

## Phản biện tự nhiên / người quen

Tuyến cầu→Minh Khai→chậu→cầu nhỏ→bà không được HUD chính nói rõ; HUD nhảy Về bến sau cầu, bà chỉ là Ghé phụ, dễ bỏ việc. NPC thường không thấy/bị che khi E hiện, nút Ghé thay mắt. Kim vàng nhỏ dễ lẫn đèn/cây/mái; vạch trắng không tồn tại như chỉ dẫn riêng. Góc 1 sát biển nhưng kín tường mất chân/đầu. Thợ không tái ngộ/hỏi lại sau giao là thiếu nhất quán trí nhớ so với bà/bác. Bất đồng: i208 không xác nhận sai phím; biển Hết tuyến lệch HUD; camera tự xoay B2/B5 dù Phím giữ nguyên.

## Not_tested tách riêng

Giữ phím thật, chạm thật/mobile, offline, âm thanh, rung/giật ngoài quan sát tĩnh, commit UI.
