# Contributing · Đóng góp

Bug reports and pull requests are welcome in English or Vietnamese.

1. Reproduce the issue with fictional data. Include headers, one example row, the expected JSON fields and the actual output. Remove names, links, phone numbers, addresses and API keys.
2. Run `npm ci` and `npm test` on Node.js 20 or newer. Add a failing example in [test/rental.test.cjs](test/rental.test.cjs) using the existing workbook helper.
3. Change the parser, run `npm test` and `npm run demo`, then describe any output changes in your pull request. Keep the tests independent of network access.

A useful first contribution is a test for a new Vietnamese header spelling. Check that it does not change the meaning of similar labels such as “Phòng” and “Loại phòng”.

## Báo lỗi bằng tiếng Việt

Dùng dữ liệu giả và ghi rõ tên cột, một dòng mẫu, kết quả mong muốn và kết quả thực tế. Không đính kèm bảng thật, đường dẫn riêng tư hoặc khóa API. Nếu sửa code, hãy thêm test tái hiện lỗi và chạy lại cả test lẫn demo trước khi gửi pull request.
