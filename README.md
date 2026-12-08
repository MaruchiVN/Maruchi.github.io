# Portfolio Nguyễn Đức Anh / Maruchi_VN

Bản sửa nội dung cho hướng User Acquisition, dự án FinalGate và hoạt động CLB PAYT.

## Xem và tự sửa

- Mở `index.html` bằng trình duyệt để xem nhanh. Kiểu dáng, biểu tượng và hiệu ứng chạy từ tệp cục bộ; không cần CDN để xem portfolio. Các liên kết bên ngoài và tính năng chat vẫn cần mạng.
- Sửa giới thiệu, kỹ năng, liên hệ, dự án tại **`data/portfolio.js`**. Lưu tệp rồi tải lại trang (Ctrl+F5).
- Không cần chạy backend hoặc cài thêm thư viện để chỉnh nội dung portfolio.
- Ảnh minh họa FinalGate được lấy nguyên ảnh từ PDF người dùng cung cấp, tại `assets/finalgate/finalgate-overview.png`. Đây là minh họa sản phẩm đang xây dựng MVP.
- Bản sửa nằm trên nhánh `portfolio-content-update`. Chỉnh trên máy chưa làm thay đổi website GitHub Pages đang công khai.

## Thêm poster, ảnh và video PAYT

1. Chép các tệp thật vào `assets/payt/`. Đặt tên không dấu, ví dụ `poster-payt.jpg`, `meeting-01.jpg`, `meeting.mp4`.
2. Trong `data/portfolio.js`, tìm dự án có `id: 'payt'` và thay `media: []` bằng danh sách tư liệu. Mẫu ảnh và video có ở cuối tệp.
3. Ghi tiêu đề, mô tả ảnh và đúng phần mình thực hiện trong `caption`, nhất là sản phẩm làm cùng CLB.
4. Lưu và tải lại trang. Thư viện PAYT tự xuất hiện; tư liệu cũng hiển thị khi mở chi tiết dự án.

Giữ video ngắn, nén trước khi thêm. Với video dài, có thể dùng link sản phẩm thật qua trường `url` của dự án thay vì đưa tệp lớn lên repo.

Đã thêm video gốc `Paytbirrth.mp4` của người dùng thành `assets/payt/payt-birthday.mp4`. Poster và ảnh PAYT chưa được cung cấp. Ảnh QR là ảnh cũ từ repo, không phải poster CLB.

## Xem qua máy chủ cục bộ (tùy chọn)

Chạy trong thư mục này:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Sau đó mở http://127.0.0.1:8765. Dừng bằng Ctrl+C.

## Backend chat có sẵn

This is a static personal site with an optional backend for AI chat.

## Run the backend locally

1. Create a `.env` next to `server.js`:

```
PORT=3000
OPENAI_API_KEY=sk-xxxx
# Optional if using a different OpenAI-compatible endpoint
# OPENAI_BASE_URL=https://api.openai.com/v1
```

2. Install deps and start:

```
npm install
npm run dev
```

3. Point the frontend to the API in `index.html`:

```
<script>
  window.CHAT_API_URL = 'http://localhost:3000/api/chat';
</script>
```

## Deploy backend to a third-party host

- Push the repo to GitHub.
- Create a Node app on your host (Render/Railway/Fly/Heroku):
  - Start command: `node server.js`
  - Env vars: `OPENAI_API_KEY`, optional `OPENAI_BASE_URL`, `PORT` auto-set by host
- Set in `index.html`:

```
<script>
  window.CHAT_API_URL = 'https://your-app.example.com/api/chat';
</script>
```

If `window.CHAT_API_URL` is not set, the UI will fall back to embedding `window.CHAT_URL` (defaults to `https://chat.openai.com/`).
