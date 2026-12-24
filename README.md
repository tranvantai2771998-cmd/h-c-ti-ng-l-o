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
- **Thu âm** ở phần Hội thoại xử lý ngay trong trình duyệt, không gửi bản thu đi đâu. Điểm "giống giọng mẫu" cần giọng Lào của Edge và loa ngoài, vì micro phải nghe được giọng mẫu; điểm chỉ để tham khảo.

## Nguồn bên ngoài

- `public/emoji`: Fluent Emoji của Microsoft, giấy phép MIT.
- `public/speech-embedding.bin`: speech_embedding của Google qua openWakeWord, giấy phép CC BY-NC-SA 4.0 (**chỉ dùng phi thương mại**).
