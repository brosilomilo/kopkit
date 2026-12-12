/* ==========================================================
   data.js — data bawaan Kopkit (dipakai index.html dan admin.html)
   Kalau Firebase aktif, data dari admin menggantikan data ini.
   ========================================================== */

const CATS = ["Coffee","Non-Coffee","Main Course","Pastries & Snacks"];

/* ---------- harga ----------
   Setiap menu punya daftar harga: [{ label: "Regular", price: "22K" }, ...]
   Label boleh kosong (menu satu harga). Di teks, pisahkan dengan "|":
   "Regular 22K | Large 27K"  atau cukup "22K".
   Format lama ("R 22K · L 27K") tetap terbaca dan otomatis diubah. */
const PRICE_ABBR = { "R": "Regular", "L": "Large", "0,5L": "0,5 Liter", "1L": "1 Liter" };
const PRICE_LABELS = ["Regular", "Large", "Hot", "Ice", "0,5 Liter", "1 Liter"]; // saran di admin
const parsePrices = s => String(s ?? "").split(/\s*[|·]\s*/).map(t => t.trim()).filter(Boolean).map(t => {
  const m = t.match(/^(.*\S)\s+(\S+)$/), l = m ? m[1] : "";
  return { label: PRICE_ABBR[l] || l, price: m ? m[2] : t };
});
const getPrices = m => Array.isArray(m.prices) && m.prices.length ? m.prices : parsePrices(m.price);
const fmtPrices = a => a.map(p => (p.label ? p.label + " " : "") + p.price).join(" | ");
const escP = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const priceHTML = (m, pre = "") => getPrices(m).map(p => `<span class="pr">${p.label ? `<span class="pl">${escP(p.label)}</span> ` : ""}${pre}${escP(p.price)}</span>`).join('<span class="sep" aria-hidden="true">|</span>');

/* ---------- posisi foto (diatur di admin) ----------
   Tiap item boleh punya ix, iy (persen, 0-100) dan iz (zoom 1-3). */
const _n = (v, d) => (v != null && v !== "" && Number.isFinite(Number(v))) ? Number(v) : d;
const hasPos = o => o.ix != null || o.iy != null || o.iz != null;
const imgStyle = o => { if (!hasPos(o)) return ""; const x = _n(o.ix, 50), y = _n(o.iy, 50), z = _n(o.iz, 1); return `object-position:${x}% ${y}%;transform:scale(${z});transform-origin:${x}% ${y}%`; };
const picVars = o => hasPos(o) ? `--x:${_n(o.ix, 50)}%;--y:${_n(o.iy, 50)}%;--z:${_n(o.iz, 1)};` : "";

const DEFAULT_OUTLETS = [ // sumber: linktr.ee/kopkitmaps
  { name: "Kopkit Abdul Muis", addr: "Jl. Abdul Muis No.9b, Jati Baru, Kota Padang", parking: "", q: "Toko Kopi Kita, Jl. Abdul Muis No.9b, Padang", url: "https://www.google.com/maps/dir/?api=1&destination=Toko%20Kopi%20kita%2C%20Jl.%20Abdul%20Muis%20No.9b%2C%20Jati%20Baru%2C%20Kec.%20Padang%20Tim.%2C%20Kota%20Padang%2C%20Sumatera%20Barat%2025129%2C%20Indonesia" },
  { name: "Kopkit Veteran", addr: "Jl. Veteran No.22b, Padang Pasir, Kec. Padang Barat, Kota Padang", parking: "", q: "KOPKIT Veteran, Jl. Veteran No.22b, Padang", url: "https://www.google.com/maps/dir/?api=1&destination=KOPKIT%20(Toko%20Kopi%20Kita)%20Veteran%2C%20Jl.%20Veteran%20No.22b%2C%20Padang%20Pasir%2C%20Kec.%20Padang%20Barat%2C%20Sumatera%2C%20Padang%20Pasir%2C%20Barat%2C%20Kota%20Padang%2C%20Sumatera%20Barat%2025115%2C%20Indonesia" },
  { name: "Kopkit Alahan Panjang", addr: "WQCG+QP5, Alahan Panjang, Kabupaten Solok", parking: "", q: "WQCG+QP5 Alahan Panjang, Solok", url: "https://maps.app.goo.gl/bTEKmGQ5qwZ1XFtt6" },
  { name: "Kopkit Jhoni Anwar", addr: "Jl. Jhoni Anwar No.9, Ulak Karang Utara, Kota Padang", parking: "", q: "KOPKIT Ulak Karang, Jl. Jhoni Anwar No.9, Padang", url: "https://www.google.com/maps/dir/?api=1&destination=KOPKIT%20(Toko%20Kopi%20Kita)%20Ulak%20Karang%2C%20Jl.%20Jhoni%20Anwar%20No.9%2C%20Ulak%20Karang%20Utara%2C%20Kec.%20Padang%20Utara%2C%20Kota%20Padang%2C%20Sumatera%20Barat%2025133%2C%20Indonesia" },
  { name: "Kopkit Gunung Pangilun", addr: "Jl. Gajah Mada No.10, Kampung Lapai Baru, Kp. Olo, Kota Padang", parking: "", q: "Kopkit, Jl. Gajah Mada No.10, Padang", url: "https://www.google.com/maps?cid=3909956659424471934&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF" },
  { name: "Kopkit Sutomo", addr: "Jl. Dr. Sutomo No.103, Kubu Marapalam, Kota Padang", parking: "", q: "Kopkit, Jl. Dr. Sutomo No.103, Padang", url: "https://www.google.com/maps?cid=13284504383443526025&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF" },
  { name: "Kopkit Fabriek Padang", addr: "Jl. Prof. Dr. Hamka Km 9,5, Parupuk Tabing, Kota Padang", parking: "", q: "-0.8798291,100.3489244", url: "https://www.google.com/maps/place/Fabriek+Padang/@-0.8798291,100.3489244,17z/data=!3m1!4b1!4m6!3m5!1s0x2fd4c108234e9a61:0x5feecef492c995f0!8m2!3d-0.8798291!4d100.3489244!16s%2Fg%2F11smkvtvyw?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D" },
  { name: "Kopkit Pondok", addr: "Jl. Pondok No.106, Kampung Pondok, Kota Padang", parking: "", q: "-0.9570753,100.3611871", url: "https://www.google.com/maps/place/KOPKIT+X+SAVEY+Pondok/@-0.9570699,100.3586122,17z/data=!4m6!3m5!1s0x2fd4b9006bb13d95:0x4ae70cc29bf188b!8m2!3d-0.9570753!4d100.3611871!16s%2Fg%2F11yt99vmhw?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D" }
];

const DEFAULT_SHOWCASE = [
  { img: "images/showcase-1.jpg", caption: "Bar dan meja barista" },
  { img: "images/showcase-2.jpg", caption: "Lampu gantung yang hangat" },
  { img: "images/showcase-3.jpg", caption: "Sudut kerja favorit" },
  { img: "images/showcase-4.jpg", caption: "Makan siang sambil lanjut kerja" }
];

// Menu dari Menu_Kopkit_2026.pdf
// [kategori, nama, deskripsi, harga (pisahkan dengan |), badge, emoji, (kolom terakhir tidak dipakai)]
const DEFAULT_MENU = [
 ["Coffee","Kopi Susu Kita","Kopi susu khas OG Kita, creamy dan seimbang.","Regular 22K | Large 27K","Best Seller","🧋",1],
 ["Coffee","Kopi Susu Kamu","Kopi susu 100% arabica, lebih ringan dan harum.","Regular 22K | Large 27K","Baru","☕",1],
 ["Coffee","Kopi Susu Coklat","Kopi susu dengan cokelat, tersedia ice/hot.","Regular 24K | Large 29K","Favorit","🍫",1],
 ["Coffee","Kopi Susu Keju","Kopi susu dengan sentuhan keju gurih-manis.","Regular 26K | Large 32K","Favorit","🧀"],
 ["Coffee","Kopi Susu Butterscotch","Kopi susu dengan karamel butterscotch.","Regular 26K | Large 32K","Favorit","🍮"],
 ["Coffee","Kopi Susu Kita Lite","Versi lebih ringan dari Kopi Susu Kita.","16K","","🥤"],
 ["Coffee","Frosted Kopi Susu","Kopi susu blend dingin ala frosted, OG Kita.","Regular 26K | Large 34K","","🧊"],
 ["Coffee","Black","On The Rock, Long Black, dan Americano.","Regular 18K | Large 25K","","☕"],
 ["Coffee","White","Cappuccino, Magic, dan Latte.","Regular 23K","","🥛"],
 ["Coffee","Kopita Americano","Botolan Americano untuk dibawa pulang.","0,5 Liter 55K | 1 Liter 100K","Botolan","🍾"],
 ["Coffee","Kopita Kopi Susu Kita","Botolan Kopi Susu Kita.","0,5 Liter 55K | 1 Liter 100K","Botolan","🍾"],
 ["Coffee","Kopita Kopi Susu Coklat","Botolan Kopi Susu Coklat.","0,5 Liter 70K | 1 Liter 115K","Botolan","🍾"],
 ["Non-Coffee","Matcha Kita","Susu matcha yang creamy.","Regular 28K | Large 36K","Favorit","🍵",1],
 ["Non-Coffee","Coklat Kita","Cokelat susu pekat dan lembut.","Regular 26K | Large 36K","Favorit","🍫"],
 ["Non-Coffee","Regal Kita","Susu rasa biskuit regal.","26K","","🥛"],
 ["Non-Coffee","Oreo Kita","Susu dengan remah Oreo.","26K","","🍪"],
 ["Non-Coffee","Coklat Kita Lite","Versi ringan Coklat Kita.","18K","","🍫"],
 ["Non-Coffee","Matcha Kita Lite","Versi ringan Matcha Kita.","20K","","🍵"],
 ["Non-Coffee","Frosted Vanilla","Blend dingin rasa vanila.","Regular 28K | Large 36K","","🍦"],
 ["Non-Coffee","Frosted Coklat","Blend dingin rasa cokelat.","Regular 28K | Large 36K","","🍫"],
 ["Non-Coffee","Frosted Strawberry","Blend dingin rasa stroberi.","Regular 28K | Large 36K","","🍓"],
 ["Non-Coffee","Teh Tarik","Teh susu tarik yang kental.","Regular 22K","Baru","🫖"],
 ["Non-Coffee","Lychee Tea","Teh dingin dengan lychee.","Regular 21K | Large 28K","Favorit","🍹"],
 ["Non-Coffee","Blackcurrant Tea","Teh segar rasa blackcurrant.","Regular 18K","Baru","🫐"],
 ["Non-Coffee","Lemon Tea","Teh lemon klasik.","Regular 18K | Large 24K","","🍋"],
 ["Non-Coffee","Kopita Coklat","Botolan cokelat untuk dibawa pulang.","0,5 Liter 70K | 1 Liter 110K","Botolan","🍾"],
 ["Non-Coffee","Kopita Matcha","Botolan matcha untuk dibawa pulang.","0,5 Liter 75K | 1 Liter 120K","Botolan","🍾"],
 ["Non-Coffee","de Mineral Kita","Air mineral.","6K","","💧"],
 ["Main Course","Nasi Gila","Nasi gila khas Kita.","22K","Favorit","🍛",1],
 ["Main Course","Nasi Goreng Kita","Nasi goreng khas Kopkit.","26K","Favorit","🍳",1],
 ["Main Course","Nasi Ayam Rawit Maknyus","Ayam dengan sambal rawit pedas.","28K","Favorit","🌶️",1],
 ["Main Course","Nasi Telor Barendo","Nasi dengan telur barendo.","18K","","🥚"],
 ["Main Course","Nasi Ayam Geprek","Sambal merah atau hijau.","26K","","🍗"],
 ["Main Course","Nasi Ayam Sambal Matah","Ayam dengan sambal matah segar.","26K","","🍗"],
 ["Main Course","Nasi Ayam Saus Teriyaki","Ayam dengan saus teriyaki.","27K","","🍗"],
 ["Main Course","Nasi Chicken Katsu","Ayam katsu renyah.","28K","","🍱"],
 ["Main Course","Mie Rebus","Dengan telur.","16K","","🍜"],
 ["Main Course","Mie Goreng","Dengan telur.","16K","","🍝"],
 ["Main Course","Mie Rebus Komplit","Telur, bakso, dan sosis.","20K","","🍜"],
 ["Main Course","Mie Goreng Komplit","Telur, bakso, dan sosis.","20K","","🍝"],
 ["Pastries & Snacks","Roti Bakar Original","Roti bakar klasik.","16K","","🍞"],
 ["Pastries & Snacks","Roti Bakar Chocotiramisu","Roti bakar cokelat rasa tiramisu.","20K","Baru","🍞",1],
 ["Pastries & Snacks","Keju Aroma","Gulung keju renyah.","20K","Baru","🧀"],
 ["Pastries & Snacks","Kentang Goreng","Kentang goreng renyah.","18K","","🍟"],
 ["Pastries & Snacks","Risoles","Risoles isi gurih.","20K","","🥟"],
 ["Pastries & Snacks","Nugget","Nugget ayam.","22K","","🍗"],
 ["Pastries & Snacks","Snack Platter Aku","Kentang + nugget + sosis.","37K","","🍽️"],
 ["Pastries & Snacks","Snack Platter Kamu","Kentang + nugget + risoles.","42K","","🍽️"],
 ["Pastries & Snacks","Snack Platter Kita","Kentang + nugget + chicken wing.","47K","","🍽️"]
].map(r => { const prices = parsePrices(r[3]); return { cat: r[0], name: r[1], desc: r[2], price: fmtPrices(prices), prices, badge: r[4], emoji: r[5], img: "" }; });

/* ---------- add-on ----------
   [kelompok, nama, harga (pisahkan dengan |), badge (boleh kosong)]
   Foto: images/addon-<nama>.jpg atau diunggah lewat admin. */
const ADGROUPS = ["Add on minuman","Add on makanan"];
const DEFAULT_ADDONS = [
 ["Add on minuman","Cheese Cream","5K"],
 ["Add on minuman","Extra Shot","5K"],
 ["Add on minuman","Ice Cream","5K"],
 ["Add on minuman","Extra Sugar","5K"],
 ["Add on minuman","Extra Foam","5K"],
 ["Add on minuman","Oat Milk","7K","Baru"],
 ["Add on makanan","Kerupuk","5K"],
 ["Add on makanan","Telur Ceplok/Dadar","6K"],
 ["Add on makanan","Sambal Merah/Hijau","6K"],
 ["Add on makanan","Sambal Terasi","6K"],
 ["Add on makanan","Nasi Putih","6K"]
].map(r => { const prices = parsePrices(r[2]); return { group: r[0], name: r[1], price: fmtPrices(prices), prices, badge: r[3] || "", img: "" }; });

/* ---------- booking ---------- */
const DEFAULT_BOOKINGS = [ // katalog booking — harga normal boleh dikosongkan; foto: images/<file>.jpg
  { name: "Meeting Room Jhoni Anwar", price: "Rp1.500.000", old: "", file: "booking-jhoni-anwar", desc: "Ruang meeting untuk rapat dan kumpul tim." },
  { name: "Meeting Room Sutomo", price: "Rp2.250.000", old: "", file: "booking-sutomo", desc: "Ruang meeting untuk rapat dan kumpul tim." },
  { name: "Wedding / Event Package", price: "Rp1.500.000", old: "Rp2.500.000", file: "booking-wedding", desc: "Paket untuk wedding dan acara spesial." }
];

/* ---------- pengaturan umum (bisa diubah lewat admin > Pengaturan) ---------- */
const DEFAULT_SETTINGS = {
  wa: "628116683115",                       // nomor WhatsApp (format 62..., tanpa +)
  instagram: "https://instagram.com/kopkit.idn",
  tiktok: "https://www.tiktok.com/@tokokopikita",
  delivery: { GoFood: "https://food.grab.com/id/en/restaurant/toko-kopi-kita-abdul-muis-delivery/6-C3UUN2TUC2A3LX", GrabFood: "https://food.grab.com/id/en/restaurant/toko-kopi-kita-abdul-muis-delivery/6-C3UUN2TUC2A3LX", ShopeeFood: "https://shopee.co.id/universal-link/now-food/shop/615092?deep_and_deferred=1&shareChannel=whatsapp" },
  hours: "Buka 24 jam, setiap hari"
};
