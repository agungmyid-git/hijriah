// Hitung awal bulan Hijriah 1300–1630 H dengan kriteria MABIMS (tinggi hilal >= 3°,
// elongasi >= 6,4°, geosentris, saat Matahari terbenam di Banda Aceh) lalu tulis public/table.js.
// Jalankan: node tools/build-table.js
const fs = require("fs");
const path = require("path");
const A = require("../public/astro.js");

const J0 = 2440587.5;            // JD 1970-01-01 00:00 UT
const OBS = { lat: 5.55, lon: 95.32 }; // Banda Aceh
const TZ = 7 / 24;               // WIB
const FIRST_YEAR = 1300, LAST_YEAR = 1630, MONTHS = (LAST_YEAR - FIRST_YEAR + 1) * 12;
const LUNATION = 29.530588861;

// Ijtimak menjelang 1 Muharam 1300 H (sekitar 11 November 1882).
const conj0 = A.conjunction(Date.UTC(1882, 10, 11) / 864e5 + J0);

function monthStart(k) {
  const c = A.conjunction(conj0 + LUNATION * k);
  const day = Math.floor(c - J0 + TZ); // tanggal (WIB) terjadinya ijtimak, hari sejak 1970-01-01
  for (let d = day; d < day + 3; d++) {
    const ss = A.sunset(d + J0 + 0.5 - OBS.lon / 360, OBS.lat, OBS.lon);
    if (ss === null || ss < c) continue;
    const h = A.hilal(ss, OBS.lat, OBS.lon);
    if (h.altGeo >= 3 && h.elong >= 6.4) return d + 1;
  }
  throw new Error("Tidak ditemukan awal bulan untuk indeks " + k);
}

const starts = [];
for (let k = 0; k <= MONTHS; k++) starts.push(monthStart(k));
let bits = "";
for (let k = 0; k < MONTHS; k++) {
  const len = starts[k + 1] - starts[k];
  if (len !== 29 && len !== 30) throw new Error("Panjang bulan tidak wajar pada indeks " + k + ": " + len);
  bits += len === 30 ? "1" : "0";
}
while (bits.length % 4) bits += "0";
let hex = "";
for (let i = 0; i < bits.length; i += 4) hex += parseInt(bits.slice(i, i + 4), 2).toString(16);

const iso = (d) => new Date(d * 864e5).toISOString().slice(0, 10);
const out = `// Dibuat otomatis oleh tools/build-table.js. Jangan diubah manual.
// Awal bulan hasil hisab MABIMS ${FIRST_YEAR}–${LAST_YEAR} H. Bit 1 = bulan 30 hari, 0 = 29 hari.
(function (root) {
  const TABLE = {
    firstYear: ${FIRST_YEAR},
    months: ${MONTHS},
    start: "${iso(starts[0])}",
    lengths: "${hex}"
  };
  if (typeof module !== "undefined" && module.exports) module.exports = TABLE; else root.HIJRI_TABLE = TABLE;
})(typeof self !== "undefined" ? self : this);
`;
fs.writeFileSync(path.join(__dirname, "..", "public", "table.js"), out);
console.log("1 Muharam " + FIRST_YEAR + " H =", iso(starts[0]), "| bulan:", MONTHS, "| akhir:", iso(starts[MONTHS]));
