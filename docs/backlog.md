# Backlog ý tưởng mở rộng Hội An

Cập nhật ngày 30/12/2026. Xem [roadmap](roadmap.md) và [D18](decisions.md) để biết thứ tự hiện hành. Phạm vi lõi đến Hoàng Văn Thụ theo [brief mở rộng](expansion-hoang-van-thu-20261224.md). Các ý tưởng dưới đây chưa chốt phạm vi hoặc lịch triển khai.

## Ý tưởng sau 2B · Chờ brief

- Sinh hoạt trên phố có thể bắt đầu bằng người đi bộ nhường đường, chủ quầy đổi hoạt động và các cuộc gặp tùy chọn. Cần thử mật độ để giữ luồng đi lại.
- Thử phản chiếu nước, ngày đêm và thời tiết riêng trên điện thoại trước khi chọn mức chi tiết. Chưa quyết định Blender.
- Cân nhắc xe đạp, lên xuống thuyền, xe máy và ghé vào cửa hàng. Ưu tiên thử một phương tiện trước. Minimap cần giữ được trải nghiệm tự tìm đường.

## Camera · Ưu tiên thấp

Theo [QA bản 4e8d4217](qa/qa-hoian-4e8d4217c1428862.md), cả hai điểm đều đi qua được. Kiểm lại khi chỉnh cảnh gần đó hoặc nếu che khuất kéo dài trên hướng đi chính.

- X32,31 Z4,47 (i68) · Lá chậu thoáng che tay trái, chân vẫn rõ.
- X20,02 Z14,79 (i43) · Cột cổng che nhân vật khi xoay tới 206°. Quay lại hướng tuyến thì nhìn rõ.

## Địa điểm và tuyến đi bộ để sau

| Ý tưởng | Điều cần quyết định khi xem lại |
| --- | --- |
| Lê Lợi/Trần Quý Cáp tới mép chợ Hội An | Dừng ở mép chợ hay vào trong chợ; điểm quay lại và mật độ NPC |
| Cầu An Hội/Nguyễn Hoàng | Chỉ tới đầu cầu, qua cầu hay mở một đoạn chợ đêm |
| Mở rộng quanh Chùa Cầu/bờ tây Nguyễn Thị Minh Khai | Có đi tiếp dọc phố hay giữ nguyên tuyến qua cầu và quay về |

**Đã chốt cho Phase 1:** Trần Phú, Nguyễn Thái Học và Bạch Đằng từ khu Chùa Cầu/kênh tới Hoàng Văn Thụ, nối bằng Châu Thượng Văn và Hoàng Văn Thụ. Phan Châu Trinh chỉ làm cảnh nền; bờ tây chưa mở rộng.

Giữ bác lái đò trên sông làm điểm trò chuyện. Khi chọn tuyến mới, đối chiếu các chỗ rẽ và thứ tự địa danh với Street View. Có thể rút ngắn khoảng cách.

## Chơi cùng bạn bè trong phiên bản online

- Người chơi cùng địa điểm nhìn thấy nhau và có thể rủ nhau đi khám phá.
- Khi một người bắt chuyện với NPC, bạn đồng hành nhận lời mời. Ai đồng ý sẽ cùng nghe câu chuyện và nhận chỉ dẫn đi tiếp.

Phiên bản hiện tại ưu tiên chơi đơn offline. Âm thanh theo vị trí, NPC tĩnh và nhiệm vụ nhỏ đã được chốt tại [D10](decisions.md#d10--âm-thanh-và-hoạt-động-khám-phá--15122026), thứ tự triển khai tại [D12](decisions.md#d12--thứ-tự-phase-sau-tuyến-chính--24122026).

## Phase 4 · Nhóm B từ QA c5f315a8

Theo [phân nhóm đã duyệt](qa/phase1-exit-gate-ab-20261228.md), dành cho Phase 4 các chi tiết cửa và tay nắm, lát phố và vệt gỗ, tường trống, móng, hình lá cọ và đất chậu, dầm dưới cầu nhỏ và que gỗ nếu không cản đường. Khi vật thể cản di chuyển hoặc che nhân vật trên tuyến chính, xử lý phần ảnh hưởng lối chơi ở nhóm A.

## Ý tưởng ngoài đợt thử 2A · 29/12/2026

- Phương án cũ trong roadmap cho người chơi quan sát một chi tiết trên mái Chùa Cầu rồi kể lại cho người làm đèn, có thể trả lời sai và thử lại. Cần kiểm chứng chi tiết trước khi viết thoại.
- Ba vai phụ và điểm treo đèn do Muse đề xuất được giữ trong [kế hoạch Phase 2](phase-2-npc.md). Chờ anh chọn sau khi thử vòng giao chè.
