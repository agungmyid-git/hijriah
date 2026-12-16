// Nama bulan, hari besar, dan tanggal resmi (ketetapan Kemenag / sidang isbat).
(function (root) {
  const DATA = {
    bulanH: ["Muharam", "Safar", "Rabiulawal", "Rabiulakhir", "Jumadilawal", "Jumadilakhir", "Rajab", "Syakban", "Ramadan", "Syawal", "Zulkaidah", "Zulhijah"],
    bulanAr: ["مُحَرَّم", "صَفَر", "رَبِيع الأَوَّل", "رَبِيع الآخِر", "جُمَادَى الأُولَى", "جُمَادَى الآخِرَة", "رَجَب", "شَعْبَان", "رَمَضَان", "شَوَّال", "ذُو القَعْدَة", "ذُو الحِجَّة"],
    bulanM: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],
    bulanMPendek: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
    hari: ["Ahad", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
    pasaran: ["Legi", "Pahing", "Pon", "Wage", "Kliwon"],

    // Hari besar Islam. jenis: "besar" (hari besar/libur), "sunah" (amalan), "haram" (dilarang puasa).
    hariBesar: [
      { bulan: 1, hari: 1, nama: "Tahun Baru Hijriah", jenis: "besar" },
      { bulan: 1, hari: 9, nama: "Puasa Tasua", jenis: "sunah" },
      { bulan: 1, hari: 10, nama: "Hari Asyura", jenis: "sunah" },
      { bulan: 3, hari: 12, nama: "Maulid Nabi Muhammad SAW", jenis: "besar" },
      { bulan: 7, hari: 27, nama: "Isra Mikraj", jenis: "besar" },
      { bulan: 8, hari: 15, nama: "Nisfu Syakban", jenis: "sunah" },
      { bulan: 9, hari: 1, nama: "Awal Ramadan", jenis: "besar", isbat: true },
      { bulan: 9, hari: 17, nama: "Nuzulul Quran", jenis: "sunah" },
      { bulan: 10, hari: 1, nama: "Idulfitri", jenis: "besar", isbat: true },
      { bulan: 12, hari: 9, nama: "Hari Arafah", jenis: "sunah" },
      { bulan: 12, hari: 10, nama: "Iduladha", jenis: "besar", isbat: true },
      { bulan: 12, hari: 11, nama: "Hari Tasyrik", jenis: "haram" },
      { bulan: 12, hari: 12, nama: "Hari Tasyrik", jenis: "haram" },
      { bulan: 12, hari: 13, nama: "Hari Tasyrik", jenis: "haram" },
    ],

    // 1 [bulan] [tahun] H yang ditetapkan pemerintah. Mengalahkan hasil hisab.
    // Sumber: Kalender Hijriah Indonesia (Ditjen Bimas Islam) dan hasil sidang isbat.
    resmi: {
      "1436-9": "2015-06-18", "1436-10": "2015-07-17",
      "1437-9": "2016-06-06", "1437-10": "2016-07-06",
      "1438-9": "2017-05-27", "1438-10": "2017-06-25",
      "1439-9": "2018-05-17", "1439-10": "2018-06-15",
      "1440-9": "2019-05-06", "1440-10": "2019-06-05",
      "1441-9": "2020-04-24", "1441-10": "2020-05-24",
      "1442-9": "2021-04-13", "1442-10": "2021-05-13",
      "1443-9": "2022-04-03", "1443-10": "2022-05-02",
      "1444-9": "2023-03-23", "1444-10": "2023-04-22",
      "1445-9": "2024-03-12", "1445-10": "2024-04-10",
      "1446-9": "2025-03-01", "1446-10": "2025-03-31",
      "1447-1": "2025-06-27", "1447-2": "2025-07-26", "1447-3": "2025-08-25", "1447-4": "2025-09-23",
      "1447-5": "2025-10-23", "1447-6": "2025-11-22", "1447-7": "2025-12-21", "1447-8": "2026-01-20",
      "1447-9": "2026-02-19", "1447-10": "2026-03-21", "1447-11": "2026-04-19", "1447-12": "2026-05-18",
      "1448-1": "2026-06-16", "1448-2": "2026-07-16", "1448-3": "2026-08-14", "1448-4": "2026-09-13",
      "1448-5": "2026-10-12", "1448-6": "2026-11-11", "1448-7": "2026-12-10", "1448-8": "2027-01-09",
      "1448-9": "2027-02-08", "1448-10": "2027-03-10",
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = DATA; else root.HIJRI_DATA = DATA;
})(typeof self !== "undefined" ? self : this);
