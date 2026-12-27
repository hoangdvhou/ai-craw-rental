# ai-craw-rental

Convert Vietnamese rental listings from XLSX files or exportable Google Sheets into JSON. The TypeScript service recognizes common Vietnamese headers locally. Gemini is optional for unfamiliar layouts.

[Tiếng Việt](#tiếng-việt) · [Demo source](examples/demo.cjs) · [Regression tests](test/rental.test.cjs) · [Contributing](CONTRIBUTING.md)

## Try it locally

Use Node.js 20 or newer and npm. From the repository root, run

```sh
npm ci
npm run demo
npm test
```

The demo creates a temporary spreadsheet with two fictional listings, reads it through the parser and removes it. Both the demo and tests disable AI calls. No account or API key is required.

| Địa chỉ | Số phòng | Loại phòng | Giá | Trạng thái |
| --- | --- | --- | --- | --- |
| 12 Demo | A1 | Studio | 3,5tr | Trống |
| 12 Demo | A2 | Duplex | 4.200.000 đ | Đã cọc |

Selected fields from the resulting records

```json
[
  {"so_phong":"A1","loai_phong":"Studio","gia_tien":3500000,"trang_thai":"TRONG"},
  {"so_phong":"A2","loai_phong":"Duplex","gia_tien":4200000,"trang_thai":"DA_COC"}
]
```

## HTTP API

Start the development server with `npm run dev`. In a second terminal, use a local workbook or replace SHEET_ID with an exportable spreadsheet ID.

```sh
curl http://localhost:3000/health
curl -F 'file=@rooms.xlsx' http://localhost:3000/convert
curl -H 'Content-Type: application/json' \
  -d '{"url":"https://docs.google.com/spreadsheets/d/SHEET_ID/edit"}' \
  http://localhost:3000/convert-url
```

Successful conversions return `success`, `total` and `records`. Check the count before importing. A successful request may return zero records.

### Input and privacy

- Use one header row with room and price columns. Supply an address per row or in a section heading such as `Địa chỉ: Demo`. A missing room or address skips the record.
- Prefer numeric VND amounts. Check ambiguous prices, deposit status and generated IDs before importing. IDs are shortened and may collide.
- Without a key, sheets with unrecognized headers are skipped. To enable optional mapping, copy `.env.example` to `.env` and set `GEMINI_API_KEY` and a supported `GEMINI_MODEL`. This can send data from the first 20 rows to Gemini. Use only data you are authorized to share.
- Run locally with trusted files. The development server has no built-in authentication. Keep credentials and real tenant data out of examples, logs and bug reports.

## Tiếng Việt

Dịch vụ chuyển bảng phòng cho thuê sang JSON. Chạy `npm ci` để cài thư viện, sau đó chạy `npm run demo` để xem hai phòng mẫu và `npm test` để kiểm tra. Cả hai lệnh đều chạy được khi không có khóa API.

Để dùng bảng của bạn, chạy `npm run dev` rồi gửi tệp XLSX tới `/convert` theo ví dụ trên. Bảng cần có cột số phòng và giá. Ghi địa chỉ ở từng dòng hoặc dùng tiêu đề nhóm như `Địa chỉ: Demo`. Nếu thiếu số phòng hoặc địa chỉ, chương trình bỏ qua dòng đó.

Khi không nhận diện được tiêu đề, chương trình bỏ qua trang tính nếu chưa cấu hình Gemini. Nếu bật Gemini, dữ liệu trong 20 dòng đầu có thể được gửi ra ngoài. Hãy kiểm tra số bản ghi, giá và trạng thái cọc trước khi nhập dữ liệu.

## License

[ISC](LICENSE)
