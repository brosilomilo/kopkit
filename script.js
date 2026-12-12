/* ================= PENGATURAN — edit bagian ini ================= */
const CFG = JSON.parse(JSON.stringify(DEFAULT_SETTINGS)); // nilai awal ada di data.js; admin > Pengaturan menggantikannya
const STORIES = [ // cerita di balik Kopkit — ubah sesuai cerita asli tim
  ["Di balik bar","Satu cangkir, dikerjakan sungguh-sungguh","Di balik meja bar, barista kami meracik pesanan satu per satu, dari menarik espresso sampai gelasnya sampai di tanganmu.","story-bar"],
  ["Tim Kita","Kenalan dengan pilihan barista","Barista kami juga punya favorit. Lewat Barista Kita Picks, mereka berbagi minuman andalan untuk kamu coba.","story-tim"],
  ["Bareng-bareng","Merayakan momen bersama","Potong pita, foto bareng, dan antar pesanan. Setiap momen Kopkit terasa lebih hangat karena dijalani ramai-ramai.","story-bareng"],
  ["#TemanKita","Meja yang selalu ramai cerita","Ada yang mengerjakan tugas, ada yang rapat kecil, ada yang sekadar ngobrol. Untuk merekalah kami terus berbenah.","story-teman"]
];
const FACILITIES = [ // [ikon, judul, keterangan] — tampil berselang-seling kiri/kanan di jalur Fasilitas
  ["wifi","Wi-Fi cepat","Koneksi stabil untuk meeting, kuliah online, dan kerja seharian."],
  ["plug","Banyak colokan","Stop kontak di banyak meja, laptop dan HP aman terisi."],
  ["snow","Ber-AC","Ruangan sejuk supaya betah berlama-lama."],
  ["smoke","Smoking area","Area merokok tersendiri, jadi semua tetap nyaman."],
  ["paw","Pet friendly","Hewan peliharaanmu boleh ikut nongkrong."],
  ["dome","Musala","Tempat ibadah tersedia, tidak perlu pergi jauh."]
];
const FAC_ICONS = {
  wifi: '<path d="M3 9.5a14 14 0 0 1 18 0"/><path d="M6 13a9.5 9.5 0 0 1 12 0"/><path d="M9 16.5a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r=".8"/>',
  plug: '<path d="M9 3v5M15 3v5"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v4"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5L12 6.5l2.5-2M9.5 19.5L12 17.5l2.5 2"/>',
  smoke: '<rect x="3" y="14" width="13" height="4" rx="1"/><path d="M19 14v4M16 14v4"/><path d="M17.5 10c0-1.5 2-1.5 2-3.5"/>',
  paw: '<circle cx="7" cy="10" r="1.8"/><circle cx="11" cy="6.5" r="1.8"/><circle cx="16" cy="7" r="1.8"/><circle cx="19" cy="11.5" r="1.8"/><path d="M8 18c0-3 2.5-5.5 5-5.5s4.5 2.3 4 5c-.4 2-2 2.5-4 2.2-2-.3-5 .8-5-1.7z"/>',
  dome: '<path d="M5 20v-7a7 7 0 0 1 14 0v7"/><path d="M12 3v3"/><path d="M3 20h18"/><path d="M10 20v-4a2 2 0 0 1 4 0v4"/>'
};
const REVIEWS = [
  ["Rina A.","Kopi Susu Kita-nya juara, tempatnya nyaman buat kerja seharian. Colokan banyak, wifi kencang."],
  ["Dimas P.","Nasi Gila dan kopi susu keju jadi langganan. Porsi pas, harga bersahabat."],
  ["Salsa M.","Tempat hangout favorit bareng teman. Staf ramah dan suasananya enak banget."]
]; // ganti dengan ulasan asli dari Google Review
// Add-on ada di data.js (DEFAULT_ADDONS) dan bisa diubah lewat admin

/* ================= LOGIKA ================= */
let OUTLETS = DEFAULT_OUTLETS, MENU = DEFAULT_MENU, SHOWCASE = DEFAULT_SHOWCASE, ADDONS = DEFAULT_ADDONS, BOOKINGS = DEFAULT_BOOKINGS;
const $ = s => document.querySelector(s);
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const card = m => `<article class="card rv"><div class="thumb">${m.badge ? `<span class="badge ${m.badge==="Baru"?"baru":""}">${escP(m.badge)}</span>` : ""}<span aria-hidden="true">${escP(m.emoji || "☕")}</span><img src="${escP(m.img || `images/${slug(m.name)}.jpg`)}" alt="${escP(m.name)}" style="${imgStyle(m)}" loading="lazy" decoding="async" onerror="this.remove()"></div><div class="cbody"><h3>${escP(m.name)}</h3><p>${escP(m.desc)}</p><div class="price">${priceHTML(m)}</div></div></article>`;
const renderShowcase = () => { $("#showcase").innerHTML = SHOWCASE.map((x,i) => `<figure class="frame rv" style="--d:${i*.12}s"><div class="pic" style="--i:url('${escP(x.img)}');${picVars(x)}"></div><figcaption>${escP(x.caption || "")}</figcaption></figure>`).join(""); reveal(); };
$("#facGrid").innerHTML = `<span class="road-cap rv">Selamat datang</span>` + FACILITIES.map((f,i) => `<div class="stop ${i%2 ? "r" : "l"} rv"><div class="st-txt"><h3>${f[1]}</h3><p>${f[2]}</p></div><div class="st-node" aria-hidden="true"><svg viewBox="0 0 24 24">${FAC_ICONS[f[0]] || ""}</svg></div></div>`).join("") + `<span class="road-cap rv">Betah berjam-jam</span>`;
$("#revGrid").innerHTML = REVIEWS.map((r,i) => `<figure class="card pad rev rv" style="--d:${i*.12}s"><div class="stars" aria-label="5 bintang">★★★★★</div><p>“${r[1]}”</p><small>${r[0]} · Google Review</small></figure>`).join("");
$("#gallery").innerHTML = [260,180,320,220,280,200].map((h,i) => `<div role="img" aria-label="Foto galeri ${i+1}" style="--i:url(images/gallery-${i+1}.jpg);min-height:${h}px"></div>`).join("");
const addonCard = (a, i) => `<div class="frame rv" style="--d:${i*.08}s">${a.badge ? `<span class="badge baru">${escP(a.badge)}</span>` : ""}<div class="add-pic"><img class="add-img" src="${a.img || `images/addon-${slug(a.name)}.jpg`}" alt="${escP(a.name)}" style="${imgStyle(a)}" loading="lazy" onerror="this.parentNode.remove()"></div><b>${escP(a.name)}</b><div class="price">${priceHTML(a, "+")}</div></div>`;
const renderAddons = () => { $("#addons").innerHTML = ADGROUPS.map(g => { const it = ADDONS.filter(a => a.group === g); return it.length ? `<h4 class="rv">${g}</h4><div class="addon-grid">${it.map(addonCard).join("")}</div>` : ""; }).join(""); };
renderAddons();
$("#storyList").innerHTML = STORIES.map(t => `<article class="story"><div class="img rv" style="--i:url(images/${t[3]}.jpg)"></div><div class="rv" style="--d:.15s"><small>${t[0]}</small><h3>${t[1]}</h3><p>${t[2]}</p></div></article>`).join("");


$("#yr").textContent = new Date().getFullYear();

const renderFooter = () => { $("#fAddr").innerHTML = `<strong>Kontak</strong><p><a href="https://wa.me/${CFG.wa}" target="_blank" rel="noopener">WhatsApp</a></p>`; };
const SVG = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const SOC_ICONS = {
  ig: SVG('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/>'),
  tt: SVG('<path d="M13 3v11.2a3.4 3.4 0 1 1-3.4-3.4"/><path d="M13 3c.4 2.6 2.2 4.4 5 4.6"/>'),
  wa: SVG('<path d="M4 20l1.4-4.2A8.2 8.2 0 1 1 8.3 18.7z"/><path d="M9.2 8.8c.2 2.6 2.4 4.8 5 5l1-1.2-1.8-1-.8.7a3.6 3.6 0 0 1-1.6-1.6l.7-.8-1-1.8z"/>')
};
const socLinks = list => list.map(([u, n, i]) => `<a href="${escP(u)}" target="_blank" rel="noopener" aria-label="${n}">${i}</a>`).join("");

// di HP tab sosial dipindah ke dalam area foto supaya selalu dekat badge "24 jam"
const mqHp = matchMedia("(max-width: 820px)");
const placeSocial = () => $(mqHp.matches ? ".hero-art" : ".hero").append($("#hSocial"));
mqHp.addEventListener("change", placeSocial);
placeSocial();
// semua tautan yang bersumber dari pengaturan (WA, sosmed, delivery) diterapkan di sini
const applyCfg = () => {
  const wa = `https://wa.me/${CFG.wa}`;
  $("#igBtn").href = CFG.instagram;
  $("#orderBtns").innerHTML = Object.entries(CFG.delivery).map(([n,u]) => `<a class="btn" href="${escP(u)}" target="_blank" rel="noopener">${escP(n)}</a>`).join("");
  $("#waDirect").href = `${wa}?text=${encodeURIComponent("Halo Kopkit, saya ingin...")}`;
  $("#navWa").href = wa;
  const soc = [[CFG.instagram, "Instagram", SOC_ICONS.ig], [CFG.tiktok, "TikTok", SOC_ICONS.tt], [wa, "WhatsApp", SOC_ICONS.wa]];
  $("#hSocial").innerHTML = socLinks(soc);
  $("#fSocial").innerHTML = `<strong>Ikuti kami</strong><div class="fsoc">${socLinks(soc.slice(0, 2))}</div>`;
  renderFooter();
};
applyCfg();

// Booking
const renderBookings = () => { $("#bookGrid").innerHTML = BOOKINGS.map((b,i) => `<article class="card rv" style="--d:${i*.12}s"><div class="thumb"><span aria-hidden="true">📅</span><img src="${b.img || `images/${b.file || "booking-" + slug(b.name)}.jpg`}" alt="${escP(b.name)}" style="${imgStyle(b)}" loading="lazy" onerror="this.remove()"></div><div class="cbody"><h3>${escP(b.name)}</h3><p>${escP(b.desc)}</p><div class="price">${escP(b.price)}${b.old ? ` <s class="pl">${escP(b.old)}</s>` : ""}</div><a class="btn btn-sm" style="text-align:center;margin-top:12px" href="https://wa.me/${CFG.wa}?text=${encodeURIComponent(`Halo Kopkit, saya ingin booking ${b.name}.\nTanggal: \nJumlah orang: `)}" target="_blank" rel="noopener">Booking lewat WhatsApp</a></div></article>`).join("");
};
renderBookings();

// Menu tabs
let cat = "Semua";
function renderMenu() {
  setTimeout(() => reveal(), 0);
  $("#tabs").innerHTML = ["Semua", ...CATS].map(c => `<button role="tab" class="${c===cat?"on":""}" aria-selected="${c===cat}" data-c="${c}">${c}</button>`).join("");
  $("#menuGrid").innerHTML = MENU.filter(m => cat === "Semua" || m.cat === cat).map(card).join("");
}
$("#tabs").onclick = e => { if (e.target.dataset.c) { cat = e.target.dataset.c; renderMenu(); } };
renderMenu();

// Outlets
let cur = 0;
function renderOutlet() {
  const o = OUTLETS[cur];
  $("#outTabs").innerHTML = OUTLETS.map((x,i) => `<button class="${i===cur?"on":""}" data-i="${i}">${escP(x.name.replace("Kopkit ",""))}</button>`).join("");
  $("#outInfo").innerHTML = `<h3>${escP(o.name)}</h3><dl><dt>Alamat</dt><dd>${escP(o.addr)}</dd><dt>Jam operasional</dt><dd>${escP(CFG.hours)}</dd>${o.parking ? `<dt>Parkir</dt><dd>${escP(o.parking)}</dd>` : ""}</dl>`;
  $("#map").src = `https://maps.google.com/maps?q=${encodeURIComponent(o.q)}&output=embed`;
  $("#openMaps").href = /^https:\/\//.test(o.url || "") ? o.url : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.q)}`;
}
$("#outTabs").onclick = e => { if (e.target.dataset.i) { cur = +e.target.dataset.i; renderOutlet(); } };
function renderOutletsAll() {
  if (cur >= OUTLETS.length) cur = 0;
  $("#locList").innerHTML = OUTLETS.map((o,i) => `<button data-i="${i}">${escP(o.name)}<small>${escP(o.addr)}</small></button>`).join("");
  renderFooter();
  renderOutlet();
}
renderOutletsAll();

// Dialog pilih cabang
const dlg = $("#locDlg");
$("#openLoc").onclick = () => dlg.showModal();
$("#closeLoc").onclick = () => dlg.close();
$("#locList").onclick = e => { const b = e.target.closest("button"); if (b) { cur = +b.dataset.i; renderOutlet(); dlg.close(); location.hash = "#outlets"; } };
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };

// Router sederhana (#home, #menu, #about, #outlets, #fasilitas, #kontak)
function route() {
  const h = (location.hash || "#home").slice(1);
  const page = ["menu","booking","about","stories","outlets"].includes(h) ? h : (h === "kontak" ? "outlets" : "home");
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("on", p.id === "p-" + page));
  document.querySelectorAll("#menuNav a[data-p]").forEach(a => a.classList.toggle("on", a.dataset.p === h));
  $("#menuNav").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false");
  const target = ["fasilitas","kontak"].includes(h) ? document.getElementById(h) : null;
  target ? target.scrollIntoView() : window.scrollTo(0, 0);
  document.body.dataset.page = page;
  updateNav();
}
// Navbar: transparan di atas hero (Home), putih buram setelah scroll / di halaman lain / saat menu HP terbuka
const nav = $(".nav");
function updateNav() {
  const clear = document.body.dataset.page === "home" && window.scrollY < 40 && !$("#menuNav").classList.contains("open");
  nav.classList.toggle("clear", clear);
}
const syncNavH = () => document.documentElement.style.setProperty("--nav-h", nav.offsetHeight + "px");
new ResizeObserver(syncNavH).observe(nav); syncNavH();
addEventListener("scroll", updateNav, { passive: true });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
const reveal = () => requestAnimationFrame(() => document.querySelectorAll(".page.on .rv:not(.in)").forEach(el => io.observe(el)));
addEventListener("hashchange", () => { route(); reveal(); }); route(); reveal();
$("#burger").onclick = () => { const o = $("#menuNav").classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); updateNav(); };
// petunjuk scroll: tampil selama laci masih bisa digulir ke bawah
const mn = $("#menuNav");
const checkMore = () => mn.classList.toggle("more", mn.classList.contains("open") && mn.scrollHeight - mn.clientHeight - mn.scrollTop > 6);
mn.addEventListener("scroll", checkMore, { passive: true });
$("#burger").addEventListener("click", () => setTimeout(checkMore, 0));
addEventListener("resize", checkMore);
// tutup laci menu saat klik di luar atau tekan Esc
const closeNav = () => { $("#menuNav").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false"); updateNav(); };
document.addEventListener("click", e => { if (!e.target.closest(".nav")) closeNav(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeNav(); });

renderShowcase();

/* ================= DATA DARI ADMIN (Firebase, opsional) =================
   Hasil dibaca sekali lalu disimpan di localStorage selama 10 menit,
   supaya kunjungan berulang tidak menghabiskan kuota baca Firestore. */
const loadScript = src => new Promise((ok, no) => { const t = document.createElement("script"); t.src = src; t.onload = ok; t.onerror = no; document.head.appendChild(t); });
const CACHE_KEY = "kopkit-data-v1", CACHE_TTL = 10 * 60 * 1000;
const readCache = () => { try { const c = JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); return c && c.t && Date.now() - c.t < CACHE_TTL ? c.d : null; } catch { return null; } };
const writeCache = d => { try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), d })); } catch { /* penyimpanan penuh: abaikan */ } };
const nonEmpty = o => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => typeof v === "string" && v.trim()).map(([k, v]) => [k, v.trim()]));
function applyRemote(r) {
  if (r.hero) {
    const h = r.hero, st = $(".hero").style;
    if (h.img) st.setProperty("--hero-img", `url("${h.img}")`);
    if (h.x != null) st.setProperty("--hero-x", h.x + "%");
    if (h.y != null) st.setProperty("--hero-y", h.y + "%");
    if (h.zoom) st.setProperty("--hero-zoom", h.zoom);
  }
  if (r.cfg) {
    Object.assign(CFG, nonEmpty(r.cfg));
    CFG.wa = String(CFG.wa).replace(/\D/g, "");
    const dl = nonEmpty(r.cfg.delivery);
    if (Object.keys(dl).length) CFG.delivery = dl;
    applyCfg(); renderBookings(); renderOutlet();
  }
  if (r.sc && r.sc.length) { SHOWCASE = r.sc; renderShowcase(); }
  if (r.mn && r.mn.length) { MENU = r.mn; renderMenu(); }
  if (r.ou && r.ou.length) { OUTLETS = r.ou; renderOutletsAll(); }
  if (r.bk && r.bk.length) { BOOKINGS = r.bk; renderBookings(); }
  if (r.ad && r.ad.length) { ADDONS = r.ad; renderAddons(); }
  reveal();
}
(async () => {
  const cached = readCache();
  if (cached) { applyRemote(cached); return; }
  if (typeof FIREBASE_CONFIG === "undefined" || !FIREBASE_CONFIG) return;
  try {
    const v = "10.12.2";
    await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-app-compat.js`);
    await loadScript(`https://www.gstatic.com/firebasejs/${v}/firebase-firestore-compat.js`);
    firebase.initializeApp(FIREBASE_CONFIG);
    const db = firebase.firestore();
    const list = async n => (await db.collection(n).orderBy("order").get()).docs.map(d => d.data());
    const one = async p => { const d = await db.doc(p).get(); return d.exists ? d.data() : null; };
    const [hero, cfg, sc, mn, ou, ad, bk] = await Promise.all([one("site/hero"), one("site/settings"), list("showcase"), list("menu"), list("outlets"), list("addons"), list("bookings")]);
    const r = { hero, cfg, sc, mn, ou, ad, bk };
    applyRemote(r); writeCache(r);
  } catch (e) { console.warn("Data admin tidak dapat dimuat, memakai data bawaan.", e); }
})();
