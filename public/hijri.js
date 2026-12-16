// Inti konversi Masehi <-> Hijriah. Tanggal Masehi dinyatakan sebagai "hari epoch"
// (jumlah hari sejak 1970-01-01), selalu UTC agar bebas zona waktu.
(function (root) {
  "use strict";
  const isNode = typeof module !== "undefined" && module.exports;
  const TABLE = isNode ? require("./table.js") : root.HIJRI_TABLE;
  const DATA = isNode ? require("./data.js") : root.HIJRI_DATA;
  const Astro = isNode ? require("./astro.js") : root.Astro;

  const FIRST = TABLE.firstYear, N = TABLE.months;
  const LAST = FIRST + N / 12 - 1;
  const dayOf = (y, m, d) => Date.UTC(y, m - 1, d) / 864e5;
  const isoDay = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); return m ? dayOf(+m[1], +m[2], +m[3]) : null; };
  const toIso = (day) => new Date(day * 864e5).toISOString().slice(0, 10);
  const idx = (y, m) => (y - FIRST) * 12 + (m - 1);

  // starts[i] = hari epoch 1 bulan ke-i; starts[N] = batas akhir tabel.
  const hisab = new Int32Array(N + 1);
  hisab[0] = isoDay(TABLE.start);
  for (let i = 0; i < N; i++) hisab[i + 1] = hisab[i] + 29 + ((parseInt(TABLE.lengths[i >> 2], 16) >> (3 - (i & 3))) & 1);

  const starts = Int32Array.from(hisab);
  const official = new Uint8Array(N + 1);
  for (const [key, date] of Object.entries(DATA.resmi)) {
    const [y, m] = key.split("-").map(Number), i = idx(y, m), d = isoDay(date);
    if (i < 0 || i > N || d === null || Math.abs(d - hisab[i]) > 2) continue;
    starts[i] = d; official[i] = 1;
  }
  // Rapikan tetangga yang bukan ketetapan resmi agar setiap bulan tetap 29 atau 30 hari.
  for (let i = 1; i <= N; i++) if (!official[i]) {
    const len = starts[i] - starts[i - 1];
    if (len < 29) starts[i] = starts[i - 1] + 29; else if (len > 30) starts[i] = starts[i - 1] + 30;
  }
  for (let i = N - 1; i >= 0; i--) if (!official[i]) {
    const len = starts[i + 1] - starts[i];
    if (len < 29) starts[i] = starts[i + 1] - 29; else if (len > 30) starts[i] = starts[i + 1] - 30;
  }

  const inRange = (y, m) => Number.isInteger(y) && Number.isInteger(m) && m >= 1 && m <= 12 && y >= FIRST && y <= LAST;
  function monthStart(y, m) { return inRange(y, m) ? starts[idx(y, m)] : null; }
  function monthLength(y, m) { return inRange(y, m) ? starts[idx(y, m) + 1] - starts[idx(y, m)] : null; }
  function isOfficial(y, m) { return inRange(y, m) && official[idx(y, m)] === 1; }

  // Hari epoch -> tanggal Hijriah.
  function fromDay(day) {
    if (day < starts[0] || day >= starts[N]) return null;
    let lo = 0, hi = N - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= day) lo = mid; else hi = mid - 1; }
    return { y: FIRST + Math.floor(lo / 12), m: (lo % 12) + 1, d: day - starts[lo] + 1, resmi: official[lo] === 1 };
  }
  function toHijri(y, m, d) { return fromDay(dayOf(y, m, d)); }
  // Tanggal Hijriah -> hari epoch (null jika tidak sah).
  function toDay(y, m, d) {
    const len = monthLength(y, m);
    if (len === null || !Number.isInteger(d) || d < 1 || d > len) return null;
    return monthStart(y, m) + d - 1;
  }
  function toGregorian(y, m, d) {
    const day = toDay(y, m, d); if (day === null) return null;
    const t = new Date(day * 864e5);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
  }

  const weekday = (day) => (((day + 4) % 7) + 7) % 7;          // 1970-01-01 = Kamis
  const pasaran = (day) => (((day - dayOf(1945, 8, 17)) % 5) + 5) % 5; // 17-8-1945 = Jumat Legi

  // Hari ini menurut WIB (atau zona waktu lain).
  function todayDay(tz = "Asia/Jakarta", now = new Date()) {
    const s = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
    return isoDay(s);
  }

  function holidaysOf(m) { return DATA.hariBesar.filter((h) => h.bulan === m); }
  function holidaysInYear(y) {
    const out = [];
    for (const h of DATA.hariBesar) {
      const day = toDay(y, h.bulan, h.hari);
      if (day !== null) out.push({ ...h, tahun: y, day, resmi: isOfficial(y, h.bulan) });
    }
    return out;
  }

  // Data hisab awal bulan: ijtimak dan posisi hilal saat Matahari terbenam di Banda Aceh.
  const OBS = { nama: "Banda Aceh", lat: 5.55, lon: 95.32 };
  function hisabInfo(y, m) {
    const i = idx(y, m); if (i < 0 || i >= N) return null;
    const J0 = 2440587.5;
    const conj = Astro.conjunction(hisab[i] + J0 - 1.5);
    const conjDay = Math.floor(conj - J0 + 7 / 24);
    const ss = Astro.sunset(conjDay + J0 + 0.5 - OBS.lon / 360, OBS.lat, OBS.lon);
    const h = ss !== null && ss > conj ? Astro.hilal(ss, OBS.lat, OBS.lon) : null;
    return {
      ijtimak: new Date((conj - J0) * 864e5),
      hariIjtimak: conjDay,
      terbenam: ss !== null ? new Date((ss - J0) * 864e5) : null,
      tinggi: h ? h.altGeo : null,
      elongasi: h ? h.elong : null,
      memenuhi: !!h && h.altGeo >= 3 && h.elong >= 6.4,
      awalHisab: hisab[i],
      awal: starts[i],
      resmi: official[i] === 1,
      lokasi: OBS.nama,
    };
  }

  const api = {
    FIRST, LAST, DATA, dayOf, toIso, isoDay, monthStart, monthLength, isOfficial, fromDay, toHijri, toDay, toGregorian,
    weekday, pasaran, todayDay, holidaysOf, holidaysInYear, hisabInfo,
  };
  if (isNode) module.exports = api; else root.Hijri = api;
})(typeof self !== "undefined" ? self : this);
