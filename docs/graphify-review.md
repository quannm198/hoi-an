# Rà soát kiến trúc Hội An bằng Graphify

Graphify 0.9.131 phân tích AST cục bộ, thu được 463 nút, 592 cạnh và 29 cụm trên 58 tệp được đưa vào bước trích xuất. Phạm vi đồ thị gồm code game, test và script hỗ trợ. Em đối chiếu tài liệu và logic gameplay trực tiếp. Bốn bài npm test hiện tại đều đạt.

## Việc nên ưu tiên

| Mức | Phát hiện và bằng chứng | Cải thiện đề xuất |
| --- | --- | --- |
| Cao | Điều kiện hoàn thành thay đổi theo cách điều khiển. Ở X18.3/Z17, mặt đất Y0 vẫn nằm trong bán kính hoàn thành của đường đi thường. X32.9/Z17 đã đứng trên sàn đầu tây nhưng nằm ngoài bán kính đó. Hỗ trợ đầu đông lại dùng điều kiện landed. Xem src/main.ts:127,186–187 và src/story/journey.ts. | Chốt ranh giới đến Chùa Cầu dùng chung cho hai đầu, mọi phương thức điều khiển, vẫn yêu cầu nghe xong lời bác. Kiểm thử điểm ngoài cổng, điểm trên sàn và lượt quay về. |
| Cao | Trạng thái hỗ trợ vào cầu có thể giữ qua thời gian đứng yên hay đổi hướng nhìn. Sau khi đủ ba nhịp A, W thứ hai vẫn có thể kích hoạt bước hỗ trợ dài 1,35–1,65 m theo vị trí. Đây là đường chạy còn tồn tại trong mã, chưa tái hiện thành lỗi mới trên trình duyệt. Xem src/main.ts:98–128 và src/player/input.ts:26. | Ràng buộc hỗ trợ theo hướng và vùng tiếp cận hiện tại, hủy khi người chơi ngừng hoặc đổi ý. Khóa bằng bài thử A3/W8, A3 rồi xoay camera và giữ tổ hợp phím trên phố. |
| Cao trước khi mở rộng | Graphify lần được frame → travel, enterLanding, floorHeight và follow. Mặt sàn có mép tây X33.32, logic cổng dùng X33.36, trong khi camera, nhãn và walkable dùng vùng riêng. Đo được X32/Z18.4 là vị trí walkable có cao độ sàn 0.19 dù nằm ngoài hành lang sàn dùng để đi qua cầu. Đây là chồng vùng giữa sàn và bờ, cần đối chiếu từng biên với raycast, chưa kết luận nhân vật xuyên lan can. Xem src/world/route.ts:3–19, src/world/scene.ts:199,312 và src/main.ts:148,189. | Định nghĩa chung các vùng sàn, dốc, bờ, cổng. Dùng ranh giới chung cho va chạm, camera và nhãn khu vực, có bài thử biên hai đầu. Thực hiện trước khi nối thêm các tuyến phố. |
| Vừa | Camera góc 3 có thể chuyển thẳng sang tầm mắt ở khe dưới 0,95 m. Trạng thái lệch vai và chỉnh hướng khi kéo chuột phụ thuộc vùng. Graphify chưa thấy bài test trực tiếp cho follow và floorHeight, dù đã có luồng E2E kiểm camera và tọa độ. Xem src/player/camera.ts và tests/east-qa.mjs. | Kiểm đường lùi liên tục dưới mái, đo khoảng cách tới avatar qua từng khung hình. Kiểm riêng camera trượt sát vật cản và chuyển qua ngưỡng. |
| Vừa | Cache offline giữ các bản cũ và có fallback tìm trong mọi cache cùng origin. Chưa có kịch bản kiểm đổi phiên bản với hai tab đang mở. Xem scripts/cache.mjs:11–14 và src/offline/register.ts:6. | Kiểm nâng phiên bản A → B trong khi một tab còn chơi. Giữ tài nguyên của tab đang chơi, rồi dọn cache hết hạn trong phạm vi game. |

## Chạy lại trên Windows

    $env:PYTHONUTF8='1'
    ..graphify-venvScriptsgraphify.exe update .
    ..graphify-venvScriptsgraphify.exe explain frame
    ..graphify-venvScriptsgraphify.exe callers travel
    ..graphify-venvScriptsgraphify.exe tests floorHeight

Đồ thị nằm ở graphify-out/graph.html và graphify-out/graph.json. Trình trích xuất bỏ sót một số cạnh trong test, chẳng hạn lời gọi travel trong portal.test.ts. Các vị trí trong bảng được đối chiếu với mã nguồn. Hai mốc hoàn thành và vùng chồng cao độ được đo bằng hàm hiện tại, chưa qua một lượt QA hình ảnh mới.
