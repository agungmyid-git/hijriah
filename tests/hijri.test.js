// Jalankan: node tests/hijri.test.js
const assert = require("assert");
const H = require("../public/hijri.js");
let n = 0;
const t = (name, fn) => { fn(); n++; console.log("ok", name); };
const eq = (a, b) => assert.deepStrictEqual(a, b);
const h = (y, m, d) => { const r = H.toHijri(y, m, d); return r && [r.y, r.m, r.d]; };

t("16 Desember 2026 = 7 Rajab 1448", () => eq(h(2026, 12, 16), [1448, 7, 7]));
t("Idulfitri 1447 = 21 Maret 2026 (isbat)", () => eq(H.toGregorian(1447, 10, 1), { y: 2026, m: 3, d: 21 }));
t("Awal Ramadan 1447 = 19 Februari 2026", () => eq(H.toGregorian(1447, 9, 1), { y: 2026, m: 2, d: 19 }));
t("Awal Ramadan 1446 = 1 Maret 2025 (isbat)", () => eq(H.toGregorian(1446, 9, 1), { y: 2025, m: 3, d: 1 }));
t("Idulfitri 1445 = 10 April 2024", () => eq(H.toGregorian(1445, 10, 1), { y: 2024, m: 4, d: 10 }));
t("Iduladha 1447 = 27 Mei 2026", () => eq(H.toGregorian(1447, 12, 10), { y: 2026, m: 5, d: 27 }));
t("Isra Mikraj 1448 = 5 Januari 2027", () => eq(H.toGregorian(1448, 7, 27), { y: 2027, m: 1, d: 5 }));
t("Proklamasi 17-8-1945 = 9 Ramadan 1364", () => eq(h(1945, 8, 17), [1364, 9, 9]));
t("17-8-1945 Jumat Legi", () => { const d = H.dayOf(1945, 8, 17); eq([H.weekday(d), H.pasaran(d)], [5, 0]); });
t("16-12-2026 Rabu", () => eq(H.weekday(H.dayOf(2026, 12, 16)), 3));

t("semua bulan 29 atau 30 hari", () => {
  for (let y = H.FIRST; y <= H.LAST; y++) for (let m = 1; m <= 12; m++) {
    const L = H.monthLength(y, m); assert(L === 29 || L === 30, y + "-" + m + ": " + L);
  }
});
t("bolak-balik Masehi -> Hijriah -> Masehi", () => {
  for (let day = H.monthStart(H.FIRST, 1); day < H.monthStart(H.LAST, 12); day += 7) {
    const r = H.fromDay(day); assert.strictEqual(H.toDay(r.y, r.m, r.d), day);
  }
});
t("di luar jangkauan = null", () => { eq(H.toHijri(1800, 1, 1), null); eq(H.toGregorian(1700, 1, 1), null); eq(H.toGregorian(1448, 7, 31), null); });
t("data hisab Rajab 1448", () => {
  const i = H.hisabInfo(1448, 7);
  assert(i.memenuhi && i.tinggi > 3 && i.elongasi > 6.4, JSON.stringify(i));
  eq(H.toIso(i.awal), "2026-12-10");
});
t("data hisab Syawal 1447: hilal belum memenuhi pada 19 Maret", () => {
  const i = H.hisabInfo(1447, 10);
  eq(H.toIso(i.hariIjtimak), "2026-03-19"); assert(!i.memenuhi);
});
console.log(n + " tes lulus");
