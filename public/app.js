(()=>{
const paths={
home:'M3 11 12 3 21 11V21H15V14H9V21H3Z',
cal:'M4 5H20V21H4ZM4 10H20M8 3V7M16 3V7M8 14H9M12 14H13M16 14H17M8 17H9M12 17H13',
fal:'M20 14A9 9 0 1 1 10 3A8 8 0 0 0 20 14ZM18 2V8M15 5H21',
sim:'M19 12A7 7 0 1 1 5 12A7 7 0 1 1 19 12ZM2 18C-2 12 20 2 22 6S4 22 2 18Z',
more:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
conv:'M3 7H21L16 2M21 17H3L8 22',
sel:'M12 2A8 8 0 0 0 4 10Q4 15 12 22Q20 15 20 10A8 8 0 0 0 12 2ZM15 10A3 3 0 1 1 9 10A3 3 0 0 1 15 10',
star:'M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8Z',
learn:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
dawn:'M2 17H22M5 21H19M6 16A6 6 0 0 1 18 16M12 7V2M9 5L12 2L15 5M2 9L4 11M22 9L20 11',
sun:'M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4',
dusk:'M2 17H22M5 21H19M6 16A6 6 0 0 1 18 16M12 7V2M9 4L12 7L15 4M2 9L4 11M22 9L20 11',
morning:'M1 17H23M6 17A6 6 0 0 1 18 17M12 7V4M3 9L5 11M21 9L19 11M5 21H19',
info:'M22 12A10 10 0 1 1 2 12A10 10 0 0 1 22 12M12 11V17M12 7V7.5'}
const sym=k=>'<svg class="ico1" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>'
const one=q=>document.querySelector(q),inject=(q,k)=>one(q).insertAdjacentHTML('afterbegin',sym(k))
const darkPref=matchMedia('(prefers-color-scheme:dark)')
if(!document.documentElement.dataset.theme)document.documentElement.dataset.theme=darkPref.matches?'dark':'light'

one('.home').insertAdjacentHTML('afterend','<nav class="menus" aria-label="Navigasi utama"></nav>')
one('.hero').insertAdjacentHTML('afterbegin','<div aria-hidden="true" class="mist"></div><div class="sparks" aria-hidden="true">'+Array.from({length:54},(_,i)=>'<i style="top:'+((i*37)%53)+'%;left:'+((i*19)%100)+'%;animation-delay:-'+i%7+'s"></i>').join('')+'</div><div class="aura" aria-hidden="true"></div>')
const navLabels={home:'Beranda',cal:'Kalender',fal:'Falak',sim:'Simulasi 3D',more:'Lainnya',conv:'Konversi tanggal',sel:'Tanggal terpilih',his:'Data hisab awal bulan',star:'Hari besar Islam',info:'Tentang perhitungan',learn:'Panduan ilmu falak'}
const targets={home:'.hero',cal:'.cal',fal:'.falak',conv:'[aria-labelledby="convTitle"]',sel:'[aria-labelledby="selTitle"]',his:'[aria-labelledby="hisabTitle"]',star:'.events',info:'.about',learn:'#learn'}
const navHtml=keys=>keys.map(k=>'<button type="button" data-jump="'+k+'">'+sym(k=='his'?'fal':k)+navLabels[k]+'</button>').join('')
let mainNav=navHtml(['home','cal','fal','sim','more'])
one('.menus').innerHTML=mainNav
document.body.insertAdjacentHTML('beforeend','<nav class="quick" aria-label="Navigasi ponsel">'+mainNav+'</nav><dialog id="moreBox" aria-labelledby="extras"><div class="falrow"><h2 id="extras">Lainnya</h2><button id="dismiss" aria-label="Tutup">×</button></div><div class="tools">'+navHtml(['sel','conv','his','star','learn','info'])+'</div></dialog>')
one('#dismiss').onclick=()=>one('#moreBox').close()
for(let b of document.querySelectorAll('[data-jump]'))b.onclick=()=>{
 let k=b.dataset.jump
 if(k==='more')return one('#moreBox').showModal()
 one('#moreBox').close()
 if(k==='sim')return one('#sim3d').click()
 if(k==='home')return scrollTo(0,0)
 if(k==='learn')one('#learn').open=true
 one(targets[k]).scrollIntoView({block:'start'})
}
function setNav(){
 let k='home'
 if(scrollY>90)for(let id of ['fal','cal','sel','star'])if(one(targets[id]).getBoundingClientRect().top<innerHeight*.46)k=['sel','star'].includes(id)?'more':id
 document.querySelectorAll('nav [data-jump]').forEach(b=>{b.classList.toggle('on',b.dataset.jump==k);if(b.dataset.jump==k)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current')})
}
addEventListener('scroll',setNav,{passive:true});setNav()
for(let [s,k] of Object.entries({'.falhead h2':'fal','#selTitle':'sel','#convTitle':'conv','#hisabTitle':'sim','.about h2':'info','#learn summary':'learn'}))inject(s,k)
document.addEventListener("DOMContentLoaded",()=>{;[...one('#times').children].forEach((b,i)=>b.insertAdjacentHTML('afterbegin',sym(['dawn','morning','sun','dusk','fal'][i])))})
function evIcons(){if(!one('#evTitle svg'))inject('#evTitle','star');document.querySelectorAll('.ev-name').forEach(b=>{if(!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',sym(b.closest('.mk-sunah')?'fal':'star'))})}
new MutationObserver(evIcons).observe(one('#evList'),{childList:true});evIcons()
one('.foot').insertAdjacentHTML('afterbegin','<div class="related"><a href="https://hijriah.agung.my.id/">Kalender Hijriah</a><a href="https://zakat.agung.my.id/">Kalkulator Zakat</a><a href="https://pajak.agung.my.id/">Kalkulator Pajak</a></div>')
let moonImg=new Image(),texData,moonState
function showMoon(angle,lit){
 moonState=[angle,lit];if(!texData)return
 const canvas=document.createElement('canvas');canvas.width=canvas.height=200
 let ctx=canvas.getContext('2d'),img=ctx.createImageData(200,200),a=img.data,L=2*lit-1,T=Math.sqrt(Math.max(0,1-L*L))*(angle<180?1:-1)
 for(let i=0;i<40000;i++){let x=(i%1000%200-99.5)/100,y=(Math.floor(i/200)-99.5)/100,z=1-x*x-y*y;if(z<0)continue;z=Math.sqrt(z)
 let j=4*(Math.floor(512+Math.atan2(x,z)*512/Math.PI)+1024*Math.floor(256+Math.asin(y)*512/Math.PI)),f=.13+1.26*Math.max(0,z*L+x*T)**.35
 for(let d=0;d<3;d++)a[i*4+d]=texData[j+d]*f*[1.06,1.02,.94][d]+[4,9,20][d]
 a[4*i+3]=Math.min(255,z*z*16000)}
 ctx.putImageData(img,0,0);one('#luna').replaceChildren(canvas)
 let c=canvas.cloneNode();c.getContext('2d').drawImage(canvas,0,0);one('#nightDisk').replaceChildren(c)
}
moonImg.onload=()=>{let c=document.createElement('canvas');c.width=1024;c.height=512;let ctx=c.getContext('2d');ctx.drawImage(moonImg,0,0);texData=ctx.getImageData(0,0,1024,512).data;if(moonState)showMoon(...moonState)}
moonImg.src='orbit-moon_1024.jpg'
;one('.lab').append(one('#sim3d'))
;


;// Tampilan Kalender Hijriah.
(function () {
  "use strict";
  const H = window.Hijri, D = H.DATA;
  const $ = (id) => document.getElementById(id);
  const AR = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  const arab = (n) => String(n).replace(/\d/g, (c) => AR[c]);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const greg = (day) => { const t = new Date(day * 864e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; };
  const fmtM = (day) => { const g = greg(day); return `${g.d} ${D.bulanM[g.m - 1]} ${g.y}`; };
  const fmtH = (h) => `${h.d} ${D.bulanH[h.m - 1]} ${h.y} H`;
  const hariLengkap = (day) => `${D.hari[H.weekday(day)]} ${D.pasaran[H.pasaran(day)]}`;
  const wib = (date) => new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" }).format(date).replace(":", ".");
  const deg = (x) => x.toFixed(2).replace(".", ",") + "°";

  let today = H.todayDay(Intl.DateTimeFormat().resolvedOptions().timeZone);
  const state = { mode: "h", y: 0, m: 0, sel: today, evYear: 0 };

  // Penanda per tanggal Hijriah.
  function marks(h) {
    const out = H.holidaysOf(h.m).filter((x) => x.hari === h.d);
    if (h.d >= 13 && h.d <= 15 && !(h.m === 12 && h.d === 13) && !(h.m === 9)) out.push({ nama: "Puasa Ayyamul Bidh", jenis: "sunah", kecil: true });
    return out;
  }
  const mainMark = (ms) => ms.find((x) => x.jenis === "besar") || ms.find((x) => x.jenis === "haram") || ms.find((x) => !x.kecil) || ms[0];

  // ---------- Hari ini ----------
  function renderToday(today) {
    const h = H.fromDay(today);
    if (!h) { $("today").textContent = ""; return; }
    const next = upcoming(today, 1)[0];
    let nx = "";
    if (next) {
      const diff = next.day - today;
      nx = `<p class="next"><span>${esc(next.nama)}</span> ${diff === 0 ? "hari ini" : diff === 1 ? "besok" : diff + " hari lagi"} · ${fmtM(next.day)}</p>`;
    }
    $("today").innerHTML = `
      <p class="today-label">Hari ini</p>
      <p class="today-ar" lang="ar" dir="rtl">${arab(h.d)} ${D.bulanAr[h.m - 1]} ${arab(h.y)}</p>
      <p class="today-h">${fmtH(h)}</p>
      <p class="today-m">${hariLengkap(today)}, ${fmtM(today)}</p>${nx}`;
  }
  function upcoming(from, n) {
    const h = H.fromDay(from); if (!h) return [];
    const list = [...H.holidaysInYear(h.y), ...H.holidaysInYear(h.y + 1)]
      .filter((x) => x.jenis === "besar" && x.day >= from).sort((a, b) => a.day - b.day);
    return list.slice(0, n);
  }

  // ---------- Kalender ----------
  function cells() {
    if (state.mode === "h") {
      const start = H.monthStart(state.y, state.m), len = H.monthLength(state.y, state.m);
      return start === null ? null : { start, len };
    }
    const start = H.dayOf(state.y, state.m, 1), len = new Date(Date.UTC(state.y, state.m, 0)).getUTCDate();
    return { start, len };
  }

  function renderCal() {
    const c = cells();
    const grid = $("grid");
    let html = D.hari.map((d, i) => `<div class="dow${i === 5 ? " fri" : ""}" role="columnheader">${d.slice(0, 3)}</div>`).join("");
    if (!c) { grid.innerHTML = html + `<p class="empty">Di luar jangkauan kalender (${H.FIRST}–${H.LAST} H).</p>`; return; }
    const lead = H.weekday(c.start);
    for (let i = 0; i < lead; i++) html += `<div class="cell pad" aria-hidden="true"></div>`;
    for (let i = 0; i < c.len; i++) {
      const day = c.start + i, g = greg(day), h = H.fromDay(day);
      const ms = h ? marks(h) : [], mk = mainMark(ms);
      const cls = ["cell"];
      if (H.weekday(day) === 5) cls.push("fri");
      if (day === today) cls.push("today");
      if (day === state.sel) cls.push("sel");
      if (mk) cls.push("mk-" + mk.jenis + (mk.kecil ? " mk-kecil" : ""));
      let main, sub, corner;
      if (state.mode === "h") {
        main = `<span class="big" lang="ar">${arab(h.d)}</span>`;
        corner = `<span class="corner">${h.d}</span>`;
        sub = `<span class="sub">${g.d}${g.d === 1 || i === 0 ? " " + D.bulanMPendek[g.m - 1] : ""}</span>`;
      } else {
        main = `<span class="big">${g.d}</span>`;
        corner = h ? `<span class="corner" lang="ar">${arab(h.d)}</span>` : "";
        sub = h ? `<span class="sub">${h.d}${h.d === 1 || i === 0 ? " " + D.bulanH[h.m - 1].slice(0, 3) : ""}</span>` : "";
      }
      const label = `${h ? fmtH(h) + ", " : ""}${D.hari[H.weekday(day)]}, ${fmtM(day)}${ms.length ? ", " + ms.map((x) => x.nama).join(", ") : ""}${day === today ? ", hari ini" : ""}`;
      const tag = mk && !mk.kecil ? `<span class="ev">${esc(mk.nama)}</span>` : "";
      html += `<button type="button" class="${cls.join(" ")}" data-day="${day}" role="gridcell" aria-label="${esc(label)}">${corner}${main}${sub}${tag}</button>`;
    }
    grid.innerHTML = html;

    // Judul & catatan
    if (state.mode === "h") {
      $("calTitle").textContent = `${D.bulanH[state.m - 1]} ${state.y} H`;
      $("calSub").textContent = `${fmtM(c.start)} – ${fmtM(c.start + c.len - 1)} · ${c.len} hari`;
      $("calNote").innerHTML = H.isOfficial(state.y, state.m)
        ? `<span class="tag resmi">resmi</span> Awal ${D.bulanH[state.m - 1]} ${state.y} H mengikuti ketetapan Kementerian Agama.`
        : `<span class="tag">hisab</span> Awal ${D.bulanH[state.m - 1]} ${state.y} H hasil hisab kriteria MABIMS; keputusan resmi dapat berbeda.`;
    } else {
      const a = H.fromDay(c.start), b = H.fromDay(c.start + c.len - 1);
      $("calTitle").textContent = `${D.bulanM[state.m - 1]} ${state.y}`;
      $("calSub").textContent = a && b ? `${fmtH(a)} – ${fmtH(b)}` : "";
      $("calNote").textContent = "";
    }
    // Kontrol
    const names = state.mode === "h" ? D.bulanH : D.bulanM;
    $("selMonth").innerHTML = names.map((n, i) => `<option value="${i + 1}"${i + 1 === state.m ? " selected" : ""}>${n}</option>`).join("");
    $("selYear").value = state.y;
    $("selYear").setAttribute("aria-label", state.mode === "h" ? "Tahun Hijriah" : "Tahun Masehi");
    $("modeH").setAttribute("aria-selected", state.mode === "h");
    $("modeM").setAttribute("aria-selected", state.mode === "m");
    renderHisab();
  }

  function setMonth(y, m, push = true) {
    while (m < 1) { m += 12; y--; }
    while (m > 12) { m -= 12; y++; }
    if (state.mode === "h") { y = Math.min(Math.max(y, H.FIRST), H.LAST); }
    else { const lo = greg(H.monthStart(H.FIRST, 1)).y, hi = greg(H.monthStart(H.LAST, 12)).y; y = Math.min(Math.max(y, lo), hi); }
    state.y = y; state.m = m;
    renderCal();
    if (push) history.replaceState(null, "", `#${state.mode}-${y}-${m}`);
  }
  function showDay(day, mode = state.mode) {
    state.mode = mode;
    if (mode === "h") { const h = H.fromDay(day); if (h) setMonth(h.y, h.m); }
    else { const g = greg(day); setMonth(g.y, g.m); }
  }

  // ---------- Tanggal terpilih ----------
  function renderSelected() {paintSky();
    const day = state.sel, h = H.fromDay(day);
    if (!h) { $("selected").innerHTML = `<p class="muted">Di luar jangkauan.</p>`; return; }
    const ms = marks(h), diff = day - today;
    const rel = diff === 0 ? "Hari ini" : diff > 0 ? `${diff} hari lagi` : `${-diff} hari yang lalu`;
    $("selected").innerHTML = `
      <p class="sel-ar" lang="ar" dir="rtl">${arab(h.d)} ${D.bulanAr[h.m - 1]} ${arab(h.y)}</p>
      <p class="sel-h">${fmtH(h)} ${h.resmi ? '<span class="tag resmi">resmi</span>' : '<span class="tag">hisab</span>'}</p>
      <p class="sel-m">${hariLengkap(day)}, ${fmtM(day)}</p>
      <p class="muted">${rel}</p>
      ${ms.length ? `<ul class="sel-ev">${ms.map((x) => `<li class="mk-${x.jenis}">${esc(x.nama)}${x.isbat ? ' <small>(ditetapkan sidang isbat)</small>' : ""}</li>`).join("")}</ul>` : ""}`;
  }

  // ---------- Data hisab ----------
  function renderHisab() {
    let y = state.y, m = state.m;
    if (state.mode === "m") { const h = H.fromDay(H.dayOf(state.y, state.m, 15)); if (!h) { $("hisab").innerHTML = ""; return; } y = h.y; m = h.m; }
    const i = H.hisabInfo(y, m);
    if (!i) { $("hisab").innerHTML = `<p class="muted">Tidak tersedia.</p>`; return; }
    const ok = i.memenuhi;
    const posisi = i.tinggi === null
      ? `<p class="small">Ijtimak terjadi setelah Matahari terbenam di ${i.lokasi}, jadi hilal belum ada di atas ufuk petang itu.</p>`
      : `<dl class="kv">
          <dt>Terbenam Matahari (${i.lokasi})</dt><dd>${wib(i.terbenam)} WIB</dd>
          <dt>Tinggi hilal</dt><dd class="${i.tinggi >= 3 ? "ok" : "no"}">${deg(i.tinggi)} <small>(min. 3°)</small></dd>
          <dt>Elongasi</dt><dd class="${i.elongasi >= 6.4 ? "ok" : "no"}">${deg(i.elongasi)} <small>(min. 6,4°)</small></dd>
        </dl>`;
    const verdict = ok
      ? `Hilal memenuhi kriteria MABIMS pada ${fmtM(i.hariIjtimak)} petang, sehingga 1 ${D.bulanH[m - 1]} jatuh keesokan harinya.`
      : `Hilal belum memenuhi kriteria pada ${fmtM(i.hariIjtimak)} petang, sehingga 1 ${D.bulanH[m - 1]} jatuh lusa (${fmtM(i.awalHisab)}).`;
    $("hisab").innerHTML = `
      <p class="hisab-for">${D.bulanH[m - 1]} ${y} H</p>
      <dl class="kv">
        <dt>Ijtimak</dt><dd>${D.hari[H.weekday(i.hariIjtimak)]}, ${fmtM(i.hariIjtimak)}, ${wib(i.ijtimak)} WIB</dd>
      </dl>
      ${posisi}
      <p class="verdict ${ok ? "ok" : "no"}">${verdict}</p>
      <p class="muted small">1 ${D.bulanH[m - 1]} menurut hisab: ${fmtM(i.awalHisab)}.${i.resmi ? ` Ketetapan resmi: <b>${fmtM(i.awal)}</b>.` : ""}</p>`;
  }

  // ---------- Konversi ----------
  let convDir = "m";
  function renderConv() {
    $("convM").setAttribute("aria-selected", convDir === "m");
    $("convH").setAttribute("aria-selected", convDir === "h");
    $("convInM").hidden = convDir !== "m";
    $("convInH").hidden = convDir !== "h";
    const out = $("convOut");
    let day = null, err = "";
    if (convDir === "m") {
      const v = $("inDate").value;
      if (v) { day = H.isoDay(v); if (day === null || !H.fromDay(day)) { err = "Tanggal di luar jangkauan (13 November 1882 – Januari 2204)."; day = null; } }
    } else {
      const d = +$("inHd").value, m = +$("inHm").value, y = +$("inHy").value;
      if (d && m && y) {
        day = H.toDay(y, m, d);
        if (day === null) {
          const len = H.monthLength(y, m);
          err = len === null ? `Tahun di luar jangkauan (${H.FIRST}–${H.LAST} H).` : `${D.bulanH[m - 1]} ${y} H hanya ${len} hari.`;
        }
      }
    }
    if (err) { out.innerHTML = `<p class="err">${err}</p>`; return; }
    if (day === null) { out.innerHTML = `<p class="muted">—</p>`; return; }
    const h = H.fromDay(day);
    out.innerHTML = convDir === "m"
      ? `<p class="res-main">${fmtH(h)}</p><p class="res-ar" lang="ar" dir="rtl">${arab(h.d)} ${D.bulanAr[h.m - 1]} ${arab(h.y)}</p><p class="muted">${hariLengkap(day)} ${h.resmi ? "· resmi" : "· hisab"}</p><button type="button" class="link" data-go="${day}">Lihat di kalender</button>`
      : `<p class="res-main">${fmtM(day)}</p><p class="muted">${hariLengkap(day)} ${h.resmi ? "· resmi" : "· hisab"}</p><button type="button" class="link" data-go="${day}">Lihat di kalender</button>`;
  }

  // ---------- Hari besar setahun ----------
  function renderEvents() {
    const y = state.evYear, list = H.holidaysInYear(y).filter((x) => x.nama !== "Hari Tasyrik" || x.hari === 11);
    $("evTitle").textContent = `Hari besar Islam ${y} H`;
    $("evList").innerHTML = list.map((x) => {
      const diff = x.day - today;
      const rel = diff === 0 ? "hari ini" : diff > 0 ? `${diff} hari lagi` : "sudah lewat";
      const nama = x.nama === "Hari Tasyrik" ? "Hari Tasyrik (11–13 Zulhijah)" : x.nama;
      return `<li class="mk-${x.jenis}${diff < 0 ? " past" : ""}">
        <button type="button" data-go="${x.day}" data-mode="h">
          <span class="ev-name">${esc(nama)}${x.isbat ? ' <small>sidang isbat</small>' : ""}</span>
          <span class="ev-h">${x.hari} ${D.bulanH[x.bulan - 1]}</span>
          <span class="ev-m">${D.hari[H.weekday(x.day)]}, ${fmtM(x.day)}</span>
          <span class="ev-rel">${rel}${x.resmi ? ' <span class="tag resmi">resmi</span>' : ""}</span>
        </button></li>`;
    }).join("");
    $("evPrev").disabled = y <= H.FIRST; $("evNext").disabled = y >= H.LAST;
  }
  function downloadIcs() {
    const y = state.evYear, list = H.holidaysInYear(y);
    const ymd = (day) => H.toIso(day).replace(/-/g, "");
    const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//hijriah.agung.my.id//Kalender Hijriah//ID", "CALSCALE:GREGORIAN", `X-WR-CALNAME:Hari Besar Islam ${y} H`];
    for (const x of list) {
      lines.push("BEGIN:VEVENT", `UID:${y}-${x.bulan}-${x.hari}@hijriah.agung.my.id`, `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${ymd(x.day)}`, `DTEND;VALUE=DATE:${ymd(x.day + 1)}`,
        `SUMMARY:${x.nama} (${x.hari} ${D.bulanH[x.bulan - 1]} ${y} H)`,
        `DESCRIPTION:${x.resmi ? "Ketetapan Kemenag" : "Hisab MABIMS"}${x.isbat ? ". Tanggal pasti ditetapkan sidang isbat" : ""}.`,
        "TRANSP:TRANSPARENT", "END:VEVENT");
    }
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/calendar" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `hari-besar-islam-${y}H.ics`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---------- Peristiwa ----------
  function go(day, mode) { state.sel = day; showDay(day, mode); renderSelected(); $("grid").scrollIntoView({ behavior: "smooth", block: "nearest" }); }
  $("prev").onclick = () => setMonth(state.y, state.m - 1);
  $("next").onclick = () => setMonth(state.y, state.m + 1);
  $("goToday").onclick = () => { state.sel = today; showDay(today); renderSelected(); };
  $("modeH").onclick = () => { if (state.mode !== "h") { const mid = cells() ? cells().start + 14 : today; state.mode = "h"; showDay(mid, "h"); } };
  $("modeM").onclick = () => { if (state.mode !== "m") { const mid = cells() ? cells().start + 14 : today; state.mode = "m"; showDay(mid, "m"); } };
  $("selMonth").onchange = (e) => setMonth(state.y, +e.target.value);
  $("selYear").onchange = (e) => { const v = parseInt(e.target.value, 10); if (v) setMonth(v, state.m); };
  $("grid").onclick = (e) => {
    const b = e.target.closest("[data-day]"); if (!b) return;
    state.sel = +b.dataset.day; renderCal(); renderSelected();
  };
  $("grid").onkeydown = (e) => {
    const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (!(e.key in steps)) return;
    e.preventDefault();
    const nd = state.sel + steps[e.key], c = cells();
    state.sel = nd;
    if (!c || nd < c.start || nd >= c.start + c.len) showDay(nd); else renderCal();
    renderSelected();
    const b = $("grid").querySelector(`[data-day="${nd}"]`); if (b) b.focus();
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]"); if (!b) return;
    go(+b.dataset.go, b.dataset.mode || state.mode);
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, select, textarea") || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "PageUp") { e.preventDefault(); setMonth(state.y, state.m - 1); }
    if (e.key === "PageDown") { e.preventDefault(); setMonth(state.y, state.m + 1); }
  });
  $("convM").onclick = () => { convDir = "m"; renderConv(); };
  $("convH").onclick = () => { convDir = "h"; renderConv(); };
  ["inDate", "inHd", "inHm", "inHy"].forEach((id) => $(id).addEventListener("input", renderConv));
  $("convForm").onsubmit = (e) => e.preventDefault();
  $("evPrev").onclick = () => { state.evYear--; renderEvents(); };
  $("evNext").onclick = () => { state.evYear++; renderEvents(); };
  $("ics").onclick = downloadIcs;

  // Tema
  const themeBtn = $("theme");
  const isDark = () => document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  const syncTheme = () => { themeBtn.textContent = isDark() ? "☀" : "☾"; };
  themeBtn.onclick = () => { const t = isDark() ? "light" : "dark"; document.documentElement.dataset.theme = t; try { localStorage.setItem("theme", t); } catch (e) {} syncTheme(); };
  syncTheme();

  // PWA
  let deferred = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; $("install").hidden = false; });
  $("install").onclick = async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $("install").hidden = true; };
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("/sw.js");

const stages=['Fajar','Pagi','Siang','Sore','Malam'], hours=[5,8,12,17,20];
let manual=null, follow=true;
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
const pad=n=>String(n).padStart(2,'0');
const skytime=n=>n<4?4:n<6?0:n<11?1:n<15?2:n<18?3:4;
const faces=['Bulan baru','Sabit muda','Kuartal pertama','Cembung membesar','Purnama','Cembung mengecil','Kuartal terakhir','Sabit tua'];
function disk(angle,lit,id){
 const side=angle<180?1:-1, k=1-2*lit;
 let d='M50 3';
 for(let i=0;i<=180;i++){const t=i*Math.PI/180;d+='L'+(50+47*side*Math.sin(t)).toFixed(2)+' '+(50-47*Math.cos(t)).toFixed(2)}
 for(let i=180;i>=0;i--){const t=i*Math.PI/180;d+='L'+(50+47*side*k*Math.sin(t)).toFixed(2)+' '+(50-47*Math.cos(t)).toFixed(2)}
 return '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="'+id+'" cx=".4" cy=".35" r=".68"><stop stop-color="#fffef1"/><stop offset=".78" stop-color="#ffe8ae"/><stop offset="1" stop-color="#e8b568"/></radialGradient></defs><circle cx="50" cy="50" r="47" fill="#242043" stroke="#ffffff44"/><path d="'+d+'Z" fill="url(#'+id+')"/><g fill="#705744" opacity=".14"><circle cx="38" cy="29" r="10"/><circle cx="46" cy="40" r="7"/><circle cx="68" cy="38" r="12"/><circle cx="64" cy="52" r="6"/><circle cx="27" cy="60" r="12"/><circle cx="45" cy="73" r="4"/><circle cx="63" cy="76" r="6"/></g></svg>'
}
$('times').innerHTML=stages.map((s,i)=>'<button type="button" data-t="'+i+'">'+s+'<small>'+pad(hours[i])+'.00</small></button>').join('');
$('times').onclick=e=>{let b=e.target.closest('button');if(b){manual=+b.dataset.t;paintSky()}};
$('cycle').oninput=e=>{let h=H.fromDay(state.sel);if(!h)return;state.sel=H.toDay(h.y,h.m,+e.target.value);showDay(state.sel);renderSelected()};
$('autoSky').onclick=()=>{manual=null;$('goToday').click()};
function paintSky(){
 const now=new Date(), day=state.sel, h=H.fromDay(day);if(!h)return;
 const simLink=$('sim3d');if(simLink)simLink.href='/simulasi-3d?date='+H.toIso(day);
 const hour=manual===null?now.getHours():hours[manual],min=manual===null?now.getMinutes():0,idx=skytime(hour);
 follow=day===today;
 const sim=manual!==null||!follow;
 const date=new Date(day*864e5);
 const dt=new Date(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate(),hour,min);
 const jd=dt.getTime()/864e5+2440587.5,jde=jd+Astro.deltaT(dt.getFullYear())/86400;
 const m=Astro.moon(jde),s=Astro.sun(jde),angle=(m.lon-s.lon+360)%360;
 const rad=Math.PI/180,cosE=Math.cos(m.lat*rad)*Math.cos(angle*rad);
 const lit=(1+(m.dist-s.dist*cosE)/Math.sqrt(m.dist**2+s.dist**2-2*m.dist*s.dist*cosE))/2;
 const index=angle<6||angle>354?0:Math.abs(angle-180)<6?4:Math.abs(angle-90)<6?2:Math.abs(angle-270)<6?6:angle<90?1:angle<180?3:angle<270?5:7;
 document.body.dataset.sky=idx;
 document.querySelectorAll('.scene').forEach((a,i)=>a.style.opacity=i===idx?1:0);
 [...$('times').children].forEach((b,i)=>b.setAttribute('aria-pressed',idx===i));
 $('timeTitle').textContent=stages[idx]+' · '+pad(hour)+'.'+pad(min);
 $('clockLabel').textContent=sim?'Simulasi':'Jam perangkat';
 $('autoSky').disabled=!sim;
 $('autoSky').textContent=sim?'Kembali ke sekarang':'● Otomatis';
 $('luna').innerHTML=disk(angle,lit,'phaseGlow');
 $('nightDisk').innerHTML=disk(angle,lit,'skyGlow');showMoon(angle,lit);
 $('phaseName').textContent=faces[index];
 const pct=(lit*100).toLocaleString('id-ID',{maximumFractionDigits:1})+'%';
 $('light').textContent=pct+' terang';
 $('cycle').max=H.monthLength(h.y,h.m);$('cycle').value=h.d;
 $('lastDay').textContent=$('cycle').max;$('hLabel').textContent=fmtH(h);
 $('cycle').setAttribute('aria-valuetext',fmtH(h));
 $('insight').textContent='Pada '+fmtH(h)+' pukul '+pad(hour)+'.'+pad(min)+' waktu perangkat, sekitar '+pct+' cakram Bulan tampak terang dari Bumi. Jarak pusat Bumi ke pusat Bulan sekitar '+Math.round(m.dist).toLocaleString('id-ID')+' km.';
 const info=H.hisabInfo(h.y,h.m);
 $('hilalExample').textContent=info?.tinggi!=null?'Contoh untuk awal '+D.bulanH[h.m-1]+' '+h.y+' H di Banda Aceh. Tinggi Bulan '+deg(info.tinggi)+' dan elongasi '+deg(info.elongasi)+' saat Matahari terbenam pada '+fmtM(info.hariIjtimak)+'.':'';
 renderToday(day);
 document.querySelector('.today-label').textContent=(!follow?'Tanggal pilihan':'Hari ini')+'  ·  '+stages[idx]+(sim?'  ·  Simulasi':'');
}
const tick=()=>{const t=H.todayDay(zone);if(t!==today){today=t;if(follow){state.sel=t;showDay(t)}renderCal();renderEvents();renderSelected()}else paintSky()};
setInterval(tick,30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});

// ---------- Mulai ----------
  function fromHash() {
    const m = /^#([hm])-(\d{3,4})-(\d{1,2})$/.exec(location.hash);
    if (m) { state.mode = m[1]; setMonth(+m[2], +m[3], false); return true; }
    return false;
  }
  window.addEventListener("hashchange", fromHash);
  const th = H.fromDay(today);
  state.evYear = th ? th.y : 1448;
  $("inHm").innerHTML = D.bulanH.map((n, i) => `<option value="${i + 1}">${n}</option>`).join("");
  if (th) { $("inHd").value = th.d; $("inHm").value = th.m; $("inHy").value = th.y; }
  $("inDate").value = H.toIso(today);
  const dateParam=new URLSearchParams(location.search).get('date');
  const returned=dateParam && H.isoDay(dateParam);
  if(Number.isInteger(returned)&&H.fromDay(returned)&&!location.hash){
    state.sel=returned; history.replaceState(null,'',location.pathname);showDay(returned,"h");
  }else if (!fromHash()) showDay(today, "h");
  renderSelected();
  renderConv();
  renderEvents();
})();

})();