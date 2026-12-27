/* ===== מנוע הציור של הסרטונים =====
   כל מה שמצויר בעשרת הסרטונים יוצא מכאן: כלים, חפצים, דמויות, מקומות,
   וגם המצלמה והכתוביות. הסצנות עצמן ב-cinema-scenes.js.

   הכול עטוף באובייקט אחד, Cine, כי כל הסקריפטים באתר חולקים מרחב שמות אחד.
   פעם אחת drawJar הוגדרה גם במשחקונים וגם כאן, והסרטונים נשברו בלי שגיאה.

   מערכת הצירים היא 960x540. הקנבס עצמו יכול להיות צפוף יותר. */
const Cine = (function () {
  const W = 960, H = 540, FLOOR = 462, TAU = Math.PI * 2;
  let g = null;

  /* ---------- חשבון ---------- */
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = clamp(k); return k * k * (3 - 2 * k); };
  const back = k => { k = clamp(k); return 1 + 2.9 * Math.pow(k - 1, 3) + 1.9 * Math.pow(k - 1, 2); };
  const hop = k => Math.abs(Math.sin(k));
  const mixCache = {};
  const mix = (a, b, k) => {
    const id = a + b + k;
    if (mixCache[id]) return mixCache[id];
    const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const x = p(a), y = p(b);
    return (mixCache[id] = "#" + x.map((v, i) => Math.round(lerp(v, y[i], k)).toString(16).padStart(2, "0")).join(""));
  };
  const dk = (c, k = .25) => mix(c, "#1c1440", k);
  const lt = (c, k = .25) => mix(c, "#fff3d6", k);

  /* ---------- כלי ציור ---------- */
  const stops = (q, s) => { s.forEach((c, i) => q.addColorStop(Array.isArray(c) ? c[0] : i / (s.length - 1), Array.isArray(c) ? c[1] : c)); return q; };
  const lin = (x0, y0, x1, y1, ...s) => stops(g.createLinearGradient(x0, y0, x1, y1), s);
  const rad = (x, y, r, ...s) => stops(g.createRadialGradient(x, y, 0, x, y, Math.max(.01, r)), s);
  const fill = (f, fn) => { g.beginPath(); fn(); g.fillStyle = f; g.fill(); };
  function rrPath(x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  const rr = (x, y, w, h, r, f) => { if (w > 0 && h > 0) fill(f, () => rrPath(x, y, w, h, r)); };
  const el = (x, y, a, b, f, rot = 0) => { if (a > 0 && b > 0) fill(f, () => g.ellipse(x, y, a, b, rot, 0, TAU)); };
  const box = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h); };
  const line = (pts, w, c, cap = "round") => {
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) pts[i].length === 4 ? g.quadraticCurveTo(...pts[i]) : g.lineTo(...pts[i]);
    g.lineWidth = w; g.strokeStyle = c; g.lineCap = cap; g.lineJoin = "round"; g.stroke();
  };
  const ring = (x, y, r, w, c) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.lineWidth = w; g.strokeStyle = c; g.stroke(); };
  const at = (x, y, fn, s = 1, rot = 0) => { if (!s) return; g.save(); g.translate(x, y); if (rot) g.rotate(rot); if (s !== 1) g.scale(s, s); fn(); g.restore(); };
  const flip = (x, y, fn, s = 1) => { g.save(); g.translate(x, y); g.scale(-s, s); fn(); g.restore(); };
  const poly = (f, ...p) => fill(f, () => { g.moveTo(...p[0]); p.slice(1).forEach(q => g.lineTo(...q)); g.closePath(); });
  const alpha = (a, fn) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); fn(); g.restore(); };
  const clip = (path, fn) => { g.save(); g.beginPath(); path(); g.clip(); fn(); g.restore(); };
  const shade = (x, y, a, b = a * .14) => el(x, y, a, b, "rgba(30,10,50,.32)");
  const glow = (x, y, r, c = "255,235,170", a = .6) => { el(x, y, r, r, rad(x, y, r, `rgba(${c},${a})`, `rgba(${c},0)`)); };
  const star4 = (r, c) => fill(c, () => { for (let j = 0; j < 8; j++) { const q = j % 2 ? r * .25 : r, b = j / 8 * TAU; g[j ? "lineTo" : "moveTo"](Math.cos(b) * q, Math.sin(b) * q); } g.closePath(); });
  const twinkle = (t, x, y, rx, ry, n = 7) => { for (let i = 0; i < n; i++) { const k = (t * .45 + i / n) % 1, a = i * 2.4; alpha(Math.sin(k * Math.PI), () => at(x + Math.cos(a) * rx, y + Math.sin(a) * ry - k * 16, () => star4(8, "#fff6cf"), .5 + k * .6)); } };

  /* ---------- חפצים ---------- */
  /* נקודת הייחוס: אמצע לחפצים שמרחפים, תחתית לחפצים שעומדים */
  const P = {};
  P.shekel = (s, c) => at(0, 0, () => { line([[-8, 8], [-8, -8], [-1, -8], [3, -8, 3, -4], [3, 3]], 2.9, c); line([[8, -8], [8, 8], [1, 8], [-3, 8, -3, 4], [-3, -3]], 2.9, c); }, s);
  P.coin = (r = 24, turn = 1) => {
    const w = Math.max(r * .1, r * Math.abs(turn));
    el(w > r * .3 ? r * .07 : 0, r * .07, w, r, "#b9761c");
    el(0, 0, w, r, lin(-w, -r, w, r, "#ffe58a", "#f6b93b", "#d98e22"));
    el(0, 0, w * .78, r * .78, "#c98322"); el(0, 0, w * .73, r * .73, lin(-w, -r, w, r, "#ffd968", "#f3b03a"));
    if (Math.abs(turn) > .35) { g.save(); g.scale(Math.abs(turn), 1); P.shekel(r / 17, "#a8671a"); g.restore(); }
    el(-w * .42, -r * .5, w * .2, r * .1, "rgba(255,255,255,.55)", -.6);
  };
  P.stack = (n, w = 40, step = 13) => { // תחתית
    shade(0, 3, w * 1.25, 8);
    for (let i = 0; i < n; i++) {
      const y = -i * step, dx = Math.sin(i * 2.1) * w * .05;
      rr(dx - w, y - step, w * 2, step + 1, 4, lin(dx - w, 0, dx + w, 0, "#e39a2b", "#ffd45e", "#f0a934", "#c37a1c"));
      for (let k = -3; k <= 3; k++) box(dx + k * w * .27 - 1, y - step + 4, 2, step - 7, "rgba(140,80,15,.35)");
      if (i === n - 1) { el(dx, y - step, w, w * .22, lin(-w, 0, w, 0, "#ffe58a", "#f6bd45")); el(dx, y - step, w * .7, w * .14, "#e9a534"); }
    }
  };
  P.bill = (w = 200, c = "#46a07c") => {
    const h = w * .5; rr(-w / 2 + 3, -h / 2 + 6, w, h, 8, "rgba(30,10,50,.25)");
    rr(-w / 2, -h / 2, w, h, 8, lin(-w / 2, -h / 2, w / 2, h / 2, lt(c, .55), lt(c, .25), c));
    g.beginPath(); rrPath(-w / 2 + w * .04, -h / 2 + w * .04, w * .92, h - w * .08, 5); g.lineWidth = w * .012; g.strokeStyle = dk(c, .3); g.stroke();
    el(0, 0, h * .3, h * .33, lt(c, .75)); P.shekel(w / 110, dk(c, .35));
    [[-1], [1]].forEach(([s]) => { for (let i = 0; i < 3; i++) line([[s * w * .24, -h * .2 + i * h * .16], [s * w * .4, -h * .2 + i * h * .16]], w * .016, dk(c, .15)); });
  };
  P.piggy = (o = {}) => { // תחתית, מסתכל ימינה
    const c = o.c || "#f58fae", sad = o.sad, b = o.t ? Math.sin(o.t * 2.4) * 1.5 : 0;
    shade(4, 2, 62, 9);
    [[-28, dk(c, .16)], [24, dk(c, .16)]].forEach(([x, q]) => rr(x - 8, -20, 16, 21, 5, q));
    line([[-54, -52 + b], [-70, -56, -66, -66], [-60, -74, -58, -62]], 4.5, dk(c, .12));
    el(0, -48 + b, 58, 42, rad(-16, -72, 86, lt(c, .45), c, dk(c, .2)));
    [[-40, dk(c, .06)], [12, c]].forEach(([x, q]) => rr(x - 8, -20, 16, 21, 5, q));
    poly(dk(c, .12), [18, -82 + b], [28, -104 + b], [40, -80 + b]); poly(lt(c, .2), [24, -84 + b], [29, -97 + b], [35, -82 + b]);
    el(58, -46 + b, 13, 15, dk(c, .1)); el(60, -46 + b, 10.5, 12.5, lt(c, .12)); el(57, -46 + b, 2.2, 4, dk(c, .45)); el(63.5, -46 + b, 2.2, 4, dk(c, .45));
    el(34, -56 + b, 6.5, 7.5, "#fff"); el(35.5, -55 + b, 4, 5, "#2a1b3d"); el(34, -57 + b, 1.5, 1.6, "#fff");
    if (sad) line([[28, -67 + b], [40, -71 + b]], 3, dk(c, .45));
    el(28, -38 + b, 7, 4.5, "rgba(235,80,110,.35)");
    line(sad ? [[38, -30 + b], [43, -36 + b, 49, -31 + b]] : [[36, -34 + b], [43, -26 + b, 50, -34 + b]], 2.6, dk(c, .5));
    rr(-14, -90 + b, 28, 5, 2.5, dk(c, .55)); el(-20, -72 + b, 16, 6, "rgba(255,255,255,.35)", -.3);
  };
  P.jar = (f, c, o = {}) => { // תחתית. מטבעות נערמים בתוך צנצנת זכוכית
    const w = o.w || 92, h = o.h || 128; f = clamp(f);
    shade(0, 3, w * .66, 9);
    rr(-w / 2, -h, w, h, 18, "rgba(225,240,255,.30)");
    const rows = Math.floor((h - 30) / 13), n = Math.round(f * rows * 4);
    clip(() => rrPath(-w / 2 + 4, -h + 4, w - 8, h - 8, 15), () => {
      box(-w / 2, -f * (h - 26) - 4, w, h, c + "40");
      for (let i = 0; i < n; i++) { const r = Math.floor(i / 4), x = -w * .36 + (i % 4) * w * .24 + (r % 2 ? 5 : -3); at(x, -12 - r * 13, () => P.coin(11.5, .96), 1, (i * 37 % 10) / 14 - .35); }
    });
    g.beginPath(); rrPath(-w / 2, -h, w, h, 18); g.lineWidth = 3; g.strokeStyle = "rgba(255,255,255,.75)"; g.stroke();
    rr(-w / 2 + 9, -h + 16, 8, h - 44, 4, "rgba(255,255,255,.5)");
    rr(-w / 2 - 3, -h - 12, w + 6, 18, 6, lin(0, -h - 12, 0, -h + 6, lt(c, .3), dk(c, .15)));
    if (o.tag) { rr(-20, -h * .52, 40, 34, 7, "#fff8e6"); at(0, -h * .52 + 17, o.tag, .42); }
  };
  P.percent = (c = "#e8486f") => {
    el(2, 4, 32, 32, "rgba(40,10,60,.22)");
    fill(lin(-26, -30, 26, 30, lt(c, .25), c, dk(c, .15)), () => { for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, r = i % 2 ? 28 : 34; g[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); });
    line([[9, -13], [-9, 13]], 5, "#fff"); ring(-10, -9, 5, 4, "#fff"); ring(10, 9, 5, 4, "#fff");
  };
  const badge = c => { el(2, 4, 32, 32, "rgba(40,10,60,.25)"); el(0, 0, 32, 32, "#fff"); el(0, 0, 27, 27, lin(-20, -24, 20, 24, lt(c, .25), c)); };
  P.yes = () => { badge("#3dbb7d"); line([[-13, 1], [-4, 10], [13, -9]], 7.5, "#fff"); };
  P.no = () => { badge("#e8485f"); line([[-10, -10], [10, 10]], 7.5, "#fff"); line([[10, -10], [-10, 10]], 7.5, "#fff"); };
  P.ask = (c = "#ffb531") => { badge(c); line([[-9, -7], [-9, -17, 1, -17], [11, -17, 10, -8], [9, -2, 1, 1], [1, 6]], 6.5, "#fff"); el(1, 15.5, 4, 4, "#fff"); };
  P.bang = () => { badge("#ff8a3c"); line([[0, -15], [0, 3]], 8, "#fff"); el(0, 14, 4.5, 4.5, "#fff"); };
  P.arrow = (len, c = "#ffd34f", w = 14) => { // מ-0 ימינה
    if (len < 24) return; const q = lin(0, 0, len, 0, c + "00", [.35, c], c);
    line([[6, 0], [len - 20, 0]], w, q); poly(c, [len, 0], [len - 26, -w * 1.35], [len - 26, w * 1.35]);
  };
  P.apple = () => {
    fill(rad(-8, -30, 48, "#ff9a80", "#e8483f", "#b92d48"), () => { g.moveTo(0, -24); g.bezierCurveTo(36, -44, 42, 14, 12, 26); g.quadraticCurveTo(0, 22, -12, 26); g.bezierCurveTo(-42, 14, -36, -44, 0, -24); });
    line([[0, -24], [1, -34, 7, -40]], 4, "#6b3b2a"); el(15, -36, 12, 6, lin(4, -40, 26, -32, "#7ed08a", "#3b9d62"), -.4); el(-14, -10, 5, 9, "rgba(255,255,255,.4)", .4);
  };
  P.cheese = () => {
    poly(lin(0, -26, 0, 22, "#ffe58a", "#f7bd45"), [-36, 0], [34, -24], [38, 0]); rr(-36, 0, 74, 24, 3, lin(0, 0, 0, 24, "#f9c74f", "#e59a2c"));
    [[-20, 12, 5], [6, 10, 6.5], [26, 14, 4]].forEach(([x, y, r]) => { el(x, y, r, r, "#cf8320"); el(x + 1, y + 1, r * .75, r * .75, "#e0962a"); }); el(16, -9, 5, 3, "#eab03c");
  };
  P.fish = (t = 0) => {
    const w = Math.sin(t * 7) * 6;
    fill(lin(0, -18, 0, 18, "#7fc4ea", "#4a93cf"), () => { g.moveTo(-26, 0); g.quadraticCurveTo(-42, -8 + w, -50, -18 + w); g.quadraticCurveTo(-44, w, -50, 18 + w); g.quadraticCurveTo(-40, 8, -26, 0); });
    fill(lin(0, -22, 0, 22, "#a7ddf5", "#5aa8dc", "#e8f6ff"), () => { g.moveTo(-32, 0); g.quadraticCurveTo(-4, -30, 36, 0); g.quadraticCurveTo(-4, 28, -32, 0); });
    poly("#4a93cf", [-6, -15], [6, -28], [14, -13]); el(20, -3, 5, 5.5, "#fff"); el(21, -3, 2.8, 3.4, "#22122e"); line([[8, -9], [3, 0, 8, 9]], 2, "#4a93cf"); line([[30, 5], [25, 7]], 2, "#3b77ad");
  };
  P.shell = () => {
    fill(lin(0, -26, 0, 22, "#fff3df", "#ffc9a8", "#ee9c8d"), () => { g.moveTo(-10, 22); g.lineTo(10, 22); g.quadraticCurveTo(40, 8, 34, -10); g.quadraticCurveTo(24, -30, 0, -30); g.quadraticCurveTo(-24, -30, -34, -10); g.quadraticCurveTo(-40, 8, -10, 22); });
    for (let i = -2; i <= 2; i++) line([[i * 3, 18], [i * 10, -2, i * 13, -22 + Math.abs(i) * 5]], 2, "rgba(200,110,100,.55)"); rr(-12, 18, 24, 7, 3, "#ee9c8d");
  };
  P.gem = (c = "#5fd0c8") => { poly(lin(-20, -20, 20, 24, lt(c, .5), c, dk(c, .25)), [-22, -8], [-12, -22], [12, -22], [22, -8], [0, 24]); poly("rgba(255,255,255,.35)", [-22, -8], [-12, -22], [-6, -8], [0, 24]); poly("rgba(255,255,255,.2)", [-6, -8], [0, -22], [6, -8]); };
  P.sneaker = (c = "#ef6a5b") => { // תחתית
    fill(lin(0, -8, 0, 6, "#ffffff", "#d6d2e6"), () => { g.moveTo(-58, -8); g.lineTo(60, -8); g.quadraticCurveTo(68, 4, 54, 5); g.lineTo(-52, 5); g.quadraticCurveTo(-62, 4, -58, -8); });
    fill(lin(-20, -60, 20, 0, lt(c, .35), c, dk(c, .2)), () => { g.moveTo(-57, -8); g.quadraticCurveTo(-64, -36, -54, -60); g.quadraticCurveTo(-40, -50, -24, -56); g.quadraticCurveTo(-8, -34, 22, -30); g.quadraticCurveTo(58, -28, 60, -8); g.closePath(); });
    fill("#ffffff", () => { g.moveTo(24, -8); g.quadraticCurveTo(28, -26, 40, -27); g.quadraticCurveTo(59, -24, 60, -8); g.closePath(); });
    fill("#ffd34f", () => { g.moveTo(-50, -22); g.quadraticCurveTo(-24, -10, 12, -24); g.quadraticCurveTo(-14, -2, -42, -12); g.closePath(); });
    el(-40, -56, 16, 5, dk(c, .35), -.05); [[-20, -49], [-10, -41], [1, -36]].forEach(([x, y]) => line([[x - 5, y + 5], [x + 7, y - 3]], 3, "#fff")); line([[-57, -1], [60, -1]], 1.5, "#b9b3d0");
  };
  P.boot = () => { // נעל עור של פעם. תחתית
    rr(-34, -4, 76, 8, 4, "#5b3524"); fill(lin(-20, -56, 30, 0, "#c98a55", "#a3643a", "#7f4a2b"), () => { g.moveTo(-30, -3); g.lineTo(-28, -52); g.quadraticCurveTo(-12, -58, 4, -52); g.lineTo(6, -30); g.quadraticCurveTo(38, -28, 40, -3); g.closePath(); });
    line([[-28, -44], [4, -44]], 3, "#7f4a2b"); [[-4, -36], [-3, -28], [2, -21]].forEach(([x, y]) => line([[x, y], [x + 12, y - 2]], 2.4, "#f3d9a8"));
  };
  P.bike = (t = 0, c = "#ef6a5b") => { // תחתית
    shade(0, 3, 84, 9);
    [-46, 46].forEach(x => { ring(x, -28, 26, 5.5, "#2b2146"); ring(x, -28, 22, 1.5, "#cfd6ee"); for (let i = 0; i < 6; i++) { const a = t * 2 + i / 6 * TAU; line([[x, -28], [x + Math.cos(a) * 21, -28 + Math.sin(a) * 21]], 1.2, "#cfd6ee"); } el(x, -28, 4, 4, "#8f98c4"); });
    line([[-46, -28], [-22, -66], [28, -70], [-4, -30], [-46, -28]], 6.5, c); line([[-22, -66], [-4, -30]], 6.5, dk(c, .12)); line([[46, -28], [28, -70], [24, -86]], 6.5, dk(c, .06));
    line([[-25, -72], [-22, -66]], 5, "#8f98c4"); rr(-40, -80, 30, 9, 4.5, "#2b2146"); line([[24, -86], [38, -90], [46, -84, 42, -78]], 5, "#8f98c4"); line([[36, -90], [42, -80]], 6, "#2b2146"); el(-4, -30, 9, 9, "#ffd34f"); el(-4, -30, 4, 4, "#8f98c4");
  };
  P.phone = (o = {}) => { // אמצע
    rr(-31, -54, 66, 114, 13, "rgba(30,10,50,.25)"); rr(-34, -58, 68, 116, 13, lin(-34, 0, 34, 0, "#4b3f72", "#2b2146")); rr(-29, -51, 58, 102, 8, o.off ? lin(0, -51, 0, 51, "#5a6284", "#3a4060") : lin(0, -51, 0, 51, "#8fe3d6", "#4aa3dd"));
    rr(-9, -54, 18, 4, 2, "#1c1435"); if (o.in) o.in(); if (o.broken) { [[[-29, -30], [-6, -14], [-14, 6], [10, 20], [4, 51]], [[-6, -14], [18, -34], [29, -30]], [[-14, 6], [-29, 18]], [[10, 20], [29, 10]]].forEach(p => line(p, 2, "rgba(255,255,255,.9)")); }
    poly("rgba(255,255,255,.14)", [-29, -51], [4, -51], [-29, 20]);
  };
  P.card = (c = "#5b6ee8") => { // אמצע
    rr(-86, -50, 178, 110, 14, "rgba(30,10,50,.25)"); rr(-90, -56, 180, 112, 14, lin(-90, -56, 90, 56, lt(c, .28), c, dk(c, .3)));
    clip(() => rrPath(-90, -56, 180, 112, 14), () => { el(70, -60, 90, 70, "rgba(255,255,255,.12)"); el(-60, 80, 90, 60, "rgba(255,255,255,.08)"); });
    rr(-72, -28, 34, 26, 5, lin(-72, -28, -38, -2, "#ffe58a", "#e0a02c")); line([[-72, -15], [-38, -15]], 1.5, "#a8671a"); line([[-55, -28], [-55, -2]], 1.5, "#a8671a");
    for (let i = 0; i < 4; i++) rr(-72 + i * 37, 14, 28, 7, 3.5, "rgba(255,255,255,.75)"); el(52, 36, 11, 11, "#ff7a5c"); el(66, 36, 11, 11, "rgba(255,211,79,.85)");
  };
  P.clock = (t, c = "#ef6a5b", r = 62, spin = .4) => {
    el(3, 6, r + 6, r + 6, "rgba(30,10,50,.25)"); el(0, 0, r + 6, r + 6, lin(-r, -r, r, r, lt(c, .3), c, dk(c, .2))); el(0, 0, r - 4, r - 4, rad(-14, -18, r * 1.5, "#ffffff", "#f3ecff"));
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line([[Math.cos(a) * r * .74, Math.sin(a) * r * .74], [Math.cos(a) * r * .84, Math.sin(a) * r * .84]], i % 3 ? 2.5 : 5, "#4b3f72"); }
    const m = t * spin * TAU / 2, h = m / 12 + 2; line([[0, 0], [Math.sin(h) * r * .42, -Math.cos(h) * r * .42]], 7, "#2b2146"); line([[0, 0], [Math.sin(m) * r * .66, -Math.cos(m) * r * .66]], 4.5, "#4b3f72"); el(0, 0, 5.5, 5.5, c);
  };
  P.calendar = (done, o = {}) => { // אמצע. done = כמה משבצות מסומנות
    const cols = o.cols || 4, rows = o.rows || 3, c = o.c || "#ef6a5b", w = cols * 34 + 20, h = rows * 32 + 44;
    rr(-w / 2 + 4, -h / 2 + 7, w, h, 12, "rgba(30,10,50,.25)"); rr(-w / 2, -h / 2, w, h, 12, "#fffaf0"); rr(-w / 2, -h / 2, w, 30, 12, c); box(-w / 2, -h / 2 + 18, w, 12, c);
    [-w * .28, w * .28].forEach(x => rr(x - 4, -h / 2 - 8, 8, 20, 4, "#4b3f72"));
    for (let i = 0; i < cols * rows; i++) { const x = -w / 2 + 10 + (cols - 1 - i % cols) * 34, y = -h / 2 + 38 + Math.floor(i / cols) * 32, k = back((done - i) * 2); rr(x + 2, y, 30, 27, 6, "#efe6f5"); if (k > 0) at(x + 17, y + 13.5, o.mark || (() => P.coin(11)), k); }
  };
  P.chart = (vals, grow, c, o = {}) => { // פינה שמאלית תחתונה
    const w = o.w || 300, h = o.h || 180, n = vals.length, mx = Math.max(...vals), bw = w / n;
    for (let i = 1; i < 4; i++) line([[0, -h * i / 4], [w, -h * i / 4]], 1.2, "rgba(255,255,255,.18)");
    vals.forEach((v, i) => { const k = back(clamp(grow * n - i)), bh = v / mx * h * k; if (bh > 2) { rr(i * bw + bw * .14, -bh, bw * .72, bh, 7, lin(0, -bh, 0, 0, lt(c, .35), c, dk(c, .25))); rr(i * bw + bw * .2, -bh + 5, bw * .14, Math.max(0, bh - 14), 3, "rgba(255,255,255,.28)"); if (o.top) at(i * bw + bw * .5, -bh - 16, () => o.top(i), k); } });
    rr(-6, 0, w + 12, 6, 3, "#fff3d6");
  };
  P.shield = (c = "#4aa3dd", s = 1) => at(0, 0, () => {
    const p = q => { g.moveTo(0, -52 * q); g.quadraticCurveTo(22 * q, -36 * q, 44 * q, -38 * q); g.quadraticCurveTo(50 * q, 24 * q, 0, 56 * q); g.quadraticCurveTo(-50 * q, 24 * q, -44 * q, -38 * q); g.quadraticCurveTo(-22 * q, -36 * q, 0, -52 * q); };
    g.save(); g.translate(3, 7); fill("rgba(30,10,50,.25)", () => p(1.04)); g.restore(); fill("#ffffff", () => p(1.08)); fill(lin(-40, -50, 40, 50, lt(c, .35), c, dk(c, .22)), () => p(.95));
    clip(() => p(.95), () => box(0, -60, 60, 130, "rgba(20,10,60,.12)")); at(0, 0, () => P.coin(21));
  }, s);
  P.umbrella = (c = "#ef6a5b") => { // קצה הידית למטה
    line([[0, -150], [0, -12], [0, 0, 10, 0], [20, 0, 19, -10]], 6, "#6b4a7a");
    for (let i = 0; i < 5; i++) { const x = -100 + i * 40; fill(i % 2 ? "#fff0d8" : c, () => { g.moveTo(0, -176); g.quadraticCurveTo(x * .95, -160, x, -96); g.quadraticCurveTo(x + 20, -112, x + 40, -96); g.quadraticCurveTo((x + 40) * .95, -160, 0, -176); }); } el(0, -178, 4, 6, "#6b4a7a");
  };
  P.eggs = (n = 3, w = 110) => { // תחתית
    shade(0, 3, w * .6, 8); const per = Math.max(1, Math.floor(w / 27));
    for (let i = 0; i < n; i++) { const r = Math.floor(i / per), inRow = Math.min(per, n - r * per), x = ((i % per) - (inRow - 1) / 2) * 27; el(x, -44 - r * 20, 13, 17, rad(x - 4, -52 - r * 20, 24, "#ffffff", "#ffeccf", "#e8c9a0")); }
    fill(lin(-w / 2, 0, w / 2, 0, "#d99a5b", "#b97840", "#935a2e"), () => { g.moveTo(-w / 2, -38); g.lineTo(w / 2, -38); g.quadraticCurveTo(w / 2 - 4, 0, w / 2 - 18, 0); g.lineTo(-w / 2 + 18, 0); g.quadraticCurveTo(-w / 2 + 4, 0, -w / 2, -38); });
    for (let i = 0; i < 2; i++) line([[-w / 2 + 7, -26 + i * 12], [w / 2 - 7, -26 + i * 12]], 2.5, "rgba(90,45,20,.4)"); rr(-w / 2 - 5, -43, w + 10, 10, 5, "#e6ad6c");
  };
  P.splat = k => { alpha(k, () => { el(0, 0, 34 * k, 8 * k, "#fff8e6"); el(2, -2, 11 * k, 5 * k, "#ffb531"); [-26, 24].forEach(x => poly("#ffeccf", [x, 0], [x + 9, -11], [x + 15, 1])); }); };
  P.basket = n => { // סל תפוחים. תחתית
    shade(0, 3, 54, 8); for (let i = 0; i < n; i++) { const r = i < 3 ? 0 : i < 5 ? 1 : 2, x = [-24, 0, 24, -12, 12, 0][i]; at(x, -42 - r * 18, P.apple, .48); }
    fill(lin(-46, 0, 46, 0, "#d99a5b", "#b97840", "#935a2e"), () => { g.moveTo(-46, -36); g.lineTo(46, -36); g.lineTo(36, 0); g.lineTo(-36, 0); g.closePath(); }); for (let i = 0; i < 3; i++) line([[-42 + i * 3, -26 + i * 10], [42 - i * 3, -26 + i * 10]], 2.5, "rgba(90,45,20,.4)"); rr(-50, -42, 100, 9, 4.5, "#e6ad6c");
  };
  P.cart = items => { // תחתית
    shade(6, 6, 72, 8); const m = "#cfd6ee", d = "#8f98c4"; if (items) at(-8, -46, items);
    poly("rgba(215,224,255,.28)", [-54, -62], [62, -56], [50, -20], [-40, -20]);
    for (let i = 0; i < 8; i++) { const k = i / 7; line([[lerp(-54, 62, k), lerp(-62, -56, k)], [lerp(-40, 50, k), -20]], 2, m); }
    for (let i = 1; i < 4; i++) { const k = i / 4; line([[lerp(-54, -40, k), lerp(-62, -20, k)], [lerp(62, 50, k), lerp(-56, -20, k)]], 1.6, m); }
    line([[-74, -78], [-60, -78], [-40, -20], [50, -20], [62, -56], [-54, -62]], 4.5, m); line([[-40, -20], [-34, -6], [48, -6]], 4, d); line([[-80, -78], [-62, -78]], 8, "#ef6a5b"); [-28, 42].forEach(x => { el(x, 0, 8, 8, "#2b2146"); el(x, 0, 3.2, 3.2, m); });
  };
  P.pack = (w, h, c, d = 1) => { rr(-w / 2, -h, w, h, 3, lin(-w / 2, 0, w / 2, 0, lt(c, .22), c, dk(c, .22))); if (d === 1) el(0, -h * .52, w * .26, w * .26, lt(c, .6)); if (d === 2) box(-w / 2, -h * .62, w, h * .26, lt(c, .6)); if (d === 3) poly(lt(c, .65), [0, -h * .78], [w * .26, -h * .36], [-w * .26, -h * .36]); };
  P.bottle = (h, c) => { rr(-4, -h, 8, h * .3, 2, dk(c, .35)); rr(-9, -h * .76, 18, h * .76, 6, lin(-9, 0, 9, 0, lt(c, .35), c, dk(c, .25))); box(-9, -h * .5, 18, h * .24, lt(c, .7)); };
  P.ball = (r, c) => { el(0, -r, r, r, rad(-r * .35, -r * 1.4, r * 1.7, lt(c, .5), c, dk(c, .35))); line([[-r * .9, -r], [0, -r * .55, r * .9, -r]], 2, lt(c, .75)); };
  P.bear = (c = "#c98a55") => { el(-10, -40, 6, 6, dk(c, .1)); el(10, -40, 6, 6, dk(c, .1)); el(0, -13, 14, 14, c); el(0, -32, 13, 12, lt(c, .08)); el(0, -11, 8, 9, lt(c, .4)); el(0, -28, 6, 5, lt(c, .45)); el(-5, -34, 1.7, 2, "#2a1b3d"); el(5, -34, 1.7, 2, "#2a1b3d"); el(0, -30, 2.2, 1.6, "#2a1b3d"); el(-13, -15, 5, 7, dk(c, .08)); el(13, -15, 5, 7, dk(c, .08)); };
  P.stuff = () => { at(-22, 0, () => P.pack(30, 44, "#46b783")); at(8, 2, P.bear, 1.15); at(36, 0, () => P.bottle(46, "#4aa3dd")); at(20, 6, () => P.ball(13, "#ef6a5b")); };
  P.candy = (c = "#ff7aa8") => { poly(lt(c, .2), [-14, 0], [-32, -11], [-32, 11]); poly(lt(c, .2), [14, 0], [32, -11], [32, 11]); el(0, 0, 18, 16, lin(-14, -14, 14, 14, lt(c, .4), c, dk(c, .1))); line([[-6, -13], [2, 0, -5, 13]], 3.5, "#fff"); line([[6, -13], [13, 0, 6, 12]], 3.5, "#fff"); };
  P.cup = t => { rr(-20, -40, 40, 42, 7, lin(-20, 0, 20, 0, "#ffffff", "#e8def5")); ring(24, -20, 10, 5, "#e8def5"); rr(-20, -26, 40, 13, 0, "#ef6a5b"); el(0, -40, 20, 5, "#7a4a30"); [-7, 6].forEach((x, i) => alpha(.6, () => line([[x, -48], [x + 7 * Math.sin(t * 2 + i), -58, x, -68]], 3, "#fff"))); };
  P.pad = (c = "#7a68e8") => { fill(lin(0, -20, 0, 22, lt(c, .3), c, dk(c, .2)), () => { g.moveTo(-26, -18); g.lineTo(26, -18); g.bezierCurveTo(48, -18, 52, 24, 36, 24); g.quadraticCurveTo(26, 24, 18, 10); g.lineTo(-18, 10); g.quadraticCurveTo(-26, 24, -36, 24); g.bezierCurveTo(-52, 24, -48, -18, -26, -18); }); line([[-25, -10], [-25, 4]], 5, "#fff"); line([[-32, -3], [-18, -3]], 5, "#fff"); el(20, -8, 4, 4, "#ffd34f"); el(29, -1, 4, 4, "#ff7a5c"); };
  P.gift = (c = "#ef6a5b") => { rr(-28, -40, 56, 42, 4, lin(-28, 0, 28, 0, lt(c, .2), c, dk(c, .15))); rr(-32, -50, 64, 14, 4, lt(c, .12)); box(-6, -50, 12, 52, "#ffd34f"); el(-11, -57, 11, 6.5, "#ffd34f", .5); el(11, -57, 11, 6.5, "#ffd34f", -.5); };
  P.shirt = (c = "#4aa3dd") => fill(lin(-30, -30, 30, 30, lt(c, .3), c, dk(c, .15)), () => { g.moveTo(-14, -32); g.quadraticCurveTo(0, -20, 14, -32); g.lineTo(40, -16); g.lineTo(30, 4); g.lineTo(21, -1); g.lineTo(21, 34); g.lineTo(-21, 34); g.lineTo(-21, -1); g.lineTo(-30, 4); g.lineTo(-40, -16); g.closePath(); });
  P.water = () => { fill("rgba(225,242,255,.6)", () => { g.moveTo(-20, -36); g.lineTo(20, -36); g.lineTo(15, 32); g.lineTo(-15, 32); g.closePath(); }); fill(lin(0, -20, 0, 32, "#7fd0f5", "#4a93dd"), () => { g.moveTo(-18.5, -18); g.quadraticCurveTo(-8, -24, 0, -18); g.quadraticCurveTo(9, -12, 18.5, -18); g.lineTo(14, 30); g.lineTo(-14, 30); g.closePath(); }); line([[-12, -28], [-9, 22]], 3, "rgba(255,255,255,.7)"); };
  P.house = (c = "#ffe0b0", r = "#ef6a5b") => { // תחתית
    shade(0, 3, 84, 9); rr(36, -112, 16, 36, 2, dk(r, .2)); rr(-56, -70, 112, 72, 4, lin(-56, 0, 56, 0, lt(c, .3), c, dk(c, .15))); poly(lin(0, -122, 0, -64, lt(r, .15), dk(r, .1)), [-72, -64], [0, -122], [72, -64]); rr(-14, -44, 28, 46, 5, dk(r, .3)); el(8, -20, 2.4, 2.4, "#ffd34f"); [-38, 38].forEach(x => { rr(x - 12, -48, 24, 24, 4, "#fff"); rr(x - 9, -45, 18, 18, 2, "#ffd97a"); line([[x, -45], [x, -27]], 2, "#fff"); line([[x - 9, -36], [x + 9, -36]], 2, "#fff"); });
  };
  P.bulb = on => { if (on) glow(0, -10, 90, "255,225,120", .75); el(0, -10, 26, 27, on ? rad(-6, -18, 44, "#fffbe0", "#ffd34f", "#f5a52c") : "#cfc6e0"); rr(-11, 14, 22, 8, 3, "#8f98c4"); rr(-9, 22, 18, 6, 3, "#6a70a0"); line([[-8, -6], [-3, -14], [3, -6], [8, -14]], 2.5, on ? "#d98e22" : "#9a90b5"); };
  P.sign = (w, h, c, fn) => { // שלט על עמודים. תחתית
    [-w * .32, w * .32].forEach(x => rr(x - 7, -90, 14, 92, 3, lin(x - 7, 0, x + 7, 0, "#8f98c4", "#5b5f8e"))); rr(-w / 2 + 5, -90 - h + 9, w, h, 14, "rgba(30,10,50,.3)"); rr(-w / 2, -90 - h, w, h, 14, lin(0, -90 - h, 0, -90, lt(c, .15), dk(c, .15))); rr(-w / 2 + 11, -90 - h + 11, w - 22, h - 22, 8, lin(0, -90 - h, 0, -90, "#fff8e6", "#ffe3b8")); at(0, -90 - h / 2, fn);
  };
  P.bulbs = (w, h, t) => { const n = 22; for (let i = 0; i < n; i++) { const k = i / n * 2 * (w + h); let x, y; if (k < w) { x = k; y = 0; } else if (k < w + h) { x = w; y = k - w; } else if (k < 2 * w + h) { x = 2 * w + h - k; y = h; } else { x = 0; y = 2 * (w + h) - k; } el(x - w / 2, y - h / 2, 4.5, 4.5, (i + Math.floor(t * 5)) % 3 ? "#ffd97a" : "#ffffff"); } };
  P.tag = (c = "#ffb531") => { fill(lin(-40, -24, 40, 24, lt(c, .3), c), () => { g.moveTo(-46, 0); g.lineTo(-26, -24); g.lineTo(42, -24); g.quadraticCurveTo(48, -24, 48, -18); g.lineTo(48, 18); g.quadraticCurveTo(48, 24, 42, 24); g.lineTo(-26, 24); g.closePath(); }); el(-24, 0, 5.5, 5.5, "#4b2f5c"); at(14, 0, () => P.shekel(1.5, dk(c, .55))); };
  P.list = (rows, o = {}) => { // דף רשימה. אמצע. rows = מערך של פונקציות ציור
    const w = o.w || 150, h = o.h || 190; rr(-w / 2 + 5, -h / 2 + 8, w, h, 8, "rgba(30,10,50,.28)"); rr(-w / 2, -h / 2, w, h, 8, lin(0, -h / 2, 0, h / 2, "#fffdf6", "#f6ead4")); rr(-w / 2, -h / 2, w, 22, 8, o.c || "#7a68e8"); for (let i = 0; i < 5; i++) el(-w * .36 + i * w * .18, -h / 2, 4, 7, "#4b3f72");
    const gap = (h - 40) / (o.max || 4); rows.forEach((r, i) => { const k = typeof r.k === "number" ? r.k : 1, y = -h / 2 + 40 + gap * (i + .35); line([[-w / 2 + 14, y + gap * .46], [w / 2 - 14, y + gap * .46]], 1.3, "rgba(120,100,150,.35)"); if (k > 0) alpha(k * 2, () => { at(w * .3, y, r.a, (r.s || .5) * back(k)); line([[w * .12, y], [lerp(w * .12, -w * .1, k), y]], 5, "#c9bcd8"); if (r.b) at(-w * .32, y, r.b, .62 * back(k)); }); });
  };
  P.bar = (w, h, k, c = "#3dbb7d") => { rr(-w / 2 + 3, -h / 2 + 6, w, h, h / 2, "rgba(30,10,50,.25)"); rr(-w / 2, -h / 2, w, h, h / 2, "#fff8e6"); clip(() => rrPath(-w / 2 + 5, -h / 2 + 5, w - 10, h - 10, h / 2), () => { const fw = (w - 10) * clamp(k); box(w / 2 - 5 - fw, -h / 2, fw, h, lin(0, -h / 2, 0, h / 2, lt(c, .35), c, dk(c, .1))); for (let i = 0; i < 24; i++) poly("rgba(255,255,255,.16)", [w / 2 - i * 34, -h / 2], [w / 2 - i * 34 - 15, -h / 2], [w / 2 - i * 34 - 32, h / 2], [w / 2 - i * 34 - 17, h / 2]); box(-w / 2, -h / 2, w - 5 - fw, h, "#fff8e6"); }); };
  P.plant = (k, t = 0) => { // עץ כסף שגדל. תחתית
    fill(lin(-40, 0, 40, 0, "#e8895a", "#c05f3e"), () => { g.moveTo(-36, -44); g.lineTo(36, -44); g.lineTo(27, 0); g.lineTo(-27, 0); g.closePath(); }); rr(-41, -54, 82, 14, 5, "#f09a68"); el(0, -52, 32, 5, "#5b3524"); const h = 20 + 150 * k, sw = Math.sin(t * 1.4) * 5 * k; line([[0, -52], [sw * .4, -52 - h * .5, sw, -52 - h]], 5 + 8 * k, "#7a5a3a");
    const n = Math.round(3 + 11 * k); for (let i = 0; i < n; i++) { const a = i * 2.4, q = .35 + .65 * ((i * 7) % n) / n, r = (12 + 58 * k) * q, x = sw + Math.cos(a) * r, y = -52 - h + Math.sin(a) * r * .72; el(x, y, 9 + 15 * k, 8 + 12 * k, i % 2 ? "#4bb277" : "#63c98a"); } const m = Math.floor(k * 9); for (let i = 0; i < m; i++) { const a = i * 2.4 + 1, r = 20 + 46 * k * ((i * 5) % 9) / 9; at(sw + Math.cos(a) * r, -52 - h + Math.sin(a) * r * .7, () => P.coin(10.5, Math.cos(t * 2 + i))); }
  };
  P.snow = (r, a) => { el(3, 5, r, r, "rgba(30,10,50,.18)"); el(0, 0, r, r, rad(-r * .35, -r * .4, r * 1.6, "#ffffff", "#e3f0ff", "#a9c6ea")); g.save(); g.rotate(a); for (let i = 0; i < 5; i++) at(Math.cos(i * 1.26) * r * .58, Math.sin(i * 1.26) * r * .58, () => P.coin(r * .17)); g.restore(); };
  P.bank = () => { // תחתית
    shade(0, 4, 130, 10); rr(-120, -10, 240, 12, 3, "#d9cdf0"); rr(-108, -20, 216, 12, 3, "#efe6ff"); box(-96, -110, 192, 92, lin(0, -110, 0, -18, "#b9a8e0", "#d6c9f2")); rr(-17, -72, 34, 54, 4, "#5a4590"); [-80, -44, 44, 80].forEach(x => { rr(x - 9, -108, 18, 90, 3, lin(x - 9, 0, x + 9, 0, "#ffffff", "#e8defa", "#c5b4e6")); rr(x - 13, -114, 26, 9, 3, "#fff"); rr(x - 13, -26, 26, 8, 3, "#fff"); }); poly(lin(0, -164, 0, -112, "#ffffff", "#d9cdf0"), [-114, -112], [0, -166], [114, -112]); rr(-116, -118, 232, 10, 3, "#efe6ff"); at(0, -134, () => P.coin(14));
  };
  P.anvil = () => { rr(-46, -14, 92, 16, 4, "#4b4a6a"); fill(lin(0, -70, 0, -14, "#9aa0c4", "#5b5f8e"), () => { g.moveTo(-20, -14); g.quadraticCurveTo(-12, -36, -24, -44); g.lineTo(-52, -46); g.quadraticCurveTo(-86, -52, -92, -70); g.lineTo(60, -70); g.lineTo(60, -46); g.lineTo(26, -44); g.quadraticCurveTo(12, -36, 20, -14); g.closePath(); }); rr(-92, -72, 152, 6, 3, "#c3c8e4"); };
  P.hammer = () => { rr(-5, -8, 11, 104, 5, lin(-5, 0, 6, 0, "#d99a5b", "#935a2e")); rr(-34, -28, 68, 32, 6, lin(0, -28, 0, 4, "#c3c8e4", "#6a70a0")); };
  P.tree = (s = 1, c = "#4fae72") => at(0, 0, () => { shade(0, 2, 40, 7); rr(-8, -62, 16, 64, 5, lin(-8, 0, 8, 0, "#a8744a", "#7a4f35")); [[-26, -74, 32], [26, -78, 34], [0, -112, 40], [0, -78, 38]].forEach(([x, y, r]) => el(x, y, r, r * .92, rad(x - r * .3, y - r * .5, r * 1.7, lt(c, .4), c, dk(c, .3)))); }, s);
  P.hut = (s = 1) => at(0, 0, () => { shade(0, 3, 82, 9); rr(-54, -64, 108, 66, 5, lin(-54, 0, 54, 0, "#f0cb97", "#d3a06a", "#b07f4e")); for (let i = 0; i < 4; i++) line([[-50 + i * 8, -50 + i * 13], [-22 + i * 8, -50 + i * 13]], 2, "rgba(120,70,40,.25)"); fill("#5b3524", () => { g.moveTo(-15, 2); g.lineTo(-15, -28); g.arc(0, -28, 15, Math.PI, 0); g.lineTo(15, 2); g.closePath(); }); fill(lin(0, -126, 0, -54, "#e8b765", "#b97c3a"), () => { g.moveTo(-76, -54); g.quadraticCurveTo(-26, -88, 0, -128); g.quadraticCurveTo(26, -88, 76, -54); g.closePath(); }); for (let i = -3; i <= 3; i++) line([[i * 4, -112], [i * 20, -57]], 2, "rgba(120,70,30,.3)"); }, s);
  P.cloud = (s = 1, c = "#ffffff") => at(0, 0, () => { [[-38, 4, 22], [-10, -10, 30], [24, -4, 26], [48, 6, 18]].forEach(([x, y, r]) => el(x, y, r, r * .85, c)); rr(-60, 4, 126, 20, 10, c); }, s);
  P.note = (c = "#ffd34f") => { el(-5, 8, 6, 4.6, c, -.35); el(13, 4, 6, 4.6, c, -.35); line([[0, 7], [0, -14]], 2.8, c); line([[18, 3], [18, -18]], 2.8, c); line([[0, -14], [18, -18]], 6, c, "butt"); };
  P.scale = (tilt, a, b) => { // מאזניים. תחתית
    shade(0, 3, 56, 8); rr(-40, -8, 80, 10, 5, "#8a5cc9"); rr(-5, -150, 10, 146, 4, lin(-5, 0, 5, 0, "#c7b0f0", "#7a4fc0")); el(0, -152, 9, 9, "#ffd34f"); const r = tilt * .22, L = 108; at(0, -146, () => rr(-L, -4, L * 2, 8, 4, "#ffd34f"), 1, r); [[-1, a], [1, b]].forEach(([s, f]) => { const x = s * L * Math.cos(r), y = -146 + s * L * Math.sin(r); line([[x, y], [x - 38, y + 58]], 2, "#d9cdf0"); line([[x, y], [x + 38, y + 58]], 2, "#d9cdf0"); fill("#c7b0f0", () => { g.moveTo(x - 46, y + 57); g.lineTo(x + 46, y + 57); g.quadraticCurveTo(x, y + 84, x - 46, y + 57); }); if (f) at(x, y + 57, f); });
  };
  P.mask = c => { fill(c, () => { g.moveTo(-34, -18); g.quadraticCurveTo(0, -30, 34, -18); g.quadraticCurveTo(38, 14, 14, 14); g.quadraticCurveTo(4, 8, 0, 4); g.quadraticCurveTo(-4, 8, -14, 14); g.quadraticCurveTo(-38, 14, -34, -18); }); el(-15, -3, 8, 5.5, "#fff", .15); el(15, -3, 8, 5.5, "#fff", -.15); };
  P.flag = (c, t) => { rr(-3, -92, 6, 94, 3, "#8f98c4"); fill(c, () => { g.moveTo(3, -90); g.quadraticCurveTo(22, -98 + Math.sin(t * 4) * 4, 52, -84 + Math.sin(t * 4 + 1) * 4); g.quadraticCurveTo(30, -70, 52, -56 + Math.sin(t * 4 + 1) * 4); g.quadraticCurveTo(22, -62, 3, -54); g.closePath(); }); };
  P.bubble = fn => { // בועת מחשבה, זנב לשמאל למטה
    [[-88, 56, 5], [-72, 42, 8]].forEach(([x, y, r]) => el(x, y, r, r, "#fffaf0")); el(4, 14, 78, 44, "rgba(40,10,60,.16)"); const b = [[-56, 2, 30], [-30, -20, 34], [10, -28, 36], [48, -14, 32], [58, 10, 26], [26, 20, 32], [-18, 20, 32]]; b.forEach(([x, y, r]) => el(x, y, r, r, "#fffaf0")); if (fn) fn();
  };
  P.box3 = (c, k) => { rr(-44, -46, 88, 48, 5, lin(-44, 0, 44, 0, lt(c, .2), c, dk(c, .2))); at(-46, -46, () => rr(0, -12, 92, 14, 4, lt(c, .1)), 1, -k * 1.9); };

  /* מטבע שעף בקשת בין שתי נקודות */
  const fly = (k, x1, y1, x2, y2, up, fn) => { if (k <= 0 || k >= 1) return; const e = ease(k); at(lerp(x1, x2, e), lerp(y1, y2, e) - Math.sin(e * Math.PI) * up, fn); };
  const stream = (t, n, speed, x1, y1, x2, y2, up, fn) => { for (let i = 0; i < n; i++) fly((t * speed + i / n) % 1, x1, y1, x2, y2, up, () => fn(i)); };
  const rain = (t, n, fn, a = 1) => alpha(a, () => { for (let i = 0; i < n; i++) at((i * 137 + 40) % W, ((t * (70 + i % 5 * 22) + i * 83) % (H + 80)) - 40, () => fn(i), 1, t * 1.5 + i); });
  const confetti = (t, k) => { if (k > 0) rain(t, 34, i => rr(-4, -7, 8, 14, 2, ["#ffd34f", "#ff7a8a", "#8fe3d6", "#a08cf5", "#ffffff"][i % 5]), k); };

  /* ---------- דמויות ---------- */
  /* נקודת הייחוס: כפות הרגליים. גובה בערך 240. הידיים מקבלות תנוחה בשם. */
  const POSE = {down: [47, -84], up: [60, -212], cheer: [68, -202], chin: [15, -156], point: [88, -148], hold: [40, -114], hip: [36, -96], head: [38, -214], open: [76, -118], give: [80, -136], heart: [10, -124], shrug: [70, -138]};
  function arm(side, hand, shirt, skin, sleeve, by, item) {
    const sx = side * 31, sy = -142 + by, hx = side * hand[0], hy = hand[1] + by, d = Math.hypot(hx - sx, hy - sy), b = Math.sqrt(Math.max(0, 1200 - d * d / 4)) * 1.25, nx = (hy - sy) / (d || 1), ny = -(hx - sx) / (d || 1);
    let s = nx * side > 0 ? 1 : -1; if (Math.abs(nx) < .2) s = ny > 0 ? 1 : -1; const cx = (sx + hx) / 2 + nx * b * s, cy = (sy + hy) / 2 + ny * b * s;
    if (sleeve < 1) { line([[sx, sy], [cx, cy, hx, hy]], 13, skin); const q = sleeve, ax = lerp(sx, cx, q), ay = lerp(sy, cy, q), bx = lerp(lerp(sx, cx, q), lerp(cx, hx, q), q), bz = lerp(lerp(sy, cy, q), lerp(cy, hy, q), q); line([[sx, sy], [ax, ay, bx, bz]], 21, shirt); } else line([[sx, sy], [cx, cy, lerp(cx, hx, .82), lerp(cy, hy, .82)]], 19, shirt);
    if (item) at(hx, hy, item); el(hx, hy, 9.5, 9.5, skin);
  }
  const LOOKS = {
    roni: {skin: "#e9a878", hair: "#2e1d2c", style: "curly", shirt: "#8a5cc9", pants: "#3d4a8a", shoe: "#ffd34f", sleeve: .5, logo: true},
    shopper: {skin: "#f3b98c", hair: "#4a2b2a", style: "side", shirt: "#3f9fe0", pants: "#3a3f77", shoe: "#ef6a5b", sleeve: 1, hood: true, pack: "#c94f50"},
    dana: {skin: "#f6c39c", hair: "#b3552e", style: "long", shirt: "#ffb531", pants: "#4b7a8a", shoe: "#ef6a5b", sleeve: .5},
    omer: {skin: "#b97a52", hair: "#251a28", style: "short", shirt: "#46b783", pants: "#4b4a6a", shoe: "#ffffff", sleeve: 1, hood: true},
    farmer: {skin: "#e9ab7c", hair: "#6b3f28", style: "short", hat: "#e6b45c", shirt: "#5aa568", robe: "#5aa568", belt: "#7a4f35", beard: "#6b3f28", sleeve: .6, adult: true},
    shepherd: {skin: "#d99a6c", hair: "#7a4527", style: "side", shirt: "#f0dca8", robe: "#f0dca8", belt: "#c94f50", sleeve: .6, adult: true},
    shoemaker: {skin: "#eeb287", hair: "#a9a2b5", style: "bald", shirt: "#d9634f", robe: "#d9634f", belt: "#5b3524", apron: "#a8744a", beard: "#c9c3d3", sleeve: .6, adult: true},
    fisher: {skin: "#c98a60", hair: "#2e1d2c", style: "short", hat: "#5a86c9", shirt: "#4a93cf", robe: "#4a93cf", belt: "#f3e3bd", sleeve: .6, adult: true},
    seller: {skin: "#f0b78e", hair: "#3a2430", style: "slick", shirt: "#4b3f72", pants: "#2b2146", shoe: "#1c1435", sleeve: 1, tie: "#e8486f", adult: true},
    banker: {skin: "#d99a6c", hair: "#4a3b52", style: "slick", shirt: "#3b5f9a", pants: "#2c3a66", shoe: "#1c1435", sleeve: 1, tie: "#ffd34f", glasses: true, adult: true}
  };
  function person(x, y, s, who, o = {}) {
    const L = LOOKS[who] || who, t = o.t || 0, skin = L.skin, shirt = L.shirt, sk2 = dk(skin, .16), ph = (x * .7) % 6;
    const by = Math.sin(t * 2.1 + ph) * 1.4 - (o.jump || 0), blink = ((t + ph) % 3.7) > 3.58, look = o.look || [0, 0], talk = o.talk || 0, mood = o.mood === undefined ? .5 : o.mood, w = o.walk ? Math.sin(o.walk) : 0, tall = L.adult ? 16 : 0;
    const pose = p => { const q = p || "down", v = Array.isArray(q) ? q : POSE[q] || POSE.down; return v; };
    g.save(); g.translate(x, y); g.scale(o.flip ? -s : s, s); g.translate(0, -(o.jump || 0));
    shade(2, 2 + (o.jump || 0), 52, 8);
    if (o.lean) g.rotate(o.lean);
    if (L.pack) rr(-40, -152 + by - tall, 80, 66, 20, L.pack);
    if (L.style === "long") { const hy = -196 + by - tall; fill(dk(L.hair, .15), () => { g.moveTo(-38, hy - 4); g.quadraticCurveTo(-52, hy + 50, -36, hy + 74); g.lineTo(36, hy + 74); g.quadraticCurveTo(52, hy + 50, 38, hy - 4); g.closePath(); }); }
    /* רגליים */
    [[-1, w], [1, -w]].forEach(([q, k]) => {
      const lift = Math.max(0, k) * 7, fx = q * 16 + k * 15, c = L.robe ? skin : q < 0 ? L.pants : dk(L.pants, .14);
      line([[q * 13, -86 - tall], [q * 16 + k * 6, -50 - tall / 2], [fx, -14 - lift]], L.robe ? 14 : 23, c);
      if (!L.robe) rr(fx - 13, -23 - lift, 26, 7, 3, lt(L.pants, .22));
      if (L.robe) { rr(fx - 13 + q * 3, -8 - lift, 28, 9, 4, "#7a4f35"); line([[fx - 7, -10 - lift], [fx + 7, -16 - lift]], 3, "#7a4f35"); }
      else { fill(lin(0, -18, 0, 2, "#ffffff", "#e4dff0"), () => { g.moveTo(fx - 13, -17 - lift); g.lineTo(fx + 12, -17 - lift); g.quadraticCurveTo(fx + q * 8 + 16, -6 - lift, fx + q * 6 + 16, 1 - lift); g.lineTo(fx + q * 6 - 17, 1 - lift); g.quadraticCurveTo(fx + q * 6 - 19, -10 - lift, fx - 13, -17 - lift); }); rr(fx + q * 6 - 18, -3 - lift, 35, 5, 2.5, L.shoe); }
    });
    g.translate(0, -tall);
    const drawArms = (side, front) => { const p = pose(side < 0 ? o.l : o.r), isFront = p[1] < -100 && p[0] < 60; if (isFront === front) arm(side, [p[0], p[1] + (side < 0 ? w : -w) * 6], side < 0 ? dk(shirt, .1) : shirt, skin, L.sleeve, by, side < 0 ? o.itemL : o.itemR); };
    drawArms(-1, false); drawArms(1, false);
    /* גוף */
    if (L.robe) { fill(lin(-40, 0, 42, 0, lt(L.robe, .22), L.robe, dk(L.robe, .22)), () => { g.moveTo(-20, -158 + by); g.quadraticCurveTo(-36, -154 + by, -36, -138 + by); g.lineTo(-44, -44); g.quadraticCurveTo(0, -34, 44, -44); g.lineTo(36, -138 + by); g.quadraticCurveTo(36, -154 + by, 20, -158 + by); g.closePath(); }); if (L.apron) rr(-24, -122 + by, 48, 74, 8, L.apron); rr(-39, -97, 78, 10, 5, L.belt); el(6, -92, 6, 7, dk(L.belt, .2)); poly(lt(L.robe, .45), [-12, -158 + by], [12, -158 + by], [0, -138 + by]); }
    else {
      fill(lin(-34, 0, 36, 0, lt(shirt, .2), shirt, dk(shirt, .2)), () => { g.moveTo(-20, -158 + by); g.quadraticCurveTo(-38, -154 + by, -38, -138 + by); g.lineTo(-34, -84); g.quadraticCurveTo(0, -74, 34, -84); g.lineTo(38, -138 + by); g.quadraticCurveTo(38, -154 + by, 20, -158 + by); g.closePath(); });
      if (L.hood) { rr(-34, -89, 68, 9, 4, dk(shirt, .22)); fill(dk(shirt, .13), () => { g.moveTo(-20, -112 + by); g.lineTo(20, -112 + by); g.lineTo(25, -92); g.lineTo(-25, -92); g.closePath(); }); }
      if (L.pack) { line([[-27, -152 + by], [-25, -112 + by]], 6, lt(L.pack, .12)); line([[27, -152 + by], [25, -112 + by]], 6, L.pack); }
      if (L.logo) at(0, -118 + by, () => P.coin(13));
      if (L.tie) { poly("#fff", [-14, -158 + by], [14, -158 + by], [0, -122 + by]); poly(L.tie, [-5, -154 + by], [5, -154 + by], [7, -118 + by], [0, -108 + by], [-7, -118 + by]); }
    }
    rr(-9, -168 + by, 18, 18, 6, sk2);
    if (L.hood) { el(0, -155 + by, 25, 9, dk(shirt, .25)); el(0, -158 + by, 14, 6, sk2); line([[-7, -152 + by], [-8, -134 + by]], 2.4, "#fff"); line([[7, -152 + by], [8, -136 + by]], 2.4, "#fff"); } else if (!L.robe && !L.tie) el(0, -157 + by, 15, 5, sk2);
    /* ראש */
    const hx = look[0] * 2.2, hy = -197 + by * 1.3 + look[1] * 1.5;
    at(hx, hy, () => head(L, {look, blink, talk, mood, brow: o.brow || 0, wow: o.wow, sweat: o.sweat, t}), 1, (o.tilt || 0));
    drawArms(-1, true); drawArms(1, true);
    g.restore();
  }
  function head(L, o) {
    const {look, blink, talk, mood, t} = o, skin = L.skin, hair = L.hair, sk2 = dk(skin, .16);
    if (L.style === "curly") [[-30, -22, 17], [30, -22, 17], [-36, -4, 13], [36, -4, 13]].forEach(([x, y, r]) => el(x, y, r, r, dk(hair, .1)));
    el(-37, 5, 8, 10, sk2); el(37, 5, 8, 10, sk2); el(-37, 5, 4, 6, dk(skin, .3)); el(37, 5, 4, 6, dk(skin, .3));
    fill(rad(-12, -14, 66, lt(skin, .3), skin, dk(skin, .14)), () => { g.moveTo(-37, -6); g.bezierCurveTo(-38, 22, -22, 38, 0, 38); g.bezierCurveTo(22, 38, 38, 22, 37, -6); g.bezierCurveTo(36, -42, -36, -42, -37, -6); });
    el(-21 + look[0], 16, 8, 5, "rgba(239,106,91,.32)"); el(23 + look[0], 16, 8, 5, "rgba(239,106,91,.32)");
    if (L.beard) { fill(lin(0, 10, 0, 50, L.beard, dk(L.beard, .15)), () => { g.moveTo(-37, 2); g.quadraticCurveTo(-28, 18, -14, 17); g.quadraticCurveTo(0, 12, 14, 17); g.quadraticCurveTo(28, 18, 37, 2); g.bezierCurveTo(38, 34, 20, 50, 0, 50); g.bezierCurveTo(-20, 50, -38, 34, -37, 2); }); }
    const lx = look[0] * 3.6, ly = look[1] * 3, big = o.wow ? 1.14 : 1;
    [-1, 1].forEach(s => {
      const ex = s * 14.5 + look[0] * 2, ey = 2;
      if (blink) { line([[ex - 7, ey], [ex, ey + 4, ex + 7, ey]], 2.8, "#2a1b3d"); return; }
      el(ex, ey, 8.6 * big, 10.6 * big, "#fff");
      clip(() => g.ellipse(ex, ey, 8.6 * big, 10.6 * big, 0, 0, TAU), () => { el(ex + lx, ey + ly, 6.2, 7.4, "#5b3a26"); el(ex + lx, ey + ly, 3.6, 4.6, "#22122e"); el(ex + lx - 2, ey + ly - 3, 2.1, 2.4, "#fff"); el(ex, ey - 11, 10, 4.5, "rgba(60,20,60,.22)"); });
      line([[ex - 8.6, ey - 6], [ex, ey - 14.5, ex + 8.6, ey - 6]], 2.8, "#2a1b3d");
    });
    line([[look[0] * 3 - 1, 8], [look[0] * 3 + 4, 13, look[0] * 3 - 1, 14]], 2.2, dk(skin, .32));
    const mx = look[0] * 2.4, my = L.beard ? 25 : 24, mc = "#7a2438";
    if (o.wow && talk < .12) { el(mx, my + 2, 6, 7.5, mc); el(mx, my + 5, 3.6, 3, "#ef7f86"); }
    else if (talk > .12) { fill(mc, () => { g.moveTo(mx - 9, my - 2); g.quadraticCurveTo(mx, my - 4, mx + 9, my - 2); g.quadraticCurveTo(mx + 7, my + 3 + talk * 11, mx, my + 3 + talk * 11); g.quadraticCurveTo(mx - 7, my + 3 + talk * 11, mx - 9, my - 2); }); el(mx, my + 2 + talk * 7, 4.5, 2.2 + talk * 1.5, "#ef7f86"); }
    else if (mood > .75) { fill(mc, () => { g.moveTo(mx - 11, my - 2); g.quadraticCurveTo(mx, my + 1, mx + 11, my - 2); g.quadraticCurveTo(mx + 7, my + 11, mx, my + 11); g.quadraticCurveTo(mx - 7, my + 11, mx - 11, my - 2); }); rr(mx - 8, my - 1, 16, 3.5, 1.5, "#fff"); }
    else line([[mx - 9, my - mood * 2], [mx, my + mood * 10, mx + 9, my - mood * 2]], 2.8, mc);
    const hg = lin(-30, -46, 30, 0, lt(hair, .3), hair, dk(hair, .25));
    if (L.style === "side") { fill(hg, () => { g.moveTo(-40, 2); g.bezierCurveTo(-48, -34, -26, -52, -8, -47); g.quadraticCurveTo(-2, -58, 8, -54); g.quadraticCurveTo(6, -49, 10, -47); g.bezierCurveTo(34, -48, 46, -24, 40, 2); g.quadraticCurveTo(35, -4, 34, -14); g.quadraticCurveTo(24, -15, 18, -25); g.quadraticCurveTo(14, -15, 2, -14); g.quadraticCurveTo(6, -20, 5, -25); g.quadraticCurveTo(-8, -14, -24, -14); g.quadraticCurveTo(-19, -19, -19, -23); g.quadraticCurveTo(-33, -14, -40, 2); }); line([[-24, -36], [-12, -44, 2, -42]], 3, "rgba(255,225,190,.35)"); }
    if (L.style === "curly") { [[-28, -30, 15], [-14, -41, 16], [4, -45, 17], [21, -38, 16], [32, -25, 13], [-20, -24, 11], [-4, -28, 12], [12, -27, 11], [25, -21, 9]].forEach(([x, y, r]) => el(x, y, r, r, rad(x - r * .3, y - r * .5, r * 1.8, lt(hair, .3), hair, dk(hair, .2)))); }
    if (L.style === "long") fill(hg, () => { g.moveTo(-41, 10); g.bezierCurveTo(-50, -36, -22, -50, 0, -49); g.bezierCurveTo(22, -50, 50, -36, 41, 10); g.quadraticCurveTo(36, -8, 22, -24); g.quadraticCurveTo(-4, -14, -32, -14); g.quadraticCurveTo(-38, -4, -41, 10); });
    if (L.style === "short") fill(hg, () => { g.moveTo(-39, -2); g.bezierCurveTo(-46, -36, -24, -48, 0, -48); g.bezierCurveTo(24, -48, 46, -36, 39, -2); g.quadraticCurveTo(34, -20, 24, -23); g.quadraticCurveTo(0, -29, -24, -23); g.quadraticCurveTo(-34, -20, -39, -2); });
    if (L.style === "slick") { fill(hg, () => { g.moveTo(-39, 0); g.bezierCurveTo(-47, -38, -20, -52, 8, -50); g.bezierCurveTo(34, -50, 46, -30, 39, 0); g.quadraticCurveTo(35, -18, 28, -25); g.quadraticCurveTo(4, -22, -20, -31); g.quadraticCurveTo(-34, -18, -39, 0); }); line([[-22, -36], [2, -44, 24, -38]], 2.5, "rgba(255,255,255,.3)"); }
    if (L.style === "bald") { el(-36, -6, 7, 11, hair); el(36, -6, 7, 11, hair); el(-10, -27, 12, 5, "rgba(255,255,255,.35)", -.2); }
    if (L.hat) { rr(-54, -30, 108, 11, 5.5, dk(L.hat, .12)); fill(lin(-28, 0, 28, 0, lt(L.hat, .25), L.hat, dk(L.hat, .15)), () => { g.moveTo(-32, -26); g.quadraticCurveTo(-28, -60, 0, -60); g.quadraticCurveTo(28, -60, 32, -26); g.closePath(); }); rr(-32, -35, 64, 8, 2, dk(L.hat, .4)); }
    const b = o.brow, sad = mood < 0 ? -mood : 0;
    [-1, 1].forEach(s => { const ex = s * 14.5 + look[0] * 2, u = b * (s < 0 ? 3 : 2), inn = sad * 5; line([[ex - 8, -15 - u * .6 - (s > 0 ? inn : -inn * .3)], [ex, -20 - u, ex + 8, -15 - u * .5 - (s < 0 ? inn : -inn * .3)]], 3.6, L.style === "bald" ? hair : dk(hair, .2)); });
    if (L.glasses) { [-1, 1].forEach(s => ring(s * 15 + look[0] * 2, 2, 12.5, 2.4, "#2b2146")); line([[-3 + look[0] * 2, 1], [3 + look[0] * 2, 1]], 2.4, "#2b2146"); }
    if (o.sweat) { const k = (t * .8) % 1; alpha(1 - k * .8, () => fill("#8fd8ff", () => { const y = -18 + k * 22; g.moveTo(40, y - 9); g.quadraticCurveTo(48, y + 5, 40, y + 7); g.quadraticCurveTo(32, y + 5, 40, y - 9); })); }
  }

  /* ---------- מדבקות ---------- */
  /* חפץ שלא משתנה נצבע פעם אחת לתמונה קטנה, ומאז רק מדביקים אותה.
     צנצנת מלאה היא עשרות מטבעות, וציור של כולם מחדש בכל פריים תקע את הסרטון לכמה שניות.
     הגודל נשמר במדרגות של פי 1.25, תמיד מעוגל למעלה, כדי שיישאר חד */
  const stickers = new Map(), bounds = new Map(), PROBE = 640;
  let probe = null;
  function paintOn(c, k, ox, oy, fn) {
    const old = g; g = c.getContext("2d"); g.setTransform(k, 0, 0, k, ox, oy);
    try { fn(); } finally { g = old; }
  }
  function measure(fn) {
    if (!probe) { probe = document.createElement("canvas"); probe.width = probe.height = PROBE; probe.getContext("2d", {willReadFrequently: true}); }
    const q = probe.getContext("2d"), m = PROBE / 2; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, PROBE, PROBE);
    paintOn(probe, 1, m, m, fn);
    const d = new Uint32Array(q.getImageData(0, 0, PROBE, PROBE).data.buffer);
    let x0 = PROBE, y0 = PROBE, x1 = -1, y1 = -1;
    for (let i = 0; i < d.length; i++) if (d[i]) { const x = i % PROBE, y = (i / PROBE) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0 || x0 < 1 || y0 < 1 || x1 > PROBE - 2 || y1 > PROBE - 2) return null;
    return [x0 - m - 2, y0 - m - 2, x1 - x0 + 5, y1 - y0 + 5];
  }
  function sticker(id, fn, area) {
    let b = area || bounds.get(id);
    if (b === undefined) { b = measure(fn); bounds.set(id, b); }
    if (!b) return fn();
    const m = g.getTransform(), step = Math.ceil(Math.log(Math.max(.05, Math.hypot(m.a, m.b))) / Math.log(1.25) - .001), k = Math.pow(1.25, step), key = id + "@" + step;
    let c = stickers.get(key);
    if (!c) {
      c = document.createElement("canvas"); c.width = Math.ceil(b[2] * k); c.height = Math.ceil(b[3] * k);
      paintOn(c, k, -b[0] * k, -b[1] * k, fn);
      if (stickers.size > 240) stickers.delete(stickers.keys().next().value);
      stickers.set(key, c);
    }
    g.drawImage(c, b[0], b[1], c.width / k, c.height / k);
  }
  ["bill", "percent", "yes", "no", "ask", "bang", "apple", "cheese", "shell", "gem", "sneaker", "boot", "card", "shield", "umbrella", "pack", "bottle", "bear", "candy", "pad", "gift", "shirt", "water", "house", "bulb", "bank", "anvil", "hammer", "tree", "hut", "cloud", "note", "mask"].forEach(name => {
    const draw = P[name];
    P[name] = (...o) => o.some(v => v !== null && (typeof v === "object" || typeof v === "function")) ? draw(...o) : sticker(name + "|" + o.join("|"), () => draw(...o));
  });
  const coin = P.coin;
  P.coin = (r = 24, turn = 1) => {
    const q = Math.max(1, Math.round(Math.abs(turn) * 12)) / 12;
    /* כל המטבעות הם אותה מדבקה בהגדלה אחרת, גם כשהגודל משתנה תוך כדי תנועה */
    if (r > 0) at(0, 0, () => sticker("coin|" + q, () => coin(24, q), [-29, -29, 58, 58]), r / 24);
  };
  const stack = P.stack;
  P.stack = (n, w = 40, step = 13) => { n = Math.ceil(n); if (n > 0) sticker("stack|" + n + "|" + w + "|" + step, () => stack(n, w, step), [-w * 1.35, -n * step - w * .3 - 2, w * 2.7, n * step + w * .3 + 16]); else stack(n, w, step); };

  /* ---------- מקומות ---------- */
  /* הרקע הקבוע נצבע פעם אחת לתמונה ונשמר, כי ציור שלו בכל פריים כבד לטלפונים */
  const PAD = 48, cache = new Map();
  function still(key, fn) {
    const k = g.getTransform().a / (stage.zoom || 1), id = key + "@" + k.toFixed(2);
    let c = cache.get(id);
    if (!c) {
      c = document.createElement("canvas"); c.width = Math.ceil((W + PAD * 2) * k); c.height = Math.ceil((H + PAD * 2) * k);
      const old = g; g = c.getContext("2d"); g.setTransform(k, 0, 0, k, PAD * k, PAD * k);
      try { fn(); } finally { g = old; }
      if (cache.size > 6) cache.delete(cache.keys().next().value);
      cache.set(id, c);
    }
    g.drawImage(c, -PAD, -PAD, W + PAD * 2, H + PAD * 2);
  }
  const A = -PAD, WW = W + PAD * 2;
  const tiles = (y0, a, b) => { clip(() => g.rect(A, y0, WW, H + PAD - y0), () => { for (let r = 0; r < 7; r++) { const p = 200, q0 = y0 + Math.pow(r / 7, 1.7) * p, q1 = y0 + Math.pow((r + 1) / 7, 1.7) * p; for (let c = -12; c < 12; c++) if ((r + c) & 1) { const f = y => 1 + (y - y0) / 115; poly(a, [480 + c * 70 * f(q0), q0], [480 + (c + 1) * 70 * f(q0), q0], [480 + (c + 1) * 70 * f(q1), q1], [480 + c * 70 * f(q1), q1]); } } }); };
  const planks = y0 => { for (let i = -9; i < 10; i++) line([[480 + i * 74, y0], [480 + i * 150, H + PAD]], 2, "rgba(70,30,40,.18)"); };
  const city = (y, cols, lit) => cols.forEach(([x, top, w, c], i) => { box(x, top, w, y - top, c); for (let a = 0; a < 3; a++) for (let b = 0; b < Math.floor((y - top) / 20) - 1; b++) if ((a * 3 + b * 5 + i) % 4) rr(x + 8 + a * (w - 14) / 3, top + 10 + b * 20, 8, 10, 1, lit); });
  const SKY = {
    day: ["#4fa8e8", "#9fd8f7", "#e8f7ff"], dawn: ["#6a62b8", "#f08f7f", "#ffd9a0"], sunset: ["#4b3a8c", "#c45f8c", "#ffb56b"], grey: ["#5a6488", "#8f97b5", "#c9c9d9"], night: ["#1c1a4a", "#3b3478", "#6b4f9c"], warm: ["#ff9f6b", "#ffd08a", "#fff0c8"], mint: ["#3fa7a0", "#8fdcc4", "#e2f8e6"]
  };
  const S = {};
  S.sky = (v, y = 380) => { const c = SKY[v]; box(A, A, WW, y - A, lin(0, 0, 0, y, ...c)); };
  const CLOUD = {dawn: "#f7c4bb", sunset: "#a2669f", grey: "#aab1c9", night: "#5b4a94"};
  S.clouds = (t, v, y = 70) => [[90, 0, 1], [430, 46, .7], [760, 8, 1.2]].forEach(([x, dy, s], i) => at(((x + t * (6 + i * 2) + 120) % 1200) - 120, y + dy, () => P.cloud(s, CLOUD[v])));
  S.birds = (t, x, y) => { for (let i = 0; i < 4; i++) { const w = Math.sin(t * 7 + i) * 5, a = x + i * 34 + t * 10, b = y + (i % 2) * 14; line([[a - 11, b - w], [a - 4, b - 5, a, b], [a + 4, b - 5, a + 11, b - w]], 2.6, "rgba(50,30,80,.6)"); } };
  S.motes = (t, n = 14) => { for (let i = 0; i < n; i++) alpha(.25 + .25 * Math.sin(t + i * 1.7), () => el((i * 137 + Math.sin(t * .4 + i) * 20 + 60) % W, (i * 71 + 520 - t * (6 + i % 4 * 3)) % 440, 2.4, 2.4, "#fff3cf")); };
  S.park = (t, v = "day") => {
    still("park" + v, () => {
      S.sky(v); const n = v === "night" || v === "sunset", m = c => v === "day" || v === "warm" || v === "mint" ? c : mix(c, v === "grey" ? "#5a6488" : v === "dawn" ? "#c46a80" : "#4b2f7c", v === "grey" ? .45 : .4);
      if (v !== "grey") { glow(v === "day" ? 800 : 470, v === "day" ? 90 : 300, 190, "255,235,170", .75); el(v === "day" ? 800 : 470, v === "day" ? 90 : 300, 42, 42, "#fff4c4"); }
      city(400, [[40, 250, 60, m("#a9b9e0")], [104, 210, 48, m("#98aad8")], [156, 270, 56, m("#a9b9e0")], [640, 240, 56, m("#98aad8")], [700, 200, 50, m("#a9b9e0")], [754, 260, 64, m("#98aad8")], [880, 230, 60, m("#a9b9e0")]], n ? "rgba(255,220,140,.8)" : "rgba(255,255,255,.4)");
      fill(m("#7cc98a"), () => { g.moveTo(A, 360); g.quadraticCurveTo(200, 270, 460, 345); g.quadraticCurveTo(720, 285, 1010, 350); g.lineTo(1010, 420); g.lineTo(A, 420); });
      box(A, 372, WW, 230, lin(0, 372, 0, 560, m("#74c878"), m("#4fae72"), m("#3b9468")));
      fill(m("#f3dcae"), () => { g.moveTo(420, 374); g.quadraticCurveTo(560, 420, 300, 600); g.lineTo(700, 600); g.quadraticCurveTo(620, 430, 470, 374); });
      at(70, 420, () => P.tree(1.25, m("#4fae72"))); at(905, 410, () => P.tree(1.4, m("#46a56a"))); at(215, 385, () => P.tree(.7, m("#5cb87c"))); at(745, 384, () => P.tree(.75, m("#5cb87c")));
      for (let i = 0; i < 26; i++) { const x = (i * 173) % 980, y = 402 + (i * 47) % 120; line([[x, y], [x - 3, y - 9]], 2.4, m("#3b9468")); line([[x + 3, y], [x + 7, y - 8]], 2.4, m("#3b9468")); if (i % 4 === 0) { el(x + 16, y - 4, 4, 4, ["#ffd34f", "#ff9db8", "#ffffff"][i % 3]); } }
    });
    S.clouds(t, v); if (v !== "grey") S.birds(t, 300, 120);
  };
  S.village = (t, v = "day") => {
    still("village" + v, () => {
      S.sky(v); const m = c => v === "day" ? c : mix(c, "#8a3f70", .32); const sx = v === "day" ? 170 : 740;
      glow(sx, v === "day" ? 90 : 210, 210, "255,235,170", .8); el(sx, v === "day" ? 90 : 210, 44, 44, "#fff4c4");
      [[-60, 380, 260, 150], [250, 380, 330, 120], [560, 380, 300, 168], [840, 380, 260, 130]].forEach(([x, y, w, h], i) => { poly(m(i % 2 ? "#9aa5d8" : "#8894cc"), [x, y], [x + w / 2, y - h * 1.5], [x + w, y]); poly(m("#ffffff"), [x + w / 2, y - h * 1.5], [x + w / 2 + w * .1, y - h * 1.2], [x + w / 2 + 4, y - h * 1.26], [x + w / 2 - w * .1, y - h * 1.2]); });
      fill(m("#8fce7e"), () => { g.moveTo(A, 356); g.quadraticCurveTo(260, 286, 520, 350); g.quadraticCurveTo(760, 300, 1010, 356); g.lineTo(1010, 420); g.lineTo(A, 420); });
      box(A, 372, WW, 230, lin(0, 372, 0, 560, m("#e8c98a"), m("#d9ae6c"), m("#c39355"))); for (let i = 0; i < 40; i++) el((i * 149) % 990, 392 + (i * 53) % 150, 3 + i % 4, 1.6 + i % 2, "rgba(130,80,40,.25)");
      at(96, 398, () => P.hut(1.15)); at(868, 396, () => P.hut(1.2)); at(262, 380, () => P.hut(.66)); at(705, 380, () => P.tree(.85, m("#5cb87c"))); at(395, 376, () => P.tree(.55, m("#5cb87c")));
    });
    S.clouds(t, v); S.birds(t, 420, 110);
  };
  S.room = (t, v = "day") => {
    still("room" + v, () => {
      const e = v === "eve", wall = e ? ["#34255c", "#5b3d78", "#7d5288"] : v === "warm" ? ["#f5a86b", "#ffc98c", "#ffe0b0"] : ["#5fb5c9", "#8fd4d6", "#c5ecdf"];
      box(A, A, WW, 440, lin(0, 0, 0, 390, ...wall)); for (let i = 0; i < 9; i++) box(i * 120 - 40, A, 46, 440, "rgba(255,255,255,.045)");
      rr(330, 50, 300, 210, 12, "#fff3dc"); clip(() => rrPath(342, 62, 276, 186, 6), () => { box(342, 62, 276, 186, lin(0, 62, 0, 248, ...(e ? SKY.night : SKY.day))); if (e) { el(560, 110, 22, 22, "#fff3c4"); for (let i = 0; i < 16; i++) el(350 + (i * 67) % 262, 70 + (i * 41) % 110, 1.6, 1.6, "#fff"); } else { at(400, 110, () => P.cloud(.6)); at(560, 140, () => P.cloud(.45)); } fill(e ? "#2f3f6a" : "#7cc98a", () => { g.moveTo(342, 226); g.quadraticCurveTo(420, 190, 500, 220); g.quadraticCurveTo(560, 200, 618, 226); g.lineTo(618, 250); g.lineTo(342, 250); }); });
      box(476, 62, 8, 186, "#fff3dc"); box(342, 150, 276, 8, "#fff3dc"); [[296, 1], [664, -1]].forEach(([x, s]) => fill(lin(x - 34, 0, x + 34, 0, "#ff9f8a", "#ef6a5b", "#d9505a"), () => { g.moveTo(x - 32, 34); g.lineTo(x + 32, 34); g.quadraticCurveTo(x + s * 4, 150, x - s * 20 + 4, 282); g.lineTo(x - s * 36, 282); g.quadraticCurveTo(x - s * 40, 150, x - 32, 34); })); rr(256, 28, 448, 10, 5, "#a8683f");
      /* מיטה */ rr(-30, 250, 22, 180, 8, "#a8683f"); rr(-20, 318, 236, 58, 12, "#fffaf0"); rr(20, 312, 216, 70, 14, lin(0, 312, 0, 382, "#8b79f0", "#5f50c4")); for (let i = 0; i < 4; i++) el(60 + i * 48, 340, 9, 9, "rgba(255,255,255,.22)"); rr(-14, 300, 74, 34, 14, "#ffffff"); rr(-24, 374, 262, 26, 6, "#c07c4a"); rr(222, 290, 18, 118, 6, "#a8683f");
      /* מדף וספרים */ rr(66, 176, 170, 10, 4, "#c07c4a"); [["#ef6a5b", 40], ["#ffb531", 48], ["#46b783", 36], ["#7a68e8", 46], ["#4aa3dd", 40]].forEach(([c, h], i) => rr(78 + i * 15, 176 - h, 13, h, 2, c)); at(206, 176, P.bear, .95); rr(90, 60, 84, 62, 6, "#fffaf0"); clip(() => rrPath(96, 66, 72, 50, 3), () => { box(96, 66, 72, 50, "#8fd4f0"); fill("#46b783", () => { g.moveTo(96, 116); g.lineTo(118, 84); g.lineTo(136, 104); g.lineTo(150, 90); g.lineTo(170, 116); }); el(156, 78, 6, 6, "#ffd34f"); });
      /* שולחן */ rr(700, 292, 240, 14, 5, lin(0, 292, 0, 306, "#e0a165", "#b9743f")); [716, 910].forEach(x => rr(x, 304, 14, 92, 4, "#a8683f")); rr(846, 306, 64, 66, 5, "#c98a55"); el(878, 338, 5, 5, "#fff0cf"); line([[890, 292], [884, 236], [848, 214]], 6, "#4b3f72"); poly("#ffd34f", [826, 226], [866, 196], [872, 222]); rr(724, 278, 60, 14, 3, "#ef6a5b"); rr(730, 266, 52, 12, 3, "#4aa3dd"); glow(842, 240, 90, "255,230,150", e ? .6 : .25);
      box(A, 390, WW, 220, lin(0, 390, 0, 560, e ? "#6b4364" : "#d99a6a", e ? "#8a5670" : "#eab686", e ? "#a06a78" : "#f5cb9d")); planks(390); rr(A, 380, WW, 12, 0, e ? "#4b2f5c" : "#fff3dc"); el(480, 470, 330, 52, e ? "#54387c" : "#7a68e8"); el(480, 470, 300, 45, e ? "#654690" : "#9a8bf5"); el(480, 470, 232, 33, e ? "#54387c" : "#7a68e8");
    });
    S.motes(t, 10);
  };
  S.shop = (t, o = {}) => {
    still("shop" + (o.v || ""), () => {
      const PR = [() => P.pack(26, 34, "#ef6a5b"), () => P.pack(20, 44, "#f2b13c", 2), () => P.bottle(46, "#3fb6a8"), () => P.ball(15, "#ef6a5b"), () => P.pack(32, 26, "#6a78e0", 3), P.bear, () => P.bottle(38, "#e985ad"), () => P.pack(24, 40, "#46b783"), () => P.ball(13, "#f2b13c"), () => P.pack(30, 30, "#e985ad", 2), () => P.pack(18, 46, "#4aa3dd", 3), () => P.bottle(44, "#8d6be0")];
      box(A, A, WW, 450, lin(0, 0, 0, 400, "#2a1a45", "#4c2a5c", "#7a3f66"));
      const shelf = (x, seed) => { const y = 46, w = 214, h = 314; rr(x - 8, y - 14, w + 16, h + 22, 6, "#3a2350"); rr(x, y - 6, w, h + 6, 2, lin(0, y, 0, y + h, "#5a3560", "#46294f")); for (let r = 0; r < 4; r++) { const b = y + 74 * (r + 1) - 6; box(x, b - 66, w, 66, rad(x + w / 2, b - 66, w * .62, "rgba(255,205,130,.38)", "rgba(255,205,130,0)")); let cx = x + 20, i = seed + r * 5; while (cx < x + w - 14) { el(cx, b, 15, 3, "rgba(25,10,40,.4)"); at(cx, b, PR[i % PR.length]); cx += 33 + ((i * 7) % 4) * 2; i++; } rr(x - 4, b, w + 8, 9, 2, lin(0, b, 0, b + 9, "#e0a165", "#a9683f")); for (let k = 0; k < 4; k++) rr(x + 14 + k * (w - 20) / 4, b + 1.5, 18, 6, 1.5, "#fff0cf"); } };
      shelf(24, 3); shelf(722, 8);
      rr(278, 52, 404, 230, 10, "#3a2350"); clip(() => rrPath(288, 62, 384, 210, 5), () => { box(288, 62, 384, 210, lin(0, 62, 0, 272, "#3b4fa8", "#e07f8f", "#ffc27a")); glow(449, 196, 90, "255,225,150", .7); el(449, 196, 27, 27, "#ffe9b0"); city(300, [[290, 120, 60, "#5a4a9a"], [346, 150, 46, "#6b4f9c"], [388, 104, 54, "#5a4a9a"], [520, 136, 58, "#6b4f9c"], [574, 96, 50, "#5a4a9a"], [624, 146, 60, "#6b4f9c"]], "rgba(255,220,140,.85)"); poly("rgba(255,255,255,.10)", [300, 272], [400, 62], [440, 62], [340, 272]); poly("rgba(255,255,255,.07)", [360, 272], [460, 62], [474, 62], [374, 272]); }); box(474, 62, 8, 210, "#3a2350");
      for (let i = 0; i < 13; i++) { const x = 272 + i * 32; fill(i % 2 ? "#fff0d8" : "#ef6a5b", () => { g.moveTo(x, 38); g.lineTo(x + 32, 38); g.lineTo(x + 32, 72); g.arc(x + 16, 72, 16, 0, Math.PI); g.closePath(); }); } box(272, 38, 416, 22, lin(0, 38, 0, 60, "rgba(40,10,60,.35)", "rgba(40,10,60,0)"));
      box(A, 356, WW, 250, lin(0, 356, 0, 540, "#a5597a", "#d98d78", "#f0b183")); tiles(356, "rgba(255,235,205,.17)"); box(A, 352, WW, 24, lin(0, 352, 0, 376, "rgba(35,12,55,.6)", "rgba(35,12,55,0)")); box(A, 346, WW, 9, "#3a2350");
    });
    [250, 712].forEach((x, i) => at(x, -30, () => { line([[0, 0], [0, 62]], 2.5, "#1c1030"); poly(rad(0, 80, 250, "rgba(255,214,140,.42)", "rgba(255,214,140,0)"), [-20, 76], [-150, 420], [150, 420], [20, 76]); fill(lin(-30, 0, 30, 0, "#ffcf5c", "#ef9a3c"), () => { g.moveTo(-9, 58); g.lineTo(9, 58); g.quadraticCurveTo(30, 64, 32, 82); g.lineTo(-32, 82); g.quadraticCurveTo(-30, 64, -9, 58); }); el(0, 82, 15, 6, "#fff6da"); }, 1, Math.sin(t * .9 + i) * .02));
  };
  S.podium = (x, y, s = 1, c = "#6a5be0") => at(x, y, () => { el(0, 6, 104, 16, "rgba(30,10,50,.35)"); fill(lin(-90, 0, 90, 0, lt(c, .25), c, dk(c, .3)), () => { g.moveTo(-90, -46); g.lineTo(-90, -2); g.ellipse(0, -2, 90, 16, 0, Math.PI, 0, true); g.lineTo(90, -46); g.closePath(); }); el(0, -46, 90, 17, lin(-90, 0, 90, 0, lt(c, .65), lt(c, .35))); el(0, -46, 74, 13, lt(c, .8)); }, s);
  const STU = {blue: ["#24306e", "#3f63b5", "#6fb0e0"], purple: ["#2f1f66", "#6040a8", "#a27ae0"], green: ["#124a56", "#2a8a7c", "#7ccf9c"], red: ["#54183f", "#a8385c", "#f08a72"], gold: ["#8a4320", "#e08a35", "#ffd27a"], teal: ["#103f5c", "#1f86a0", "#7adacb"], night: ["#120f33", "#2a2566", "#4b3f8c"]};
  S.studio = (t, v = "blue") => {
    still("studio" + v, () => { const c = STU[v]; box(A, A, WW, H + PAD * 2, rad(480, 230, 640, c[2], c[1], c[0])); [[150, 120, 120], [820, 90, 160], [700, 330, 90], [260, 340, 70]].forEach(([x, y, r]) => el(x, y, r, r, "rgba(255,255,255,.045)")); box(A, 400, WW, 200, lin(0, 400, 0, 560, dk(c[1], .25), dk(c[1], .05))); el(480, 402, 640, 34, rad(480, 402, 600, "rgba(255,255,255,.24)", "rgba(255,255,255,0)")); poly("rgba(255,255,255,.055)", [380, A], [580, A], [820, 420], [140, 420]); });
    S.motes(t, 18);
  };
  S.street = (t, v = "sunset") => {
    still("street" + v, () => {
      S.sky(v, 400); const n = v !== "day", a = n ? "#54408c" : "#a9b9e0", b = n ? "#65499a" : "#98aad8"; glow(480, 330, 260, "255,200,140", .5); city(400, [[A, 130, 90, a], [48, 90, 74, b], [126, 160, 80, a], [212, 120, 60, b], [640, 140, 70, a], [716, 84, 84, b], [806, 150, 70, a], [882, 104, 130, b]], n ? "rgba(255,220,140,.9)" : "rgba(255,255,255,.45)");
      box(A, 392, WW, 40, n ? "#8a6a9c" : "#d9d3e6"); box(A, 392, WW, 6, "rgba(255,255,255,.3)"); for (let i = -1; i < 12; i++) line([[i * 96, 396], [i * 96 - 26, 432]], 2, "rgba(50,30,70,.25)"); box(A, 430, WW, 180, lin(0, 430, 0, 560, n ? "#4b3a6a" : "#7a7f9a", n ? "#3a2c58" : "#666b88")); box(A, 430, WW, 6, "rgba(30,15,50,.35)"); for (let i = 0; i < 7; i++) rr(20 + i * 150, 512, 78, 8, 4, "rgba(255,255,255,.5)");
      [60, 900].forEach(x => { rr(x - 4, 200, 8, 200, 3, "#3a2c58"); line([[x, 204], [x + (x < 480 ? 34 : -34), 196]], 6, "#3a2c58"); const lx = x + (x < 480 ? 40 : -40); el(lx, 200, 13, 8, "#ffe9a8"); if (n) { glow(lx, 206, 90, "255,225,140", .5); } });
    });
  };
  S.bank = t => {
    still("bank", () => { box(A, A, WW, 450, lin(0, 0, 0, 390, "#2c3a7a", "#4f62ac", "#8fa0dc")); [90, 330, 630, 870].forEach(x => { rr(x - 26, 40, 52, 330, 4, lin(x - 26, 0, x + 26, 0, "#ffffff", "#dfe3fa", "#aab4e4")); rr(x - 36, 26, 72, 20, 4, "#fff"); rr(x - 36, 360, 72, 20, 4, "#e9ecfb"); }); box(A, A, WW, 74, "#e9ecfb"); box(A, 20, WW, 7, "#b9c2ea"); rr(400, 100, 160, 120, 60, "#22305f"); at(480, 160, () => P.coin(42)); glow(480, 160, 120, "255,225,140", .35); box(A, 372, WW, 230, lin(0, 372, 0, 560, "#8a78c4", "#b9a8e0", "#d6c9f2")); tiles(372, "rgba(255,255,255,.16)"); });
  };
  S.counter = (x, y, w = 260) => { rr(x - w / 2, y - 92, w, 94, 6, lin(0, y - 92, 0, y, "#8a5cc9", "#5b3a94")); rr(x - w / 2 + 14, y - 72, w - 28, 58, 5, "rgba(255,255,255,.12)"); rr(x - w / 2 - 12, y - 106, w + 24, 18, 6, lin(0, y - 106, 0, y - 88, "#ffe0a8", "#e0a165")); };
  S.forge = t => {
    still("forge", () => { box(A, A, WW, 460, lin(0, 0, 0, 410, "#2b1a2e", "#54303a", "#7f4a3c")); for (let r = 0; r < 9; r++) for (let c = -1; c < 11; c++) rr(c * 100 + (r % 2 ? 50 : 0), r * 46 - 10, 94, 40, 5, "rgba(255,190,130,.05)"); rr(60, 130, 240, 274, 14, "#5b3a3a"); fill("#1c1020", () => { g.moveTo(92, 404); g.lineTo(92, 240); g.arc(180, 240, 88, Math.PI, 0); g.lineTo(268, 404); g.closePath(); }); rr(40, 118, 280, 24, 6, "#8a5a4a"); line([[660, 100], [920, 100]], 7, "#3a2430"); [[700, 0], [770, 1], [840, 0]].forEach(([x, k]) => at(x, 110, k ? P.hammer : () => { line([[-5, 0], [-9, 80]], 6, "#8f98c4"); line([[5, 0], [9, 80]], 6, "#8f98c4"); }, .8)); box(A, 404, WW, 200, lin(0, 404, 0, 560, "#5b3a3a", "#7f5248")); tiles(404, "rgba(255,200,150,.07)"); });
    const f = 1 + Math.sin(t * 9) * .05; glow(180, 340, 230 * f, "255,150,60", .55); for (let i = 0; i < 7; i++) { const x = 120 + i * 20, h = 60 + 34 * Math.sin(t * 7 + i * 1.9); fill(i % 2 ? "#ff9a3c" : "#ffd34f", () => { g.moveTo(x - 17, 404); g.quadraticCurveTo(x - 15, 404 - h * .5, x + Math.sin(t * 5 + i) * 7, 404 - h); g.quadraticCurveTo(x + 17, 404 - h * .5, x + 17, 404); g.closePath(); }); } rr(100, 392, 160, 14, 6, "#3a2028"); for (let i = 0; i < 9; i++) { const k = (t * .4 + i / 9) % 1; alpha(1 - k, () => el(180 + Math.sin(i * 3 + t) * 60, 380 - k * 260, 2.6, 2.6, "#ffcf7a")); }
  };
  S.net = t => {
    still("net", () => { box(A, A, WW, H + PAD * 2, rad(480, 240, 660, "#3f3a9c", "#241f66", "#120f33")); for (let i = 0; i < 90; i++) el((i * 137) % 990, (i * 219) % 540, 1 + i % 3 * .5, 1 + i % 3 * .5, "rgba(255,255,255,.4)"); for (let i = 0; i < 9; i++) line([[A, 420 + i * i * 2.4], [1010, 420 + i * i * 2.4]], 1.4, "rgba(127,220,255,.25)"); for (let i = -10; i < 11; i++) line([[480 + i * 60, 420], [480 + i * 160, 590]], 1.4, "rgba(127,220,255,.25)"); });
    for (let i = 0; i < 22; i++) { const x = (i * 97 + 30) % 960, y = (t * (40 + i % 5 * 16) + i * 71) % 420; alpha(.55 * Math.sin(y / 420 * Math.PI), () => rr(x, y, 4, 16, 2, i % 3 ? "#5fd0f0" : "#ffd34f")); }
  };

  /* ---------- במה: מצלמה, תאורה, כתוביות ---------- */
  const WHO = {roni: "רוני", shopper: "הקונה", farmer: "האיכר", shepherd: "הרועה", shoemaker: "הסנדלר", crowd: "הקהל"};
  const stage = {zoom: 1};
  function caption(t, lines) {
    const cur = lines.find(l => t >= l.t && t < l.t + l.d + .4); if (!cur) return;
    const k = ease((t - cur.t) / .2);
    alpha(k, () => {
      g.direction = "rtl"; g.textAlign = "center"; g.textBaseline = "middle";
      /* בטלפון הנגן ברוחב 300 פיקסלים, ולכן שם הכתב גדול יותר ונשבר לשתי שורות */
      const phone = window.innerWidth < 700, name = WHO[cur.who], max = 850;
      let size = phone ? 40 : 28;
      const font = n => { g.font = `800 ${n}px Heebo, "Segoe UI", Arial, sans-serif`; }, wide = x => g.measureText(x).width;
      font(size); let rows = [cur.text];
      if (!phone) while (wide(cur.text) > max && size > 22) font(--size);
      if (wide(cur.text) > max) {
        const words = cur.text.split(" "); let best = 1, diff = 1e9;
        for (let i = 1; i < words.length; i++) { const d = Math.abs(wide(words.slice(0, i).join(" ")) - wide(words.slice(i).join(" "))); if (d < diff) { diff = d; best = i; } }
        rows = [words.slice(0, best).join(" "), words.slice(best).join(" ")];
        while (Math.max(...rows.map(wide)) > max && size > 20) font(--size);
      }
      const lh = size * 1.22, w = Math.max(...rows.map(wide)) + 52, h = rows.length * lh + 14, top = H - 10 - h + (1 - k) * 6;
      rr(W / 2 - w / 2, top, w, h, Math.min(24, h / 2), "rgba(28,14,50,.88)");
      if (name) { const n = phone ? 24 : 16; font(n); const nw = wide(name) + n * 1.5, nh = n * 1.5; rr(W / 2 + w / 2 - nw - 14, top - nh * .72, nw, nh, nh / 2, "#ffd34f"); g.fillStyle = "#3a2350"; g.fillText(name, W / 2 + w / 2 - nw / 2 - 14, top - nh * .2); font(size); }
      g.fillStyle = name ? "#ffe9a0" : "#ffffff"; rows.forEach((r, i) => g.fillText(r, W / 2, top + 8 + lh * (i + .5)));
    });
  }
  function render(ctx, t, scene, info, withCaption) {
    const old = g; g = ctx; g.save(); g.imageSmoothingEnabled = true;
    const p = ease(t / info.dur), m = info.index % 3, z = m === 1 ? 1.075 - .055 * p : 1.02 + .055 * p, dx = m === 2 ? lerp(-9, 9, p) : m === 0 ? lerp(7, -7, p) : 0;
    stage.zoom = z; g.translate(W / 2 + dx, H * .6); g.scale(z, z); g.translate(-W / 2, -H * .6);
    const s = {
      t, dur: info.dur, L: info.lines,
      at: i => (info.lines[i] ? info.lines[i].t : info.dur),
      on: (i, len = .6, wait = 0) => ease((t - (info.lines[i] ? info.lines[i].t : info.dur) - wait) / len),
      pop: (i, wait = 0) => back(clamp((t - (info.lines[i] ? info.lines[i].t : info.dur) - wait) / .5)),
      talk: who => { const l = info.lines.find(q => q.who === who && t >= q.t && t < q.t + q.d); return l ? Math.abs(Math.sin(t * 13)) * .55 + Math.abs(Math.sin(t * 8.3)) * .45 : 0; },
      says: who => info.lines.some(q => q.who === who && t >= q.t && t < q.t + q.d + .3)
    };
    try { scene(t, s); } finally { g.restore(); }
    g.save(); stage.zoom = 1;
still("vignette", () => box(A, A, WW, H + PAD * 2, rad(480, 250, 660, [0, "rgba(25,8,45,0)"], [.64, "rgba(25,8,45,0)"], [1, "rgba(25,8,45,.5)"])));
    if (withCaption) caption(t, info.lines);
    g.restore(); g = old;
  }

  /* מחבר סרטון לסצנות שלו. קו הזמן נקבע לפי אורך ההקלטות */
  function attach(movie, scenes) {
    if (scenes.length !== movie.shots.length) console.warn("Cine: מספר הסצנות לא תואם", movie.id, scenes.length, movie.shots.length);
    const len = c => (typeof VOICE_DURATIONS !== "undefined" && VOICE_DURATIONS[c.id]) || c.text.length * .075;
    let from = 0, clock = 0;
    movie.shots.forEach((shot, index) => {
      const cues = movie.cues.filter(c => c.t >= from - .001 && c.t < from + shot.duration - .001);
      from += shot.duration; let q = .5; const lines = cues.map(c => { const l = {t: q, d: len(c), who: c.who || "narrator", text: c.text, cue: c}; q += l.d + .45; return l; });
      shot._lines = lines; shot._dur = Math.max(4, q - .15);   /* 0.3 שניות אחרי המשפט האחרון, ועוד 0.5 לפני הבא */
    });
    movie.shots.forEach((shot, index) => {
      shot.duration = shot._dur; shot._lines.forEach(l => { l.cue.t = clock + l.t; });
      const info = {dur: shot.duration, lines: shot._lines, index}, scene = scenes[index];
      shot.draw = (ctx, t) => render(ctx, t, scene, info, true); shot.art = (ctx, t) => render(ctx, t, scene, info, false); clock += shot.duration;
    });
  }
  return {attach, P, S, person, FLOOR, clamp, lerp, ease, back, hop, at, flip, el, rr, box, line, poly, ring, alpha, glow, shade, star4, twinkle, fly, stream, rain, confetti, lt, dk, clip, rad, lin, get g() { return g; }};
})();
