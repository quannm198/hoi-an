# Brief chuyển Codex — sau QA bản hoian-56022a6e6cf8a3e2, chiều 23/12/2026

Thay brief sau bản d1ba3144 (`codex-brief-hoian-after-d1ba3144-20261222.md`) cho vòng sửa tiếp theo. Brief lộ trình D10 (`codex-brief-hoian-roadmap-20261215.md`) giữ nguyên.

## Đoạn dán gửi Codex

> **QA độc lập bản hoian-56022a6e6cf8a3e2 trên link công khai `?qa=1` (09:41–13:59 VN 23/12, giờ đo hệ thống) — một lượt liên tục 0 tải lại, 0 "Về đường đi", về được tận bến; nhưng không tới được nhãn Nguyễn Thị Minh Khai nên đường về qua bờ tây đúng nghĩa vẫn not_tested, và chân bị cắt ở mép dưới khung khi lùi trên mép dốc/xuống dốc tây. Giai đoạn 0 chưa đóng, chưa chuyển sang audio/NPC/nhiệm vụ khi chủ sở hữu chưa chốt.**
>
> Màn hình mở đầu xác nhận đúng mã (i1), xuất phát X21.00 Z2.00 Y0.00, nhân vật/camera 33° (i2). Kết thúc tại bến X3.37 Z-0.44 Y0.00, nhắc trò chuyện với bác lái đò hiện lại (i990).
>
> **Đã đạt / khóa không hồi quy:**
> 1. **Thoại chỉ bằng E:** nhắc trò chuyện tại Bến sông X3.45 Z-0.45 Y0.00 (i232); E mở, qua đủ 3/3 trang (i233–i235), đóng/cảm ơn (i236), không Enter. Không trích nguyên văn thoại.
> 2. **Camera góc 3 trên sàn:** giữa sàn X19.79 Z16.96 Y0.19 (i642) và X19.98 Z17.00 Y0.19 (i645) chân đủ, lan can hai bên, nhân vật giữa khung, camera 95°; đi ngang X19.79 Z16.94 (i640) chân đủ; sát lan can X19.78 Z17.12 (i641) chân không bị lan can che; không mất nhân vật, không giật camera trên sàn.
> 3. **Cổng/dốc tây hai chiều đi được:** lên Y0.00→Y0.19 qua cổng tây quanh X18.33 Z15.71 tới sàn X19.81 Z16.76 (i618–i639); xuống Y0.19→Y0.00 (i647–i654), camera ổn định 95°.
> 4. **Về tận bến trong một lượt:** nhắc trò chuyện hiện lại X3.37 Z-0.44 (i990) — nhưng tuyến về thực tế là thoát đông Trần Phú → bờ kênh → bến, không phải qua bờ tây Nguyễn Thị Minh Khai (xem P0).
>
> **Còn mở, sửa cùng vòng này theo thứ tự:**
> 1. **P0 — Chưa tới được Nguyễn Thị Minh Khai; chỉ dẫn reset và ngõ Trần Phú kẹt:** nhãn Nguyễn Thị Minh Khai không lần nào được xác nhận. Đi tây qua khe cát làm chỉ dẫn reset về đoạn bến–cầu nhỏ tại X16.29 Z16.66 Y0.00 (i667) và X16.26 Z16.66 Y0.00 (i751); đi nam đổi nhãn Trần Phú tại X15.99 Z17.57 (i757); kẹt ngõ cụt X15.80 Z21.07 Y0.00, nhân vật 5°, camera 95° (i778), A/hướng nam và W/hướng tây (X15.80 Z21.05, i779) đều bị chặn, thoát đông bằng S tới X15.99 Z21.07 (i780). Codex xác nhận tuyến dự kiến qua Chùa Cầu sang Nguyễn Thị Minh Khai rồi về bến theo tọa độ từng chặng (kể cả phía/đầu cầu nào là lối sang bờ tây), vì sao khe cát reset chỉ dẫn, và ngõ Trần Phú tại X15.80 Z21.07 là biên có chủ ý (thêm dấu hiệu nhìn thấy) hay điểm chặn không chủ ý (sửa hành lang). Vòng sau QA phải xác nhận được nhãn Nguyễn Thị Minh Khai và đi trọn bờ tây → bến trong một lượt 0 tải lại/0 "Về đường đi" mới đóng mục này.
> 2. **Chân bị cắt mép dưới khung/banner chỉ dẫn, camera góc 3:** lùi trên mép dốc X19.61 Z16.94 Y0.18 (i643); xuống dốc tây X19.61 Z16.95 Y0.18 (i649), X19.42 Z16.94 Y0.14 (i650/i692), chân dốc X18.87 Z16.89 Y0.01 (i653/i737). Nhân vật không mất và camera giữ 95°, nhưng chân không thấy. Sửa khung/pitch/banner ở dốc tây và mép dốc mà không phá camera trên sàn đã đạt ở mục khóa 2.
> 3. **Quan sát camera tự xoay ngoài sàn:** 95°→73° tại X18.56 Z14.98 (i825), 95°→117° tại X19.31 Z6.32 (i872), 117°→49° tại X19.36 Z5.77 (i875) khi về dọc bờ kênh. Xác nhận đây là xoay theo chỉ dẫn có chủ ý hay giật camera; báo rõ, chưa chấm FAIL riêng.
> 4. **Đầu đông sàn chưa rõ lối ra:** tới X20.16 Z17.00 Y0.19 (i646/i688) và X20.13 Z17.00 Y0.19 (i730) mũi tên lật về tây, lối ra đầu đông ngoài sàn chưa xác minh — xác nhận cùng tuyến dự kiến ở mục 1.
>
> **Mục cũ chưa kiểm lại trên bản 56022a6e (không suy ra đã sửa):**
> 5. Mái hé tại điểm vừa rẽ, đổi V, mốc Chùa Cầu một lần/mốc hoàn thành cuối — chưa kiểm lượt này.
> 6. Khối đỏ đầu đông và điểm chặn vô hình bờ tây của các bản trước — tọa độ bản trước, chưa đối chiếu trên bản này; nếu hình học đã đổi, báo tọa độ/trạng thái mới thay vì để QA kiểm theo tọa độ cũ.
> 7. **A3/W8 giữ phím thật — vẫn not_tested phía Muse** (công cụ chỉ bấm nhả từng phím). Hai đường đóng: chủ sở hữu giữ thật kèm readout/ảnh trước–sau, hoặc Codex thêm nhật ký phím trong bản QA; chủ sở hữu chưa chọn, không đóng bằng kiểm nhịp chạm.
>
> **Chưa kiểm lượt này (not_tested, không phải lỗi mới):** đường về qua bờ tây Nguyễn Thị Minh Khai đúng nghĩa, lối ra đầu đông, audio, UniKey/WASD Windows thật, mobile touch/offline/FPS.
>
> **Thứ tự và phạm vi giữ nguyên theo D10:** đóng giai đoạn 0 trước; sau đó âm thanh nền nhẹ + âm thanh môi trường theo tọa độ, nhạc kiểu đàn tranh rất nhỏ hạ dưới lồng tiếng bác lái đò (nguồn/giấy phép và giọng chưa chốt, không mua khi chưa có ý chủ sở hữu); rồi nâng hình/nền xa. Trung hạn NPC tĩnh + nhiệm vụ nhỏ, minimap hoãn giữ ý tưởng. Dài hạn mở rộng ngoài tuyến cầu và Blender khi tới giai đoạn. Bỏ sưu tầm ký ức và chụp ảnh cho người chơi; ảnh QA giữ nguyên.
>
> Báo lại vòng sau: mã build, tuyến dự kiến sang Nguyễn Thị Minh Khai và về bến theo tọa độ, thay đổi cụ thể theo mục 1–6, bằng chứng readout/ảnh tại đúng tọa độ trên, trạng thái nhật ký phím, mục chưa kiểm ghi not_tested.

## Ghi chú cho anh
- Biên bản QA đã ghi vào hồ sơ game: `qa-hoian-56022a6e6cf8a3e2.md` trong thư mục files của goal game, kèm tọa độ từng mục như các vòng trước.
- Brief khóa thoại E, camera trên sàn, cổng/dốc tây hai chiều và việc về tận bến; dồn vòng sau vào P0 chưa tới được Nguyễn Thị Minh Khai (khe cát reset chỉ dẫn, ngõ Trần Phú kẹt X15.80 Z21.07) và chân bị cắt khi xuống dốc tây.
- Điểm brief yêu cầu Codex nói rõ nhất: tuyến dự kiến theo tọa độ và đầu cầu nào là lối sang bờ tây, vì lượt này tới đầu đông sàn X20.16 thì mũi tên lật về tây và lối ra đầu đông chưa xác minh — tránh vòng sau QA lại đi mò.
- Mục giữ phím thật vẫn chờ anh chọn: anh giữ thật kèm readout/ảnh, hoặc Codex thêm nhật ký phím — brief ghi cả hai đường, không tự chốt thay anh.
