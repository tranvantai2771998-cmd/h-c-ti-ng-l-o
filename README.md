# LaoLearn: học tiếng Lào cho người Việt

App web chạy hoàn toàn trên trình duyệt: lộ trình bài học A0–C1, kho từ vựng, bảng chữ cái và tập viết, thẻ ôn tập ngắt quãng, hội thoại tình huống, theo dõi tiến độ.

## Chạy trên máy

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # kiểm tra kiểu
npm run build    # tạo bản web trong dist/
```

## Đưa lên web

Mỗi lần có thay đổi vào nhánh `main`, `.github/workflows/deploy.yml` tự dựng và đưa app lên GitHub Pages. Chỉ cần bật một lần ở **Settings → Pages → Source: GitHub Actions**.

## Cần biết

- **Giọng đọc** dùng giọng tiếng Lào có sẵn của trình duyệt. Microsoft Edge trên máy tính có giọng này; trình duyệt không có thì app hiện thông báo.
- **Tiến độ** lưu trong trình duyệt đang dùng, không đồng bộ giữa các máy và mất khi xóa dữ liệu trình duyệt.
- App không dùng khóa API nào.
