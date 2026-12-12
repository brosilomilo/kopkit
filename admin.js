/* ==========================================================
   admin.js — panel admin Kopkit (Firebase Auth + Firestore)
   Koleksi: site/hero, showcase, menu, outlets
   Foto disimpan sebagai gambar terkompresi di dokumen Firestore.
   ========================================================== */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

if (typeof FIREBASE_CONFIG === "undefined" || !FIREBASE_CONFIG || typeof firebase === "undefined") {
  $("#setup").hidden = false;
} else {
  start();
}

function start() {
  firebase.initializeApp(FIREBASE_CONFIG);
  const auth = firebase.auth(), db = firebase.firestore();
  const col = n => db.collection(n);
  let ST = {}, SC = [], MN = [], OU = [], AD = [], BK = [], bImg = "", bFileName = "", bPos = { x: 50, y: 50, z: 1 }, heroImg = "", heroPending = null, heroPos = { x: 50, y: 50, z: 1 }, heroDirty = false, heroDim = null, heroDimSrc = "", mcat = "Semua", acat = "Semua", mImg = "", aImg = "", mPos = { x: 50, y: 50, z: 1 }, aPos = { x: 50, y: 50, z: 1 };

  /* ---------- util ---------- */
  let toastT;
  const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2600); };
  const run = async (fn, ok) => { try { await fn(); if (ok) toast(ok); } catch (e) { console.error(e); toast(e.code === "permission-denied" ? "Ditolak: cek Rules Firestore dan email owner." : "Gagal menyimpan. Cek koneksi atau hak akses."); } };
  const list = async n => (await col(n).orderBy("order").get()).docs.map(d => ({ id: d.id, ...d.data() }));

  // Kecilkan foto agar muat di dokumen Firestore (maks ~1 MB)
  const resize = (file, max, q = .8) => new Promise((ok, no) => {
    const r = new FileReader();
    r.onerror = no;
    r.onload = () => {
      const im = new Image();
      im.onerror = no;
      im.onload = () => {
        const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        let qq = q, d = c.toDataURL("image/jpeg", qq);
        while (d.length > 1e6 && qq > .35) { qq -= .1; d = c.toDataURL("image/jpeg", qq); }
        ok(d);
      };
      im.src = r.result;
    };
    r.readAsDataURL(file);
  });

  /* ---------- atur bagian foto (menu, add-on, foto etalase) ---------- */
  let cropPos = { x: 50, y: 50, z: 1 }, cropDim = null, cropCb = null, cropDrag = null;
  const renderCrop = () => {
    const f = $("#cropFrame");
    f.style.setProperty("--hero-x", cropPos.x + "%");
    f.style.setProperty("--hero-y", cropPos.y + "%");
    f.style.setProperty("--hero-zoom", cropPos.z);
    $("#cropZoom").value = cropPos.z;
  };
  function openCrop(src, aspect, pos, cb) {
    if (!src) return toast("Pilih foto dulu.");
    const im = new Image();
    im.onerror = () => toast("Foto belum ada. Pilih foto dulu.");
    im.onload = () => {
      cropDim = [im.naturalWidth, im.naturalHeight]; cropPos = { ...pos }; cropCb = cb;
      const f = $("#cropFrame");
      f.style.aspectRatio = String(aspect); f.style.width = `min(100%, ${aspect < 1 ? 260 : 420}px)`;
      f.style.setProperty("--hero-img", `url("${src}")`);
      renderCrop(); $("#cropDlg").showModal();
    };
    im.src = src;
  }
  $("#cropFrame").onpointerdown = e => {
    const p = e.currentTarget, w = p.clientWidth, h = p.clientHeight, [nw, nh] = cropDim || [w, h], z = cropPos.z, k = Math.max(w / nw, h / nh);
    cropDrag = { sx: e.clientX, sy: e.clientY, x: cropPos.x, y: cropPos.y, rx: z * Math.max(0, nw * k - w) + (z - 1) * w, ry: z * Math.max(0, nh * k - h) + (z - 1) * h };
    p.setPointerCapture(e.pointerId); p.classList.add("drag");
  };
  $("#cropFrame").onpointermove = e => {
    if (!cropDrag) return;
    const c = v => Math.min(100, Math.max(0, v));
    if (cropDrag.rx > 1) cropPos.x = c(cropDrag.x - (e.clientX - cropDrag.sx) / cropDrag.rx * 100);
    if (cropDrag.ry > 1) cropPos.y = c(cropDrag.y - (e.clientY - cropDrag.sy) / cropDrag.ry * 100);
    renderCrop();
  };
  $("#cropFrame").onpointerup = $("#cropFrame").onpointercancel = e => { cropDrag = null; e.currentTarget.classList.remove("drag"); };
  $("#cropZoom").oninput = e => { cropPos.z = +e.target.value; renderCrop(); };
  $("#cropReset").onclick = () => { cropPos = { x: 50, y: 50, z: 1 }; renderCrop(); };
  $("#cropOk").onclick = () => {
    const p = { x: Math.round(cropPos.x), y: Math.round(cropPos.y), z: +cropPos.z.toFixed(2) };
    $("#cropDlg").close(); if (cropCb) cropCb(p);
  };

  /* ---------- login ---------- */
  auth.onAuthStateChanged(u => {
    $("#login").hidden = !!u; $("#app").hidden = !u; $("#logout").hidden = !u;
    if (u) loadAll();
  });
  $("#loginForm").onsubmit = async e => {
    e.preventDefault(); $("#loginErr").textContent = "";
    try { await auth.signInWithEmailAndPassword(e.target.email.value, e.target.pass.value); }
    catch { $("#loginErr").textContent = "Email atau kata sandi salah."; }
  };
  $("#logout").onclick = () => auth.signOut();

  /* ---------- tab ---------- */
  $("#adminTabs").onclick = e => {
    const t = e.target.dataset.t; if (!t) return;
    document.querySelectorAll("#adminTabs button").forEach(b => b.classList.toggle("on", b === e.target));
    document.querySelectorAll(".tab").forEach(s => s.classList.toggle("on", s.id === "t-" + t));
  };
  document.querySelectorAll("dialog [data-close]").forEach(b => b.onclick = () => b.closest("dialog").close());

  async function loadAll() {
    try {
      const [h, sc, mn, ou, ad, bk, st] = await Promise.all([db.doc("site/hero").get(), list("showcase"), list("menu"), list("outlets"), list("addons"), list("bookings"), db.doc("site/settings").get()]);
      ST = st.exists ? st.data() : {};
      const hd = h.exists ? h.data() : {}; heroImg = hd.img || ""; heroPos = { x: hd.x ?? 50, y: hd.y ?? 50, z: hd.zoom ?? 1 }; heroPending = null; heroDirty = false; SC = sc; MN = mn; OU = ou; AD = ad; BK = bk;
    } catch (e) {
      console.error(e);
      toast(e.code === "permission-denied" ? "Gagal memuat: Rules Firestore belum dipublish." : "Gagal memuat data. Cek koneksi.");
    }
    renderHero(); renderSC(); renderMenu(); renderAddons(); renderOutlets(); renderBookings(); renderSettings();
  }

  /* ---------- hero ---------- */
  const heroSrc = () => heroPending || heroImg || "images/hero.jpg";
  const renderHero = () => {
    const p = $("#heroPrev"), src = heroSrc();
    p.style.setProperty("--hero-img", `url("${src}")`);
    p.style.setProperty("--hero-x", heroPos.x + "%");
    p.style.setProperty("--hero-y", heroPos.y + "%");
    p.style.setProperty("--hero-zoom", heroPos.z);
    $("#heroZoom").value = heroPos.z;
    if (src !== heroDimSrc) { // ukuran asli foto dipakai untuk menghitung jarak geser
      heroDimSrc = src; heroDim = null;
      const im = new Image(); im.onload = () => { if (heroDimSrc === src) heroDim = [im.naturalWidth, im.naturalHeight]; }; im.src = src;
    }
  };
  let heroDrag = null;
  $("#heroPrev").onpointerdown = e => {
    const p = e.currentTarget, w = p.clientWidth, h = p.clientHeight, [nw, nh] = heroDim || [w, h], z = heroPos.z, k = Math.max(w / nw, h / nh);
    heroDrag = { sx: e.clientX, sy: e.clientY, x: heroPos.x, y: heroPos.y, rx: z * Math.max(0, nw * k - w) + (z - 1) * w, ry: z * Math.max(0, nh * k - h) + (z - 1) * h };
    p.setPointerCapture(e.pointerId); p.classList.add("drag");
  };
  $("#heroPrev").onpointermove = e => {
    if (!heroDrag) return;
    const c = v => Math.min(100, Math.max(0, v));
    if (heroDrag.rx > 1) heroPos.x = c(heroDrag.x - (e.clientX - heroDrag.sx) / heroDrag.rx * 100);
    if (heroDrag.ry > 1) heroPos.y = c(heroDrag.y - (e.clientY - heroDrag.sy) / heroDrag.ry * 100);
    heroDirty = true; renderHero();
  };
  $("#heroPrev").onpointerup = $("#heroPrev").onpointercancel = e => { heroDrag = null; e.currentTarget.classList.remove("drag"); };
  $("#heroZoom").oninput = e => { heroPos.z = +e.target.value; heroDirty = true; renderHero(); };
  $("#heroCenter").onclick = () => { heroPos = { x: 50, y: 50, z: 1 }; heroDirty = true; renderHero(); };
  $("#heroView").onclick = e => {
    const v = e.target.dataset.v; if (!v) return;
    document.querySelectorAll("#heroView button").forEach(b => b.classList.toggle("on", b === e.target));
    $("#heroPrev").classList.toggle("hp", v === "hp");
  };
  $("#heroFile").onchange = async e => {
    if (!e.target.files[0]) return;
    heroPending = await resize(e.target.files[0], 1920, .82);
    heroPos = { x: 50, y: 50, z: 1 }; heroDirty = true; renderHero();
  };
  $("#heroSave").onclick = () => {
    if (!heroPending && !heroDirty) return toast("Pilih foto atau atur posisi dulu.");
    run(async () => {
      const img = heroPending || heroImg;
      await db.doc("site/hero").set({ img, x: Math.round(heroPos.x), y: Math.round(heroPos.y), zoom: +heroPos.z.toFixed(2) });
      heroImg = img; heroPending = null; heroDirty = false;
    }, "Hero tersimpan.");
  };
  $("#heroReset").onclick = () => confirm("Kembali ke foto bawaan?") && run(async () => {
    await db.doc("site/hero").delete(); heroImg = ""; heroPending = null; heroPos = { x: 50, y: 50, z: 1 }; heroDirty = false; renderHero();
  }, "Hero kembali ke bawaan.");

  /* ---------- dari dalam kopkit ---------- */
  function renderSC() {
    $("#scSeed").hidden = SC.length > 0;
    $("#scList").innerHTML = SC.map((s, i) => `<div class="frame" data-i="${i}">
      <div class="pic" style="--i:url('${s.img}');${picVars(s)}"></div>
      <label>Keterangan<input data-cap value="${esc(s.caption)}"></label>
      <div class="btns">
        <label class="btn btn-sm btn-ghost-d">Ganti foto<input type="file" accept="image/*" hidden data-file></label>
        <button class="btn btn-sm btn-ghost-d" data-crop>Atur foto</button>
        <button class="btn btn-sm" data-save>Simpan</button>
        <button class="btn btn-sm btn-ghost-d" data-del>Hapus</button>
      </div></div>`).join("") || `<p class="empty">Belum ada foto. Tambah foto atau mulai dari foto bawaan.</p>`;
  }
  $("#scAdd").onclick = () => { SC.push({ id: null, img: "", caption: "", order: Date.now() }); renderSC(); };
  $("#scSeed").onclick = () => run(async () => { await seed("showcase", DEFAULT_SHOWCASE); SC = await list("showcase"); renderSC(); }, "Foto bawaan diimpor.");
  $("#scList").onchange = async e => {
    if (!e.target.matches("[data-file]") || !e.target.files[0]) return;
    const f = e.target.closest(".frame"), s = SC[f.dataset.i];
    s.caption = f.querySelector("[data-cap]").value;
    s.img = await resize(e.target.files[0], 900); s.ix = 50; s.iy = 50; s.iz = 1; renderSC();
  };
  $("#scList").onclick = e => {
    const f = e.target.closest(".frame"); if (!f) return; const s = SC[f.dataset.i];
    if (e.target.matches("[data-crop]")) {
      s.caption = f.querySelector("[data-cap]").value;
      return openCrop(s.img, 3 / 4, { x: s.ix ?? 50, y: s.iy ?? 50, z: s.iz ?? 1 }, p => { s.ix = p.x; s.iy = p.y; s.iz = p.z; renderSC(); });
    }
    if (e.target.matches("[data-save]")) run(async () => {
      s.caption = f.querySelector("[data-cap]").value;
      if (!s.img) return toast("Pilih foto dulu.");
      const d = { img: s.img, caption: s.caption, order: s.order, ix: s.ix ?? 50, iy: s.iy ?? 50, iz: s.iz ?? 1 };
      if (s.id) await col("showcase").doc(s.id).set(d); else s.id = (await col("showcase").add(d)).id;
      toast("Foto tersimpan.");
    });
    if (e.target.matches("[data-del]") && confirm("Hapus foto ini?")) run(async () => {
      if (s.id) await col("showcase").doc(s.id).delete();
      SC.splice(f.dataset.i, 1); renderSC();
    }, "Foto dihapus.");
  };

  /* ---------- menu ---------- */
  const imgOf = m => m.img || `images/${slug(m.name)}.jpg`;
  function renderMenu() {
    $("#mSeed").hidden = MN.length > 0;
    $("#mTabs").innerHTML = ["Semua", ...CATS].map(c => `<button class="${c === mcat ? "on" : ""}" data-c="${c}">${c}</button>`).join("");
    $("#mCat").innerHTML = CATS.map(c => `<option>${c}</option>`).join("");
    const labels = [...new Set([...PRICE_LABELS, ...MN.concat(AD).flatMap(m => getPrices(m).map(p => p.label)).filter(Boolean)])];
    const dl = $("#priceLabels"); if (dl) dl.innerHTML = labels.map(l => `<option value="${esc(l)}">`).join("");
    const rows = mcat === "Semua" ? MN : MN.filter(m => m.cat === mcat);
    $("#mList").innerHTML = rows.map(m => `<article class="card"><div class="thumb">${m.badge ? `<span class="badge ${m.badge === "Baru" ? "baru" : ""}">${esc(m.badge)}</span>` : ""}<span aria-hidden="true">${esc(m.emoji || "☕")}</span><img src="${imgOf(m)}" alt="" style="${imgStyle(m)}" onerror="this.remove()"></div>
      <div class="cbody"><h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p><div class="price">${priceHTML(m)}</div>
      <div class="item-actions"><button class="btn btn-sm" data-edit="${m.id}">Ubah</button><button class="btn btn-sm btn-ghost-d" data-del="${m.id}">Hapus</button></div></div></article>`).join("")
      || `<p class="empty">${MN.length ? "Belum ada menu di kategori ini." : "Belum ada menu. Tambah menu atau impor menu bawaan."}</p>`;
  }
  $("#mTabs").onclick = e => { if (e.target.dataset.c) { mcat = e.target.dataset.c; renderMenu(); } };
  $("#mSeed").onclick = () => run(async () => { await seed("menu", DEFAULT_MENU); MN = await list("menu"); renderMenu(); }, "Menu bawaan diimpor.");

  /* baris harga di form menu */
  const prow = p => `<div class="prow"><input class="pl" list="priceLabels" placeholder="Jenis, mis. Regular" value="${esc(p.label)}" aria-label="Jenis harga"><input class="pp" placeholder="22K" value="${esc(p.price)}" aria-label="Harga"><button type="button" class="btn btn-sm btn-ghost-d" data-px aria-label="Hapus harga">×</button></div>`;
  const readPrices = box => [...document.querySelectorAll(box + " .prow")].map(r => ({ label: r.querySelector(".pl").value.trim(), price: r.querySelector(".pp").value.trim() }));
  const drawPrices = (box, a) => { $(box).innerHTML = (a.length ? a : [{ label: "", price: "" }]).map(prow).join(""); };
  const bindPrices = (box, addBtn) => {
    if (!$(box) || !$(addBtn)) return;
    $(addBtn).onclick = () => { const a = readPrices(box); a.push({ label: "", price: "" }); drawPrices(box, a); $(box).lastElementChild.querySelector(".pl").focus(); };
    $(box).onclick = e => {
      if (!e.target.matches("[data-px]")) return;
      e.target.closest(".prow").remove();
      if (!$(box).children.length) drawPrices(box, []);
    };
  };
  bindPrices("#mPrices", "#mAddPrice");
  bindPrices("#aPrices", "#aAddPrice");

  function previewM() {
    const n = $("#mForm").name.value || "x", st = imgStyle({ ix: mPos.x, iy: mPos.y, iz: mPos.z });
    $("#mPrev").innerHTML = `<span>${esc($("#mForm").emoji.value || "☕")}</span>${mImg ? `<img src="${mImg}" alt="" style="${st}">` : `<img src="images/${slug(n)}.jpg" alt="" style="${st}" onerror="this.remove()">`}`;
  }
  function openM(m) {
    const f = $("#mForm"); f.reset(); f.dataset.id = m?.id || "";
    $("#mTitle").textContent = m ? "Ubah menu" : "Tambah menu";
    f.cat.value = m?.cat || (CATS.includes(mcat) ? mcat : CATS[0]); f.name.value = m?.name || ""; f.desc.value = m?.desc || ""; drawPrices("#mPrices", m ? getPrices(m) : []);
    f.badge.value = m?.badge || ""; f.emoji.value = m?.emoji || ""; mImg = m?.img || ""; mPos = { x: m?.ix ?? 50, y: m?.iy ?? 50, z: m?.iz ?? 1 }; previewM(); $("#mDlg").showModal();
  }
  $("#mAdd").onclick = () => openM();
  $("#mList").onclick = e => {
    const id = e.target.dataset.edit || e.target.dataset.del; if (!id) return;
    const m = MN.find(x => x.id === id);
    if (e.target.dataset.edit) openM(m);
    else if (confirm(`Hapus "${m.name}"?`)) run(async () => { await col("menu").doc(id).delete(); MN = MN.filter(x => x.id !== id); renderMenu(); }, "Menu dihapus.");
  };
  $("#mFile").onchange = async e => { if (e.target.files[0]) { mImg = await resize(e.target.files[0], 700, .78); mPos = { x: 50, y: 50, z: 1 }; previewM(); } };
  $("#mNoImg").onclick = () => { mImg = ""; mPos = { x: 50, y: 50, z: 1 }; $("#mFile").value = ""; previewM(); };
  if ($("#mCrop")) $("#mCrop").onclick = () => openCrop(mImg || `images/${slug($("#mForm").name.value || "x")}.jpg`, 4 / 3, mPos, p => { mPos = p; previewM(); });
  $("#mForm").oninput = e => { if (e.target.name === "emoji" || e.target.name === "name") previewM(); };
  $("#mForm").onsubmit = e => {
    e.preventDefault(); const f = e.target, id = f.dataset.id;
    const prices = readPrices("#mPrices").filter(p => p.price);
    if (!prices.length) return toast("Isi minimal satu harga.");
    const d = { cat: f.cat.value, name: f.name.value.trim(), desc: f.desc.value.trim(), price: fmtPrices(prices), prices, badge: f.badge.value, emoji: f.emoji.value.trim(), img: mImg, ix: Math.round(mPos.x), iy: Math.round(mPos.y), iz: mPos.z };
    run(async () => {
      if (id) { await col("menu").doc(id).update(d); Object.assign(MN.find(x => x.id === id), d); }
      else { d.order = Date.now(); d.id = (await col("menu").add(d)).id; MN.push(d); }
      if (mcat !== "Semua") mcat = d.cat; renderMenu(); $("#mDlg").close();
    }, "Menu tersimpan.");
  };

  /* ---------- add-on ---------- */
  const aImgOf = a => a.img || `images/addon-${slug(a.name)}.jpg`;
  function renderAddons() {
    $("#aSeed").hidden = AD.length > 0;
    $("#aTabs").innerHTML = ["Semua", ...ADGROUPS].map(g => `<button class="${g === acat ? "on" : ""}" data-g="${g}">${g}</button>`).join("");
    $("#aGroup").innerHTML = ADGROUPS.map(g => `<option>${g}</option>`).join("");
    const rows = acat === "Semua" ? AD : AD.filter(a => a.group === acat);
    $("#aList").innerHTML = rows.map(a => `<article class="card"><div class="thumb">${a.badge ? `<span class="badge ${a.badge === "Baru" ? "baru" : ""}">${esc(a.badge)}</span>` : ""}<span aria-hidden="true">+</span><img src="${aImgOf(a)}" alt="" style="${imgStyle(a)}" onerror="this.remove()"></div>
      <div class="cbody"><h3>${esc(a.name)}</h3><p>${esc(a.group)}</p><div class="price">${priceHTML(a, "+")}</div>
      <div class="item-actions"><button class="btn btn-sm" data-edit="${a.id}">Ubah</button><button class="btn btn-sm btn-ghost-d" data-del="${a.id}">Hapus</button></div></div></article>`).join("")
      || `<p class="empty">${AD.length ? "Belum ada add-on di kelompok ini." : "Belum ada add-on. Tambah add-on atau impor add-on default."}</p>`;
  }
  $("#aTabs").onclick = e => { if (e.target.dataset.g) { acat = e.target.dataset.g; renderAddons(); } };
  $("#aSeed").onclick = () => run(async () => { await seed("addons", DEFAULT_ADDONS); AD = await list("addons"); renderAddons(); }, "Add-on default diimpor.");
  function previewA() {
    const n = $("#aForm").name.value || "x", st = imgStyle({ ix: aPos.x, iy: aPos.y, iz: aPos.z });
    $("#aPrev").innerHTML = `<span>+</span><img src="${aImg || `images/addon-${slug(n)}.jpg`}" alt="" style="${st}" onerror="this.remove()">`;
  }
  function openA(a) {
    const f = $("#aForm"); f.reset(); f.dataset.id = a?.id || "";
    $("#aTitle").textContent = a ? "Ubah add-on" : "Tambah add-on";
    f.group.value = a?.group || (ADGROUPS.includes(acat) ? acat : ADGROUPS[0]); f.name.value = a?.name || ""; f.badge.value = a?.badge || "";
    aImg = a?.img || ""; aPos = { x: a?.ix ?? 50, y: a?.iy ?? 50, z: a?.iz ?? 1 }; drawPrices("#aPrices", a ? getPrices(a) : []); previewA(); $("#aDlg").showModal();
  }
  $("#aAdd").onclick = () => openA();
  $("#aList").onclick = e => {
    const id = e.target.dataset.edit || e.target.dataset.del; if (!id) return;
    const a = AD.find(x => x.id === id);
    if (e.target.dataset.edit) openA(a);
    else if (confirm(`Hapus "${a.name}"?`)) run(async () => { await col("addons").doc(id).delete(); AD = AD.filter(x => x.id !== id); renderAddons(); }, "Add-on dihapus.");
  };
  $("#aFile").onchange = async e => { if (e.target.files[0]) { aImg = await resize(e.target.files[0], 600, .78); aPos = { x: 50, y: 50, z: 1 }; previewA(); } };
  $("#aNoImg").onclick = () => { aImg = ""; aPos = { x: 50, y: 50, z: 1 }; $("#aFile").value = ""; previewA(); };
  if ($("#aCrop")) $("#aCrop").onclick = () => openCrop(aImg || `images/addon-${slug($("#aForm").name.value || "x")}.jpg`, 1, aPos, p => { aPos = p; previewA(); });
  $("#aForm").oninput = e => { if (e.target.name === "name") previewA(); };
  $("#aForm").onsubmit = e => {
    e.preventDefault(); const f = e.target, id = f.dataset.id;
    const prices = readPrices("#aPrices").filter(p => p.price);
    if (!prices.length) return toast("Isi minimal satu harga.");
    const d = { group: f.group.value, name: f.name.value.trim(), price: fmtPrices(prices), prices, badge: f.badge.value, img: aImg, ix: Math.round(aPos.x), iy: Math.round(aPos.y), iz: aPos.z };
    run(async () => {
      if (id) { await col("addons").doc(id).update(d); Object.assign(AD.find(x => x.id === id), d); }
      else { d.order = Date.now(); d.id = (await col("addons").add(d)).id; AD.push(d); }
      if (acat !== "Semua") acat = d.group; renderAddons(); $("#aDlg").close();
    }, "Add-on tersimpan.");
  };

  /* ---------- outlets ---------- */
  function renderOutlets() {
    $("#oSeed").hidden = OU.length > 0;
    $("#oList").innerHTML = OU.map(o => `<article class="card pad outlet"><h3>${esc(o.name)}</h3><p>${esc(o.addr)}</p><p>Parkir: ${esc(o.parking || "-")}</p><p>Peta: ${esc(o.q)}</p>
      <div class="item-actions"><button class="btn btn-sm" data-edit="${o.id}">Ubah</button><button class="btn btn-sm btn-ghost-d" data-del="${o.id}">Hapus</button></div></article>`).join("")
      || `<p class="empty">Belum ada outlet. Tambah outlet atau impor outlet bawaan.</p>`;
  }
  $("#oSeed").onclick = () => run(async () => { await seed("outlets", DEFAULT_OUTLETS); OU = await list("outlets"); renderOutlets(); }, "Outlet bawaan diimpor.");
  function openO(o) {
    const f = $("#oForm"); f.reset(); f.dataset.id = o?.id || "";
    $("#oTitle").textContent = o ? "Ubah outlet" : "Tambah outlet";
    f.name.value = o?.name || ""; f.addr.value = o?.addr || ""; f.parking.value = o?.parking || ""; f.q.value = o?.q || ""; f.url.value = o?.url || ""; $("#oDlg").showModal();
  }
  $("#oAdd").onclick = () => openO();
  $("#oList").onclick = e => {
    const id = e.target.dataset.edit || e.target.dataset.del; if (!id) return;
    const o = OU.find(x => x.id === id);
    if (e.target.dataset.edit) openO(o);
    else if (confirm(`Hapus "${o.name}"?`)) run(async () => { await col("outlets").doc(id).delete(); OU = OU.filter(x => x.id !== id); renderOutlets(); }, "Outlet dihapus.");
  };
  $("#oForm").onsubmit = e => {
    e.preventDefault(); const f = e.target, id = f.dataset.id;
    const d = { name: f.name.value.trim(), addr: f.addr.value.trim(), parking: f.parking.value.trim(), q: f.q.value.trim(), url: f.url.value.trim() };
    run(async () => {
      if (id) { await col("outlets").doc(id).update(d); Object.assign(OU.find(x => x.id === id), d); }
      else { d.order = Date.now(); d.id = (await col("outlets").add(d)).id; OU.push(d); }
      renderOutlets(); $("#oDlg").close();
    }, "Outlet tersimpan.");
  };

  /* ---------- booking ---------- */
  const bSrc = (img, file, name) => img || `images/${file || "booking-" + slug(name || "x")}.jpg`;
  function renderBookings() {
    $("#bSeed").hidden = BK.length > 0;
    $("#bList").innerHTML = BK.map(b => `<article class="card"><div class="thumb"><span aria-hidden="true">📅</span><img src="${bSrc(b.img, b.file, b.name)}" alt="" style="${imgStyle(b)}" onerror="this.remove()"></div>
      <div class="cbody"><h3>${esc(b.name)}</h3><p>${esc(b.desc)}</p><div class="price">${esc(b.price)}${b.old ? ` <s class="pl">${esc(b.old)}</s>` : ""}</div>
      <div class="item-actions"><button class="btn btn-sm" data-edit="${b.id}">Ubah</button><button class="btn btn-sm btn-ghost-d" data-del="${b.id}">Hapus</button></div></div></article>`).join("")
      || `<p class="empty">Belum ada paket. Tambah paket atau impor booking default.</p>`;
  }
  const previewB = () => { $("#bPrev").innerHTML = `<span>📅</span><img src="${bSrc(bImg, bFileName, $("#bForm").name.value)}" alt="" style="${imgStyle({ ix: bPos.x, iy: bPos.y, iz: bPos.z })}" onerror="this.remove()">`; };
  function openB(b) {
    const f = $("#bForm"); f.reset(); f.dataset.id = b?.id || "";
    $("#bTitle").textContent = b ? "Ubah paket" : "Tambah paket";
    f.name.value = b?.name || ""; f.desc.value = b?.desc || ""; f.price.value = b?.price || ""; f.old.value = b?.old || "";
    bImg = b?.img || ""; bFileName = b?.file || ""; bPos = { x: b?.ix ?? 50, y: b?.iy ?? 50, z: b?.iz ?? 1 }; previewB(); $("#bDlg").showModal();
  }
  $("#bAdd").onclick = () => openB();
  $("#bSeed").onclick = () => run(async () => { await seed("bookings", DEFAULT_BOOKINGS); BK = await list("bookings"); renderBookings(); }, "Booking default diimpor.");
  $("#bList").onclick = e => {
    const id = e.target.dataset.edit || e.target.dataset.del; if (!id) return;
    const b = BK.find(x => x.id === id);
    if (e.target.dataset.edit) openB(b);
    else if (confirm(`Hapus "${b.name}"?`)) run(async () => { await col("bookings").doc(id).delete(); BK = BK.filter(x => x.id !== id); renderBookings(); }, "Paket dihapus.");
  };
  $("#bFile").onchange = async e => { if (e.target.files[0]) { bImg = await resize(e.target.files[0], 800, .78); bPos = { x: 50, y: 50, z: 1 }; previewB(); } };
  $("#bNoImg").onclick = () => { bImg = ""; bPos = { x: 50, y: 50, z: 1 }; $("#bFile").value = ""; previewB(); };
  $("#bCrop").onclick = () => openCrop(bSrc(bImg, bFileName, $("#bForm").name.value), 4 / 3, bPos, p => { bPos = p; previewB(); });
  $("#bForm").onsubmit = e => {
    e.preventDefault(); const f = e.target, id = f.dataset.id;
    const d = { name: f.name.value.trim(), desc: f.desc.value.trim(), price: f.price.value.trim(), old: f.old.value.trim(), img: bImg, ix: Math.round(bPos.x), iy: Math.round(bPos.y), iz: bPos.z };
    run(async () => {
      if (id) { await col("bookings").doc(id).update(d); Object.assign(BK.find(x => x.id === id), d); }
      else { d.order = Date.now(); d.id = (await col("bookings").add(d)).id; BK.push(d); }
      renderBookings(); $("#bDlg").close();
    }, "Paket tersimpan.");
  };

  /* ---------- pengaturan umum ---------- */
  const S_KEYS = ["wa", "instagram", "tiktok", "hours"], S_DL = ["GoFood", "GrabFood", "ShopeeFood"];
  function renderSettings() {
    const f = $("#sForm"), d = { ...DEFAULT_SETTINGS, ...ST }, dl = ST.delivery || DEFAULT_SETTINGS.delivery;
    S_KEYS.forEach(k => { f.elements[k].value = d[k] || ""; });
    S_DL.forEach(k => { f.elements[k].value = dl[k] || ""; });
  }
  $("#sForm").onsubmit = e => {
    e.preventDefault(); const f = e.target, v = k => f.elements[k].value.trim();
    const wa = v("wa").replace(/\D/g, "");
    if (wa.length < 8) return toast("Nomor WhatsApp tidak valid.");
    const d = { wa, instagram: v("instagram"), tiktok: v("tiktok"), hours: v("hours"), delivery: Object.fromEntries(S_DL.map(k => [k, v(k)]).filter(([, x]) => x)) };
    run(async () => { await db.doc("site/settings").set(d); ST = d; renderSettings(); }, "Pengaturan tersimpan.");
  };

  /* ---------- impor data bawaan ---------- */
  async function seed(name, items) {
    const b = db.batch();
    items.forEach((x, i) => b.set(col(name).doc(), { ...x, order: i }));
    await b.commit();
  }
}
