// Dibuat otomatis oleh tools/build-table.js. Jangan diubah manual.
// Awal bulan hasil hisab MABIMS 1300–1630 H. Bit 1 = bulan 30 hari, 0 = 29 hari.
(function (root) {
  const TABLE = {
    firstYear: 1300,
    months: 3972,
    start: "1882-11-13",
    lengths: "52b6937497a4b6a5ad2b6656b2ad94db25d92ba95d4ada55b2ab6556c9764b72575276956cab5555aa5d52da95d4aea56b26d555aaab54b6a5752b693749b54d6aa6d4b5a55d49da2dd25e52ea96d4ada95b52ba95b49ba4baa5b52d6956b2ad94dd26d92ec55d4ada56b2ada55b49ba4bb25b92ba95b4ab5556a9ad52ea96d4aea574a75555aa9d54daa5b52ba95d4aba4daa6b5536a56d2aea2ed16e92ea96d4b5aa5b52da95d49da4dd25d52d695754b5a56ca6e92ec56e2aea56b2ad955b45da4dd25d52da95d4ad6556aab58b74575476a574ab6556aaad54db15b8aba95d4ada55b2ab5556a9752b695751768b72a75535aa5d52da95d2ae92ed26d52daa6b52b6a56d1b64b729752b695754b5a55d45da2dd15e52ea96d4ada55b4ab64bb457a2baa5b52b6556aaad94ea96d8adc55d2aea56d2ad555aa9b54ba9574aba4bb46b5536a9ad4aea8ed26e92f4975535aa6d52da95b52ba8bb25b94da95b4ab5a56d2aea2ed16e4aea96d4b5a55d4ada55b25da2bc95d4ad69572ab5956ca6d4aec56d2ae956d2ad555aa6d92da95d4aba55d29d5556a9b54b6a5752769374a75536a9ad52da95b4ada55d26d92daa6b5336a5ad2ae92f49764b725754b5a55d4ada55d26e92dc95d4aea56b4ab555ac9b64b725752b69572ab5956aa6d92dc95d4aea56d2ad955aaab54b6a5752b"
  };
  if (typeof module !== "undefined" && module.exports) module.exports = TABLE; else root.HIJRI_TABLE = TABLE;
})(typeof self !== "undefined" ? self : this);
