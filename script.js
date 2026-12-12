function shoeSVG(c) {
  return `
  <svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 176 Q16 152 48 152 L372 152 Q408 152 402 182 Q396 206 360 206 L58 206 Q20 206 18 176Z" fill="${c.sole}"/>
    <path d="M30 192 L392 192" stroke="${c.accent}" stroke-width="6" stroke-linecap="round"/>
    <path d="M40 154 L58 78 Q66 42 104 46 L150 58 Q178 86 214 90 L290 104 Q384 120 398 154Z" fill="${c.upper}"/>
    <path d="M40 154 L58 78 Q66 42 104 46 L100 70 Q78 90 74 154Z" fill="${c.accent}"/>
    <path d="M300 106 Q384 120 398 154 L320 154 Q316 126 300 106Z" fill="${c.accent}" opacity=".9"/>
    <path d="M120 150 Q170 96 262 112" stroke="${c.sole}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M128 150 Q176 106 250 120" stroke="${c.upper}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M104 46 L150 58 L164 84 L120 72Z" fill="${c.sole}"/>
    <g stroke="${c.lace}" stroke-width="6" stroke-linecap="round">
      <line x1="158" y1="70" x2="188" y2="96"/><line x1="176" y1="64" x2="204" y2="90"/>
      <line x1="194" y1="62" x2="222" y2="88"/><line x1="212" y1="64" x2="240" y2="92"/>
      <line x1="230" y1="70" x2="258" y2="98"/>
    </g>
    <rect x="56" y="62" width="14" height="30" rx="5" fill="${c.sole}" transform="rotate(-10 63 77)"/>
  </svg>`;
}

/* floating accessories (generic shapes) */
const ACCESSORIES = {
  lace:  c => `<svg viewBox="0 0 100 60"><path d="M10 40 C10 5 45 5 50 30 C55 55 90 55 90 20" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/></svg>`,
  badge: c => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="${c}"/><text x="50" y="62" font-size="38" font-weight="800" fill="#111" text-anchor="middle" font-family="sans-serif">S.</text></svg>`,
  tag:   c => `<svg viewBox="0 0 120 70"><rect x="4" y="6" width="112" height="58" rx="8" fill="${c}" transform="rotate(-8 60 35)"/><text x="60" y="44" font-size="22" font-weight="800" text-anchor="middle" fill="#111" font-family="sans-serif" transform="rotate(-8 60 35)">SOLE</text></svg>`,
  star:  c => `<svg viewBox="0 0 100 100"><path d="M50 4 L61 38 L96 38 68 58 79 92 50 71 21 92 32 58 4 38 39 38Z" fill="${c}"/></svg>`,
  ring:  c => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="${c}" stroke-width="14"/></svg>`,
  bolt:  c => `<svg viewBox="0 0 100 100"><path d="M58 4 L22 56 H46 L38 96 L80 40 H54Z" fill="${c}"/></svg>`
};

/* ---------- slides ---------- */
const SLIDES = [
  { word: "Apex", name: "Apex High Crimson", tagline: "A court classic, rebuilt with a cushioned heel.",
    bg: ["#d1163a", "#52061a"],
    colorways: [
      { upper: "#f4f4f4", sole: "#ffffff", accent: "#d1163a", lace: "#222" },
      { upper: "#1b1b1b", sole: "#f1f1f1", accent: "#d1163a", lace: "#fff" } ],
    floaters: [
      { t: "badge", c: "#e9e9e9", x: 8,  y: 22, r: -12 },
      { t: "lace",  c: "#22090e", x: 78, y: 20, r: 10 },
      { t: "tag",   c: "#f4f4f4", x: 76, y: 66, r: -6 } ] },

  { word: "Volt", name: "Volt Runner Neon", tagline: "Reflective mesh. Built for night miles.",
    bg: ["#c7f23a", "#6f9a08"],
    colorways: [
      { upper: "#1c1c1c", sole: "#cfd2d4", accent: "#d6ff2e", lace: "#d6ff2e" },
      { upper: "#e8e8e8", sole: "#2b2b2b", accent: "#9be000", lace: "#222" } ],
    floaters: [
      { t: "lace", c: "#dde0d0", x: 7,  y: 24, r: -8 },
      { t: "bolt", c: "#111",    x: 82, y: 16, r: 8 },
      { t: "star", c: "#d6ff2e", x: 78, y: 70, r: 20 } ] },

  { word: "Dusk", name: "Dusk Low Panda", tagline: "Two tones. Zero fuss. Goes with everything.",
    bg: ["#2a6fc7", "#0c2f66"],
    colorways: [
      { upper: "#f6f6f6", sole: "#ffffff", accent: "#151515", lace: "#151515" },
      { upper: "#151515", sole: "#f6f6f6", accent: "#f6f6f6", lace: "#f6f6f6" } ],
    floaters: [
      { t: "lace", c: "#0e1a33", x: 6,  y: 20, r: 6 },
      { t: "ring", c: "#0e1a33", x: 84, y: 18, r: 0 },
      { t: "tag",  c: "#ededed", x: 78, y: 66, r: -4 } ] },

  { word: "Sand", name: "Sand Max Heritage", tagline: "Retro volume with a visible air heel.",
    bg: ["#e2c98f", "#a88a4c"],
    colorways: [
      { upper: "#ececec", sole: "#ffffff", accent: "#c8203a", lace: "#ffffff" },
      { upper: "#3a3a3a", sole: "#e8e8e8", accent: "#e2c98f", lace: "#e2c98f" } ],
    floaters: [
      { t: "tag",   c: "#c8203a", x: 78, y: 18, r: 8 },
      { t: "lace",  c: "#f4efe4", x: 80, y: 70, r: -10 },
      { t: "badge", c: "#c8203a", x: 7,  y: 66, r: 0 } ] }
];

/* ---------- DOM ---------- */
const $ = id => document.getElementById(id);
const stage = $("stage"), giant = $("giant"), shoeWrap = $("shoeWrap"),
      shoe = $("shoe"), floaters = $("floaters"), nameEl = $("name"), tagEl = $("tagline"),
      dotsEl = $("dots"), barsEl = $("bars"), countEl = $("count");

let index = 0, colorway = 0, busy = false;
const DURATION = 900;
$("total").textContent = String(SLIDES.length).padStart(2, "0");
SLIDES.forEach(() => barsEl.appendChild(document.createElement("i")));

/* ---------- render ---------- */
function renderContent() {
  const s = SLIDES[index];
  giant.textContent = s.word;
  nameEl.textContent = s.name;
  tagEl.textContent = s.tagline;
  countEl.textContent = String(index + 1).padStart(2, "0");
  shoe.innerHTML = shoeSVG(s.colorways[colorway]);
  floaters.innerHTML = s.floaters.map((f, i) =>
    `<div class="fl" style="left:${f.x}%;top:${f.y}%;--r:${f.r}deg;animation-delay:${-i * 1.7}s">${ACCESSORIES[f.t](f.c)}</div>`
  ).join("");
  dotsEl.innerHTML = "";
  s.colorways.forEach((cw, i) => {
    const d = document.createElement("div");
    d.className = "dot" + (i === colorway ? " active" : "");
    d.style.background = cw.upper;
    d.onclick = () => {
      colorway = i; shoe.innerHTML = shoeSVG(cw);
      [...dotsEl.children].forEach((x, j) => x.classList.toggle("active", j === i));
    };
    dotsEl.appendChild(d);
  });
  [...barsEl.children].forEach((b, i) => b.classList.toggle("active", i === index));
}

function setBackground(s) {
  document.documentElement.style.setProperty("--bg1", s.bg[0]);
  document.documentElement.style.setProperty("--bg2", s.bg[1]);
}

/* ---------- navigation ---------- */
function go(dir) {
  if (busy) return;
  busy = true;
  const next  = (index + dir + SLIDES.length) % SLIDES.length;
  const exit  = dir > 0 ? "out-left" : "out-right";
  const enter = dir > 0 ? "out-right" : "out-left";
  const info  = document.querySelector(".info");

  shoeWrap.classList.add(exit);
  [giant, floaters, info].forEach(e => e.classList.add("out"));

  setTimeout(() => {
    index = next; colorway = 0;
    setBackground(SLIDES[index]);
    renderContent();
    // park new shoe on the opposite side without animation, then glide in
    shoeWrap.classList.add("no-anim", enter);
    shoeWrap.classList.remove(exit);
    void shoeWrap.offsetWidth;
    shoeWrap.classList.remove("no-anim", enter);
    [giant, floaters, info].forEach(e => e.classList.remove("out"));
    setTimeout(() => (busy = false), DURATION - 300);
  }, 450);
}
$("next").onclick = () => go(1);
$("prev").onclick = () => go(-1);
addEventListener("keydown", e => {
  if (e.key === "ArrowRight") go(1);
  if (e.key === "ArrowLeft")  go(-1);
});
let wheelLock = 0;
addEventListener("wheel", e => {
  if (Date.now() - wheelLock < 1000) return;
  wheelLock = Date.now();
  go(e.deltaY + e.deltaX > 0 ? 1 : -1);
}, { passive: true });

/* swipe / drag */
let startX = null;
stage.addEventListener("pointerdown", e => (startX = e.clientX));
addEventListener("pointerup", e => {
  if (startX === null) return;
  const dx = e.clientX - startX; startX = null;
  if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
});

/* mouse parallax */
stage.addEventListener("mousemove", e => {
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  shoe.style.transform = `translate(${x * 24}px, ${y * 18}px) rotate(${x * 5}deg)`;
  floaters.style.transform = `translate(${x * -30}px, ${y * -22}px)`;
  giant.style.marginLeft = `${x * -20}px`;
});

/* autoplay (pauses on hover) */
let timer = setInterval(() => go(1), 6000);
stage.addEventListener("mouseenter", () => clearInterval(timer));
stage.addEventListener("mouseleave", () => (timer = setInterval(() => go(1), 6000)));

/* init */
setBackground(SLIDES[0]);
renderContent();