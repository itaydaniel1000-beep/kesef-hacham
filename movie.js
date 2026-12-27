/* ===== מנוע סרטוני אנימציה - סצנות מצוירות =====
   סיפור שמסופר בסצנות עם דמויות שמדגימות, בלי מנחים ובלי כתוביות.
   כל ציור מקבל קו מתאר שחור עבה, צבעים שטוחים וצורות מעוגלות.
   קאטים חדים בין שוטים. */

const MOVIE_W = 960;
const MOVIE_H = 540;

const PAL = {
  ink: "#1a1f2e",

  skyDawnTop: "#e8734a",
  skyDawnBot: "#f7c98b",
  skyDayTop: "#5cb3e8",
  skyDayBot: "#bfe6f7",
  skyDuskTop: "#6a4a8a",
  skyDuskBot: "#e0896b",
  skyNightTop: "#1b2340",
  skyNightBot: "#3a4a70",
  skyWarmTop: "#c9a05a",
  skyWarmBot: "#f0d9a8",

  sun: "#ffd85e",
  cloud: "#ffffff",
  cloudShade: "#dceaf5",

  grass: "#6ab04c",
  grassDark: "#4a8535",
  grassLight: "#84c95e",
  dirt: "#a87848",
  dirtDark: "#8a5f36",
  stone: "#9aa5b1",
  stoneDark: "#71808f",
  stoneFar: "#b8c2cc",
  snow: "#f2f7fb",

  skin: "#f0c090",
  skinDark: "#d19a63",
  hair: "#40301f",
  hairLight: "#6b4f30",

  red: "#d8503f",
  redLight: "#e87868",
  green: "#4f9e5c",
  blue: "#3f7fd8",
  purple: "#8a5cc9",
  teal: "#3fa8a0",

  gold: "#f5c542",
  goldDark: "#c99a1f",
  goldLight: "#ffe08a",
  silver: "#d5dce6",
  silverDark: "#9aa6b5",

  paper: "#f5eeda",
  paperInk: "#3d6b4a",
  wood: "#a3763f",
  woodDark: "#7a5730",
  shell: "#f7e6d0",
  shellDark: "#c9a888",
  screen: "#2ad1a0",
  cheese: "#f5c542"
};

/* ---------- כלי ציור ---------- */

function px(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function ellipse(ctx, cx, cy, rx, ry, color) {
  ctx.fillStyle = color;
  const RY = Math.round(ry);
  for (let dy = -RY; dy <= RY; dy++) {
    const k = Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry)));
    const dx = Math.round(rx * k);
    if (dx > 0) ctx.fillRect(Math.round(cx - dx), Math.round(cy + dy), dx * 2, 1);
  }
}

function circle(ctx, cx, cy, r, color) {
  ellipse(ctx, cx, cy, r, r, color);
}

/* מלבן עם פינות מעוגלות, שורה שורה */
function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  for (let j = 0; j < h; j++) {
    let inset = 0;
    if (j < r) inset = Math.round(r - Math.sqrt(r * r - (r - j) * (r - j)));
    else if (j >= h - r) {
      const d = j - (h - r - 1);
      inset = Math.round(r - Math.sqrt(Math.max(0, r * r - d * d)));
    }
    ctx.fillRect(Math.round(x + inset), Math.round(y + j), Math.round(w - inset * 2), 1);
  }
}

/* ---------- מערכת קווי המתאר ---------- */
/* מציירים לקנבס נסתר, מפיקים ממנו צללית שחורה, מטביעים אותה סביב,
   ומניחים את הצבע מעליה. כך כל צורה מקבלת קו מתאר נקי. */

const _maskCanvas = document.createElement("canvas");
const _inkCanvas = document.createElement("canvas");
_maskCanvas.width = _inkCanvas.width = MOVIE_W;
_maskCanvas.height = _inkCanvas.height = MOVIE_H;

const OUTLINE_RING = [
  [-1, 0], [1, 0], [0, -1], [0, 1],
  [-1, -1], [1, -1], [-1, 1], [1, 1]
];

function inked(ctx, drawFn, thickness) {
  const t = thickness || 3;
  const mask = _maskCanvas.getContext("2d");
  const ink = _inkCanvas.getContext("2d");

  mask.clearRect(0, 0, MOVIE_W, MOVIE_H);
  mask.imageSmoothingEnabled = false;
  drawFn(mask);

  ink.clearRect(0, 0, MOVIE_W, MOVIE_H);
  ink.globalCompositeOperation = "source-over";
  ink.drawImage(_maskCanvas, 0, 0);
  ink.globalCompositeOperation = "source-in";
  ink.fillStyle = PAL.ink;
  ink.fillRect(0, 0, MOVIE_W, MOVIE_H);
  ink.globalCompositeOperation = "source-over";

  OUTLINE_RING.forEach(d => ctx.drawImage(_inkCanvas, d[0] * t, d[1] * t));
  ctx.drawImage(_maskCanvas, 0, 0);
}

/* ---------- רקעים ---------- */

function drawSky(ctx, top, bottom) {
  const bands = 20;
  const a = hexToRgb(top);
  const b = hexToRgb(bottom);
  for (let i = 0; i < bands; i++) {
    const k = i / (bands - 1);
    px(ctx, 0, (MOVIE_H / bands) * i, MOVIE_W, MOVIE_H / bands + 1,
      rgbToHex(
        Math.round(a.r + (b.r - a.r) * k),
        Math.round(a.g + (b.g - a.g) * k),
        Math.round(a.b + (b.b - a.b) * k)
      ));
  }
}

function hexToRgb(h) {
  return {r: parseInt(h.slice(1, 3), 16), g: parseInt(h.slice(3, 5), 16), b: parseInt(h.slice(5, 7), 16)};
}

function rgbToHex(r, g, b) {
  return "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("");
}

function drawSun(ctx, x, y, r) {
  circle(ctx, x, y, r, PAL.sun);
}

/* ענן בנוי מכמה עיגולים - צורה רכה ולא מלבנית */
function drawCloud(ctx, x, y, s) {
  const k = s || 1;
  circle(ctx, x, y, 26 * k, PAL.cloud);
  circle(ctx, x + 30 * k, y - 10 * k, 32 * k, PAL.cloud);
  circle(ctx, x + 66 * k, y + 2 * k, 24 * k, PAL.cloud);
  px(ctx, x - 26 * k, y, 116 * k, 22 * k, PAL.cloud);
  px(ctx, x - 20 * k, y + 14 * k, 104 * k, 8 * k, PAL.cloudShade);
}

function drawGround(ctx, y, main, light) {
  px(ctx, 0, y, MOVIE_W, MOVIE_H - y, main);
  px(ctx, 0, y, MOVIE_W, 8, light);
}

/* עץ עגול עם גזע */
function drawTree(ctx, x, groundY, s) {
  const k = s || 1;
  px(ctx, x - 8 * k, groundY - 52 * k, 16 * k, 52 * k, PAL.wood);
  px(ctx, x - 8 * k, groundY - 52 * k, 6 * k, 52 * k, PAL.woodDark);
  circle(ctx, x, groundY - 82 * k, 42 * k, PAL.grass);
  circle(ctx, x - 32 * k, groundY - 62 * k, 28 * k, PAL.grass);
  circle(ctx, x + 32 * k, groundY - 62 * k, 28 * k, PAL.grass);
  circle(ctx, x - 14 * k, groundY - 98 * k, 24 * k, PAL.grassLight);
}

/* ---------- דמות ---------- */
/* גובה כ-150 פיקסלים בגודל מלא, ראש עגול, פנים מלאות הבעה */

/* ---------- חפצים ---------- */

function drawApple(ctx, x, y, s) {
  const k = s || 1;
  ellipse(ctx, x, y, 20 * k, 19 * k, PAL.red);
  ellipse(ctx, x - 7 * k, y - 6 * k, 6 * k, 5 * k, PAL.redLight);
  px(ctx, x - 2 * k, y - 28 * k, 5 * k, 12 * k, PAL.woodDark);
  ellipse(ctx, x + 13 * k, y - 25 * k, 13 * k, 6 * k, PAL.green);
}

function drawCoin(ctx, x, y, r, squash) {
  const w = Math.max(1, Math.round(r * (squash === undefined ? 1 : squash)));
  ellipse(ctx, x, y, w, r, PAL.gold);
  if (w > r * 0.3) {
    ellipse(ctx, x, y, w * 0.72, r * 0.72, PAL.goldDark);
    ellipse(ctx, x, y, w * 0.58, r * 0.58, PAL.goldLight);
  }
}

function drawCoinStack(ctx, x, baseY, count, halfW, step) {
  for (let i = 0; i < count; i++) {
    const cy = baseY - i * step;
    ellipse(ctx, x, cy, halfW, step * 0.6, PAL.gold);
    px(ctx, x - halfW, cy + step * 0.28, halfW * 2, 3, PAL.goldDark);
  }
}

/* ---------- הסרטון ---------- */

const moneyMovie = {
  id: "money-basics",
  shots: [
    /* 1 - העולם העתיק, שחר */
    {
      duration: 10,
    },

    /* 2 - קלוז אפ על סל התפוחים */
    {
      duration: 8,
    },

    /* 3 - שני אנשים נפגשים */
    {
      duration: 9,
    },

    /* 4 - ההחלפה: תפוחים תמורת גבינה */
    {
      duration: 9,
    },

    /* 5 - שניהם מרוצים ופונים לדרכם */
    {
      duration: 8,
    },

    /* 6 - מציע תפוחים לסנדלר */
    {
      duration: 9,
    },

    /* 7 - הסנדלר מסרב, הוא רוצה דג */
    {
      duration: 9,
    },

    /* 8 - אף אחד לא רוצה את מה שיש לשני */
    {
      duration: 10,
    },

    /* 9 - ההברקה: חפץ אחד שכולם מקבלים */
    {
      duration: 8,
    },

    /* 10 - כולם מסכימים לקבל את הצדפים */
    {
      duration: 10,
    },

    /* 11 - הטבעת מטבעות בנפחייה */
    {
      duration: 9,
    },

    /* 12 - מטבע ענק מסתובב */
    {
      duration: 8,
    },

    /* 13 - ערימת מטבעות כבדה מול שטר קל */
    {
      duration: 9,
    },

    /* 14 - כסף דיגיטלי */
    {
      duration: 10,
    },

    /* 15 - הרעיון הגדול: כסף הוא הסכמה משותפת */
    {
      duration: 18,
    }
  ],

  /* קריינות אחת שמספרת את הסיפור. בלי כתוביות על המסך. */
  cues: [
    {id: "n01", who: "narrator", t: 0.5, text: "לפני אלפי שנים, לא היה בעולם דבר כזה כסף."},
    {id: "n02", who: "narrator", t: 5.5, text: "כל אחד ייצר בעצמו את מה שידע לייצר."},

    {id: "n03", who: "narrator", t: 10.5, text: "לאיכר הזה היו תפוחים. הרבה מאוד תפוחים."},
    {id: "n04", who: "narrator", t: 15.5, text: "אבל אי אפשר לחיות רק מתפוחים."},

    {id: "n05", who: "narrator", t: 18.5, text: "אז הוא יצא לחפש מישהו שיש לו משהו אחר."},
    {id: "d01", who: "farmer", t: 23.2, text: "שלום! יש לי תפוחים. מה יש לך?"},

    {id: "d02", who: "shepherd", t: 28.68, text: "גבינה טרייה. בוא נחליף!"},
    {id: "n06", who: "narrator", t: 32.48, text: "זה נקרא סחר חליפין. מחליפים דבר בדבר."},

    {id: "n07", who: "narrator", t: 37.42, text: "שניהם יצאו מרוצים, ואף אחד לא שילם כלום."},
    {id: "n08", who: "narrator", t: 41.77, text: "אז למה בכלל היינו צריכים כסף?"},

    {id: "n09", who: "narrator", t: 44.6, text: "כי לסחר חליפין יש בעיה גדולה."},
    {id: "d03", who: "farmer", t: 48.5, text: "אני צריך נעליים חדשות. יש לי תפוחים!"},

    {id: "d04", who: "shoemaker", t: 53.5, text: "תפוחים? כבר יש לי מלא תפוחים."},
    {id: "d05", who: "shoemaker", t: 57.4, text: "אני רוצה דווקא דג."},
    {id: "n10", who: "narrator", t: 59.5, text: "והדייג לא רצה תפוחים בכלל."},

    {id: "n11", who: "narrator", t: 62.55, text: "כדי שעסקה תצליח, כל אחד צריך לרצות בדיוק את מה שיש לשני."},
    {id: "n12", who: "narrator", t: 68.5, text: "וזה כמעט אף פעם לא קורה."},

    {id: "n13", who: "narrator", t: 72.5, text: "ואז הגיע הרעיון ששינה את העולם."},
    {id: "d06", who: "farmer", t: 76.5, text: "רגע! מה אם נבחר משהו שכולם מסכימים לקבל?"},

    {id: "n14", who: "narrator", t: 81.8, text: "בהתחלה היו אלה צדפים, אבנים יקרות או גושי מתכת."},
    {id: "d07", who: "crowd", t: 87.9, text: "אני מקבל! גם אני!"},
    {id: "n15", who: "narrator", t: 90.92, text: "עכשיו האיכר מוכר תפוחים לכל אחד, ובכסף קונה נעליים."},

    {id: "n16", who: "narrator", t: 96.02, text: "אחר כך התחילו להטביע מטבעות ממתכת."},
    {id: "n17", who: "narrator", t: 99.77, text: "לכולם אותו גודל ואותו ערך, אז אי אפשר לרמות."},

    {id: "n18", who: "narrator", t: 104.11, text: "המתכת עצמה הייתה שווה משהו."},
    {id: "n19", who: "narrator", t: 107.37, text: "אבל מטבעות היו כבדים מאוד לסחוב."},

    {id: "n20", who: "narrator", t: 110.52, text: "אז המציאו שטרות נייר, קלים לשאת בכיס."},
    {id: "n21", who: "narrator", t: 114.28, text: "לנייר עצמו אין ערך. הוא רק הבטחה."},

    {id: "n22", who: "narrator", t: 118.68, text: "והיום רוב הכסף בעולם הוא מספרים במחשב."},
    {id: "n23", who: "narrator", t: 122.47, text: "מעבירים אותו בכרטיס או בטלפון, בלי לגעת בו."},

    {id: "n24", who: "narrator", t: 126.72, text: "אז מה זה בעצם כסף?"},
    {id: "n25", who: "narrator", t: 130, text: "כסף הוא לא הנייר, ולא המתכת, ולא המספר במסך."},
    {id: "n26", who: "narrator", t: 135.12, text: "כסף הוא הסכמה. כולנו מסכימים שיש לו ערך."},
    {id: "n27", who: "narrator", t: 140.09, text: "וזה הסוד הגדול שלו: הוא בנוי כולו על אמון."}
  ]
};

/* ---------- גרפיקה מיוצרת (אופציונלי) ---------- */
/* אם קיימות תמונות ב-art/ הן מוצגות במקום הציור בקוד, עם תנועת מצלמה איטית */

const movieArt = {images: {}, ready: false};

async function loadMovieArt() {
  try {
    const response = await fetch("art/manifest.json", {cache: "no-cache"});
    if (!response.ok) return;

    const manifest = await response.json();
    if (!Array.isArray(manifest.shots) || !manifest.shots.length) return;

    manifest.shots.forEach(num => {
      const img = new Image();
      img.src = `art/shot-${String(num).padStart(2, "0")}.png`;
      movieArt.images[num - 1] = img;
    });
    movieArt.ready = true;
  } catch (error) {
    /* אין גרפיקה מיוצרת - ממשיכים עם הציור בקוד */
  }
}

function artFor(index) {
  const img = movieArt.images[index];
  return img && img.complete && img.naturalWidth ? img : null;
}

function drawKenBurns(ctx, img, progress, seed) {
  const zoom = 1.06 + 0.1 * progress;
  const scale = Math.max(MOVIE_W / img.naturalWidth, MOVIE_H / img.naturalHeight) * zoom;
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  const dir = seed % 4;
  const ax = dir === 0 || dir === 3 ? progress : 1 - progress;
  const ay = dir === 0 || dir === 1 ? progress : 1 - progress;

  const prev = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(img, -(w - MOVIE_W) * ax, -(h - MOVIE_H) * ay, w, h);
  ctx.imageSmoothingEnabled = prev;
}

/* ---------- מנוע ההפעלה ---------- */

class MoviePlayer {
  constructor(canvas, movie) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", {alpha: false});
    this.movie = movie;
    this.playing = false;
    this.time = 0;
    this.lastFrame = 0;
    this.spokenCues = new Set();
    this.raf = null;

    /* צפיפות לפי המסך, כדי שהציור יישאר חד גם בטלפון ובמסך גדול. עד פי 2 */
    const shown = Math.min(MOVIE_W, window.innerWidth || MOVIE_W);
    this.setScale(Math.max(1, Math.min(2, (window.devicePixelRatio || 1) * shown / MOVIE_W)));
    this.slow = 0;
    this.frameGap = 1000 / 60;
    this.total = movie.shots.reduce((sum, shot) => sum + shot.duration, 0);

    this.onProgress = null;
    this.onEnd = null;
  }

  setScale(scale) {
    this.scale = scale;
    this.canvas.width = Math.round(MOVIE_W * scale);
    this.canvas.height = Math.round(MOVIE_H * scale);
  }

  shotAt(time) {
    let acc = 0;
    for (let i = 0; i < this.movie.shots.length; i++) {
      const shot = this.movie.shots[i];
      if (time < acc + shot.duration) return {shot, local: time - acc, index: i};
      acc += shot.duration;
    }
    const last = this.movie.shots[this.movie.shots.length - 1];
    return {shot: last, local: last.duration, index: this.movie.shots.length - 1};
  }

  renderAt(time) {
    const {shot, local, index} = this.shotAt(time);
    this.ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    this.ctx.fillStyle = PAL.ink;
    this.ctx.fillRect(0, 0, MOVIE_W, MOVIE_H);

    const img = artFor(index);
    if (img) drawKenBurns(this.ctx, img, Math.min(1, local / shot.duration), index);
    else shot.draw(this.ctx, local, MOVIE_W, MOVIE_H);
  }

  play() {
    if (this.playing) return;
    if (this.time >= this.total) {
      this.time = 0;
      this.spokenCues.clear();
    }
    this.playing = true;
    this.lastFrame = performance.now();
    this.loop();
  }

  pause() {
    this.playing = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
    if (typeof cancelSpeech === "function") cancelSpeech();
  }

  stop() {
    this.pause();
    this.time = 0;
    this.spokenCues.clear();
    this.renderAt(0);
    if (this.onProgress) this.onProgress(0, this.total);
  }

  loop() {
    if (!this.playing) return;

    const now = performance.now();

    /* מסך מהיר מבקש 120 ציורים בשנייה, וכרטיס המסך צובר חוב עד שהתמונה קופאת.
       60 מספיקים לעין, ובמכשיר איטי יורדים ל-30 */
    if (now - this.lastFrame < this.frameGap - 3) {
      this.raf = requestAnimationFrame(() => this.loop());
      return;
    }

    const delta = Math.min(0.1, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.time += delta;

    /* כמה פריימים איטיים קרוב זה לזה: קודם פחות פריימים, ואם זה לא עזר, פחות חדות */
    this.slow = Math.max(0, this.slow + (delta > this.frameGap / 1000 + 0.03 ? 1 : -0.1));
    if (this.slow > 5) {
      if (this.frameGap < 30) this.frameGap = 1000 / 30;
      else if (this.scale > 1) this.setScale(1);
      this.slow = 0;
    }

    if (this.time >= this.total) {
      this.time = this.total;
      this.renderAt(this.time);
      this.playing = false;
      if (this.onProgress) this.onProgress(this.time, this.total);
      if (this.onEnd) this.onEnd();
      return;
    }

    this.renderAt(this.time);
    this.speakDueCues();
    this.prepareNext();

    if (this.onProgress) this.onProgress(this.time, this.total);
    this.raf = requestAnimationFrame(() => this.loop());
  }

  /* ציור מחוץ למסך, כדי שהרקעים, החפצים וכרטיס המסך יהיו מוכנים לפני שרואים אותם */
  rehearse(shot, local) {
    if (!this.backstage) this.backstage = document.createElement("canvas");
    const c = this.backstage;
    if (c.width !== this.canvas.width) { c.width = this.canvas.width; c.height = this.canvas.height; }
    const ctx = c.getContext("2d");
    ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    shot.draw(ctx, local, MOVIE_W, MOVIE_H);
  }

  prepareNext() {
    const {shot, local, index} = this.shotAt(this.time);
    const next = this.movie.shots[index + 1];
    if (!next || this.prepared === next || shot.duration - local > 2) return;
    this.prepared = next;
    this.rehearse(next, 0.1);
  }

  /* חזרה על כל הסרטון כשפותחים אותו: ציור אחד בכל פעם, ועוצרים ברגע שמתחילים לנגן */
  warmUp() {
    const jobs = [];
    let from = 0;
    this.movie.shots.forEach(shot => {
      const start = from;
      from += shot.duration;
      this.movie.cues.forEach(cue => {
        if (cue.t >= start && cue.t < from) jobs.push([shot, cue.t - start + 0.3]);
      });
    });
    const step = () => {
      if (this.playing || !jobs.length || !this.canvas.offsetParent) return;
      this.rehearse(...jobs.shift());
      setTimeout(step, 40);
    };
    setTimeout(step, 250);
  }

  speakDueCues() {
    for (let i = 0; i < this.movie.cues.length; i++) {
      const cue = this.movie.cues[i];
      if (this.time < cue.t || this.spokenCues.has(i)) continue;

      const spoke = typeof narrate === "function" ? narrate(cue.text, cue.who, cue.id) : false;
      if (spoke || this.time > cue.t + 3) this.spokenCues.add(i);
      if (typeof preloadLine === "function") this.movie.cues.slice(i + 1, i + 3).forEach(next => preloadLine(next.id));
    }
  }

  seek(time) {
    this.time = Math.max(0, Math.min(this.total, time));
    this.spokenCues.clear();
    this.movie.cues.forEach((cue, i) => {
      if (cue.t < this.time) this.spokenCues.add(i);
    });
    this.renderAt(this.time);
    if (this.onProgress) this.onProgress(this.time, this.total);
  }
}
