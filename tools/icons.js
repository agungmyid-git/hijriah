// Render ikon PNG dan gambar pratinjau (og) dari SVG memakai Chrome/Edge headless.
// Jalankan: node tools/icons.js   (atur CHROME=path jika Chrome tidak di lokasi bawaan)
const fs = require("fs"), path = require("path"), os = require("os");
const { execFileSync } = require("child_process");
const CHROME = process.env.CHROME || ["C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/chromium", "/usr/bin/google-chrome"].find((p) => fs.existsSync(p));
const dir = path.join(__dirname, "..", "public");
const svg = fs.readFileSync(path.join(dir, "icons/favicon.svg"), "utf8");
const mask = fs.readFileSync(path.join(dir, "icons/maskable.svg"), "utf8");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "icons-"));
const sized = (s, n) => s.replace("<svg ", `<svg width="${n}" height="${n}" style="display:block" `);
function shot(html, w, h, out) {
  const f = path.join(tmp, "p.html");
  fs.writeFileSync(f, `<!DOCTYPE html><html><body style="margin:0;overflow:hidden">${html}</body></html>`);
  execFileSync(CHROME, ["--headless", "--disable-gpu", "--hide-scrollbars", "--default-background-color=00000000",
    `--window-size=${w},${h}`, `--screenshot=${path.join(dir, out)}`, "file:///" + f.replace(/\\/g, "/")], { stdio: "ignore" });
}
shot(sized(svg, 192), 192, 192, "icons/icon-192.png");
shot(sized(svg, 512), 512, 512, "icons/icon-512.png");
shot(sized(mask, 512), 512, 512, "icons/maskable-512.png");
shot(sized(mask, 180), 180, 180, "icons/apple-touch-icon.png");
shot(`<div style="width:1200px;height:630px;display:flex;align-items:center;gap:56px;padding:0 90px;box-sizing:border-box;font-family:Segoe UI,system-ui,sans-serif;color:#fff;background:radial-gradient(circle at 85% 0%,rgba(231,183,90,.4),transparent 45%),linear-gradient(135deg,#0b4f4a,#0f766e 55%,#1f8f6f)">
  ${sized(svg, 220)}<div><div style="font-size:76px;font-weight:800;letter-spacing:-2px">Kalender Hijriah</div>
  <div style="font-size:34px;opacity:.92;margin-top:10px">Tanggal hari ini · hari besar Islam<br>konversi tanggal · hisab MABIMS</div>
  <div style="font-size:28px;color:#f6d68f;margin-top:22px;font-weight:700">hijriah.agung.my.id</div></div></div>`, 1200, 630, "og-image.png");
fs.rmSync(tmp, { recursive: true, force: true });
console.log("ikon selesai");
