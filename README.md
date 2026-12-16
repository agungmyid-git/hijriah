# Kalender Hijriah

Kalender Hijriah Indonesia berbasis web statis. Live: https://hijriah.agung.my.id

Fitur:

- **Hari ini**: tanggal Hijriah (huruf Latin dan Arab), hari, pasaran Jawa, dan hitung mundur hari besar berikutnya.
- **Kalender bulanan** dua mode: bulan Hijriah dengan padanan Masehi, atau bulan Masehi dengan padanan Hijriah. Penanda hari besar, amalan sunah (Tasua, Asyura, Nisfu Syakban, Arafah, Ayyamul Bidh), hari Tasyrik, Jumat, dan hari ini. Navigasi papan ketik (panah, PageUp/PageDown).
- **Konversi tanggal** dua arah, Masehi ↔ Hijriah.
- **Data hisab awal bulan**: waktu ijtimak (WIB), tinggi hilal dan elongasi saat Matahari terbenam di Banda Aceh, serta status kriteria MABIMS.
- **Hari besar setahun** dengan unduhan `.ics` untuk aplikasi kalender.
- **PWA**: bisa dipasang dan dipakai offline (`public/sw.js`, naikkan `VERSION` tiap rilis). Tema terang/gelap.

## Metode

Awal bulan dihitung dengan kriteria MABIMS (tinggi hilal ≥ 3°, elongasi ≥ 6,4°, geosentris) saat Matahari terbenam setelah ijtimak, untuk pengamat di Banda Aceh. Posisi Bulan dan Matahari memakai algoritma Jean Meeus (`public/astro.js`).

Hasil hisab 1300–1630 H disimpan ringkas di `public/table.js` (dibuat oleh `node tools/build-table.js`). Hasilnya sama dengan Kalender Hijriah Indonesia di [SIHAT Kemenag](https://sihat.kemenag.go.id/kalender-hijriah) untuk 3948 dari 3972 bulan (99,4%); selisihnya berupa kasus batas, satu hari.

Tanggal yang sudah ditetapkan pemerintah (Kalender Hijriah Indonesia 1447–1448 H dan sidang isbat Ramadan/Syawal sejak 1436 H) ada di `public/data.js` (`resmi`) dan mengalahkan hasil hisab. Tambahkan hasil sidang isbat baru di sana.

Struktur: `public/astro.js` (astronomi), `public/table.js` (tabel hisab), `public/data.js` (nama, hari besar, tanggal resmi), `public/hijri.js` (konversi), `public/app.js` (tampilan).

## Tes

```
node tests/hijri.test.js
```

## Deploy

Di-deploy sebagai Cloudflare Worker (static assets) dengan domain `hijriah.agung.my.id`:

```
npx wrangler deploy
```
