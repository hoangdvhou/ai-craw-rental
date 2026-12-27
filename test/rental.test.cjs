const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const Excel = require('exceljs');
const { ExcelProcessor } = require('../dist/processor');

delete process.env.GEMINI_API_KEY;
const headers = ['Số phòng', 'Giá', 'Địa chỉ'];
async function parse(t, rows, configure = () => {}) {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'rental-'));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const book = new Excel.Workbook();
    const sheet = book.addWorksheet('Rooms');
    sheet.addRows(rows);
    configure(sheet, book);
    const file = path.join(dir, 'rooms.xlsx');
    await book.xlsx.writeFile(file);
    return new ExcelProcessor().processFile(file, 'sample');
}

for (const price of [3500000, '3.500.000 đ', '3,500,000', '3,5tr', '3.5 triệu']) {
    test('VND ' + price, async t => {
        const rooms = await parse(t, [headers, ['A1', price, 'Demo']]);
        assert.deepEqual(rooms.map(r => r.gia_tien), [3500000]);
    });
}

test('room type does not overwrite the identifier', async t => {
    const [room] = await parse(t, [[...headers, 'Loại phòng'], ['A1', 3500000, 'Demo', 'Studio']]);
    assert.equal(room.so_phong, 'A1');
    assert.equal(room.loai_phong, 'Studio');
});

test('address in the first column is data', async t => {
    const rooms = await parse(t, [['Địa chỉ', 'Phòng', 'Giá'], ['12 Demo', 'A1', 3500000]]);
    assert.deepEqual(rooms.map(r => r.dia_chi), ['12 Demo']);
});

test('merged address applies once to each following room', async t => {
    const rooms = await parse(t, [['Phòng', 'Giá'], ['Địa chỉ: Demo'], ['A1', 3500000], ['A2', 4000000]],
        s => s.mergeCells('A2:B2'));
    assert.deepEqual(rooms.map(r => r.dia_chi), ['Demo', 'Demo']);
});

test('skip hidden sheets, hidden rows and rooms without an address', async t => {
    const rooms = await parse(t, [headers, ['A1', 1, 'Demo'], ['A2', 2], ['A3', 3, 'Demo']], (s, b) => {
        s.getRow(2).hidden = true;
        b.addWorksheet('Hidden', { state: 'hidden' }).addRows([headers, ['X', 1, 'Demo']]);
    });
    assert.deepEqual(rooms.map(r => r.so_phong), ['A3']);
});

test('unknown layout without an API key returns no records', async t => {
    assert.deepEqual(await parse(t, [['foo', 'bar'], [1, 2]]), []);
});
