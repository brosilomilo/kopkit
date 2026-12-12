/* ==========================================================
   Kopkit — style.css
   Warna: putih (dasar), hitam (aksen), krem (hiasan kecil)
   Urutan: variabel, dasar, navbar, tombol, Home, kartu, menu,
   about/stories, outlets, footer, animasi, responsif
   ========================================================== */

/* variabel warna & ukuran */
:root {
  --k: #111;
  --w: #fff;
  --soft: #f5f5f3;
  --line: #e3e3df;
  --cream: #efe5d2;
  --mute: #6a6661;
  --r: 12px;
}

* {
  box-sizing: border-box;
  margin: 0;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 76px;
}

body {
  font-family: 'DM Sans', system-ui, sans-serif;
  background: var(--w);
  color: var(--k);
  line-height: 1.65;
}

h1,
h2,
h3,
.logo span,
.flogo,
figcaption {
  font-family: 'Gochi Hand', 'Comic Sans MS', cursive;
  font-weight: 400;
  line-height: 1.1;
}

h2 {
  font-size: clamp(2rem,5vw,2.9rem);
}

h3 {
  font-size: 1.45rem;
}

a {
  color: inherit;
}

.wrap {
  max-width: 1120px;
  margin: auto;
  padding: 0 20px;
}

.sec {
  padding-top: 64px;
  padding-bottom: 64px;
}

.center {
  text-align: center;
  margin-top: 32px;
}

.sub {
  color: var(--mute);
  margin: 8px 0 26px;
}

.ph1 {
  font-size: clamp(2.8rem,8vw,4.6rem);
}

.dash {
  display: block;
  width: 56px;
  height: 6px;
  background: var(--cream);
  border-radius: 3px;
  margin-top: 14px;
  box-shadow: 0 0 0 1px var(--k) inset;
}

.link {
  font-weight: 700;
  text-underline-offset: 4px;
  text-decoration-color: var(--k);
}

:focus-visible {
  outline: 3px solid var(--k);
  outline-offset: 3px;
}

/* nav */
.nav {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 20px;
  background: rgba(255,255,255,.68);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(0,0,0,.08);
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.logo span {
  font-size: 1.9rem;
}

.logo img {
  height: 42px;
  mix-blend-mode: multiply;
}

.nav nav {
  display: flex;
  gap: 26px;
}

.nav nav a {
  text-decoration: none;
  font-weight: 500;
  padding: 4px 0;
  border-bottom: 2px solid transparent;
  transition: border-color .3s;
}

.nav nav a:hover,
.nav nav a.on {
  border-color: var(--k);
}

.burger {
  display: none;
  background: none;
  border: 0;
  width: 40px;
  height: 40px;
  cursor: pointer;
}

.burger span {
  display: block;
  height: 2px;
  background: var(--k);
  margin: 7px 8px;
}

.nav .only-mobile {
  display: none;
}

/* navbar transparan di atas hero (Home), jadi putih buram setelah scroll */
.nav {
  transition: background .4s ease, border-color .4s ease, color .4s ease;
}

.nav.clear {
  background: transparent;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  border-bottom-color: transparent;
}

/* buttons */
.btn {
  display: inline-block;
  background: var(--k);
  color: var(--w);
  border: 2px solid var(--k);
  border-radius: 999px;
  padding: 12px 26px;
  font: 700 1rem 'DM Sans',sans-serif;
  text-decoration: none;
  cursor: pointer;
  transition: background .3s, color .3s;
}

.btn:hover {
  background: var(--w);
  color: var(--k);
}

.btn-sm {
  padding: 8px 20px;
  font-size: .92rem;
}

.btn-light {
  background: var(--w);
  color: var(--k);
  border-color: var(--w);
}

.btn-light:hover {
  background: transparent;
  color: var(--w);
}

.btn-ghost {
  background: transparent;
  color: var(--w);
  border-color: var(--w);
}

.btn-ghost:hover {
  background: var(--w);
  color: var(--k);
}

.btn-ghost-d {
  background: transparent;
  color: var(--k);
  margin-top: 14px;
}

.btn-ghost-d:hover {
  background: var(--k);
  color: var(--w);
}

/* hero: teks di kiri, foto lengkung (arch) di kanan (foto, posisi, zoom diatur dari admin) */
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  margin-top: calc(var(--nav-h, 63px) * -1);
  padding-top: var(--nav-h, 63px);
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  color: var(--k);
  background:
    linear-gradient(to bottom, transparent calc(100% - 160px), var(--w) 100%),
    radial-gradient(ellipse at 72% 48%, #f4eedf 0%, var(--w) 62%);
}

/* pola garis biji kopi, tipis dan monokrom */
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  -webkit-mask-image: linear-gradient(to bottom, #000 62%, transparent 96%);
  mask-image: linear-gradient(to bottom, #000 62%, transparent 96%);
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180' fill='none' stroke='%23111' stroke-opacity='.05' stroke-width='1.6'%3E%3Cg transform='rotate(35 45 50)'%3E%3Cellipse cx='45' cy='50' rx='16' ry='25'/%3E%3Cpath d='M45 26c-8 10 8 14 0 24s8 14 0 24'/%3E%3C/g%3E%3Cg transform='rotate(-30 130 130)'%3E%3Cellipse cx='130' cy='130' rx='16' ry='25'/%3E%3Cpath d='M130 106c-8 10 8 14 0 24s8 14 0 24'/%3E%3C/g%3E%3Cpath d='M120 30c14-14 36-14 46 0-14 12-34 14-46 0zM143 30l-20 8'/%3E%3C/svg%3E");
}

.hero-in {
  max-width: 1120px;
  margin: auto;
  padding: 36px 20px 64px;
  width: 100%;
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  gap: 48px;
  align-items: center;
}

.hero h1 {
  font-size: clamp(2.3rem,5vw,3.9rem);
}

.hero-line {
  display: block;
  width: 240px;
  max-width: 70%;
  height: 6px;
  background: var(--cream);
  border-radius: 3px;
  box-shadow: 0 0 0 1px var(--k) inset;
  margin: 14px 0 24px;
}

.hero-icons {
  display: flex;
  gap: 26px;
  margin-bottom: 22px;
}

.hero-icons div {
  display: grid;
  justify-items: center;
  gap: 2px;
  font: 400 1.1rem 'Gochi Hand','Comic Sans MS',cursive;
  color: var(--k);
}

.hero-icons svg {
  width: 38px;
  height: 38px;
  fill: none;
  stroke: var(--k);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hero p {
  max-width: 46ch;
  font-size: 1.1rem;
  color: var(--mute);
  margin-bottom: 28px;
}

.cta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.hero .cta .btn {
  margin-top: 0;
}

/* foto lengkung (arch) */
.hero-art {
  position: relative;
  width: min(100%,470px,56vh);
  margin: 34px 36px 24px auto;
}

.hero-photo {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4/5;
  border-radius: 50% 50% 12px 12px / 40% 40% 12px 12px;
  background: var(--soft);
}

/* jendela kayu + daun, gaya gambar tangan (images/hero-window.svg) */
.hero-art::after {
  content: "";
  position: absolute;
  left: -15%;
  top: -12%;
  width: 130%;
  height: 124%;
  z-index: 1;
  pointer-events: none;
  background: url(images/hero-window.svg) center/100% 100% no-repeat;
}

.hero-photo::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--hero-img, url(images/hero.jpg)) var(--hero-x, 50%) var(--hero-y, 50%)/cover;
  transform: scale(var(--hero-zoom, 1));
  transform-origin: var(--hero-x, 50%) var(--hero-y, 50%);
}

.hero-badge {
  position: absolute;
  z-index: 2;
  left: -34px;
  bottom: -28px;
  width: clamp(92px,16vw,132px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--cream);
  color: var(--k);
  border: 2px solid var(--k);
  display: grid;
  place-items: center;
  text-align: center;
  font: 400 clamp(1.3rem,2.6vw,1.8rem)/1 'Gochi Hand','Comic Sans MS',cursive;
  transform: rotate(-8deg);
  box-shadow: 0 8px 20px #0002;
}

/* sosial di tepi kiri */
.hero-social {
  position: absolute;
  left: 0;
  bottom: 14%;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 14px 10px;
  background: var(--cream);
  border: 2px solid var(--k);
  border-left: 0;
  border-radius: 0 10px 10px 0;
}

.hero-social a {
  display: block;
  width: 22px;
  height: 22px;
  color: var(--k);
}

.hero-social svg {
  display: block;
  width: 100%;
  height: 100%;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hero h1,
.hero-line,
.hero-icons,
.hero p,
.hero .cta,
.hero-art {
  animation: fade 1.4s ease both;
}

.hero-line {
  animation-delay: .2s;
}

.hero-icons {
  animation-delay: .3s;
}

.hero p {
  animation-delay: .4s;
}

.hero .cta {
  animation-delay: .7s;
}

.hero-art {
  animation-delay: .5s;
}

@media (max-width: 820px) {
  .hero-in {
    grid-template-columns: 1fr;
    gap: 36px;
    padding-top: 24px;
  }
  .hero-art {
    order: -1;
    width: min(74%,360px);
    margin: 20px auto 0;
  }
  /* sosial tetap tampil di HP: tab kertas di tepi kiri, dekat badge 24 jam */
  .hero-social {
    /* di dalam .hero-art: menempel tepi layar, tepat di atas badge 24 jam */
    left: calc(50% - 50vw);
    bottom: calc(clamp(92px,16vw,132px) - 18px);
    z-index: 3;
    gap: 14px;
    padding: 12px 8px;
  }
  .hero-social a {
    width: 20px;
    height: 20px;
  }
}

@keyframes fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* intro */
.intro {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 48px;
  align-items: start;
}

.intro p {
  margin-bottom: 14px;
  font-size: 1.08rem;
}

/* etalase */
.showcase {
  align-items: start;
  display: grid;
  grid-template-columns: repeat(4,1fr);
  gap: 22px;
  margin-top: 28px;
}

.frame {
  background: var(--w);
  border: 2px solid var(--k);
  border-radius: 6px;
  padding: 10px 10px 14px;
}

.pic {
  position: relative;
  overflow: hidden;
  aspect-ratio: 3/4;
  background: var(--soft);
  border-radius: 2px;
}

.pic::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--i) var(--x, 50%) var(--y, 50%)/cover;
  transform: scale(var(--z, 1));
  transform-origin: var(--x, 50%) var(--y, 50%);
}

.frame figcaption {
  margin-top: 12px;
  font-size: 1.25rem;
  text-align: center;
}

.showcase .frame:nth-child(even) {
  margin-top: 28px;
}

/* sections */
.dark {
  background: var(--k);
  color: var(--w);
}

.dark .sub {
  color: #bdb8b0;
}

.soft {
  background:
    radial-gradient(ellipse 70% 55% at 50% 50%, rgba(239,229,210,.38), transparent 70%),
    linear-gradient(180deg, var(--w) 0, var(--soft) 140px, var(--soft) calc(100% - 140px), var(--w) 100%);
}

/* fasilitas: jalur roadmap, kiri-kanan berselang-seling */
.center-t {
  text-align: center;
}

.sub.center-t {
  max-width: 52ch;
  margin: 8px auto 40px;
}

.road {
  position: relative;
  display: grid;
  gap: 34px;
  max-width: 880px;
  margin: 0 auto;
}

.road::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  border-left: 2px dashed var(--k);
  transform: translateX(-1px);
}

.road-cap {
  position: relative;
  z-index: 1;
  justify-self: center;
  background: var(--k);
  color: var(--w);
  font: 400 1.2rem/1.2 'Gochi Hand','Comic Sans MS',cursive;
  padding: 5px 20px;
  border-radius: 999px;
}

.stop {
  display: grid;
  grid-template-columns: 1fr 64px 1fr;
  gap: 0 28px;
  align-items: center;
}

.st-node {
  grid-column: 2;
  grid-row: 1;
  position: relative;
  z-index: 1;
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--cream);
  border: 2px solid var(--k);
}

.st-node svg {
  width: 30px;
  height: 30px;
  fill: none;
  stroke: var(--k);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.st-txt {
  grid-row: 1;
}

.stop.l .st-txt {
  grid-column: 1;
  text-align: right;
}

.stop.r .st-txt {
  grid-column: 3;
}

.st-txt h3 {
  font-size: 1.7rem;
}

.st-txt p {
  margin-top: 4px;
  color: var(--mute);
  font-size: .95rem;
  max-width: 32ch;
}

.stop.l .st-txt p {
  margin-left: auto;
}

@media (max-width: 820px) {
  .road::before {
    left: 32px;
  }
  .road-cap {
    justify-self: start;
  }
  .stop {
    grid-template-columns: 64px 1fr;
    gap: 0 18px;
  }
  .st-node {
    grid-column: 1;
  }
  .stop.l .st-txt,
  .stop.r .st-txt {
    grid-column: 2;
    text-align: left;
  }
  .stop.l .st-txt p {
    margin-left: 0;
  }
}

.band {
  background: linear-gradient(180deg, var(--w) 0%, var(--soft) 45%, #f0e9da 100%);
  text-align: center;
  padding: 56px 20px;
  display: grid;
  gap: 18px;
  justify-items: center;
}

/* cards */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill,minmax(230px,1fr));
  gap: 20px;
}

.grid3 {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(250px,1fr));
  gap: 20px;
}

.card {
  background: var(--w);
  border: 1px solid var(--line);
  border-radius: var(--r);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.pad {
  padding: 22px;
}

.card.pad h3 {
  margin-bottom: 6px;
}

.thumb {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4/3;
  display: grid;
  place-items: center;
  font-size: 3rem;
  background: var(--soft);
}

.thumb>span:not(.badge) {
  filter: grayscale(1);
}

.thumb img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badge {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 1;
  background: var(--k);
  color: var(--w);
  font-size: .75rem;
  font-weight: 700;
  padding: 3px 11px;
  border-radius: 6px;
}

.badge.baru {
  background: var(--cream);
  color: var(--k);
  border: 1px solid var(--k);
}

.cbody {
  padding: 14px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.cbody h3 {
  font-size: 1.35rem;
}

.cbody p {
  font-size: .9rem;
  color: var(--mute);
  flex: 1;
}

.price {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 8px;
  font-weight: 700;
  margin-top: 6px;
}

.price .pr {
  white-space: nowrap;
}

.price .pl {
  font-weight: 500;
  color: var(--mute);
}

.price .sep {
  color: var(--mute);
  font-weight: 400;
}

.stars {
  letter-spacing: 3px;
}

.rev p {
  margin: 8px 0 12px;
}

.rev small {
  color: var(--mute);
}

/* menu */
.tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 6px;
  margin-bottom: 22px;
}

.tabs button {
  flex: none;
  border: 2px solid var(--k);
  background: transparent;
  color: var(--k);
  padding: 8px 20px;
  border-radius: 999px;
  font: 700 .95rem 'DM Sans',sans-serif;
  cursor: pointer;
  transition: background .3s, color .3s;
}

.tabs button.on {
  background: var(--k);
  color: var(--w);
}

.addon {
  margin-top: 40px;
}

.addon h4 {
  font: 400 1.5rem 'Gochi Hand','Comic Sans MS',cursive;
  margin: 20px 0 12px;
}

.addon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill,minmax(150px,1fr));
  gap: 16px;
  align-items: start;
}

.addon-grid .frame {
  position: relative;
  text-align: center;
  padding: 10px 10px 16px;
  display: grid;
  gap: 2px;
}

.addon-grid .frame b {
  font: 400 1.2rem 'Gochi Hand','Comic Sans MS',cursive;
}

.addon-grid .frame:not(:has(.add-img)) {
  padding-top: 22px;
}

.addon-grid .add-pic {
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 2px;
  margin-bottom: 8px;
}

.addon-grid .add-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.addon-grid .price {
  justify-content: center;
  margin-top: 0;
  font-weight: 400;
}

.addon-grid .badge {
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
}

.order {
  margin-top: 24px;
  background: var(--k);
  color: var(--w);
  border-radius: var(--r);
  padding: 26px;
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  justify-content: space-between;
  align-items: center;
}

.order-btns {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.order .btn {
  background: var(--w);
  color: var(--k);
  border-color: var(--w);
}

.order .btn:hover {
  background: transparent;
  color: var(--w);
}

/* about & stories */
.two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  margin-top: 20px;
}

.two p {
  margin: 12px 0;
}

.img {
  aspect-ratio: 4/5;
  border-radius: var(--r);
  background: var(--i) center/cover,var(--soft);
}

.masonry {
  columns: 3 200px;
  column-gap: 14px;
  margin-top: 18px;
}

.masonry div {
  break-inside: avoid;
  margin-bottom: 14px;
  border-radius: var(--r);
  background: var(--i) center/cover,var(--soft);
  min-height: 180px;
}

.stories {
  display: grid;
  gap: 48px;
  margin-top: 24px;
}

.story {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px;
  align-items: center;
}

.story:nth-child(even) .img {
  order: 2;
}

.story .img {
  aspect-ratio: 1;
}

.story small {
  display: inline-block;
  background: var(--cream);
  border: 1px solid var(--k);
  border-radius: 6px;
  padding: 1px 10px;
  font-weight: 700;
  margin-bottom: 10px;
}

.story h3 {
  font-size: 2rem;
  margin-bottom: 8px;
}

/* outlets */
.loc {
  align-items: stretch;
  margin: 0 0 20px;
}

.info h3 {
  font-size: 2rem;
  margin-bottom: 10px;
}

.info dl {
  display: grid;
  gap: 12px;
  margin-top: 10px;
}

.info dt {
  font-weight: 700;
}

.info dd {
  margin: 0;
  color: var(--mute);
}

.mapbox {
  min-height: 320px;
  border-radius: var(--r);
  overflow: hidden;
  background: var(--soft);
  border: 1px solid var(--line);
}

.mapbox iframe {
  width: 100%;
  height: 100%;
  min-height: 320px;
  border: 0;
  filter: grayscale(1);
}

.contact {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-top: 60px;
}

.contact.one {
  grid-template-columns: 1fr;
}

.contact .btn {
  margin-top: 10px;
}

form label {
  display: block;
  font-weight: 500;
  margin-bottom: 12px;
  font-size: .92rem;
}

form input,
form select,
form textarea {
  display: block;
  width: 100%;
  margin-top: 4px;
  padding: 11px 12px;
  border: 1.5px solid var(--line);
  border-radius: 10px;
  font: inherit;
  background: var(--w);
}

form input:focus,
form select:focus,
form textarea:focus {
  border-color: var(--k);
  outline: 0;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

/* footer, dialog */
footer {
  background: var(--k);
  color: #bdb8b0;
  padding-top: 48px;
}

.foot {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(220px,1fr));
  gap: 28px;
}

.flogo {
  font-size: 2.2rem;
  color: var(--w);
}

footer strong {
  color: var(--w);
}

footer a {
  color: var(--w);
  display: block;
  margin-bottom: 4px;
}

/* footer: Instagram & TikTok cukup logo */
footer .fsoc {
  display: flex;
  gap: 12px;
  margin-top: 10px;
}

footer .fsoc a {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin: 0;
  border: 1px solid #ffffff55;
  border-radius: 50%;
}

.fsoc svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.copy {
  text-align: center;
  font-size: .85rem;
  padding: 30px 20px;
  color: #8a857e;
}

dialog {
  margin: auto;
  border: 0;
  border-radius: var(--r);
  padding: 26px;
  width: min(92vw,420px);
  background: var(--w);
}

dialog h3 {
  margin-bottom: 14px;
}

dialog::backdrop {
  background: #000a;
}

#locList {
  display: grid;
  gap: 10px;
  margin-top: 14px;
}

#locList button {
  text-align: left;
  border: 1.5px solid var(--k);
  background: var(--w);
  border-radius: 10px;
  padding: 12px 14px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background .3s;
}

#locList button:hover {
  background: var(--soft);
}

#locList small {
  display: block;
  color: var(--mute);
  font-weight: 400;
}

/* animasi fade */
.page {
  display: none;
}

.page.on {
  display: block;
  animation: fade .7s ease;
}

.js .rv {
  opacity: 0;
  transition: opacity 1.1s ease calc(var(--d, 0s));
}

.js .rv.in {
  opacity: 1;
}

/* responsif */
@media (max-width: 900px) {
  .showcase {
    grid-template-columns: repeat(2,1fr);
  }
  .nav nav {
    gap: 18px;
  }
}

@media (max-width: 820px) {
  /* tombol garis dua: berubah jadi X saat menu terbuka */
  .burger {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 7px;
  }
  .burger span {
    width: 24px;
    margin: 0;
    transition: transform .35s ease;
  }
  .burger[aria-expanded="true"] span:first-child {
    transform: translateY(4.5px) rotate(45deg);
  }
  .burger[aria-expanded="true"] span:last-child {
    transform: translateY(-4.5px) rotate(-45deg);
  }
  .hide-mobile {
    display: none;
  }
  .nav .only-mobile {
    display: inline-block;
    margin-top: 8px;
    text-align: center;
    color: var(--w);
  }
  /* laci menu: setengah lebar layar di kanan, maksimal seperempat tinggi layar, bisa di-scroll */
  .nav nav {
    position: absolute;
    top: calc(100% + 6px);
    right: 12px;
    left: auto;
    width: 50%;
    min-width: 180px;
    max-width: 280px;
    max-height: 25vh;
    max-height: 25svh;
    overflow-y: auto;
    overscroll-behavior: contain;
    flex-direction: column;
    align-items: flex-end;
    text-align: right;
    gap: 6px;
    padding: 12px 18px 14px;
    background: rgba(255,255,255,.97);
    scrollbar-width: thin;
    scrollbar-color: var(--k) transparent;
    border: 1px solid var(--line);
    border-radius: 14px;
    box-shadow: 0 12px 30px rgba(0,0,0,.12);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-8px);
    pointer-events: none;
    transition: opacity .3s ease, transform .3s ease, visibility .3s;
  }
  .nav nav.open {
    opacity: 1;
    visibility: visible;
    transform: none;
    pointer-events: auto;
  }
  .nav nav a {
    flex: none;
  }
  /* petunjuk scroll: pudar putih + panah kecil di bawah laci, muncul selama masih ada menu di bawahnya */
  .nav nav::after {
    content: "";
    flex: none;
    position: sticky;
    bottom: -14px;
    align-self: stretch;
    height: 38px;
    margin: -38px -18px -14px;
    background:
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='10' viewBox='0 0 16 10' fill='none' stroke='%23111' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2 2l6 6 6-6'/%3E%3C/svg%3E") center bottom 8px / 16px 10px no-repeat,
      linear-gradient(rgba(255,255,255,0), #fff 75%);
    pointer-events: none;
    opacity: 0;
    transition: opacity .25s ease;
  }
  .nav nav.more::after {
    opacity: 1;
    animation: nudge 1.6s ease-in-out infinite;
  }
  .two,
  .contact,
  .story,
  .intro {
    grid-template-columns: 1fr;
  }
  .story:nth-child(even) .img {
    order: 0;
  }
  .img {
    aspect-ratio: 4/3;
  }
  .showcase .frame:nth-child(even) {
    margin-top: 0;
  }
}

@keyframes nudge {
  0%, 100% {
    background-position: center bottom 8px, 0 0;
  }
  50% {
    background-position: center bottom 4px, 0 0;
  }
}

@media (prefers-reduced-motion:reduce) {
  * {
    animation: none!important;
    transition: none!important;
    scroll-behavior: auto!important;
  }
  .js .rv {
    opacity: 1;
  }
}

/* navbar lebih rapat di layar sedang */
@media (min-width: 821px) and (max-width: 1000px) {
  .nav nav {
    gap: 11px;
    font-size: .9rem;
  }
}

/* menu: 3 kolom di tablet, 2 kolom di HP */
@media (max-width: 820px) {
  .grid {
    grid-template-columns: repeat(3,1fr);
    gap: 14px;
  }
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: repeat(2,1fr);
    gap: 12px;
  }
  .grid .cbody {
    padding: 10px 12px 14px;
  }
  .grid .cbody h3 {
    font-size: 1.1rem;
  }
  .grid .cbody p {
    font-size: .8rem;
    line-height: 1.45;
  }
  .grid .price {
    font-size: .85rem;
    gap: 0 6px;
  }
  .grid .badge {
    top: 6px;
    left: 6px;
    font-size: .68rem;
    padding: 2px 8px;
  }
}
