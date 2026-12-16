// Hisab astronomi untuk awal bulan Hijriah (algoritma Jean Meeus, "Astronomical Algorithms").
// Dipakai di browser (window.Astro) dan Node (module.exports).
(function (root) {
  "use strict";
  const RAD = Math.PI / 180, DEG = 180 / Math.PI;
  const norm = (x) => ((x % 360) + 360) % 360;
  const sin = (d) => Math.sin(d * RAD), cos = (d) => Math.cos(d * RAD);

  // Selisih TT - UT (detik), pendekatan Espenak-Meeus yang disederhanakan.
  function deltaT(year) {
    if (year < 1900) { const t = year - 1860; return 7.62 + 0.5737 * t - 0.251754 * t * t + 0.01680668 * t ** 3 - 0.0004473624 * t ** 4 + t ** 5 / 233174; }
    if (year < 1920) { const t = year - 1900; return -2.79 + 1.494119 * t - 0.0598939 * t * t + 0.0061966 * t ** 3 - 0.000197 * t ** 4; }
    if (year < 1941) { const t = year - 1920; return 21.20 + 0.84493 * t - 0.076100 * t * t + 0.0020936 * t ** 3; }
    if (year < 1961) { const t = year - 1950; return 29.07 + 0.407 * t - t * t / 233 + t ** 3 / 2547; }
    if (year < 1986) { const t = year - 1975; return 45.45 + 1.067 * t - t * t / 260 - t ** 3 / 718; }
    if (year < 2005) { const t = year - 2000; return 63.86 + 0.3345 * t - 0.060374 * t * t + 0.0017275 * t ** 3 + 0.000651814 * t ** 4 + 0.00002373599 * t ** 5; }
    if (year < 2050) { const t = year - 2000; return 62.92 + 0.32217 * t + 0.005589 * t * t; }
    if (year < 2150) { const u = (year - 1820) / 100; return -20 + 32 * u * u - 0.5628 * (2150 - year); }
    const u = (year - 1820) / 100; return -20 + 32 * u * u;
  }

  // Posisi Matahari (Meeus bab 25), bujur nampak & deklinasi, ketelitian ~0,01°.
  function sun(jde) {
    const T = (jde - 2451545) / 36525;
    const L0 = norm(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
    const M = norm(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
    const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
    const e = 0.016708634 - 0.000042037 * T;
    const v = M + C;
    const R = 1.000001018 * (1 - e * e) / (1 + e * cos(v));
    const omega = 125.04 - 1934.136 * T;
    const lon = norm(L0 + C - 0.00569 - 0.00478 * sin(omega));
    return { lon, lat: 0, dist: R * 149597870.7, T };
  }

  // Suku periodik bulan (Meeus tabel 47.A dan 47.B): D, M, M', F, koefisien.
  const LR = [
    [0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],
    [0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],
    [2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],
    [0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],
    [4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],
    [2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],
    [2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],
    [2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],
    [0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],
    [2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],
    [2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],[0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],
    [2,1,-2,0,691,0],[2,-1,0,-2,596,0],[4,0,1,0,549,-1423],[0,0,4,0,537,-1117],
    [4,-1,0,0,520,-1571],[1,0,-2,0,-487,-1739],[2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],
    [1,1,1,0,351,0],[3,0,-2,0,-340,0],[4,0,-3,0,330,0],[2,-1,2,0,327,0],
    [0,2,1,0,-323,1165],[1,1,-1,0,299,0],[2,0,3,0,294,0],[2,0,-1,-2,0,8752],
  ];
  const B = [
    [0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],
    [2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],
    [2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],
    [2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],
    [0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],
    [0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833],
  ];

  // Posisi Bulan geosentris (Meeus bab 47).
  function moon(jde) {
    const T = (jde - 2451545) / 36525;
    const Lp = norm(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T ** 3 / 538841 - T ** 4 / 65194000);
    const D = norm(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T ** 3 / 545868 - T ** 4 / 113065000);
    const M = norm(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T + T ** 3 / 24490000);
    const Mp = norm(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + T ** 3 / 69699 - T ** 4 / 14712000);
    const F = norm(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T - T ** 3 / 3526000 + T ** 4 / 863310000);
    const A1 = norm(119.75 + 131.849 * T), A2 = norm(53.09 + 479264.290 * T), A3 = norm(313.45 + 481266.484 * T);
    const E = 1 - 0.002516 * T - 0.0000074 * T * T;
    let sl = 0, sr = 0, sb = 0;
    for (const [d, m, mp, f, l, r] of LR) {
      const arg = d * D + m * M + mp * Mp + f * F;
      const ef = Math.abs(m) === 2 ? E * E : Math.abs(m) === 1 ? E : 1;
      sl += l * ef * sin(arg); sr += r * ef * cos(arg);
    }
    for (const [d, m, mp, f, b] of B) {
      const ef = Math.abs(m) === 2 ? E * E : Math.abs(m) === 1 ? E : 1;
      sb += b * ef * sin(d * D + m * M + mp * Mp + f * F);
    }
    sl += 3958 * sin(A1) + 1962 * sin(Lp - F) + 318 * sin(A2);
    sb += -2235 * sin(Lp) + 382 * sin(A3) + 175 * sin(A1 - F) + 175 * sin(A1 + F) + 127 * sin(Lp - Mp) - 115 * sin(Lp + Mp);
    // Nutasi pada bujur (pendekatan) agar sejalan dengan bujur nampak Matahari.
    const omega = 125.04452 - 1934.136261 * T;
    const dpsi = -0.004778 * sin(omega) - 0.0003667 * sin(2 * (280.4665 + 36000.7698 * T)) - 0.0000639 * sin(2 * Lp) + 0.0000583 * sin(2 * omega);
    return { lon: norm(Lp + sl / 1e6 + dpsi), lat: sb / 1e6, dist: 385000.56 + sr / 1000, T };
  }

  function obliquity(T) {
    const omega = 125.04452 - 1934.136261 * T;
    return 23.4392911 - 0.0130042 * T + 0.00256 * cos(omega);
  }
  function toEquatorial(lon, lat, eps) {
    const ra = norm(Math.atan2(sin(lon) * cos(eps) - Math.tan(lat * RAD) * sin(eps), cos(lon)) * DEG);
    const dec = Math.asin(sin(lat) * cos(eps) + cos(lat) * sin(eps) * sin(lon)) * DEG;
    return { ra, dec };
  }
  // Waktu bintang rata-rata Greenwich (derajat) untuk JD (UT).
  function gmst(jd) {
    const T = (jd - 2451545) / 36525;
    return norm(280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * T * T - T ** 3 / 38710000);
  }
  function altAz(ra, dec, jd, latObs, lonObs) {
    const H = norm(gmst(jd) + lonObs - ra);
    const alt = Math.asin(sin(latObs) * sin(dec) + cos(latObs) * cos(dec) * cos(H)) * DEG;
    return { alt, H };
  }
  const jdeOf = (jd) => jd + deltaT(2000 + (jd - 2451545) / 365.25) / 86400;

  function sunAlt(jd, lat, lon) {
    const jde = jdeOf(jd), s = sun(jde), eps = obliquity(s.T);
    const q = toEquatorial(s.lon, 0, eps);
    return altAz(q.ra, q.dec, jd, lat, lon).alt;
  }

  // Waktu terbenam Matahari (JD UT) pada tanggal lokal yang mengandung jdNoonApprox.
  // Terbenam = piringan atas di ufuk dengan refraksi standar (h0 = -0,833°).
  function sunset(jdLocalNoon, lat, lon) {
    let a = jdLocalNoon, b = jdLocalNoon + 0.5;
    const f = (t) => sunAlt(t, lat, lon) + 0.833;
    if (f(a) < 0 || f(b) > 0) return null;
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (f(m) > 0) a = m; else b = m; }
    return (a + b) / 2;
  }

  // Ijtimak (konjungsi): bujur Bulan = bujur Matahari, dicari dekat jdGuess.
  function conjunction(jdGuess) {
    let jd = jdGuess;
    for (let i = 0; i < 12; i++) {
      const jde = jdeOf(jd);
      let d = moon(jde).lon - sun(jde).lon;
      d = ((d + 540) % 360) - 180;
      jd -= d / 12.190749; // laju elongasi rata-rata (°/hari)
      if (Math.abs(d) < 1e-7) break;
    }
    return jd;
  }

  // Keadaan hilal saat Matahari terbenam pada jd (UT) di lokasi pengamat.
  function hilal(jd, lat, lon) {
    const jde = jdeOf(jd), m = moon(jde), s = sun(jde), eps = obliquity(m.T);
    const qm = toEquatorial(m.lon, m.lat, eps), qs = toEquatorial(s.lon, 0, eps);
    const am = altAz(qm.ra, qm.dec, jd, lat, lon);
    const par = Math.asin(6378.14 / m.dist) * DEG;
    const altGeo = am.alt;
    const altTopo = altGeo - par * cos(altGeo);
    const elong = Math.acos(cos(m.lat) * cos(m.lon - s.lon)) * DEG;
    return { altGeo, altTopo, elong };
  }

  const api = { deltaT, sun, moon, sunset, conjunction, hilal, gmst };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Astro = api;
})(typeof self !== "undefined" ? self : this);
