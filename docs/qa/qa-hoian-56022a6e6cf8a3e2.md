# QA độc lập hoian-56022a6e6cf8a3e2

Link công khai `https://quannm198.github.io/hoi-an/?qa=1`, anh giao QA trực tiếp 09:41 VN 23/12/2026.

## Lượt QA 23/12/2026 (09:41–13:59 VN, giờ đo của hệ thống)

Màn hình mở đầu xác nhận đúng mã hoian-56022a6e6cf8a3e2 (i1). Xuất phát Nguyễn Thái Học X21.00 Z2.00 Y0.00, nhân vật/camera 33° (i2). Một lượt liên tục: 0 tải lại, 0 "Về đường đi". Lượt về được tận bến và gặp lại nhắc trò chuyện với bác lái đò, nhưng **không tới được nhãn Nguyễn Thị Minh Khai** nên đường về qua bờ tây đúng nghĩa vẫn not_tested.

Phạm vi anh giao: bến gặp bác lái đò → dùng E qua đủ ba trang → qua Chùa Cầu sang Nguyễn Thị Minh Khai → quay về tận bến; kiểm riêng camera góc 3 trên sàn và khi xuống dốc tây, đường về qua bờ tây; kẹt thì ghi tọa độ, hướng, thao tác và ảnh.

### PASS
- Bến → bác lái đò: nhắc "Trò chuyện · E" tại Bến sông X3.45 Z-0.45 Y0.00, nhân vật/camera 92° (i232).
- Thoại chỉ bằng E: mở, qua đủ 3/3 trang (i233–i235), đóng/cảm ơn (i236), cùng tọa độ, không dùng Enter. Camera tự xoay sang 147° trong lúc thoại. Không trích nguyên văn thoại.
- Bến → cầu nhỏ/bờ kênh: chỉ dẫn đổi tại X16.50 Z1.14 (i309); sân đông cầu nhỏ là ngõ cụt X31.09 Z2.09 Y0.00 (i385/i386) nên quay lại; tới Bờ kênh X18.93 Z4.62 Y0.00 (i486), chỉ dẫn tới Chùa Cầu xuất hiện tại X18.88 Z5.17 (i489).
- Cổng/dốc tây lên sàn: biển Chùa Cầu và cổng tây quanh X18.33 Z15.71 Y0.00 (i618/i630); Y tăng dần 0.01 tại X18.89 Z15.75 (i633) lên sàn Y0.19 tại X19.81 Z16.76, nhãn Chùa Cầu (i638/i639).
- Camera góc 3 giữa sàn: chân đủ, lan can hai bên, nhân vật giữa khung, camera ổn định 95° tại X19.79 Z16.96 Y0.19 (i642) và X19.98 Z17.00 Y0.19 (i645).
- Camera góc 3 đi ngang trên sàn: tới X19.79 Z16.94 Y0.19 (i640), chân đủ ở thế nghiêng, không mất nhân vật, không giật camera.
- Camera góc 3 sát lan can: X19.78 Z17.12 Y0.19 (i641), lan can nam sát tiền cảnh nhưng chân vẫn đủ, không bị lan can che.
- Cổng/dốc tây hai chiều đi được: chiều lên Y0.00→Y0.19 (i628–i638), chiều xuống Y0.19→Y0.00 (i647–i654), nhân vật không mất, camera ổn định 95°.
- Về tận bến: nhắc "Trò chuyện · E" hiện lại tại Bến sông X3.37 Z-0.44 Y0.00, nhân vật/camera 95° (i990), bác lái đò và thuyền thấy ở mép bến.

### FAIL
- Chân bị cắt ở mép dưới khung/banner chỉ dẫn, camera góc 3: khi lùi trên mép dốc X19.61 Z16.94 Y0.18 (i643) chân không thấy, nhân vật vẫn thấy, camera giữ 95°; khi xuống dốc tây tại X19.61 Z16.95 Y0.18 (i649), X19.42 Z16.94 Y0.14 (i650/i692) và chân dốc X18.87 Z16.89 Y0.01 (i653/i737).
- Không tới được Nguyễn Thị Minh Khai: nhãn địa điểm này không lần nào được xác nhận trong lượt. Đi tây qua khe cát làm chỉ dẫn reset về đoạn bến–cầu nhỏ, gồm X16.29 Z16.66 Y0.00 (i667) và X16.26 Z16.66 Y0.00 (i751); đi tiếp về nam đổi nhãn thành Trần Phú tại X15.99 Z17.57 Y0.00 (i757), không phải Nguyễn Thị Minh Khai.
- Tuyến bờ tây/ngõ Trần Phú kẹt và lặp chỉ dẫn: tại X15.80 Z21.07 Y0.00, nhân vật 5°, camera 95° (i778), thử A/hướng nam lặp lại đều bị chặn; W/hướng tây cũng bị chặn tại X15.80 Z21.05 (i779). Thoát bằng S/hướng đông tới X15.99 Z21.07 (i780), chỉ dẫn bờ kênh → Chùa Cầu khôi phục tại X16.54 Z21.12 (i783). Đường về thực tế của lượt này là thoát đông Trần Phú → bờ kênh đi bắc → bến đi tây, không phải đường về qua bờ tây Nguyễn Thị Minh Khai.

### Quan sát kèm theo
- Camera tự xoay ngoài sàn khi về dọc bờ kênh: 95°→73° tại X18.56 Z14.98 (i825), 95°→117° tại X19.31 Z6.32 (i872), 117°→49° tại X19.36 Z5.77 (i875). Ghi là quan sát, chưa chấm riêng.
- Đầu đông sàn: tới X20.16 Z17.00 Y0.19 (i646/i688) và X20.13 Z17.00 Y0.19 (i730) thì mũi tên chỉ dẫn lật về tây; lối ra đầu đông ngoài sàn chưa được xác minh.

### not_tested
- Đường về qua bờ tây Nguyễn Thị Minh Khai đúng nghĩa: not_tested vì chưa tới được bờ đó/nhãn đó trong lượt.
- Lối ra đầu đông ngoài sàn Chùa Cầu: not_tested.
- Các mục cũ không nằm trong phạm vi lượt này, chưa kiểm lại trên bản 56022a6e: mái hé tại điểm vừa rẽ, đổi V, mốc Chùa Cầu bắn một lần/mốc hoàn thành cuối, khối đỏ đầu đông và điểm chặn vô hình bờ tây của các bản trước (tọa độ bản trước, chưa đối chiếu trên bản này), A3/W8 giữ phím thật (công cụ chỉ bấm nhả từng phím; hai đường đóng vẫn là anh giữ thật kèm readout/ảnh trước–sau, hoặc Codex thêm nhật ký phím — anh chưa chọn), audio, UniKey/WASD Windows thật, mobile touch/offline/FPS.

Kết luận: mã build, thoại E 3/3, camera góc 3 giữa sàn/đi ngang/sát lan can, cổng/dốc tây hai chiều và về tận bến PASS. Còn mở: chân bị cắt khi lùi trên mép dốc và xuống dốc tây; chưa tới được Nguyễn Thị Minh Khai, khe cát reset chỉ dẫn và ngõ Trần Phú kẹt tại X15.80 Z21.07; đường về qua bờ tây và lối ra đầu đông not_tested, cộng các mục cũ chưa kiểm lại ở trên. Brief vòng sau: `~/workspace/proactivity/codex-brief-hoian-after-56022a6e-20261223.md`.
