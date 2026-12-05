// Multilingual Love Heart — loveYou (Python/turtle) loyihasining JavaScript varianti.

// ---------- Sozlamalar ----------
const SC = 21;          // yurak masshtabi
const OY = 20;          // yurakni vertikal siljitish
const DURATION = 10;    // chizish davomiyligi (sekund)
const TICK = 16;        // animatsiya qadami (ms)
const ANIM = 42;        // bitta so'zning animatsiya kadrlari
const LIFT = 34;        // so'z qancha balanddan tushadi
const GAP = 7;          // so'zlar orasidagi masofa
const SIZES = [9, 10, 11, 12];   // shrift o'lchamlari (pt)
const FONT = "Arial, 'Noto Sans', sans-serif";
const BG = "#060208";
const W = 800, H = 800; // mantiqiy o'lcham (ekranga moslab kattalashtiriladi)
const PT = 96 / 72;     // pt -> px

const PHRASES = [
  // O'zbek va qo'shni xalqlar
  "Seni sevaman", "Men seni sevaman", "Мен сени севаман", "Seni seviyorum",
  "Mən səni sevirəm", "Мен сені сүйемін", "Мен сени сүйөм", "Ман туро дӯст медорам",
  "Men seni söýýärin", "Мин сине яратам", "Мин һине яратам", "مەن سېنى سۆيىمەن",
  "Би чамд хайртай",
  // Slavyan
  "Я тебя люблю", "Я тебе кохаю", "Я цябе кахаю", "Kocham cię", "Miluji tě",
  "Ľúbim ťa", "Ljubim te", "Volim te", "Волим те", "Обичам те", "Те сакам",
  // Yevropa
  "I love you", "Te quiero", "Te amo", "Eu te amo", "T'estimo", "Quérote",
  "Maite zaitut", "Je t'aime", "Ti amo", "Amo te", "Ich liebe dich", "Ik hou van jou",
  "Ek is lief vir jou", "Ik hâld fan dy", "Ech hunn dech gär", "Jeg elsker dig",
  "Jeg elsker deg", "Jag älskar dig", "Ég elska þig", "Minä rakastan sinua",
  "Ma armastan sind", "Es tevi mīlu", "Aš tave myliu", "Szeretlek", "Te iubesc",
  "Të dua", "Σ' αγαπώ", "Tá grá agam duit", "Rwy'n dy garu di", "Tha gaol agam ort",
  "Inħobbok", "Mi amas vin",
  // Kavkaz va Yaqin Sharq
  "მიყვარხარ", "Ես քեզ սիրում եմ", "أحبك", "אני אוהב אותך",
  "دوستت دارم", "مجھے تم سے محبت ہے", "Ez te hez dikim", "איך האב דיך ליב",
  // Janubiy Osiyo
  "मैं तुमसे प्यार करता हूँ", "আমি তোমাকে ভালোবাসি", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ",
  "હું તને પ્રેમ કરું છું", "मी तुझ्यावर प्रेम करतो", "நான் உன்னை காதலிக்கிறேன்",
  "నేను నిన్ను ప్రేమిస్తున్నాను", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ",
  "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു", "म तिमीलाई माया गर्छु", "මම ඔබට ආදරෙයි",
  // Sharqiy va Janubi-sharqiy Osiyo
  "我爱你", "我愛你", "愛してる", "사랑해", "ฉันรักเธอ", "ຂ້ອຍຮັກເຈົ້າ",
  "ខ្ញុំស្រលាញ់អ្នក", "ချစ်တယ်", "Anh yêu em", "Aku cinta kamu", "Saya cintakan awak",
  "Mahal kita", "Gihigugma tika", "Aku tresna sampeyan",
  // Afrika
  "እወድሃለሁ", "Nakupenda", "Mo nifẹ rẹ", "Hụrụ m gị n'anya", "Ina son ka",
  "Ngiyakuthanda", "Ndiyakuthanda", "Ndinokuda", "Waan ku jecelahay", "Tiako ianao",
  "Ndagukunda", "Nalingi yo", "Naa la bëgg", "Kea o rata", "Ke a go rata",
  // Okeaniya va Amerika
  "Aloha au iā ʻoe", "Aroha ahau ki a koe", "Ou te alofa ia te oe",
  "ʻOku ou ʻofa ʻia koe", "Au domoni iko", "Mwen renmen w", "Munayki", "Rohayhu",
];

// ---------- Yordamchilar ----------
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = mulberry32(11);
const uniform = (a, b) => a + (b - a) * random();
const choice = (arr) => arr[Math.floor(random() * arr.length)];
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

const clamp = (v) => Math.max(0, Math.min(1, v));
const mix = (a, b, k) => a.map((p, i) => p + (b[i] - p) * k);
const dim = (c, k) => c.map((v) => v * k);
const hx = (c) =>
  "#" + c.map((v) => Math.floor(clamp(v) * 255).toString(16).padStart(2, "0")).join("");

const BGC = [1, 3, 5].map((i) => parseInt(BG.slice(i, i + 2), 16) / 255);
const FLASH = [1.0, 0.78, 0.78];

// ---------- Canvas ----------
const canvas = document.getElementById("heart");
const ctx = canvas.getContext("2d");

function resize() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  const k = Math.min(canvas.width / W, canvas.height / H);
  ctx.setTransform(k, 0, 0, k,
    (canvas.width - W * k) / 2, (canvas.height - H * k) / 2);
}
window.addEventListener("resize", resize);
resize();

const fontStr = (size, extra = 0) => `bold ${(size + extra) * PT}px ${FONT}`;
function measure(text, size) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.font = fontStr(size);
  const w = ctx.measureText(text).width;
  ctx.restore();
  return w;
}

// ---------- Yurak geometriyasi ----------
function heart(a) {
  const x = 16 * Math.sin(a) ** 3;
  const y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
  return [x * SC, y * SC + OY];
}

const POLY = Array.from({ length: 720 }, (_, i) => heart((2 * Math.PI * i) / 720));
const EDGES = POLY.map((p, i) => [p, POLY[(i + 1) % POLY.length]]);
const YMAX = Math.max(...POLY.map((p) => p[1]));
const YMIN = Math.min(...POLY.map((p) => p[1]));
const CY = (YMAX + YMIN) / 2;

function spans(y) {
  const xs = [];
  for (const [[x1, y1], [x2, y2]] of EDGES) {
    if ((y1 <= y && y < y2) || (y2 <= y && y < y1)) {
      xs.push(x1 + ((y - y1) * (x2 - x1)) / (y2 - y1));
    }
  }
  xs.sort((a, b) => a - b);
  const out = [];
  for (let i = 0; i + 1 < xs.length; i += 2) out.push([xs[i], xs[i + 1]]);
  return out;
}

function intersect(A, B) {
  const out = [];
  for (const a of A) {
    for (const b of B) {
      const lo = Math.max(a[0], b[0]);
      const hi = Math.min(a[1], b[1]);
      if (hi - lo > 14) out.push([lo, hi]);
    }
  }
  return out;
}

const radial = (x, y) => Math.hypot(x / (16 * SC), (y - CY) / (14.5 * SC));

// ---------- So'zlarni joylashtirish ----------
function* phraseCycle() {
  while (true) {
    const order = PHRASES.slice();
    shuffle(order);
    yield* order;
  }
}

function build() {
  const cycle = phraseCycle();
  const rowH = Math.max(...SIZES.map((z) => z * PT * 1.15)) + 4;
  const half = rowH / 2;
  const placed = [];

  let y = YMAX - half;
  while (y > YMIN + half) {
    const row = intersect(spans(y + half), spans(y - half));

    for (let [lo, hi] of row) {
      lo += 4;
      hi -= 4;
      let cur = lo + uniform(0, 8);
      const line = [];

      while (true) {
        let fit = null;
        for (let t = 0; t < 10; t++) {
          const text = cycle.next().value;
          const size = choice(SIZES);
          const w = measure(text, size);
          if (cur + w <= hi) { fit = { text, size, w }; break; }
        }
        if (!fit) break;
        line.push({ x: cur + fit.w / 2, text: fit.text, size: fit.size, w: fit.w });
        cur += fit.w + GAP;
      }

      if (!line.length) continue;

      if (line.length > 1) {
        const last = line[line.length - 1];
        const left = hi - (last.x + last.w / 2);
        line.forEach((it, i) => { it.x += (left * i) / (line.length - 1); });
      } else {
        line[0].x = (lo + hi) / 2;
      }

      line.forEach((it, i) => {
        placed.push({
          x: it.x, y, text: it.text, size: it.size,
          edge: i === 0 || i === line.length - 1,
        });
      });
    }
    y -= rowH;
  }

  const wine = [0.58, 0.0, 0.09];
  const crimson = [0.90, 0.05, 0.14];
  const blood = [0.98, 0.10, 0.16];
  for (const p of placed) {
    const rad = Math.min(1, radial(p.x, p.y));
    let base = mix(wine, crimson, 0.25 + 0.75 * rad);
    base = mix(base, blood, uniform(0, 0.35) + (p.edge ? 0.3 : 0));
    p.color = base.map((v) => Math.min(1, v));
    p.rad = rad;
  }

  const edges = placed.filter((p) => p.edge);
  const inner = placed.filter((p) => !p.edge);
  edges.sort((a, b) =>
    ((Math.atan2(a.x, a.y - CY) + 2 * Math.PI) % (2 * Math.PI)) -
    ((Math.atan2(b.x, b.y - CY) + 2 * Math.PI) % (2 * Math.PI)));
  inner.sort((a, b) => (-a.rad + uniform(0, 0.08)) - (-b.rad + uniform(0, 0.08)));
  return edges.concat(inner);
}

// ---------- Animatsiya ----------
const ORDER = build();
const RATE = ORDER.length / ((DURATION * 1000) / TICK);
const spawned = [];          // paydo bo'lgan so'zlar (chizish tartibida)
const shimmerUntil = new Map();
let nextIdx = 0;
let acc = 0;
let lastShimmer = 0;

function spawn(p) {
  p.f = 0;
  p.dx = uniform(-10, 10);
  p.px = p.x; p.py = -p.y - LIFT;
  p.cMain = BGC; p.cHalo = BGC; p.cShadow = BGC;
  p.done = false;
  spawned.push(p);
}

function animate(p) {
  if (p.done) return;
  p.f++;
  const u = clamp(p.f / ANIM);
  const e = 1 - (1 - u) ** 3;
  const c = p.color;
  const y = -p.y;

  p.px = p.x + p.dx * (1 - e);
  p.py = y - (1 - e) * LIFT;
  p.cShadow = mix(BGC, dim(c, 0.30), e);
  p.cHalo = mix(BGC, dim(c, 0.20), e * e);
  const flash = 0.75 * Math.sin(Math.PI * clamp((u - 0.55) / 0.45));
  p.cMain = mix(mix(BGC, c, e ** 1.5), FLASH, flash);

  if (u >= 1) {
    p.px = p.x; p.py = y;
    p.cMain = c;
    p.done = true;
  }
}

function tick() {
  acc += RATE;
  while (acc >= 1 && nextIdx < ORDER.length) {
    acc -= 1;
    spawn(ORDER[nextIdx++]);
  }
  for (const p of spawned) animate(p);
}

function shimmer(now) {
  if (nextIdx < ORDER.length || !spawned.every((p) => p.done)) return;
  if (now - lastShimmer < 140) return;
  lastShimmer = now;
  shimmerUntil.set(choice(spawned), now + 260);
}

function drawText(text, size, x, y, color, extra = 0) {
  ctx.font = fontStr(size, extra);
  ctx.fillStyle = hx(color);
  ctx.fillText(text, x, y);
}

function render(now) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.restore();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const cx = W / 2, cy = H / 2;

  for (const p of spawned) {
    const sx = cx + p.px, sy = cy + p.py;
    const settled = p.done;
    drawText(p.text, p.size, sx + 2, (settled ? cy - p.y : sy) + 3, p.cShadow);
    drawText(p.text, p.size, sx, sy, p.cHalo, 1);
    let col = p.cMain;
    const until = shimmerUntil.get(p);
    if (until) {
      if (now < until) col = mix(p.color, FLASH, 0.6);
      else shimmerUntil.delete(p);
    }
    drawText(p.text, p.size, sx, sy, col);
  }
}

// Qat'iy vaqt qadami (TICK ms) bilan ishlaydigan sikl
let last = performance.now();
let carry = 0;
function loop(now) {
  carry += now - last;
  last = now;
  if (carry > 250) carry = 250;
  while (carry >= TICK) { tick(); carry -= TICK; }
  shimmer(now);
  render(now);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
