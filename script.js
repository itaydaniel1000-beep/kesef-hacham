/* ===== כסף חכם — לוגיקת האפליקציה ===== */

/* ---------- טיפים יומיים ---------- */

const dailyTips = [
  "לפני כל קנייה גדולה חכו 24 שעות. אם עדיין בא לכם - כנראה באמת התכוונתם.",
  "חיסכון קטן וקבוע עדיף על חיסכון גדול שקורה רק לפעמים.",
  "ריבית דריבית היא כמו כדור שלג: ככל שמתחילים מוקדם יותר, הוא גדל יותר.",
  "לפני שקונים, שאלו: זה צורך או רצון? שתי התשובות בסדר, אבל כדאי לדעת מה מהן.",
  "כסף שלא רואים - לא מוציאים. העבירו את החיסכון לחשבון נפרד ביום שמקבלים כסף.",
  "השוו מחירים בשלוש חנויות לפני קנייה יקרה. זה לוקח חמש דקות ויכול לחסוך מאות שקלים.",
  "כתבו כל הוצאה במשך שבוע אחד. רוב האנשים מופתעים מהתוצאה."
];

/* ---------- ספריית השיעורים ---------- */

const videos = [
  {
    id: "money-basics",
    grade: "כיתות ג׳-ד׳",
    title: "מה זה בכלל כסף?",
    description:
      "ינשוף ומובי מגלים איך אנשים עברו מסחר חליפין לשקלים, ולמה כולנו מסכימים שלנייר קטן יש ערך.",
    category: "basics",
    categoryLabel: "יסודות",
    icon: "💰",
    duration: "3:20",
    topic: "כסף",
    script: [
      { who: "owl", text: "מובי, מה היית עושה אם היית רוצה תפוח ואין לך כסף?" },
      { who: "mobi", text: "מחליף! נותן גבינה ומקבל תפוח." },
      { who: "owl", text: "בדיוק ככה עבד העולם פעם. זה נקרא סחר חליפין." },
      { who: "mobi", text: "אבל מה אם מי שיש לו תפוחים לא אוהב גבינה?" },
      { who: "owl", text: "בעיה! ולכן המציאו כסף - משהו שכולם מוכנים לקבל." },
      { who: "mobi", text: "אז לכסף יש ערך רק כי כולנו מסכימים על זה?" },
      { who: "owl", text: "נכון מאוד. כסף הוא אמון, לא רק נייר." }
    ]
  },
  {
    id: "needs-wants",
    grade: "כיתות ג׳-ד׳",
    title: "צורך או רצון?",
    description:
      "ההבדל בין מה שאנחנו חייבים לבין מה שבא לנו - הכלי הכי פשוט לשלוט בהוצאות.",
    category: "basics",
    categoryLabel: "יסודות",
    icon: "🤔",
    duration: "2:45",
    topic: "צרכנות",
    script: [
      { who: "mobi", text: "ינשוף, אני חייב את הנעליים החדשות! חייב!" },
      { who: "owl", text: "יש לך נעליים שלמות בבית?" },
      { who: "mobi", text: "כן... אבל האלה יותר יפות." },
      { who: "owl", text: "אז זה רצון, לא צורך. וזה בסדר גמור!" },
      { who: "mobi", text: "אז אסור לי לקנות דברים שאני רוצה?" },
      { who: "owl", text: "מותר. פשוט קודם מכסים צרכים, ואז מתפנקים ממה שנשאר." },
      { who: "mobi", text: "הבנתי - קודם החובה, אחר כך הכיף." }
    ]
  },
  {
    id: "budget",
    grade: "כיתות ד׳-ה׳",
    title: "בונים תקציב ראשון",
    description: "שלושה שלבים פשוטים להכנת תקציב חודשי שבאמת עובד, בלי אקסל מסובך.",
    category: "basics",
    categoryLabel: "יסודות",
    icon: "🧾",
    duration: "4:10",
    topic: "תקציב",
    script: [
      { who: "owl", text: "תקציב זה פשוט תוכנית: כמה נכנס, כמה יוצא." },
      { who: "mobi", text: "נשמע משעמם..." },
      { who: "owl", text: "עד שאתה מגלה שנשאר לך כסף בסוף החודש." },
      { who: "mobi", text: "אוקיי, איך מתחילים?" },
      { who: "owl", text: "שלב 1: רושמים את כל ההכנסות. דמי כיס, עבודה, מתנות." },
      { who: "owl", text: "שלב 2: רושמים הוצאות קבועות ומשתנות." },
      { who: "mobi", text: "ושלב 3?" },
      { who: "owl", text: "מחליטים כמה הולך לחיסכון - לפני שמוציאים, לא אחרי." }
    ]
  },
  {
    id: "saving-habit",
    grade: "כיתות ה׳-ו׳",
    title: "הכלל של 50-30-20",
    description:
      "איך לחלק כל שקל שנכנס: צרכים, רצונות וחיסכון - בלי לחשב כלום בראש.",
    category: "saving",
    categoryLabel: "חיסכון",
    icon: "🏦",
    duration: "3:35",
    topic: "חיסכון",
    script: [
      { who: "mobi", text: "קיבלתי 100 שקל! מה עושים?" },
      { who: "owl", text: "מחלקים. 50 לצרכים, 30 לרצונות, 20 לחיסכון." },
      { who: "mobi", text: "למה דווקא ככה?" },
      { who: "owl", text: "זה כלל אצבע פשוט שקל לזכור וקשה להתבלבל בו." },
      { who: "mobi", text: "ואם החיסכון קטן מדי?" },
      { who: "owl", text: "אז מגדילים. אבל 20 אחוז זו התחלה מצוינת." },
      { who: "mobi", text: "אני מעביר את ה-20 שקל עכשיו, לפני שאני מתחרט." },
      { who: "owl", text: "זה בדיוק הרעיון. חיסכון ראשון, פיתויים אחר כך." }
    ]
  },
  {
    id: "emergency-fund",
    grade: "כיתות ה׳-ו׳",
    title: "קרן חירום - הכרית הרכה",
    description: "למה כדאי לשמור סכום בצד לימים גשומים, וכמה בדיוק צריך בקרן.",
    category: "saving",
    categoryLabel: "חיסכון",
    icon: "🛟",
    duration: "3:05",
    topic: "קרן חירום",
    script: [
      { who: "owl", text: "מה קורה אם הטלפון שלך נשבר מחר?" },
      { who: "mobi", text: "אוי... אין לי כסף לזה." },
      { who: "owl", text: "בשביל זה יש קרן חירום - כסף ששמור רק להפתעות." },
      { who: "mobi", text: "כמה צריך בקרן?" },
      { who: "owl", text: "מבוגרים שואפים ל-3 עד 6 חודשי הוצאות." },
      { who: "mobi", text: "ואני?" },
      { who: "owl", text: "התחל בסכום שמכסה תיקון או קנייה דחופה אחת. זה כבר המון." }
    ]
  },
  {
    id: "compound",
    grade: "כיתות ו׳-ז׳",
    title: "ריבית דריבית - הקסם השקט",
    description: "הכוח שגורם לכסף לייצר כסף. ככל שמתחילים מוקדם, האפקט גדול יותר.",
    category: "investing",
    categoryLabel: "השקעות",
    icon: "📈",
    duration: "4:25",
    topic: "ריבית דריבית",
    script: [
      { who: "owl", text: "מובי, אם 100 שקל גדלים ב-10 אחוז בשנה - כמה יש אחרי שנה?" },
      { who: "mobi", text: "110 שקל. קל!" },
      { who: "owl", text: "ואחרי שנתיים?" },
      { who: "mobi", text: "120?" },
      { who: "owl", text: "לא - 121. כי גם ה-10 שקל שהרווחת מרוויחים." },
      { who: "mobi", text: "שקל אחד. וואו." },
      { who: "owl", text: "אחרי 30 שנה זה כבר יותר מפי 17. זו ריבית דריבית." },
      { who: "mobi", text: "אז הזמן הוא החבר הכי טוב של הכסף!" }
    ]
  },
  {
    id: "risk",
    grade: "כיתות ו׳-ז׳",
    title: "סיכון מול תשואה",
    description: "למה השקעה שמבטיחה רווח ענק בלי סיכון היא כמעט תמיד סימן אזהרה.",
    category: "investing",
    categoryLabel: "השקעות",
    icon: "⚖️",
    duration: "3:50",
    topic: "סיכון פיננסי",
    script: [
      { who: "mobi", text: "ראיתי פרסומת: 300 אחוז רווח בחודש, בלי סיכון!" },
      { who: "owl", text: "עצור. מה השמעת עכשיו?" },
      { who: "mobi", text: "בלי סיכון..." },
      { who: "owl", text: "זה לא קיים. תשואה גבוהה תמיד מגיעה עם סיכון גבוה." },
      { who: "mobi", text: "אז איך יודעים מה בטוח?" },
      { who: "owl", text: "מפזרים. לא שמים את כל הכסף במקום אחד." },
      { who: "mobi", text: "כמו לא לשים את כל הביצים בסל אחד." },
      { who: "owl", text: "בדיוק. ואם משהו נשמע טוב מדי - הוא כנראה כזה." }
    ]
  },
  {
    id: "credit",
    grade: "כיתות ו׳-ז׳",
    title: "אשראי, הלוואות ומה שביניהם",
    description: "כסף שאינו שלכם עולה כסף. איך להשתמש באשראי בלי ליפול למלכודת.",
    category: "smart",
    categoryLabel: "צרכנות חכמה",
    icon: "💳",
    duration: "4:00",
    topic: "אשראי",
    script: [
      { who: "mobi", text: "כרטיס אשראי זה כסף חינם, נכון?" },
      { who: "owl", text: "ממש לא. זה כסף מושאל שצריך להחזיר." },
      { who: "mobi", text: "ואם לא מחזירים בזמן?" },
      { who: "owl", text: "אז משלמים ריבית - ולפעמים ריבית על הריבית." },
      { who: "mobi", text: "זו ריבית דריבית שעובדת נגדי!" },
      { who: "owl", text: "קלטת. לכן משלמים את כל החוב בכל חודש." },
      { who: "mobi", text: "כלל חדש: לא קונה באשראי מה שאין לי כסף לשלם עליו." }
    ]
  },
  {
    id: "smart-shopping",
    grade: "כיתות ד׳-ה׳",
    title: "מבצע או מלכודת?",
    description: "טריקים שחנויות משתמשות בהם, ואיך לזהות מתי המבצע באמת משתלם.",
    category: "smart",
    categoryLabel: "צרכנות חכמה",
    icon: "🛒",
    duration: "3:15",
    topic: "צרכנות נבונה",
    script: [
      { who: "mobi", text: "1+1 חינם! חסכתי חצי!" },
      { who: "owl", text: "היית קונה גם אחד במחיר מלא?" },
      { who: "mobi", text: "אמממ... לא ממש." },
      { who: "owl", text: "אז לא חסכת. הוצאת כסף שלא תכננת להוציא." },
      { who: "mobi", text: "אז מתי מבצע באמת שווה?" },
      { who: "owl", text: "כשהיית קונה את המוצר בכל מקרה, והמחיר באמת נמוך יותר." },
      { who: "mobi", text: "מעכשיו אני בודק את מחיר היחידה, לא את השלט." }
    ]
  },
  {
    id: "goals",
    grade: "כיתות ד׳-ה׳",
    title: "מציבים מטרה כספית",
    description: "איך להפוך חלום גדול לתוכנית חודשית קטנה שאפשר באמת לעמוד בה.",
    category: "saving",
    categoryLabel: "חיסכון",
    icon: "🎯",
    duration: "2:55",
    topic: "מטרות פיננסיות",
    script: [
      { who: "mobi", text: "אני רוצה אופניים ב-1200 שקל. זה המון." },
      { who: "owl", text: "תוך כמה זמן אתה רוצה אותם?" },
      { who: "mobi", text: "שנה?" },
      { who: "owl", text: "אז זה 100 שקל בחודש. עדיין המון?" },
      { who: "mobi", text: "פתאום זה נשמע אפשרי!" },
      { who: "owl", text: "זה הסוד: מטרה גדולה מחולקת לצעדים קטנים." },
      { who: "mobi", text: "אני מסמן את זה על הקיר ומתחיל היום." }
    ]
  }
];

/* ---------- ניווט בין מסכים ---------- */

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.toggle("active", screen.id === id);
  });

  if (id !== "videoPlayer") {
    stopAnimation();
  }

  if (id === "quiz") startQuest();
  else if (typeof stopQuestLoop === "function") stopQuestLoop();

  /* הכרזה מונפשת רק כשרואים אותה */
  if (id === "home") startBanner();
  else stopBanner();

  /* מסך הקוד מושך את הקבצים מחדש בכל כניסה */

  window.scrollTo({top: 0, behavior: "smooth"});
}

/* ---------- ספריית הסרטונים ---------- */

let activeFilter = "all";

function renderVideos() {
  const grid = document.getElementById("videoGrid");
  const list = videos.filter(
    video => activeFilter === "all" || video.category === activeFilter
  );

  if (!list.length) {
    grid.innerHTML = '<div class="empty-state">לא נמצאו שיעורים בקטגוריה הזו.</div>';
    return;
  }

  grid.innerHTML = list
    .map(
      video => `
      <button class="video-card" data-category="${video.category}" data-id="${video.id}">
        <div class="video-thumb">
          <canvas class="thumb-art" width="384" height="158" data-thumb="${video.id}"></canvas>
          <span class="video-duration">${movieLength(video)}</span>
        </div>
        <div class="video-body">
          <div class="video-tags">
            <span class="tag">${video.categoryLabel}</span>
            <span class="grade">${video.grade}</span>
          </div>
          <h3>${video.title}</h3>
          <p>${video.description}</p>
        </div>
      </button>`
    )
    .join("");

  grid.querySelectorAll(".video-card").forEach(card => {
    card.addEventListener("click", () => openVideo(card.dataset.id));
  });

  paintThumbnails();
}

/* כל כרטיס מקבל פריים אמיתי מהסרטון שלו במקום אייקון */
function paintThumbnails() {
  const stage = document.createElement("canvas");
  stage.width = 960;
  stage.height = 540;
  const scene = stage.getContext("2d");

  document.querySelectorAll("canvas[data-thumb]").forEach(thumb => {
    const movie = movieFor(thumb.dataset.thumb);
    const ctx = thumb.getContext("2d");

    if (!movie) {
      ctx.fillStyle = "#dbeaf8";
      ctx.fillRect(0, 0, thumb.width, thumb.height);
      return;
    }

    /* השוט השני בדרך כלל מציג את הנושא, לא רק נוף פתיחה */
    const shot = movie.shots[Math.min(1, movie.shots.length - 1)];
    scene.fillStyle = "#ffffff";
    scene.fillRect(0, 0, 960, 540);

    try {
      /* art הוא אותו ציור בלי הכתובית, שלא תיחתך בכרטיס קטן */
      (shot.art || shot.draw)(scene, shot.duration * 0.55, 960, 540);
    } catch (error) {
      (shot.art || shot.draw)(scene, 0.5, 960, 540);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(stage, 0, 0, thumb.width, thumb.height);
  });
}

function setupFilters() {
  document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(other => other.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      renderVideos();
    });
  });
}

/* ---------- מנוע הקול (Web Speech API) ---------- */

const speech = {
  supported: typeof window !== "undefined" && "speechSynthesis" in window,
  ready: false,
  enabled: true,
  voices: {owl: null, mobi: null},
  keepAlive: null,
  /* קבצי קול מוקלטים מראש (AI). אם קיימים - הם עדיפים על קול הדפדפן */
  files: null,
  lines: null,
  lineFiles: null,
  audio: null
};

/* טוען את רשימת קבצי הקול שהופקו מראש בעזרת tools/generate-voices.mjs */
async function loadVoiceFiles() {
  try {
    const response = await fetch("audio/manifest.json", {cache: "no-cache"});
    if (!response.ok) return;

    const manifest = await response.json();
    if (Array.isArray(manifest.files) && manifest.files.length) {
      speech.files = new Set(manifest.files);
    }
  } catch (error) {
    /* אין קבצי קול - ממשיכים עם קול הדפדפן */
  }

  updateVoiceNote();
}

/* טוען את רשימת ההקלטות של שורות הסרטון (voice/manifest.json) */
async function loadMovieVoices() {
  try {
    const response = await fetch("voice/manifest.json", {cache: "no-cache"});
    if (!response.ok) return;

    const manifest = await response.json();
    if (Array.isArray(manifest.lines) && manifest.lines.length) {
      speech.lines = new Set(manifest.lines);
      /* המניפסט שומר את שם הקובץ האמיתי, כך שכל פורמט עובד */
      speech.lineFiles = manifest.files || null;
    }
  } catch (error) {
    /* אין הקלטות - ממשיכים עם קול הדפדפן */
  }
}

function hasVoiceFile(videoId, index) {
  return Boolean(speech.files && speech.files.has(`${videoId}-${index}`));
}

/* מנגן קובץ MP3 מוקלט ומחזיר הבטחה שמסתיימת בסוף ההשמעה */
function playVoiceFile(videoId, index) {
  return new Promise(resolve => {
    const audio = new Audio(`audio/${videoId}-${index}.mp3`);
    speech.audio = audio;

    let done = false;
    const finish = ok => {
      if (done) return;
      done = true;
      resolve(ok);
    };

    audio.onended = () => finish(true);
    audio.onerror = () => finish(false);
    audio.play().catch(() => finish(false));
  });
}

/* לכל דמות אופי קולי משלה.
   כשיש רק קול אחד במחשב מפרידים ביניהם בכוח, בעזרת גובה צליל קיצוני.
   כשיש שני קולות אמיתיים - הם כבר נשמעים שונה, אז נוגעים הרבה פחות. */
const voiceProfileSets = {
  shared: {
    owl: {pitch: 0.75, rate: 1.0},
    mobi: {pitch: 1.45, rate: 1.14}
  },
  distinct: {
    owl: {pitch: 0.95, rate: 1.0},
    mobi: {pitch: 1.12, rate: 1.08}
  }
};

let voiceProfiles = voiceProfileSets.shared;

/* דוברים בסרטון: קריין ודמויות. כל אחד עם טון משלו,
   כדי שגם בקול הדפדפן יישמעו כמו אנשים שונים. */
const speakerProfiles = {
  narrator: {pitch: 0.95, rate: 1.0},
  farmer: {pitch: 1.12, rate: 1.06},
  shepherd: {pitch: 0.78, rate: 0.97},
  shoemaker: {pitch: 0.68, rate: 0.94},
  crowd: {pitch: 1.3, rate: 1.12},
  shopper: {pitch: 1.22, rate: 1.05},
  roni: {pitch: 1.28, rate: 1.02}
};

/* דירוג קולות: מעדיפים קול עברי טבעי, ואז כל קול עברי, ואז ברירת מחדל */
function rankVoice(voice) {
  let score = 0;
  const name = voice.name.toLowerCase();

  if (/^(he|iw)/i.test(voice.lang)) score += 100;
  if (/google/.test(name)) score += 30;
  if (/natural|neural|online/.test(name)) score += 25;
  if (!voice.localService) score += 10;

  return score;
}

function pickVoices() {
  if (!speech.supported) return;

  const all = window.speechSynthesis.getVoices();
  if (!all.length) return;

  const hebrew = all
    .filter(voice => /^(he|iw)/i.test(voice.lang))
    .sort((a, b) => rankVoice(b) - rankVoice(a));

  if (!hebrew.length) {
    speech.voices.owl = null;
    speech.voices.mobi = null;
    speech.ready = true;
    updateVoiceNote();
    return;
  }

  /* מנסים לתת לינשוף קול גברי ולמובי קול נשי, לפי שמות קולות מוכרים */
  const male = hebrew.find(voice => /avri|asaf/i.test(voice.name));
  const female = hebrew.find(voice => /hila|carmit/i.test(voice.name));

  let owl = male || hebrew[0];
  let mobi = female || hebrew.find(voice => voice !== owl) || hebrew[0];

  /* אם במקרה יצא אותו קול לשניהם אבל יש עוד אפשרות - מפרידים */
  if (owl === mobi && hebrew.length >= 2) {
    mobi = hebrew.find(voice => voice !== owl);
  }

  speech.voices.owl = owl;
  speech.voices.mobi = mobi;

  voiceProfiles = owl === mobi ? voiceProfileSets.shared : voiceProfileSets.distinct;

  speech.ready = true;
  updateVoiceNote();
}

function initVoices() {
  if (!speech.supported) {
    updateVoiceNote();
    return;
  }

  pickVoices();
  window.speechSynthesis.onvoiceschanged = pickVoices;

  /* בחלק מהדפדפנים רשימת הקולות נטענת באיחור */
  let tries = 0;
  const retry = setInterval(() => {
    if (speech.ready || tries++ > 20) {
      clearInterval(retry);
      if (!speech.ready) updateVoiceNote();
      return;
    }
    pickVoices();
  }, 250);
}

function updateVoiceNote() {
  const note = document.getElementById("voiceNote");
  const toggle = document.getElementById("voiceToggle");
  if (!note || !toggle) return;

  /* יש קבצי קול מוקלטים - לא תלויים בדפדפן בכלל */
  if (speech.files) {
    note.classList.add("hidden");
    toggle.disabled = false;
    return;
  }

  if (!speech.supported) {
    note.textContent = "🔇 הדפדפן הזה לא תומך בהקראה קולית. השיעור ירוץ עם כתוביות בלבד.";
    note.classList.remove("hidden");
    toggle.disabled = true;
    return;
  }

  if (speech.ready && !speech.voices.owl) {
    note.textContent =
      "🔇 לא נמצא קול בעברית במחשב. אפשר להוסיף קול בהגדרות המערכת (שפה ודיבור), ובינתיים השיעור ירוץ עם כתוביות.";
    note.classList.remove("hidden");
    toggle.disabled = true;
    return;
  }

  note.classList.add("hidden");
  toggle.disabled = false;
}

function toggleVoice() {
  speech.enabled = !speech.enabled;

  const label = speech.enabled ? "🔊 קול פועל" : "🔇 קול מושתק";
  ["voiceToggle", "movieVoice"].forEach(id => {
    const button = document.getElementById(id);
    if (button) button.textContent = label;
  });

  if (!speech.enabled) cancelSpeech();
}

function canSpeak() {
  if (!speech.enabled) return false;
  if (speech.files) return true;
  return speech.supported && Boolean(speech.voices.owl);
}

function cancelSpeech() {
  if (speech.audio) {
    speech.audio.pause();
    speech.audio.onended = null;
    speech.audio.onerror = null;
    speech.audio = null;
  }

  if (!speech.supported) return;

  window.speechSynthesis.cancel();

  if (speech.keepAlive) {
    clearInterval(speech.keepAlive);
    speech.keepAlive = null;
  }
}

/* מקריא משפט אחד ומחזיר הבטחה שמסתיימת כשהדיבור נגמר.
   סדר עדיפויות: קובץ AI מוקלט מראש, ואם אין - קול הדפדפן. */
async function speakLine(text, who, videoId, index) {
  if (!speech.enabled) return false;

  if (hasVoiceFile(videoId, index)) {
    const played = await playVoiceFile(videoId, index);
    if (played) return true;
    /* הקובץ נכשל - ממשיכים לקול הדפדפן */
  }

  return speakWithBrowser(text, who);
}

function speakWithBrowser(text, who) {
  return new Promise(resolve => {
    if (!speech.supported || !speech.enabled || !speech.voices[who]) {
      resolve(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const profile = voiceProfiles[who];

    /* אינטונציה: שאלות עולות בסוף, קריאות נאמרות מהר וקצת חזק יותר */
    let pitch = profile.pitch;
    let rate = profile.rate;

    if (/\?\s*$/.test(text)) {
      pitch += 0.12;
      rate -= 0.02;
    } else if (/!\s*$/.test(text)) {
      pitch += 0.06;
      rate += 0.07;
    }

    /* שינוי זעיר בין משפטים כדי שלא יישמע מונוטוני */
    pitch += (animationStep % 3) * 0.02 - 0.02;

    utterance.voice = speech.voices[who];
    utterance.lang = speech.voices[who].lang || "he-IL";
    utterance.pitch = Math.min(2, Math.max(0.1, pitch));
    utterance.rate = Math.min(2, Math.max(0.5, rate));
    utterance.volume = 1;

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (speech.keepAlive) {
        clearInterval(speech.keepAlive);
        speech.keepAlive = null;
      }
      resolve(true);
    };

    utterance.onend = finish;
    utterance.onerror = finish;

    window.speechSynthesis.speak(utterance);

    /* עקיפה לבאג ידוע בכרום שמשתיק דיבור ארוך אחרי כ-15 שניות */
    if (speech.keepAlive) clearInterval(speech.keepAlive);
    speech.keepAlive = setInterval(() => {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
      }
    }, 9000);
  });
}

/* ---------- נרטור לסרטוני האנימציה ---------- */

/* המשפטים הבאים יורדים מראש, כדי שהקול לא יאחר אחרי התמונה */
const readyLines = new Map();

function preloadLine(id) {
  if (!id || !speech.lines || !speech.lines.has(id)) return null;
  if (!readyLines.has(id)) {
    const name = (speech.lineFiles && speech.lineFiles[id]) || `${id}.mp3`;
    const audio = new Audio();
    audio.preload = "auto";
    audio.src = `voice/${name}`;
    readyLines.set(id, audio);
    if (readyLines.size > 6) readyLines.delete(readyLines.keys().next().value);
  }
  return readyLines.get(id);
}

/* משמיע שורה בסרטון.
   סדר עדיפויות: הקלטה אמיתית מ-voice/<id>.mp3, ואם אין - קול הדפדפן. */
function narrate(text, who, id) {
  if (!speech.enabled) return false;

  /* הקלטה אמיתית, אם הופקה מראש */
  if (id && speech.lines && speech.lines.has(id)) {
    cancelSpeech();
    const audio = preloadLine(id);
    readyLines.delete(id);
    speech.audio = audio;
    audio.play().catch(() => {});
    return true;
  }

  if (!speech.supported) return false;

  const speaker = speakerProfiles[who] ? who : "narrator";
  const voice = speech.voices.owl;
  /* הקולות עדיין נטענים - מדווחים כישלון כדי שהמשפט ינוסה שוב */
  if (!voice) return false;

  window.speechSynthesis.cancel();

  const profile = speakerProfiles[speaker];
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.lang = voice.lang || "he-IL";
  utterance.pitch = Math.min(2, Math.max(0.1, profile.pitch));
  utterance.rate = Math.min(2, Math.max(0.5, profile.rate));
  utterance.volume = 1;

  window.speechSynthesis.speak(utterance);

  if (speech.keepAlive) clearInterval(speech.keepAlive);
  speech.keepAlive = setInterval(() => {
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      window.speechSynthesis.resume();
    }
  }, 9000);

  return true;
}

/* ---------- נגן סרטוני האנימציה ---------- */

let moviePlayer = null;

function formatTime(seconds) {
  const total = Math.floor(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function setupMovie(movie) {
  const canvas = document.getElementById("movieCanvas");

  if (!moviePlayer || moviePlayer.movie !== movie) {
    moviePlayer = new MoviePlayer(canvas, movie);

    moviePlayer.onProgress = (time, total) => {
      document.getElementById("movieProgress").style.width = (time / total) * 100 + "%";
      document.getElementById("movieTime").textContent =
        `${formatTime(time)} / ${formatTime(total)}`;
    };

    moviePlayer.onEnd = () => {
      document.getElementById("movieToggle").textContent = "▶ צפייה שוב";
    };
  }

  moviePlayer.stop();
  movie.cues.slice(0, 2).forEach(cue => preloadLine(cue.id));
  moviePlayer.warmUp();
  document.getElementById("movieToggle").textContent = "▶ הפעלה";
}

function toggleMovie() {
  if (!moviePlayer) return;

  const button = document.getElementById("movieToggle");

  if (moviePlayer.playing) {
    moviePlayer.pause();
    button.textContent = "▶ המשך";
  } else {
    moviePlayer.play();
    button.textContent = "⏸ השהיה";
  }
}

function restartMovie() {
  if (!moviePlayer) return;
  moviePlayer.stop();
  moviePlayer.play();
  document.getElementById("movieToggle").textContent = "⏸ השהיה";
}

function seekMovie(event) {
  if (!moviePlayer) return;

  const bar = event.currentTarget;
  const rect = bar.getBoundingClientRect();
  /* הדף בכיוון ימין לשמאל, לכן מודדים מהקצה הימני */
  const ratio = (rect.right - event.clientX) / rect.width;
  moviePlayer.seek(ratio * moviePlayer.total);
}

/* ---------- נגן השיעור המונפש ---------- */

let currentVideo = null;
let animationTimer = null;
let animationStep = 0;
let playToken = 0;

function openVideo(id) {
  const video = videos.find(item => item.id === id);
  if (!video) return;

  currentVideo = video;
  animationStep = 0;

  document.getElementById("playerCategory").textContent = video.categoryLabel;
  document.getElementById("playerTitle").textContent = video.title;
  document.getElementById("playerDescription").textContent = video.description;

  document.getElementById("wikiLink").href =
    "https://he.wikipedia.org/wiki/Special:Search?search=" + encodeURIComponent(video.topic);
  document.getElementById("googleLink").href =
    "https://www.google.com/search?q=" + encodeURIComponent(video.topic + " חינוך פיננסי");

  /* לשיעור שיש לו סרטון אנימציה מוצג הקנבס במקום בועות הדיבור */
  const movie = movieFor(video.id);
  document.getElementById("movieStage").classList.toggle("hidden", !movie);
  document.getElementById("dialogueStage").classList.toggle("hidden", Boolean(movie));

  if (movie) {
    setupMovie(movie);
  } else {
    resetStage();
  }

  showScreen("videoPlayer");
}

/* מאתר סרטון אנימציה מלא עבור שיעור, אם קיים כזה */
/* האורך שעל הכרטיס נמדד מהסרטון עצמו, כדי שלא יתיישן כשמקליטים מחדש */
function movieLength(video) {
  const movie = movieFor(video.id);
  if (!movie) return video.duration;
  return formatTime(movie.shots.reduce((sum, shot) => sum + shot.duration, 0));
}

function movieFor(videoId) {
  if (typeof moneyMovie !== "undefined" && moneyMovie.id === videoId) return moneyMovie;
  if (typeof extraMovies !== "undefined") {
    return extraMovies.find(function (movie) { return movie.id === videoId; }) || null;
  }
  return null;
}

function resetStage() {
  document.getElementById("owlSpeech").textContent = "לחצו על הפעלה כדי להתחיל";
  document.getElementById("mobiSpeech").textContent = "אני מוכן ללמוד!";
  document.getElementById("animationStatus").textContent = "השיעור מוכן להפעלה";
  setTalking(null);
}

function setTalking(who) {
  const owl = document.querySelector(".character.owl");
  const mobi = document.querySelector(".character.mobi");

  owl.classList.toggle("talking", who === "owl");
  mobi.classList.toggle("talking", who === "mobi");

  document.getElementById("owlSpeech").classList.toggle("dim", who === "mobi");
  document.getElementById("mobiSpeech").classList.toggle("dim", who === "owl");
}

function playAnimation() {
  if (!currentVideo) return;

  stopAnimation();
  animationStep = 0;
  document.getElementById("owlSpeech").textContent = "...";
  document.getElementById("mobiSpeech").textContent = "...";
  runAnimationStep(++playToken);
}

/* אורך הקראה משוער, לשימוש כשאין קול זמין */
function estimateReadingTime(text) {
  return Math.min(6500, Math.max(2200, text.length * 85));
}

async function runAnimationStep(token) {
  if (token !== playToken || !currentVideo) return;

  const script = currentVideo.script;

  if (animationStep >= script.length) {
    setTalking(null);
    document.getElementById("animationStatus").textContent = "🎉 השיעור הסתיים! אפשר לצפות שוב.";
    animationTimer = null;
    return;
  }

  const index = animationStep;
  const line = script[index];
  const bubble = line.who === "owl" ? "owlSpeech" : "mobiSpeech";

  document.getElementById(bubble).textContent = line.text;
  setTalking(line.who);
  document.getElementById("animationStatus").textContent =
    `${canSpeak() ? "🔊" : "▶"} משפט ${index + 1} מתוך ${script.length}`;

  animationStep++;

  const spoke = await speakLine(line.text, line.who, currentVideo.id, index);
  if (token !== playToken) return;

  /* אם הדמות דיברה, ממתינים רק נשימה קצרה בין משפטים */
  const gap = spoke ? 450 : estimateReadingTime(line.text);
  animationTimer = setTimeout(() => runAnimationStep(token), gap);
}

function stopAnimation() {
  playToken++;

  /* עוצר גם סרטון אנימציה שרץ, אם יש */
  if (moviePlayer && moviePlayer.playing) {
    moviePlayer.pause();
    const button = document.getElementById("movieToggle");
    if (button) button.textContent = "▶ המשך";
  }

  if (animationTimer) {
    clearTimeout(animationTimer);
    animationTimer = null;
  }

  cancelSpeech();
  setTalking(null);

  const status = document.getElementById("animationStatus");
  if (status && animationStep > 0 && currentVideo && animationStep < currentVideo.script.length) {
    status.textContent = "⏹ הסרטון נעצר";
  }
}

/* ---------- מסע הגיבור ---------- */

let quest = null;
let questRaf = null;
let questLast = 0;
let questLocked = false;
let questPending = null;   /* מה קורה אחרי מסך הביניים שמוצג כרגע */

const QUEST_SAVE_KEY = "kesef-hacham-quest";

/* ---------- צלילי המשחק ---------- */

/* הצלילים מסונתזים בדפדפן, בלי קבצים. מכבדים את מתג הקול הראשי. */
let sfxCtx = null;

function sfxAudio() {
  if (!speech.enabled) return null;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    if (!sfxCtx) sfxCtx = new Ctor();
    if (sfxCtx.state === "suspended") sfxCtx.resume();
    return sfxCtx;
  } catch (error) {
    return null;
  }
}

/* צליל אחד: תדר, מתי מתחיל, כמה נמשך */
function tone(ctx, freq, start, dur, type, peak, endFreq) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const at = ctx.currentTime + start;

  osc.type = type || "triangle";
  osc.frequency.setValueAtTime(freq, at);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, at + dur);

  /* עלייה מהירה ודעיכה רכה, כדי שלא יישמע נקישה */
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(peak || 0.16, at + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(at);
  osc.stop(at + dur + 0.03);
}

/* רעש לבן קצר - לשאגה ולהתרסקות */
function noise(ctx, start, dur, peak, filterHz) {
  const frames = Math.floor(ctx.sampleRate * dur);
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);

  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(filterHz || 900, ctx.currentTime + start);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(peak || 0.2, ctx.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(ctx.currentTime + start);
}

function playSfx(name) {
  const ctx = sfxAudio();
  if (!ctx) return;

  if (name === "good") {
    tone(ctx, 523.25, 0, 0.13, "triangle", 0.15);
    tone(ctx, 659.25, 0.09, 0.13, "triangle", 0.15);
    tone(ctx, 783.99, 0.18, 0.26, "triangle", 0.17);
  } else if (name === "bad") {
    tone(ctx, 311.13, 0, 0.16, "sine", 0.13);
    tone(ctx, 233.08, 0.12, 0.3, "sine", 0.12);
  } else if (name === "lantern") {
    tone(ctx, 420, 0, 0.34, "sine", 0.12, 90);
  } else if (name === "step") {
    tone(ctx, 180, 0, 0.09, "sine", 0.07, 120);
    tone(ctx, 180, 0.22, 0.09, "sine", 0.06, 120);
  } else if (name === "tick") {
    tone(ctx, 880, 0, 0.06, "square", 0.06);
  } else if (name === "world") {
    /* עולם שוחרר: פנפרה קצרה */
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
      tone(ctx, f, i * 0.1, i === 4 ? 0.55 : 0.14, "triangle", 0.16));
  } else if (name === "win") {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
      tone(ctx, f, i * 0.12, i === 3 ? 0.5 : 0.16, "triangle", 0.17));
    tone(ctx, 1318.5, 0.52, 0.6, "triangle", 0.13);
  } else if (name === "fail") {
    tone(ctx, 392, 0, 0.22, "sawtooth", 0.09, 330);
    tone(ctx, 294, 0.18, 0.26, "sawtooth", 0.09, 233);
    tone(ctx, 196, 0.4, 0.6, "sine", 0.11, 130);
  } else if (name === "roar") {
    /* שאגת הדרקון */
    noise(ctx, 0, 0.7, 0.22, 420);
    tone(ctx, 110, 0, 0.7, "sawtooth", 0.13, 62);
    tone(ctx, 74, 0.05, 0.75, "square", 0.1, 48);
  } else if (name === "fire") {
    noise(ctx, 0, 0.55, 0.18, 1600);
  } else if (name === "strike") {
    /* מכה בדרקון */
    tone(ctx, 1200, 0, 0.09, "square", 0.14, 500);
    noise(ctx, 0.02, 0.28, 0.16, 2600);
    tone(ctx, 320, 0.06, 0.34, "triangle", 0.13, 180);
  } else if (name === "hurt") {
    noise(ctx, 0, 0.3, 0.2, 700);
    tone(ctx, 220, 0, 0.34, "sawtooth", 0.12, 96);
  } else if (name === "warn") {
    /* התראה לפני מתקפה: שני צפצופים קצרים */
    tone(ctx, 1050, 0, 0.07, "square", 0.09);
    tone(ctx, 1050, 0.13, 0.07, "square", 0.09);
  } else if (name === "jump") {
    tone(ctx, 320, 0, 0.11, "sine", 0.08, 620);
  } else if (name === "sweep") {
    /* הזנב מטאטא */
    noise(ctx, 0, 0.42, 0.16, 900);
    tone(ctx, 150, 0, 0.4, "sawtooth", 0.1, 70);
  } else if (name === "rumble") {
    /* סלעים נופלים */
    noise(ctx, 0, 0.7, 0.14, 320);
    tone(ctx, 90, 0.05, 0.6, "sine", 0.11, 55);
  } else if (name === "setback") {
    tone(ctx, 392, 0, 0.3, "sine", 0.11, 196);
    tone(ctx, 262, 0.22, 0.5, "sine", 0.1, 131);
  }
}

/* ---------- שמירת ההתקדמות ---------- */

function saveQuest() {
  try {
    localStorage.setItem(QUEST_SAVE_KEY, JSON.stringify(quest.save()));
  } catch (error) {
    /* מצב גלישה פרטית או אחסון מלא - המשחק ממשיך בלי שמירה */
  }
}

function clearQuestSave() {
  try {
    localStorage.removeItem(QUEST_SAVE_KEY);
  } catch (error) {}
}

function loadQuestSave() {
  try {
    const raw = localStorage.getItem(QUEST_SAVE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

/* ---------- לולאת הציור ---------- */

function questLoop(now) {
  if (!quest) return;
  const dt = Math.min(0.1, (now - questLast) / 1000);
  questLast = now;
  quest.render(dt);
  questRaf = requestAnimationFrame(questLoop);
}

function stopQuestLoop() {
  if (questRaf) cancelAnimationFrame(questRaf);
  questRaf = null;
}

function startQuestLoop() {
  stopQuestLoop();
  quest.render(0);
  questLast = performance.now();
  questRaf = requestAnimationFrame(questLoop);
}

/* ---------- מסכים ---------- */

const QUEST_PANELS = ["questBoard", "questWorld", "questWorldDone", "questSetback", "questBoss", "questEnd"];

function showQuestPanel(id) {
  QUEST_PANELS.forEach(name => {
    const el = document.getElementById(name);
    if (el) el.classList.toggle("hidden", name !== id);
  });
}

/* fresh - מסע חדש לגמרי. אחרת ממשיכים מהמקום שנשמר, אם יש. */
function startQuest(fresh) {
  const canvas = document.getElementById("questCanvas");
  if (!canvas) return;

  if (!quest) quest = new Quest(canvas);

  if (fresh) {
    quest.reset();
    clearQuestSave();
  } else if (!quest.load(loadQuestSave())) {
    quest.reset();
  }

  questLocked = false;
  questPending = null;
  stopBossLoop();
  saveQuest();

  /* פותחים בכרטיס העולם אם זה השלב הראשון בעולם, אחרת ישר בשלב */
  if (quest.step.indexInWorld === 0 && !quest.isBoss && !quest.cleared[quest.pos]) {
    showWorldCard();
  } else {
    enterStage();
  }
}

/* --- כרטיס פתיחת עולם --- */

function showWorldCard() {
  const world = quest.world;
  const index = quest.step.world;

  document.getElementById("questWorldNum").textContent = index + 1;
  document.getElementById("questWorldTotal").textContent = WORLDS.length;
  document.getElementById("questWorldName").textContent = world.name;
  document.getElementById("questWorldTag").textContent = world.tagline;

  const list = document.getElementById("questWorldStages");
  list.innerHTML = worldStages(world)
    .map(stage => `<li><span class="dot" style="background:${world.color}"></span>${stage.place}</li>`)
    .join("");

  paintWorldBanner(document.getElementById("questWorldArt"), index);
  showQuestPanel("questWorld");
  stopQuestLoop();
  playSfx("tick");
}

function enterWorld() {
  enterStage();
}

/* --- כרטיס סיום עולם --- */

function showWorldDone(worldIndex, next) {
  const world = WORLDS[worldIndex];
  document.getElementById("questWorldDoneName").textContent = world.name;
  document.getElementById("questWorldDoneText").textContent =
    `כל ${quest.worldProgress(worldIndex).total} האזורים בעולם הזה שוחררו. הצבע חזר אליהם.`;

  const list = document.getElementById("questWorldDoneLessons");
  list.innerHTML = worldStages(world)
    .map(stage => `<li><strong>${stage.place}</strong><span>${stage.lesson}</span></li>`)
    .join("");

  paintWorldBanner(document.getElementById("questWorldDoneArt"), worldIndex, true);

  const button = document.getElementById("questWorldDoneNext");
  button.textContent = next === "boss" ? "אל קרב הדרקון" : "אל העולם הבא";

  questPending = next;
  showQuestPanel("questWorldDone");
  stopQuestLoop();
  playSfx("world");
}

function questWorldDoneNext() {
  const next = questPending;
  questPending = null;

  if (next === "boss") {
    quest.goTo(quest.pos + 1);
    saveQuest();
    startBoss();
    return;
  }

  quest.goTo(quest.pos + 1);
  saveQuest();
  showWorldCard();
}

/* --- מסך נסיגה --- */

function showSetback(steps) {
  /* עברית: "שלב אחד", "שני שלבים", "שלושה שלבים" */
  const backwards = ["", "שלב אחד", "שני שלבים", "שלושה שלבים"][steps] || `${steps} שלבים`;

  document.getElementById("questSetbackText").textContent = steps > 0
    ? `הפנסים כבו. אתם נסוגים ${backwards} אחורה, אוספים שלושה פנסים חדשים, וממשיכים משם.`
    : "הפנסים כבו, אבל אתם עדיין בתחילת הדרך. שלושה פנסים חדשים, ומתחילים שוב מכאן.";
  document.getElementById("questSetbackPlace").textContent = quest.current.place;
  showQuestPanel("questSetback");
  stopQuestLoop();
  playSfx("setback");
}

function questSetbackNext() {
  enterStage();
}

/* ---------- שלב רגיל ---------- */

function enterStage() {
  if (quest.isBoss) return startBoss();

  questLocked = false;
  showQuestPanel("questBoard");
  renderStage();
  startQuestLoop();
}

function renderHud() {
  const step = quest.step;
  const world = quest.world;

  document.getElementById("questWorldLabel").textContent = world.name;
  document.getElementById("questWorldLabel").style.color = world.color;

  /* נקודות ההתקדמות: כל השלבים במסע, מקובצים לעולמות */
  const map = document.getElementById("questMap");
  map.innerHTML = quest.run.map((runStep, i) => {
    if (runStep.boss) {
      return `<span class="node boss ${quest.cleared[i] ? "done" : i === quest.pos ? "here" : ""}" title="קרב הדרקון"></span>`;
    }
    const state = quest.cleared[i] ? "done" : i === quest.pos ? "here" : "";
    const gap = i > 0 && quest.run[i - 1].world !== runStep.world ? " gap" : "";
    return `<span class="node${gap} ${state}" title="${runStep.stage.place}" style="--node-color:${WORLDS[runStep.world].color}"></span>`;
  }).join("");

  const lamps = document.getElementById("questLanterns");
  lamps.innerHTML = [0, 1, 2]
    .map(i => `<span class="lamp ${i < quest.lanterns ? "on" : ""}"></span>`)
    .join("");
}

/* הטקסט שנקרא בקול */
function stageSpeech() {
  const stage = quest.current;
  const intro = quest.pos === 0 ? QUEST_PROLOGUE + " " + stage.intro : stage.intro;
  const q = quest.currentQuestion;
  return `${stage.place}. ${intro} ${q ? q.question : MINIGAMES[stage.game].howto}`;
}

function speakIntro() {
  if (!quest) return;
  cancelSpeech();
  narrate(stageSpeech(), "narrator");
}

function renderStage() {
  const stage = quest.current;

  document.getElementById("questPlace").textContent = stage.place;
  document.getElementById("questIntro").textContent =
    quest.pos === 0 ? QUEST_PROLOGUE + " " + stage.intro : stage.intro;

  const result = document.getElementById("questResult");
  result.className = "quest-result hidden";
  result.textContent = "";
  document.getElementById("questNext").classList.add("hidden");

  const host = document.getElementById("questGame");
  host.innerHTML = "";
  host.className = "quest-game game-" + stage.game;

  if (stage.game === "quiz") buildQuizStage(host, stage);
  else buildMinigameStage(host, stage);

  renderHud();
  quest.render(0);
}

/* --- חידון --- */

function buildQuizStage(host, stage) {
  const q = quest.currentQuestion;

  const title = document.createElement("h3");
  title.className = "quest-question";
  title.textContent = q.question;
  host.appendChild(title);

  const box = document.createElement("div");
  box.className = "answers";
  box.id = "questAnswers";
  box.innerHTML = q.answers
    .map((text, i) => `<button class="answer" data-pick="${i}"><span class="answer-key">${i + 1}</span>${text}</button>`)
    .join("");
  host.appendChild(box);

  box.querySelectorAll(".answer").forEach(button => {
    button.addEventListener("click", () => pickAnswer(Number(button.dataset.pick)));
  });
}

function pickAnswer(index) {
  if (questLocked) return;
  questLocked = true;

  const q = quest.currentQuestion;
  const right = index === q.correct;

  document.querySelectorAll("#questAnswers .answer").forEach((button, i) => {
    button.disabled = true;
    if (i === q.correct) button.classList.add("correct");
    else if (i === index) button.classList.add("wrong");
  });

  finishStageAttempt(right);
}

/* --- משחקון --- */

function buildMinigameStage(host, stage) {
  const game = MINIGAMES[stage.game];
  if (!game) return finishStageAttempt(true);

  let settled = false;
  const api = {
    finish(won) {
      if (settled) return;
      settled = true;
      questLocked = true;
      finishStageAttempt(won);
    },
    progress(done, total, right, ok) {
      if (ok === true) playSfx("good");
      else if (ok === false) playSfx("bad");
    }
  };

  game.build(host, stage.config, api);
}

/* --- סיום ניסיון בשלב --- */

function finishStageAttempt(right) {
  const stage = quest.current;

  const result = document.getElementById("questResult");
  result.textContent = right ? stage.win : stage.lose;
  result.className = "quest-result " + (right ? "good" : "bad");

  if (right) {
    quest.clearStage();
    playSfx("good");
  } else {
    quest.missStage();
    playSfx("bad");
    if (quest.lanterns > 0) setTimeout(() => playSfx("lantern"), 260);
  }

  renderHud();
  saveQuest();

  const next = document.getElementById("questNext");
  if (!right && quest.lanterns <= 0) next.textContent = "הפנסים כבו";
  else if (right && quest.endsWorld) next.textContent = "העולם שוחרר";
  else if (right && quest.isLast) next.textContent = "לסיום המסע";
  else next.textContent = right ? "ממשיכים" : "לנסות שוב";

  next.classList.remove("hidden");
  next.focus();
}

function questNext() {
  /* נגמרו הפנסים - נסיגה */
  if (quest.lanterns <= 0) {
    const steps = quest.setback();
    saveQuest();
    return showSetback(steps);
  }

  /* השלב לא נפתר - מנסים שוב, עם תוכן מוגרל מחדש */
  if (!quest.cleared[quest.pos]) {
    quest.reroll();
    questLocked = false;
    saveQuest();
    return renderStage();
  }

  /* השלב האחרון במסע */
  if (quest.isLast) return finishQuest(true);

  /* סיום עולם */
  if (quest.endsWorld) {
    const worldIndex = quest.step.world;
    const nextStep = quest.run[quest.pos + 1];
    return showWorldDone(worldIndex, nextStep && nextStep.boss ? "boss" : "world");
  }

  /* ממשיכים בדרך */
  quest.travelTo(quest.pos + 1);
  playSfx("step");
  questLocked = false;
  saveQuest();
  renderStage();
}

/* ---------- קרב הדרקון ---------- */

let boss = null;
let bossRaf = null;
let bossLast = 0;
let bossLocked = false;

/* code ולא key: בפריסת מקלדת עברית האות על המקש שונה, אבל ה-code קבוע */
const BOSS_KEYS = {
  ArrowLeft: "left", KeyA: "left",
  ArrowRight: "right", KeyD: "right",
  ArrowUp: "jump", KeyW: "jump", Space: "jump"
};

/* לא מספיק ש-questBoss אינו hidden: הוא יושב בתוך מסך החידון, ולכן צריך
   לוודא גם שהמסך הזה פעיל. אחרת החצים והרווח היו נתפסים בכל האתר
   ומונעים גלילה. */
function bossVisible() {
  const panel = document.getElementById("questBoss");
  const screen = document.getElementById("quiz");
  return !!panel && !panel.classList.contains("hidden")
    && !!screen && screen.classList.contains("active");
}

function stopBossLoop() {
  if (bossRaf) cancelAnimationFrame(bossRaf);
  bossRaf = null;
}

function setBossStatus(text) {
  document.getElementById("bossStatus").textContent = text;
}

function startBoss() {
  const canvas = document.getElementById("bossCanvas");
  if (!canvas) return;

  boss = new DragonFight(canvas);
  bossLocked = true;

  showQuestPanel("questBoss");
  stopQuestLoop();

  document.getElementById("bossIntro").textContent = BOSS_STAGE.intro;
  document.getElementById("bossQuestionBox").classList.add("hidden");
  setBossStatus("הדרקון נוחת על הבמה…");
  renderBossHud();

  boss.render(0);
  bossLast = performance.now();
  bossRaf = requestAnimationFrame(bossLoop);
  playSfx("roar");
}

function renderBossHud() {
  let html = "";
  for (let i = 0; i < BOSS_HEARTS; i++) {
    html += `<span class="heart ${i < boss.hearts ? "on" : ""}"></span>`;
  }
  document.getElementById("bossHearts").innerHTML = html;

  document.getElementById("bossScore").textContent = `${boss.correct} / ${BOSS_TARGET}`;
  document.getElementById("bossRound").textContent =
    `שאלה ${Math.min(boss.round + 1, BOSS_ROUNDS)} מתוך ${BOSS_ROUNDS}`;

  document.querySelector("#bossHealth span").style.width =
    Math.max(0, 100 - (boss.correct / BOSS_TARGET) * 100) + "%";
}

function bossLoop(now) {
  if (!boss) return;
  const dt = Math.min(0.1, (now - bossLast) / 1000);
  bossLast = now;

  const heartsBefore = boss.hearts;
  boss.render(dt);
  boss.drainSfx().forEach(playSfx);
  if (boss.hearts !== heartsBefore) renderBossHud();

  if (boss.phase === "intro" && boss.phaseT > 1.9) {
    boss.setPhase("combat");
    document.getElementById("bossControls").classList.remove("hidden");
    setBossStatus("הדרקון תוקף! התחמקו.");

  } else if (boss.phase === "combat") {
    /* מכה בזמן ההתחמקות יכולה לגמור את הקרב */
    if (boss.hearts <= 0) return endBoss(false);
    /* כשכל המתקפות עברו הוא נאלץ לנשום, וזה החלון לשאלה */
    if (!boss.combatPending && boss.phaseT > 0.6) {
      boss.setPhase("tired");
      openBossQuestion();
    }

  } else if ((boss.phase === "strike" || boss.phase === "hit") && boss.phaseT > 1.35) {
    if (boss.correct >= BOSS_TARGET) return endBoss(true);
    if (boss.hearts <= 0) return endBoss(false);
    if (boss.round >= BOSS_ROUNDS) return endBoss(boss.correct >= BOSS_TARGET);
    boss.setPhase("combat");
    document.getElementById("bossQuestionBox").classList.add("hidden");
    document.getElementById("bossControls").classList.remove("hidden");
    setBossStatus("הדרקון קם שוב. התחמקו!");
  }

  bossRaf = requestAnimationFrame(bossLoop);
}

function openBossQuestion() {
  const q = boss.question;
  bossLocked = false;

  document.getElementById("bossControls").classList.add("hidden");
  setBossStatus("הדרקון מתנשם. עכשיו!");
  document.getElementById("bossQuestion").textContent = q.question;

  const box = document.getElementById("bossAnswers");
  box.innerHTML = q.answers
    .map((text, i) => `<button class="answer" data-pick="${i}"><span class="answer-key">${i + 1}</span>${text}</button>`)
    .join("");
  box.querySelectorAll(".answer").forEach(button => {
    button.addEventListener("click", () => bossAnswer(Number(button.dataset.pick)));
  });

  document.getElementById("bossQuestionBox").classList.remove("hidden");
  renderBossHud();
  playSfx("tick");
}

function bossAnswer(index) {
  if (bossLocked || !boss) return;
  bossLocked = true;

  const q = boss.question;
  const right = index === q.correct;

  document.querySelectorAll("#bossAnswers .answer").forEach((button, i) => {
    button.disabled = true;
    if (i === q.correct) button.classList.add("correct");
    else if (i === index) button.classList.add("wrong");
  });

  boss.answer(right);
  playSfx(right ? "strike" : "hurt");
  setBossStatus(right ? "פגיעה! הדרקון נרתע." : "הדרקון פגע בכם.");
  renderBossHud();
}

function endBoss(won) {
  stopBossLoop();
  boss.finish(won);
  document.getElementById("bossControls").classList.add("hidden");

  /* נותנים לאנימציית הקריסה לרוץ לפני מסך הסיום */
  bossLast = performance.now();
  const outro = now => {
    const dt = Math.min(0.1, (now - bossLast) / 1000);
    bossLast = now;
    boss.render(dt);
    if (boss.deadP < 1 && won) {
      bossRaf = requestAnimationFrame(outro);
      return;
    }
    setTimeout(() => {
      if (won) {
        quest.cleared[quest.pos] = true;
        saveQuest();
        finishQuest(true);
      } else {
        const steps = quest.setback();
        saveQuest();
        showSetback(steps);
      }
    }, won ? 700 : 900);
  };

  document.getElementById("bossQuestionBox").classList.add("hidden");
  setBossStatus(won ? "הדרקון קורס!" : "הדרקון גבר עליכם.");

  if (won) bossRaf = requestAnimationFrame(outro);
  else setTimeout(() => outro(performance.now()), 500);
}

/* ---------- שליטה בגיבור ---------- */

document.addEventListener("keydown", event => {
  if (!boss || !bossVisible() || event.repeat) return;
  const action = BOSS_KEYS[event.code];
  if (!action) return;
  event.preventDefault();
  boss.press(action);
});

document.addEventListener("keyup", event => {
  if (!boss || !bossVisible()) return;
  const action = BOSS_KEYS[event.code];
  if (!action) return;
  event.preventDefault();
  boss.release(action);
});

/* אם הדף מאבד מיקוד באמצע לחיצה, המקש נשאר "לחוץ" - משחררים הכול */
window.addEventListener("blur", () => {
  if (!boss) return;
  boss.release("left");
  boss.release("right");
});

/* כפתורי מגע, לטלפון ולמי שמעדיף עכבר */
function wireBossControls() {
  document.querySelectorAll("#bossControls .pad").forEach(button => {
    const action = button.dataset.act;
    const down = event => {
      event.preventDefault();
      if (boss) boss.press(action);
      button.classList.add("held");
    };
    const up = event => {
      event.preventDefault();
      if (boss) boss.release(action);
      button.classList.remove("held");
    };
    button.addEventListener("pointerdown", down);
    button.addEventListener("pointerup", up);
    button.addEventListener("pointercancel", up);
    button.addEventListener("pointerleave", up);
  });
}

/* ---------- סיום המסע ---------- */

function finishQuest(won) {
  stopQuestLoop();
  stopBossLoop();
  clearQuestSave();
  showQuestPanel("questEnd");

  document.getElementById("questEndTitle").textContent = won
    ? "הקללה נשברה!"
    : "הקללה גברה הפעם";

  const stars = document.getElementById("questStars");
  stars.innerHTML = won
    ? [0, 1, 2].map(i => `<span class="star ${i < quest.lanterns ? "on" : ""}">★</span>`).join("")
    : "";

  const total = quest.run.length;
  document.getElementById("questEndText").textContent = won
    ? `הדרקון הובס, המכשף איבד את כוחו, והצבע חזר לשלושת העולמות. עברתם ${total} שלבים.`
    : `הגעתם ל-${quest.solved} שלבים מתוך ${total}.`;

  const recap = document.getElementById("questRecap");
  const recapTitle = document.getElementById("questRecapTitle");
  const learned = quest.run
    .map((step, i) => (quest.cleared[i] ? step.stage : null))
    .filter(Boolean);

  recap.innerHTML = learned
    .map(stage => `<li><strong>${stage.place}</strong><span>${stage.lesson}</span></li>`)
    .join("");
  recapTitle.classList.toggle("hidden", learned.length === 0);

  playSfx(won ? "win" : "fail");
}

/* ---------- מקלדת ---------- */

/* 1 עד 4 בוחרים תשובה, Enter ממשיך */
document.addEventListener("keydown", event => {
  const quiz = document.getElementById("quiz");
  if (!quest || !quiz || !quiz.classList.contains("active")) return;

  const tag = (event.target.tagName || "").toLowerCase();
  if (tag === "input" || tag === "textarea") return;

  const bossOpen = !document.getElementById("questBoss").classList.contains("hidden");
  const boardOpen = !document.getElementById("questBoard").classList.contains("hidden");

  if (event.key >= "1" && event.key <= "4") {
    const scope = bossOpen ? "#bossAnswers" : "#questAnswers";
    const button = document.querySelector(`${scope} .answer[data-pick="${Number(event.key) - 1}"]`);
    if (button && !button.disabled) {
      event.preventDefault();
      if (bossOpen) bossAnswer(Number(event.key) - 1);
      else pickAnswer(Number(event.key) - 1);
    }
    return;
  }

  if (event.key === "Enter") {
    /* הכפתור הראשי של המסך שפתוח כרגע */
    const button = document.querySelector(
      ".quest-card:not(.hidden) .primary-button, " +
      (boardOpen ? "#questNext:not(.hidden)" : "#nothing"));
    if (button) {
      event.preventDefault();
      button.click();
    }
  }
});

/* ---------- אתחול ---------- */

/* ---------- השיעור היומי ---------- */

/* 59 שיעורים, אחד ליום, כך ששיעור לא חוזר במשך כמעט חודשיים. מתחלפים בחצות לפי השעון המקומי. */
const dailyLessons = [
  {
    topic: "תקציב",
    title: "לתת לכל שקל תפקיד",
    body: "תקציב הוא תוכנית פשוטה שמראה כמה כסף נכנס וכמה יוצא. " +
          "כשיודעים לאן הכסף הולך, הרבה יותר קל לשלוט בהוצאות ולהגיע למטרות.",
    stepsTitle: "איך מתחילים?",
    steps: [
      "רשמו את כל ההכנסות של החודש.",
      "רשמו את ההוצאות, גם הקטנות.",
      "החליטו על סכום קבוע לחיסכון.",
      "בדקו פעם בשבוע אם אתם בתוכנית."
    ],
    task: "כתבו שלוש הוצאות שהיו לכם השבוע, וסמנו ליד כל אחת: צורך או רצון."
  },
  {
    topic: "צורך או רצון",
    title: "השאלה ששווה כסף",
    body: "צורך הוא משהו שחייבים כדי לחיות. רצון הוא משהו שנעים שיהיה. " +
          "שני הסוגים בסדר גמור, אבל מי שיודע להבדיל ביניהם מחליט הרבה יותר טוב.",
    stepsTitle: "איך בודקים?",
    steps: [
      "שאלו: מה יקרה אם לא אקנה את זה?",
      "אם התשובה היא כלום, זה רצון.",
      "קודם מכסים את הצרכים.",
      "ואז נהנים ממה שנשאר."
    ],
    task: "פתחו את הארון שלכם ומצאו דבר אחד שהוא צורך ודבר אחד שהוא רצון."
  },
  {
    topic: "הכלל של 50־30־20",
    title: "חלוקה שקל לזכור",
    body: "חצי מהכסף לצרכים, שלושים אחוז לרצונות, ועשרים אחוז לחיסכון. " +
          "היחס נשאר אותו דבר בין אם קיבלתם עשרה שקלים או אלף.",
    stepsTitle: "איך מיישמים?",
    steps: [
      "חשבו כמה כסף נכנס החודש.",
      "הפרישו קודם את העשרים אחוז לחיסכון.",
      "חלקו את השאר בין צרכים לרצונות.",
      "אם חרגתם, מתקנים בחודש הבא."
    ],
    task: "קיבלתם 50 שקלים. כמה מהם ילכו לחיסכון לפי הכלל?"
  },
  {
    topic: "קרן חירום",
    title: "כסף ליום שבו משהו מתקלקל",
    body: "קרן חירום היא כסף ששמור רק להפתעות: טלפון שנשבר, אופניים שהתקלקלו. " +
          "היא לא נועדה להרוויח, היא נועדה שההפתעה לא תהפוך לבעיה.",
    stepsTitle: "איך בונים אותה?",
    steps: [
      "התחילו מסכום קטן, אפילו 20 שקלים בחודש.",
      "שמרו אותו במקום שאפשר להגיע אליו מיד.",
      "אל תיגעו בו לדברים שהם לא חירום.",
      "מלאו אותו מחדש אחרי כל שימוש."
    ],
    task: "חשבו על הפתעה אחת שקרתה לכם השנה. כמה היא עלתה?"
  },
  {
    topic: "ריבית דריבית",
    title: "כשהזמן עובד בשבילכם",
    body: "ריבית דריבית מחשבת רווח גם על הרווחים הקודמים. " +
          "בהתחלה ההבדל נראה זעיר, ואחרי הרבה שנים הוא עצום.",
    stepsTitle: "מה חשוב לדעת?",
    steps: [
      "הזמן חשוב יותר מהסכום.",
      "מי שמתחיל מוקדם מרוויח הכי הרבה.",
      "גם סכום קטן וקבוע מצטבר.",
      "העיקר לא למשוך באמצע."
    ],
    task: "100 שקלים בריבית 10 אחוז בשנה. כמה יהיה אחרי שנתיים?"
  },
  {
    topic: "סיכון מול תשואה",
    title: "אין רווח גדול בלי סיכון",
    body: "ככל שההבטחה לרווח גדולה יותר, כך גם הסיכון להפסיד. " +
          "מי שמבטיח לכם רווח גבוה בלי סיכון, כנראה מנסה לרמות.",
    stepsTitle: "איך מזהים הונאה?",
    steps: [
      "רווח מובטח וגבוה יחד הוא דגל אדום.",
      "לחץ להחליט מהר נועד למנוע מכם לבדוק.",
      "בקשה לא לספר לאף אחד היא סימן רע.",
      "הצעה אמיתית סובלת שאלות."
    ],
    task: "חפשו פרסומת אחת שמבטיחה רווח, ובדקו אם היא מזכירה סיכון."
  },
  {
    topic: "אשראי",
    title: "כרטיס אשראי הוא לא כסף",
    body: "כשקונים בכרטיס, הבנק משלם במקומכם ורוצה את הכסף בחזרה בסוף החודש. " +
          "מי שלא מחזיר הכול, מתחיל לשלם ריבית על ריבית.",
    stepsTitle: "הכלל הפשוט",
    steps: [
      "לא קונים בכרטיס משהו שאין לכם כסף עליו.",
      "מחזירים את מלוא החוב כל חודש.",
      "אם יש כמה חובות, מתחילים מהריבית הגבוהה.",
      "אם אין לכם את הכסף היום, גם מחר לא יהיה."
    ],
    task: "שאלו מבוגר בבית מה קורה כשלא מחזירים את כל חוב האשראי."
  },
  {
    topic: "קניות חכמות",
    title: "מבצע או מלכודת",
    body: "מבצע חוסך כסף רק על משהו שהייתם קונים גם בלעדיו. " +
          "אחרת זו הוצאה שלא תכננתם, בתחפושת של חיסכון.",
    stepsTitle: "מה בודקים בחנות?",
    steps: [
      "האם הייתי קונה את זה גם בלי המבצע?",
      "מחלקים את המחיר בכמות ומשווים.",
      "אריזה גדולה לא תמיד זולה יותר ליחידה.",
      "שלט שצועק נועד למנוע מכם לחשוב."
    ],
    task: "בפעם הבאה בסופר, השוו מחיר ליחידה של שתי אריזות מאותו מוצר."
  },
  {
    topic: "מטרה כספית",
    title: "לחלק מטרה גדולה לצעדים",
    body: "סכום גדול נראה בלתי אפשרי עד שמחלקים אותו. " +
          "אלף ומאתיים שקלים בשנה הם מאה שקלים בחודש, וזה כבר נשמע אפשרי.",
    stepsTitle: "איך מציבים מטרה?",
    steps: [
      "בחרו משהו אחד שאתם באמת רוצים.",
      "בררו כמה הוא עולה בדיוק.",
      "החליטו תוך כמה זמן, וחלקו.",
      "סמנו את ההתקדמות במקום שרואים כל יום."
    ],
    task: "בחרו מטרה אחת, וחשבו כמה צריך לחסוך בשבוע כדי להגיע אליה בחצי שנה."
  },
  {
    topic: "מה זה כסף",
    title: "הכול בנוי על אמון",
    body: "לנייר של השטר אין ערך אמיתי, ולמתכת של המטבע כמעט אין. " +
          "כסף שווה משהו כי כולנו מסכימים שהוא שווה, וזה מה שמאפשר להחליף בו דברים.",
    stepsTitle: "איך זה התפתח?",
    steps: [
      "בהתחלה החליפו סחורה בסחורה.",
      "אחר כך הגיעו מטבעות מתכת.",
      "ואז שטרות, שקלים יותר לשאת.",
      "והיום רוב הכסף הוא מספרים במחשב."
    ],
    task: "הסתכלו על שטר או מטבע, ונסו להסביר למישהו למה הוא שווה משהו."
  },
  {
    "topic": "מנויים",
    "title": "מנויים שקטים",
    "body": "מנוי שמתחדש לבד גובה כסף כל חודש, גם כשכבר לא משתמשים בו. כמה מנויים קטנים יחד יכולים לעלות יותר מארוחה במסעדה.",
    "stepsTitle": "איך בודקים?",
    "steps": [
      "פתחו את פירוט החיובים של החודש האחרון.",
      "סמנו כל חיוב שחוזר באותו סכום.",
      "בטלו מנוי אחד שלא השתמשתם בו בחודש האחרון."
    ],
    "task": "מצאו מנוי אחד לבטל או להקפיא היום."
  },
  {
    "topic": "קניות",
    "title": "משווים לפני שקונים",
    "body": "אותו מוצר יכול לעלות מחיר שונה לגמרי בחנות אחרת. כמה דקות של השוואה חוסכות לפעמים הרבה יותר ממה שחושבים.",
    "stepsTitle": "איך משווים?",
    "steps": [
      "בדקו את המחיר במקום אחד נוסף לפחות.",
      "השוו את המחיר הסופי, כולל משלוח.",
      "שימו לב לאחריות ולשירות, לא רק למחיר."
    ],
    "task": "בפעם הבאה שאתם רוצים לקנות משהו, בדקו מחיר בשתי חנויות."
  },
  {
    "topic": "מתנות",
    "title": "מתנות בלי לפשוט רגל",
    "body": "מתנה טובה לא נמדדת בכמה עלתה, אלא בכמה חשבו עליה. אפשר לתת משהו משמעותי גם בתקציב קטן.",
    "stepsTitle": "איך מתכננים?",
    "steps": [
      "קבעו סכום מקסימלי למתנה לפני שמחפשים.",
      "חשבו מה האדם באמת צריך או אוהב.",
      "שקלו מתנה שעושים בעצמכם, כמו מכתב או ארוחה."
    ],
    "task": "הגדירו תקציב למתנה הבאה שלכם, וכתבו אותו."
  },
  {
    "topic": "עבודה",
    "title": "ברוטו ונטו",
    "body": "ברוטו הוא השכר לפני הניכויים, ונטו הוא מה שנכנס בפועל לחשבון. ההפרש הוא מסים והפרשות, ולכן מתכננים תקציב לפי הנטו.",
    "stepsTitle": "מה כדאי לדעת?",
    "steps": [
      "ברוטו: השכר המוסכם לפני ניכויים.",
      "נטו: מה שנשאר אחרי מסים והפרשות.",
      "תקציב בונים תמיד על הנטו, כי זה מה שקיים."
    ],
    "task": "בדקו מה ההבדל בין ברוטו לנטו בתלוש של מישהו שמוכן להראות לכם."
  },
  {
    "topic": "בנק",
    "title": "מינוס: הלוואה יקרה",
    "body": "כשמוציאים יותר ממה שיש בחשבון, נכנסים למינוס. זו בעצם הלוואה, והריבית עליה בדרך כלל גבוהה יותר מהלוואה רגילה.",
    "stepsTitle": "איך נמנעים?",
    "steps": [
      "עקבו אחרי היתרה לפני הוצאות גדולות.",
      "הגדירו התראה על יתרה נמוכה באפליקציה.",
      "שמרו כרית קטנה בחשבון כדי לא להגיע לאפס."
    ],
    "task": "בדקו מה היתרה בחשבון ומה הריבית על מינוס אצל הבנק."
  },
  {
    "topic": "תשלום",
    "title": "מזומן או כרטיס",
    "body": "כשמשלמים במזומן רואים את הכסף יוצא, וזה מרגיש. בכרטיס הכול נעשה בלחיצה, ולכן קל להוציא יותר בלי להרגיש.",
    "stepsTitle": "מה עושים?",
    "steps": [
      "קבעו לעצמכם סכום שבועי לבילויים.",
      "אם קשה לכם לשלוט, נסו שבוע של מזומן בלבד.",
      "בדקו בסוף השבוע כמה יצא לכם באמת."
    ],
    "task": "נסו לשלם על דבר אחד היום במזומן, ושימו לב איך זה מרגיש."
  },
  {
    "topic": "אינפלציה",
    "title": "מחירים שעולים לאט",
    "body": "כשהמחירים עולים, אותו כסף קונה פחות עם הזמן. לכן כסף שרק יושב בצד מאבד מערכו האמיתי לאורך שנים.",
    "stepsTitle": "מה אפשר לעשות?",
    "steps": [
      "שימו לב אילו מוצרים התייקרו לכם.",
      "הבינו שחיסכון צריך לפחות לשמור על ערכו.",
      "בדקו אם הריבית שאתם מקבלים מכסה את עליית המחירים."
    ],
    "task": "השוו מחיר של מוצר שאתם קונים הרבה לפני שנה ולהיום."
  },
  {
    "topic": "מטבע חוץ",
    "title": "שקל, דולר וקניות מחו״ל",
    "body": "כשקונים באתר זר, המחיר מומר ממטבע למטבע, ולפעמים נוספת עמלת המרה. מחיר שנראה זול יכול לצאת יקר.",
    "stepsTitle": "איך נזהרים?",
    "steps": [
      "בדקו את המחיר בשקלים לפני התשלום.",
      "שימו לב לעמלות המרה בכרטיס האשראי.",
      "הוסיפו למחיר משלוח ומסים אם יש."
    ],
    "task": "בקנייה הבאה מחו״ל, חשבו את המחיר הסופי בשקלים לפני שמשלמים."
  },
  {
    "topic": "מסים",
    "title": "מה זה מע״מ",
    "body": "המחיר שרואים על המדף כבר כולל מס, שנקרא מע״מ. חלק מהכסף שמשלמים בחנות הולך למדינה ולא לחנות.",
    "stepsTitle": "מה חשוב לדעת?",
    "steps": [
      "מס הוא תשלום שהולך למדינה.",
      "המדינה משתמשת בו לכבישים, בתי ספר ובריאות.",
      "המחיר על המדף כולל אותו, אז אין הפתעה בקופה."
    ],
    "task": "בקשו חשבונית בקנייה הבאה וחפשו עליה את המע״מ."
  },
  {
    "topic": "דמי כיס",
    "title": "דמי כיס חכמים",
    "body": "דמי כיס הם הזדמנות ראשונה לנהל תקציב אמיתי, בקטן. כל החלטה על הכסף שלכם מלמדת משהו.",
    "stepsTitle": "איך מנצלים אותם?",
    "steps": [
      "חלקו כל סכום: חיסכון, הוצאה ותרומה.",
      "רשמו מה קניתם ובכמה.",
      "בסוף החודש ראו מה כדאי לשנות."
    ],
    "task": "חלקו את הסכום הבא שתקבלו לשלושה חלקים."
  },
  {
    "topic": "קניות אונליין",
    "title": "קונים באינטרנט בזהירות",
    "body": "קל לקנות באינטרנט, ולכן קל גם להתפתות או ליפול להונאה. כמה בדיקות פשוטות חוסכות הרבה צרות.",
    "stepsTitle": "מה בודקים?",
    "steps": [
      "שהאתר מוכר ויש עליו ביקורות אמיתיות.",
      "מה מדיניות ההחזרות והמשלוח.",
      "שהתשלום מתבצע בדף מאובטח."
    ],
    "task": "לפני קנייה אונליין, חפשו ביקורות על האתר מחוץ לאתר עצמו."
  },
  {
    "topic": "הונאות",
    "title": "הודעה בהולה שמבקשת כסף",
    "body": "הונאות רבות משתמשות בלחץ של זמן: תשלמו עכשיו או שיקרה משהו רע. מי שמתחיל להתרגש, מתקשה לחשוב.",
    "stepsTitle": "איך מתגוננים?",
    "steps": [
      "עצרו, ואל תלחצו על קישור בהודעה.",
      "פנו לגוף דרך האתר או הטלפון הרשמיים שלו.",
      "ספרו למבוגר שאתם סומכים עליו."
    ],
    "task": "הסבירו למישהו בבית איך מזהים הודעת לחץ."
  },
  {
    "topic": "אבטחה",
    "title": "סיסמאות ופרטי תשלום",
    "body": "מי שיש לו את הסיסמה שלכם יכול להגיע לכסף שלכם. סיסמה חזקה ואימות נוסף הם הגנה פשוטה.",
    "stepsTitle": "מה עושים?",
    "steps": [
      "אל תשתמשו באותה סיסמה בכל מקום.",
      "הפעילו אימות דו-שלבי בחשבונות החשובים.",
      "אף פעם לא משתפים קוד אימות עם אף אחד."
    ],
    "task": "החליפו סיסמה אחת ישנה לחשבון חשוב."
  },
  {
    "topic": "ביטוח",
    "title": "למה מבטחים",
    "body": "ביטוח הוא תשלום קבוע קטן כדי לא להיתקע עם הוצאה ענקית. משלמים מראש על משהו שאולי לא יקרה, כדי להירגע.",
    "stepsTitle": "איך חושבים עליו?",
    "steps": [
      "בודקים מה הנזק הגדול שאי אפשר לשלם לבד.",
      "משווים כיסויים ולא רק מחירים.",
      "קוראים מה לא מכוסה."
    ],
    "task": "חשבו על דבר יקר שהיה קשה להחליף לבד, ובדקו אם הוא מבוטח."
  },
  {
    "topic": "מטרות",
    "title": "מטרה קצרה ומטרה ארוכה",
    "body": "מטרה קצרה, כמו משחק או נעליים, נותנת הצלחה מהירה. מטרה ארוכה, כמו רכב או לימודים, דורשת סבלנות.",
    "stepsTitle": "איך משלבים?",
    "steps": [
      "כתבו מטרה קצרה ומטרה ארוכה.",
      "הגדירו לכל אחת סכום ותאריך.",
      "חסכו לשתיהן במקביל, בסכומים שונים."
    ],
    "task": "כתבו מטרה אחת קצרה ואחת ארוכה, עם סכום לכל אחת."
  },
  {
    "topic": "חיסכון",
    "title": "קודם משלמים לעצמכם",
    "body": "מי שחוסך רק מה שנשאר בסוף החודש, בדרך כלל לא חוסך. לכן מעבירים לחיסכון מיד כשהכסף נכנס.",
    "stepsTitle": "איך מיישמים?",
    "steps": [
      "החליטו על סכום או אחוז קבוע.",
      "העבירו אותו מיד כשהכסף מגיע.",
      "התייחסו לשאר כאל הסכום שיש לכם להוציא."
    ],
    "task": "קבעו סכום קבוע שתעבירו לחיסכון בפעם הבאה שיגיע כסף."
  },
  {
    "topic": "חיסכון",
    "title": "הוראת קבע לחיסכון",
    "body": "הוראת קבע מעבירה סכום לחיסכון אוטומטית. זה מוריד את הצורך להחליט כל חודש מחדש ולהתגבר על הפיתוי.",
    "stepsTitle": "איך מגדירים?",
    "steps": [
      "בחרו סכום קטן שבטוח אפשר לעמוד בו.",
      "קבעו תאריך סמוך להגעת הכסף.",
      "הגדילו את הסכום כשההכנסה גדלה."
    ],
    "task": "שאלו מבוגר איך מגדירים חיסכון אוטומטי."
  },
  {
    "topic": "מעקב",
    "title": "שבוע של מעקב הוצאות",
    "body": "אי אפשר לשנות מה שלא רואים. שבוע אחד של רישום כל הוצאה מגלה לאן הכסף באמת הולך.",
    "stepsTitle": "איך עושים?",
    "steps": [
      "רשמו כל הוצאה, גם קטנה, בהערות בטלפון.",
      "בסוף השבוע חלקו לקטגוריות.",
      "בחרו קטגוריה אחת שרוצים להקטין."
    ],
    "task": "התחילו היום לרשום כל הוצאה למשך שבוע."
  },
  {
    "topic": "ערך",
    "title": "כמה שעות עבודה זה עולה",
    "body": "כשחושבים בשעות עבודה, קל יותר להבין כמה דבר שווה. מוצר של 200 שקל הוא יותר מערב שלם של עבודה למי שמרוויח 40 שקל בשעה.",
    "stepsTitle": "איך מחשבים?",
    "steps": [
      "בדקו כמה אתם מרוויחים לשעה, או דמי כיס לשבוע.",
      "חלקו את מחיר המוצר בשכר השעתי.",
      "שאלו: האם זה שווה כל כך הרבה עבודה?"
    ],
    "task": "חשבו כמה שעות עבודה עולה הדבר הבא שאתם רוצים לקנות."
  },
  {
    "topic": "הרגלים",
    "title": "חוק 24 השעות",
    "body": "לפני קנייה גדולה שלא תכננתם, מחכים יום שלם. הרבה מהתשוקות עוברות, ומה שנשאר הוא רצון אמיתי.",
    "stepsTitle": "איך עובדים עם זה?",
    "steps": [
      "כתבו מה רוצים לקנות ובכמה.",
      "חכו 24 שעות לפחות.",
      "אם עדיין רוצים, בדקו שיש לכם כסף בתקציב."
    ],
    "task": "הפעם הבאה שאתם רוצים משהו מיד, חכו יום לפני שמשלמים."
  },
  {
    "topic": "קניות",
    "title": "רשימת קניות מול רעב",
    "body": "קניות כשרעבים מוסיפות לעגלה דברים שלא תכננתם. רשימה קצרה ושובע שומרים על התקציב.",
    "stepsTitle": "איך מתכוננים?",
    "steps": [
      "כתבו רשימה לפני שיוצאים.",
      "אכלו משהו לפני הקנייה.",
      "היצמדו לרשימה, ושאלו על כל תוספת אם היא צורך."
    ],
    "task": "לפני הקנייה הבאה כתבו רשימה והיצמדו אליה."
  },
  {
    "topic": "קניות",
    "title": "מותג או גנרי",
    "body": "מוצרים בשם מותג עולים בדרך כלל יותר, אף שלפעמים מדובר באותו דבר. כדאי לבדוק מה באמת ההבדל.",
    "stepsTitle": "איך בודקים?",
    "steps": [
      "השוו את רשימת המרכיבים או התכונות.",
      "נסו גרסה זולה יותר פעם אחת.",
      "תשלמו על מותג רק אם יש הבדל שחשוב לכם."
    ],
    "task": "בחרו מוצר אחד שאתם קונים הרבה ונסו חלופה זולה יותר."
  },
  {
    "topic": "חיסכון",
    "title": "יד שנייה וגם מכירה",
    "body": "קנייה ביד שנייה חוסכת כסף, ומכירת דברים שלא משתמשים בהם מכניסה כסף. שני הצדדים עוזרים לתקציב.",
    "stepsTitle": "איך עושים?",
    "steps": [
      "בדקו מה יש לכם שאתם לא משתמשים בו.",
      "חפשו מחיר של דברים דומים שנמכרים.",
      "הציעו מחיר הוגן, ופגשו קונים במקום ציבורי עם מבוגר."
    ],
    "task": "מצאו דבר אחד בבית שאפשר למכור או למסור."
  },
  {
    "topic": "יזמות",
    "title": "להרוויח כסף בקטן",
    "body": "אפשר להתחיל להרוויח גם בגיל צעיר, למשל בעבודות קטנות או בשירות שאנשים צריכים. זה מלמד על ערך של עבודה.",
    "stepsTitle": "איך מתחילים?",
    "steps": [
      "חשבו במה אתם טובים ומה אנשים צריכים.",
      "קבעו מחיר הוגן.",
      "התייעצו עם מבוגר לפני שמתחילים."
    ],
    "task": "כתבו רעיון אחד לשירות קטן שאפשר לתת בשכונה."
  },
  {
    "topic": "חברים",
    "title": "להלוות כסף לחברים",
    "body": "הלוואה לחבר יכולה לפגוע בחברות אם לא מחזירים בזמן. כדאי להחליט מראש מה אתם מוכנים לתת בלי לצפות לקבל בחזרה.",
    "stepsTitle": "מה כדאי?",
    "steps": [
      "הלוו רק סכום שלא יפגע בכם אם לא יוחזר.",
      "הסכימו על תאריך החזרה.",
      "אל תתביישו להגיד לא."
    ],
    "task": "חשבו על סכום שהייתם מוכנים להלוות בלי לדאוג."
  },
  {
    "topic": "חוב",
    "title": "חוב קטן שמתנפח",
    "body": "חוב קטן שלא מחזירים בזמן צובר ריבית ועלויות. עם הזמן הסכום שמגיע להחזיר גדול בהרבה מהסכום המקורי.",
    "stepsTitle": "מה עושים?",
    "steps": [
      "רשמו כל חוב, כמה ואיזו ריבית.",
      "התחילו להחזיר את זה עם הריבית הגבוהה ביותר.",
      "אל תיקחו חוב חדש כדי לכסות חוב ישן."
    ],
    "task": "כתבו רשימה של כל החובות שיש לכם, גם הקטנים."
  },
  {
    "topic": "השקעות",
    "title": "חיסכון והשקעה",
    "body": "חיסכון שומר על הכסף בסיכון נמוך, וההשקעה מנסה להגדיל אותו, אבל בסיכון. לכל אחד תפקיד אחר.",
    "stepsTitle": "מה ההבדל?",
    "steps": [
      "חיסכון: בטוח יחסית, לטווח קצר ולחירום.",
      "השקעה: סיכון גבוה יותר, לטווח ארוך.",
      "משקיעים רק כסף שלא צריכים בקרוב."
    ],
    "task": "חשבו איזה כסף שלכם הוא לחירום ואיזה לטווח ארוך."
  },
  {
    "topic": "השקעות",
    "title": "מניה וקרן סל",
    "body": "מניה היא חלק קטן מחברה אחת. קרן סל כוללת הרבה חברות יחד, ולכן הסיכון מתפזר.",
    "stepsTitle": "מה ההבדל?",
    "steps": [
      "מניה: תלויה בחברה אחת, תנודתית יותר.",
      "קרן סל: מפזרת על הרבה חברות.",
      "שניהם יכולים לעלות וגם לרדת."
    ],
    "task": "הסבירו בעל פה למישהו מה ההבדל בין מניה לקרן סל."
  },
  {
    "topic": "השקעות",
    "title": "ירידות זמניות בשוק",
    "body": "בשוק ההון יש ירידות, וחלקן זמניות. מי שנבהל ומוכר בירידה עלול להפסיד, במקום לחכות להתאוששות.",
    "stepsTitle": "איך מתכוננים?",
    "steps": [
      "משקיעים רק כסף לטווח ארוך.",
      "מבינים מראש שיהיו ירידות.",
      "לא מקבלים החלטות מתוך פחד."
    ],
    "task": "שאלו את עצמכם איך תגיבו אם ההשקעה תרד ב-20%."
  },
  {
    "topic": "השקעות",
    "title": "להשקיע בקביעות",
    "body": "השקעה קבועה בסכום קטן כל חודש פחות תלויה בזמן המושלם. אי אפשר לחזות מתי השוק עולה או יורד.",
    "stepsTitle": "איך עושים?",
    "steps": [
      "קבעו סכום חודשי קבוע.",
      "היצמדו אליו גם כשהשוק משתנה.",
      "בדקו את התוצאה אחרי שנים, לא ימים."
    ],
    "task": "בדקו מה סכום ההשקעה החודשי שאתם יכולים לעמוד בו."
  },
  {
    "topic": "פנסיה",
    "title": "פנסיה: להתחיל מוקדם",
    "body": "פנסיה היא כסף שחוסכים עכשיו כדי לחיות ממנו כשמפסיקים לעבוד. ככל שמתחילים מוקדם, יש יותר זמן שבו הכסף גדל.",
    "stepsTitle": "למה חשוב?",
    "steps": [
      "כסף שנחסך מוקדם צובר ריבית דריבית לאורך שנים.",
      "הפרשות קטנות מצטברות.",
      "בודקים בתלוש שמפרישים בפועל."
    ],
    "task": "שאלו מבוגר איפה רואים את הפנסיה שלו בתלוש."
  },
  {
    "topic": "תלוש",
    "title": "הפרשות שלא רואים",
    "body": "חלק מהשכר לא מגיע לחשבון אלא נחסך עבורכם, למשל לפנסיה. זה כסף שלכם, גם אם לא רואים אותו.",
    "stepsTitle": "מה בודקים?",
    "steps": [
      "שיש הפרשה מהמעסיק.",
      "שהכסף מגיע בפועל לקופה.",
      "שמחזיקים דוח שנתי מהקופה."
    ],
    "task": "בפעם הראשונה שתקבלו תלוש, חפשו בו את שורות ההפרשות."
  },
  {
    "topic": "תלוש",
    "title": "קוראים תלוש אחד",
    "body": "תלוש השכר מראה כמה הרווחתם, כמה נוכה, ולאן הלך. מי שלא קורא תלוש לא יודע אם שילמו לו נכון.",
    "stepsTitle": "איך קוראים?",
    "steps": [
      "מצאו את שורת השכר ברוטו.",
      "בדקו אילו ניכויים יש.",
      "השוו לנטו שנכנס לחשבון."
    ],
    "task": "כשתקבלו תלוש, בדקו שהנטו שבו שווה למה שנכנס לבנק."
  },
  {
    "topic": "דיור",
    "title": "כמה מהשכר לדיור",
    "body": "דיור הוא לרוב ההוצאה הגדולה ביותר. אם הוא לוקח חלק גדול מהשכר, נשאר מעט לשאר הדברים.",
    "stepsTitle": "איך מתכננים?",
    "steps": [
      "חשבו מה ההוצאה על דיור בחודש.",
      "השוו אותה לנטו.",
      "השאירו מקום לחיסכון ולחירום."
    ],
    "task": "חשבו איזה חלק מהשכר הייתם רוצים להוציא על דיור."
  },
  {
    "topic": "תקציב",
    "title": "הוצאות קבועות ומשתנות",
    "body": "הוצאות קבועות חוזרות באותו סכום, כמו מנוי. משתנות משתנות מחודש לחודש, כמו בילויים. קל יותר לחסוך במשתנות.",
    "stepsTitle": "איך מחלקים?",
    "steps": [
      "רשמו את ההוצאות הקבועות.",
      "רשמו את המשתנות.",
      "חפשו איפה אפשר להקטין."
    ],
    "task": "חלקו את ההוצאות של החודש לקבועות ומשתנות."
  },
  {
    "topic": "תקציב",
    "title": "הכנסה שלא קבועה",
    "body": "כשההכנסה משתנה מחודש לחודש, מתכננים לפי חודש חלש ולא לפי חודש חזק. את העודף שומרים לחודשים הקשים.",
    "stepsTitle": "מה עושים?",
    "steps": [
      "חשבו ממוצע או חודש חלש.",
      "בנו תקציב לפיו.",
      "שימו בצד עודף בחודשים טובים."
    ],
    "task": "חשבו מה ההכנסה הנמוכה ביותר שהייתה לכם בחודש."
  },
  {
    "topic": "נתינה",
    "title": "נתינה בתוך התקציב",
    "body": "נתינה לצדקה או לעזרה לאחרים יכולה להיות חלק קבוע מהתקציב. סכום קטן וקבוע עדיף על התרגשות חד-פעמית.",
    "stepsTitle": "איך נותנים?",
    "steps": [
      "החליטו על אחוז או סכום קבוע.",
      "בחרו מטרה שחשובה לכם.",
      "בדקו שהארגון אמין."
    ],
    "task": "בחרו סכום קטן שתרצו להקדיש לנתינה."
  },
  {
    "topic": "תכנון",
    "title": "הוצאות שחוזרות פעם בשנה",
    "body": "חגים, ימי הולדת וביטוחים חוזרים כל שנה, ואפשר לחזות אותם. כשחוסכים מראש קצת בכל חודש, אין הפתעה.",
    "stepsTitle": "איך מתכננים?",
    "steps": [
      "רשמו את ההוצאות השנתיות הגדולות.",
      "חלקו כל אחת ב-12.",
      "חסכו את הסכום החודשי בצד."
    ],
    "task": "רשמו שלוש הוצאות שחוזרות כל שנה וחשבו כמה זה בחודש."
  },
  {
    "topic": "הרגלים",
    "title": "הוצאות קטנות שהופכות גדולות",
    "body": "שתייה, חטיף או מנוי קטנים נראים כמו כלום. כשהם חוזרים כל יום, הם מצטברים לסכום גדול בסוף חודש.",
    "stepsTitle": "איך מגלים?",
    "steps": [
      "רשמו הוצאות קטנות שבוע שלם.",
      "כפלו את הסכום לחודש.",
      "החליטו על אחת שאפשר להקטין."
    ],
    "task": "בחרו הוצאה קטנה שחוזרת, וחשבו כמה היא עולה בחודש."
  },
  {
    "topic": "הלוואות",
    "title": "ריבית שנתית בהלוואה",
    "body": "בהלוואה, המספר החשוב הוא כמה משלמים בסך הכול, לא רק כמה כל חודש. ריבית נמוכה פחות עולה בסוף.",
    "stepsTitle": "מה משווים?",
    "steps": [
      "כמה משלמים בסך הכול.",
      "מה הריבית השנתית.",
      "האם יש עמלות נוספות."
    ],
    "task": "השוו שתי הצעות הלוואה לפי הסכום הכולל שמחזירים."
  },
  {
    "topic": "אשראי",
    "title": "היסטוריית אשראי",
    "body": "מי שמחזיר בזמן בונה היסטוריה טובה, ואז קל יותר לקבל הלוואות וריבית טובה בעתיד. מי שמאחר, עלול להקשות על עצמו.",
    "stepsTitle": "איך בונים?",
    "steps": [
      "מחזירים תמיד בזמן.",
      "לא לוקחים יותר ממה שאפשר להחזיר.",
      "בודקים את הנתונים מדי פעם."
    ],
    "task": "חשבו למה חשוב להחזיר בזמן גם סכום קטן."
  },
  {
    "topic": "פרטיות",
    "title": "לשמור על פרטי הזהות",
    "body": "מי שיש לו פרטי הזהות שלכם יכול לנסות לפתוח חשבונות או לקחת הלוואות בשמכם. פרטיות היא גם עניין של כסף.",
    "stepsTitle": "איך שומרים?",
    "steps": [
      "לא משתפים תעודת זהות בצ'אטים.",
      "בודקים למי מוסרים פרטים.",
      "שומרים מסמכים במקום בטוח."
    ],
    "task": "בדקו איזה פרטים אישיים פרסמתם ברשת."
  },
  {
    "topic": "דיגיטלי",
    "title": "מטבעות דיגיטליים: זהירות",
    "body": "מטבעות דיגיטליים יכולים לעלות ולרדת מאוד בזמן קצר. יש בהם גם הרבה הונאות שמבטיחות רווחים גדולים.",
    "stepsTitle": "מה חשוב?",
    "steps": [
      "אל תשקיעו כסף שאסור לכם להפסיד.",
      "היזהרו מהבטחה לרווח מהיר.",
      "תבינו מה קונים לפני שקונים."
    ],
    "task": "הסבירו למישהו למה רווח מובטח בעולם הדיגיטלי הוא דגל אדום."
  },
  {
    "topic": "משחקים",
    "title": "קניות בתוך משחק",
    "body": "קניות בתוך משחקים מרגישות קטנות, אבל הן מצטברות. המשחקים בנויים כך שקל להוציא עוד קצת.",
    "stepsTitle": "איך נזהרים?",
    "steps": [
      "קבעו תקרה חודשית להוצאה על משחקים.",
      "שאלו אם אתם קונים את זה באמת או מתוך פיתוי.",
      "לא משתמשים בכרטיס של אחרים בלי רשות."
    ],
    "task": "בדקו כמה הוצאתם על משחקים החודש."
  },
  {
    "topic": "ערך",
    "title": "ערך מול מחיר",
    "body": "מחיר הוא מה שמשלמים, וערך הוא מה שמקבלים. דבר זול שלא משתמשים בו יקר, ודבר יקר שמשתמשים בו הרבה יכול להיות משתלם.",
    "stepsTitle": "איך חושבים?",
    "steps": [
      "כמה פעמים אשתמש בזה?",
      "כמה זמן זה יחזיק?",
      "מה העלות לכל שימוש?"
    ],
    "task": "חשבו מה העלות לשימוש של משהו שקניתם."
  },
  {
    "topic": "לחץ חברתי",
    "title": "קנייה כי כולם קונים",
    "body": "לפעמים קונים כי כולם קונים. אבל מה שטוב לחבר שלכם לא בהכרח מתאים לכם או לתקציב שלכם.",
    "stepsTitle": "איך מתמודדים?",
    "steps": [
      "שאלו: האם אני רוצה את זה, או רק רוצה להשתלב?",
      "הציעו חלופה זולה יותר.",
      "זכרו שמותר להגיד לא."
    ],
    "task": "חשבו על קנייה אחרונה שעשיתם בגלל לחץ חברתי."
  },
  {
    "topic": "ערכים",
    "title": "על מה אתם באמת רוצים להוציא",
    "body": "כסף הוא כלי להשיג מה שחשוב לכם. כשיודעים מה חשוב, קל יותר להחליט על מה לא להוציא.",
    "stepsTitle": "איך מגלים?",
    "steps": [
      "כתבו שלושה דברים שחשובים לכם.",
      "בדקו כמה מהכסף הולך אליהם.",
      "קצצו במה שלא תואם."
    ],
    "task": "כתבו שלושה דברים שחשובים לכם ובדקו אם הכסף שלכם הולך אליהם."
  },
  {
    "topic": "סקירה",
    "title": "סיכום חודשי",
    "body": "סקירה של 10 דקות בסוף כל חודש מראה מה הצליח ומה לא. זה מה שמתקן את התקציב בהדרגה.",
    "stepsTitle": "איך עושים?",
    "steps": [
      "השוו בין התכנון להוצאה בפועל.",
      "זהו את ההפתעות הגדולות.",
      "קבעו שינוי אחד לחודש הבא."
    ],
    "task": "בסוף החודש קבעו שינוי אחד לתקציב הבא."
  },
  {
    "topic": "בגרות",
    "title": "מה משתנה כשמגיעים לגיל 18",
    "body": "בגיל 18 אנשים לרוב מקבלים עצמאות גם בכסף: חשבון בנק משלהם, עבודה, ולפעמים אחריות על חיים כלכליים.",
    "stepsTitle": "מה כדאי לעשות?",
    "steps": [
      "להבין איזה חשבונות פתוחים על שמכם.",
      "ללמוד לקרוא תלוש וחשבון בנק.",
      "להתחיל קרן חירום ראשונה."
    ],
    "task": "כתבו שלוש שאלות על כסף שהייתם רוצים לשאול מבוגר."
  }
];

/* מספר היום לפי השעון המקומי, כך שההחלפה היא בחצות שלכם ולא בחצות UTC */
function localDayNumber() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return Math.floor(local.getTime() / 86400000);
}

function renderDailyLesson() {
  const lesson = dailyLessons[localDayNumber() % dailyLessons.length];
  const card = document.getElementById("lessonCard");
  if (!card) return;

  card.innerHTML =
    `<div class="lesson-number">${String((localDayNumber() % dailyLessons.length) + 1).padStart(2, "0")}</div>
     <div>
       <span class="tag">נושא היום: ${lesson.topic}</span>
       <h2>${lesson.title}</h2>
       <p>${lesson.body}</p>
       <h3>${lesson.stepsTitle}</h3>
       <ol>${lesson.steps.map(s => `<li>${s}</li>`).join("")}</ol>
       <div class="task"><strong>משימת היום:</strong> ${lesson.task}</div>
     </div>`;
}

function initTip() {
  document.getElementById("homeTip").textContent =
    dailyTips[localDayNumber() % dailyTips.length];
}

/* דף שנשאר פתוח לילה שלם מתחלף לבד בחצות, בלי שצריך לרענן */
function scheduleMidnightRefresh() {
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 3);
  setTimeout(() => {
    initTip();
    renderDailyLesson();
    scheduleMidnightRefresh();
  }, midnight - now);
}

document.addEventListener("DOMContentLoaded", () => {
  initTip();
  initHelper();
  initArcade();
  initComments();
  renderDailyLesson();
  scheduleMidnightRefresh();
  setupFilters();
  renderVideos();
  paintSiteArt();
  wireBossControls();
  startBanner();
  initVoices();
  loadVoiceFiles();
  loadMovieVoices();
  loadMovieArt();
});

/* עצירת הדיבור כשעוזבים או ממזערים את הדף */
window.addEventListener("beforeunload", cancelSpeech);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopAnimation();
});
