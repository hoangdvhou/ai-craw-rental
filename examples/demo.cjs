const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const Excel = require('exceljs');
const { ExcelProcessor } = require('../dist/processor');

async function run() {
    delete process.env.GEMINI_API_KEY;
    const book = new Excel.Workbook();
    book.addWorksheet('Demo').addRows([
        ['Địa chỉ', 'Số phòng', 'Loại phòng', 'Giá', 'Trạng thái'],
        ['12 Demo', 'A1', 'Studio', '3,5tr', 'Trống'],
        ['12 Demo', 'A2', 'Duplex', '4.200.000 đ', 'Đã cọc']
    ]);
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'rental-demo-'));
    try {
        const file = path.join(dir, 'demo.xlsx');
        await book.xlsx.writeFile(file);
        const rooms = await new ExcelProcessor().processFile(file, 'demo');
        console.log(JSON.stringify(rooms, null, 2));
    } finally {
        await fs.rm(dir, { recursive: true, force: true });
    }
}
run().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
