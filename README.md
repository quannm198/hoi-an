# Hội An · Từ bến sông đến Chùa Cầu

[Lộ trình dự án](docs/roadmap.md) · [Trạng thái](status.md)

Điểm đầu nằm trên Nguyễn Thái Học, theo panorama Google tháng 7/2021 tại 15.8767796, 108.3261182, hướng 33.09°. Đi men bờ đông tới Chùa Cầu. Có thể qua cầu sang Nguyễn Thị Minh Khai rồi quay lại bằng bờ tây và cầu nhỏ. Chiều dài đường và kích thước nhà đã được rút gọn.

**Chơi thử:** [Mở game](http://127.0.0.1:4174/). Di chuyển bằng phím mũi tên, kéo để nhìn và nhấn V để đổi góc. Bác lái đò ở bến sông là một điểm ghé tùy chọn.

**Chạy lại từ VS Code:** dùng Node.js 22.13+ và chạy `npm ci` khi mới tải dự án. Chạy `npm run build`, sau đó `npm run preview -- --host 127.0.0.1 --port 4173`. Giữ terminal mở trong lúc chơi. Dùng `npm run dev` để sửa cảnh trực tiếp. Service worker được bật ở bản build. Khi đưa lên máy chủ, phục vụ nội dung của `dist/` tại gốc một website HTTPS.

**Kiểm thử:** `npm test` kiểm tra trạng thái hành trình. Khi preview đang chạy, `node tests/walk.mjs` thử tuyến bằng bàn phím và `node tests/mobile.mjs` thử điều khiển cảm ứng mô phỏng. Hai bài dùng Edge trên máy này và thực hiện lượt chơi sau khi tải lại offline.

## Mở dự án

Mở [workspace VS Code](Hoi%20An.code-workspace) bằng **File → Open Workspace from File**. Chọn Terminal → New Terminal. Trên máy Windows này, kiểm tra CLI bằng `.\.venv\Scripts\specify.exe version`. Khi chuyển sang máy Windows mới, tạo lại môi trường bằng `python -m venv .venv` và `.\.venv\Scripts\python.exe -m pip install specify-cli==1.5.0`. Người chơi sẽ truy cập bản phát hành bằng trình duyệt.

## Đọc theo thứ tự

1. [Quyết định, đầu vào và đầu ra](docs/decisions.md)
2. [Đặc tả chuyến đi và tiêu chí nghiệm thu](specs/001-hoi-an/spec.md)
3. [Kế hoạch triển khai chi tiết](docs/superpowers/plans/2026-12-10-hoi-an.md) và [danh sách công việc](specs/001-hoi-an/tasks.md)
4. [Skill dựng và kiểm tra cảnh Hội An](skills/hoi-an-scene/SKILL.md)

## Bản đồ thư mục

| Thư mục | Nội dung |
|---|---|
| docs/art | Ba khung hình tham chiếu theo thứ tự hành trình |
| docs/superpowers/plans | Kế hoạch chi tiết và cách kiểm tra từng mốc |
| specs/001-hoi-an | Đặc tả, phương án kỹ thuật và công việc theo Spec Kit |
| .specify, .agents/skills | Nguyên tắc, mẫu tài liệu, script và skill Codex do Spec Kit cài đặt |
| skills/hoi-an-scene | Quy trình dựng cảnh dành riêng cho dự án |
| src/world, src/player, src/story, src/offline | Vị trí dành cho cảnh, nhân vật, câu chuyện và bộ nhớ offline |
| public/assets, tests | Tài nguyên phát hành và kiểm thử |

Dùng workflow Codex của [GitHub Spec Kit](https://github.com/github/spec-kit) với bộ đặc tả trong `specs/001-hoi-an`. Trong terminal PowerShell của workspace, chạy `& .\.specify\scripts\powershell\check-prerequisites.ps1 -RequireSpec -RequireTasks -IncludeTasks -Json` để kiểm tra tài liệu trước khi triển khai.
