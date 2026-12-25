/* ============================================================================
   מדריך מהיר למורה — היכן משנים תאריכים, כיתות, חידות וחיבור ניקוד אוטומטי?
   ============================================================================
   כל ההגדרות המרכזיות של האפליקציה נמצאות מיד כאן למטה באובייקט CONFIG:

   1. רשימת הכיתות לתחרות (`classes`):
      שנו את שמות הכיתות בבית הספר שלכם (לדוגמה: ["ה'1", "ה'2", "ו'1", ...]).

   2. תאריכי פתיחת 7 הימים ויום השיא (`peakDayDateTime` ו-`dayDates`):
      כל יום נפתח אוטומטית בחצות. לבדיקה מיידית לחצו על "מצב בדיקה למורה" בתחתית העמוד.

   3. חיבור ניקוד אוטומטי מהתלמידים אלייך כל יום (Firebase + Google Sheets/מייל):
      - לניקוד חי בזמן אמת בין כל המכשירים: הדביקו את פרטי הפרויקט שלכם מ-Firebase בתוך `firebaseConfig`.
      - לקבלת דוח ניקוד אוטומטי בטבלת Google Sheets + מייל סיכום יומי אוטומטי למורה:
        הדביקו את כתובת ה-Web App של Google Apps Script בתוך `googleSheetWebhookUrl`.
      - הוראות מלאות ופשוטות שלב־אחר־שלב (3 דקות הגדרה!) נמצאות בקובץ TEACHER_CLOUD_SETUP.md במאגר.

   4. החידות היומיות (`riddles`), מילת היום (`wordsOfTheDay`), משחק הניבים (`idiomMatchPairs`),
      לו"ז יום השיא (`peakDaySchedule`) והמשחקים החיצוניים (`externalGames`).
   ============================================================================ */

const CONFIG = {
  // --- 1. פרטי בית הספר והתעודה ---
  schoolSubtitle: "בית ספר הראל · חגיגת השפה העברית (כיתות ה'–ח')",
  certificateSchoolLine: 'שבוע השפה העברית · בית ספר הראל',
  certificateSignature: 'צוות השפה העברית · בי"ס הראל',

  // --- 2. הכיתות המשתתפות בתחרות הניקוד (13 כיתות: 2 ה', 3 ו', 4 ז', 4 ח') ---
  classes: [
    "ה'1", "ה'4",
    "ו'1", "ו'4", "ו'5",
    "ז'1", "ז'4", "ז'5", "ז'6",
    "ח'1", "ח'2", "ח'3", "ח'4",
  ],

  // --- 2ב. מספר התלמידים בכל כיתה (לצורך דירוג הוגן לפי ממוצע נקודות לתלמיד) ---
  defaultClassSize: 24,
  classSizes: {
    "ה'1": 24, "ה'4": 23,
    "ו'1": 25, "ו'4": 26, "ו'5": 30,
    "ז'1": 25, "ז'4": 23, "ז'5": 21, "ז'6": 21,
    "ח'1": 23, "ח'2": 27, "ח'3": 15, "ח'4": 22,
  },

  // --- 3. ניקוד אוטומטי, שעת פתיחה יומית וקוד כניסה למצב מורה ---
  pointsPerRiddle: 10, // נקודות בסיס לפתרון חידת הבוקר
  firstTryBonus: 2, // בונוס נוסף לפתרון בניסיון ראשון
  bonusPoints: 10, // נקודות לפתרון שאלת בונוס לבית (בימי א'–ה' בשעות 16:00–17:00, ובשישי 13:00–14:00)
  dailyOpenHour: 8, // כל יום נפתח אוטומטית בשעה 08:00 בבוקר (שעון ישראל)
  teacherPin: '2026', // קוד סודי לכניסה ל"מצב בדיקה למורה" — שנו לכל קוד שתרצו!

  // --- 4. חיבור ענן לניקוד חי בין מכשירים (Firebase Firestore — מחובר!) ---
  firebaseConfig: {
    apiKey: 'AIzaSyBlSdvGVuOVavslbj7a4xe0nfT2IoHj_ik',
    authDomain: 'hebrew-language-week.firebaseapp.com',
    projectId: 'hebrew-language-week',
    storageBucket: 'hebrew-language-week.firebasestorage.app',
    messagingSenderId: '803413993762',
    appId: '1:803413993762:web:20e929852f0258f7be5d7b',
    measurementId: 'G-9P4DYV46L0',
  },

  // --- 5. חיבור לטבלת Google Sheets + שליחת מייל יומי אוטומטי למורה (אופציונלי) ---
  // הדביקו כאן את כתובת ה-Web App מ-Google Apps Script (ראו TEACHER_CLOUD_SETUP.md):
  googleSheetWebhookUrl: '',

  // --- 6. תאריך ושעת יום השיא (ברירת מחדל ליגת ה'-ו' · שעון ישראל) ---
  peakDayDateTime: '2026-12-29T08:30:00+02:00',

  // --- 7. שתי ליגות נפרדות עם לוח זמנים מדורג (נפתחות ב-08:00 ונסגרות באותו יום; מדלגות על שבת 26.12) ---
  leagues: {
    junior: {
      id: 'junior',
      label: "כיתות ה'–ו'",
      shortLabel: "ה'–ו'",
      grades: ['ה', 'ו'],
      peakDayDateTime: '2026-12-29T08:30:00+02:00',
      dayDates: [
        '2026-12-22', // יום 1 — שלישי 22.12 (פתוח 08:00–17:00 · בונוס 16:00–17:00)
        '2026-12-23', // יום 2 — רביעי 23.12 (פתוח 08:00–17:00 · בונוס 16:00–17:00)
        '2026-12-24', // יום 3 — חמישי 24.12 (פתוח 08:00–17:00 · בונוס 16:00–17:00)
        '2026-12-25', // יום 4 — שישי 25.12 (פתוח 08:00–14:00 · בונוס 13:00–14:00)
        '2026-12-27', // יום 5 — ראשון 27.12 (פתוח 08:00–17:00 · בונוס 16:00–17:00)
        '2026-12-28', // יום 6 — שני 28.12 (פתוח 08:00–17:00 · בונוס 16:00–17:00 + משחק הניבים)
        '2026-12-29', // יום 7 — שלישי 29.12 (משימת בוקר בלבד 08:00–13:00 + מחולל התעודה!)
      ],
    },
    senior: {
      id: 'senior',
      label: "כיתות ז'–ח'",
      shortLabel: "ז'–ח'",
      grades: ['ז', 'ח'],
      peakDayDateTime: '2026-12-31T08:30:00+02:00',
      dayDates: [
        '2026-12-24', // יום 1 — חמישי 24.12 (פתוח 08:00–17:00 · בונוס 16:00–17:00)
        '2026-12-25', // יום 2 — שישי 25.12 (פתוח 08:00–14:00 · בונוס 13:00–14:00)
        '2026-12-27', // יום 3 — ראשון 27.12 (פתוח 08:00–17:00 · בונוס 16:00–17:00)
        '2026-12-28', // יום 4 — שני 28.12 (פתוח 08:00–17:00 · בונוס 16:00–17:00)
        '2026-12-29', // יום 5 — שלישי 29.12 (פתוח 08:00–17:00 · בונוס 16:00–17:00)
        '2026-12-30', // יום 6 — רביעי 30.12 (פתוח 08:00–17:00 · בונוס 16:00–17:00 + משחק הניבים)
        '2026-12-31', // יום 7 — חמישי 31.12 (משימת בוקר בלבד 08:00–13:00 + מחולל התעודה!)
      ],
    },
  },

  // שמור לתאימות לאחור (ברירת מחדל ליגת ה'-ו')
  dayDates: [
    '2026-12-22',
    '2026-12-23',
    '2026-12-24',
    '2026-12-25',
    '2026-12-27',
    '2026-12-28',
    '2026-12-29',
  ],

  // --- 8. מערך 7 החידות היומיות של בית ספר הראל (כולל איורי SVG מונפשים מובנים) ---
  riddles: [
    {
      id: 1,
      dayLabel: 'יום 1',
      icon: '🌙',
      badgeName: 'מחדש/ת מילים',
      category: 'חידת תמונה',
      shortDesc: 'איזו חלופה עברית הציעה האקדמיה ללשון העברית לפיג\'מה?',
      question: 'רבים בטוחים שהאקדמיה ללשון העברית קבעה "נַמְנֶמֶת" לפיג\'מה — אבל זו רק שמועה! מהי החלופה העברית שהאקדמיה באמת הציעה?',
      svgIllustration: `
        <svg viewBox="0 0 360 185" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="איור של דמות בפיג'מת פסים וכובע שינה עם סימני Zzz">
          <!-- רקע לילה עדין -->
          <rect x="14" y="10" width="332" height="165" rx="22" fill="#EBF5FF" />
          <circle cx="62" cy="48" r="18" fill="#F5C443" />
          <circle cx="70" cy="44" r="15" fill="#EBF5FF" />
          <circle cx="98" cy="36" r="2.6" fill="#0EA5E9" />
          <circle cx="294" cy="42" r="3" fill="#F5C443" />
          <circle cx="310" cy="70" r="2.2" fill="#38BDF8" />

          <!-- גוף הדמות בפיג'מת פסים -->
          <g transform="translate(115, 22)">
            <!-- צוואר וגוף פיג'מה -->
            <path d="M22 152 C22 108 38 92 65 92 C92 92 108 108 108 152 Z" fill="#17416C" />
            <!-- פסים של הפיג'מה -->
            <path d="M28 118 H102" stroke="#38BDF8" stroke-width="6" stroke-linecap="round" />
            <path d="M24 134 H106" stroke="#38BDF8" stroke-width="6" stroke-linecap="round" />
            <path d="M23 148 H107" stroke="#BAE6FD" stroke-width="5" stroke-linecap="round" />
            <!-- צווארון וכפתורים -->
            <path d="M47 93 L65 110 L83 93" fill="#FFFFFF" stroke="#0E2A47" stroke-width="2.5" stroke-linejoin="round" />
            <circle cx="65" cy="118" r="3.2" fill="#F5C443" />
            <circle cx="65" cy="134" r="3.2" fill="#F5C443" />
            <!-- כיס קטן -->
            <rect x="75" y="114" width="16" height="15" rx="4" fill="#0E2A47" stroke="#F5C443" stroke-width="1.8" />

            <!-- ראש ישן וחמוד -->
            <circle cx="65" cy="66" r="28" fill="#FDE4C8" stroke="#0E2A47" stroke-width="2.5" />
            <!-- לחיים ורודות -->
            <ellipse cx="47" cy="72" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.7" />
            <ellipse cx="83" cy="72" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.7" />
            <!-- עיניים עצומות בחיוך -->
            <path d="M48 64 Q54 70 60 64" stroke="#0E2A47" stroke-width="2.6" stroke-linecap="round" fill="none" />
            <path d="M70 64 Q76 70 82 64" stroke="#0E2A47" stroke-width="2.6" stroke-linecap="round" fill="none" />
            <!-- חיוך ישנוני -->
            <path d="M58 77 Q65 83 72 77" stroke="#0E2A47" stroke-width="2.4" stroke-linecap="round" fill="none" />

            <!-- כובע שינה מפוספס עם פונפון חרדל -->
            <path d="M36 53 C36 22 72 8 106 24 C90 28 84 40 94 50 Z" fill="#0E2A47" stroke="#0E2A47" stroke-width="2" />
            <path d="M44 43 Q65 30 90 36" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round" fill="none" />
            <path d="M54 31 Q72 22 93 26" stroke="#F5C443" stroke-width="3.5" stroke-linecap="round" fill="none" />
            <rect x="33" y="46" width="64" height="11" rx="5.5" fill="#FFFFFF" stroke="#0E2A47" stroke-width="2.2" />
            <circle cx="109" cy="26" r="8" fill="#F5C443" stroke="#0E2A47" stroke-width="2" />
          </g>

          <!-- סימני Zzz מרחפים באנימציה -->
          <text x="242" y="76" class="svg-zzz svg-zzz--1" fill="#0284C7" font-family="Heebo, sans-serif" font-size="22" font-weight="900">z</text>
          <text x="262" y="54" class="svg-zzz svg-zzz--2" fill="#0E2A47" font-family="Heebo, sans-serif" font-size="27" font-weight="900">Z</text>
          <text x="285" y="34" class="svg-zzz svg-zzz--3" fill="#D49A1A" font-family="Heebo, sans-serif" font-size="19" font-weight="900">z</text>
        </svg>
      `,
      emojiClue: '',
      hint: 'מדובר בצירוף של שתי מילים עבריות פשוטות ומוכרות — בגד מיוחד שלובשים לפני שהולכים לישון!',
      options: ['נַמְנֶמֶת', 'חֲלִיפַת שֵׁנָה', 'רְדוּמִית', 'שְׁנָתוֹן'],
      correctIndex: 1,
      didYouKnow:
        'הפתעה! המילה "נַמְנֶמֶת" מעולם לא אושרה באקדמיה ללשון העברית — זו רק שמועה עקשנית. במילוני האקדמיה אושרה המילה "פיג\'מה" עצמה, ולמבקשים חלופה עברית הוצע הצירוף "חֲלִיפַת שֵׁנָה"!',
    },
    {
      id: 2,
      dayLabel: 'יום 2',
      icon: '📺',
      badgeName: 'שומר/ת הסוד',
      category: 'עברית של מסכים',
      shortDesc: 'איך אומרים בעברית תקנית "ספוילר" של סדרה או סרט?',
      question: 'תמיד יהיה החבר הזה שיעשה לך ספוילר! איך אומרים בעברית תקנית "ספוילר"?',
      svgIllustration: `
        <svg viewBox="0 0 360 185" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="מסך טלוויזיה וקולנוע מואר">
          <rect x="14" y="10" width="332" height="165" rx="22" fill="#EEF6FF" />

          <!-- נצנוצים עדינים ברקע -->
          <circle cx="56" cy="52" r="4" fill="#38BDF8" opacity="0.5" />
          <circle cx="304" cy="48" r="4.5" fill="#F5C443" opacity="0.7" />
          <circle cx="312" cy="128" r="3" fill="#0EA5E9" opacity="0.45" />
          <circle cx="48" cy="130" r="3" fill="#F5C443" opacity="0.6" />

          <!-- מסך טלוויזיה / קולנוע מואר במרכז -->
          <g transform="translate(86, 26)">
            <!-- הילה מוארת מאחורי המסך -->
            <rect x="-6" y="-6" width="200" height="122" rx="22" fill="#38BDF8" opacity="0.22" class="svg-screen-glow" />
            <!-- גוף המסך -->
            <rect x="0" y="0" width="188" height="110" rx="16" fill="#0E2A47" />
            <rect x="10" y="10" width="168" height="90" rx="10" fill="#0284C7" class="svg-screen-glow" />
            <!-- סצנת סיום דרמטית על המסך + סמל ניגון -->
            <circle cx="94" cy="46" r="22" fill="rgba(14, 42, 71, 0.32)" />
            <polygon points="88,35 88,57 107,46" fill="#F5C443" />
            <!-- כוכבי דרמה עדינים בפינות המסך -->
            <polygon points="34,26 36,31 41,32 36,34 34,39 32,34 27,32 32,31" fill="#FEF08A" />
            <polygon points="154,28 156,33 161,34 156,36 154,41 152,36 147,34 152,33" fill="#FEF08A" />
            <!-- פס התקדמות לקראת סוף הפרק -->
            <rect x="24" y="80" width="140" height="7" rx="3.5" fill="rgba(255,255,255,0.3)" />
            <rect x="24" y="80" width="124" height="7" rx="3.5" fill="#F5C443" />
            <circle cx="148" cy="83.5" r="5" fill="#FFFFFF" />
            <!-- מעמד הטלוויזיה -->
            <rect x="82" y="110" width="24" height="16" fill="#17416C" />
            <rect x="58" y="124" width="72" height="9" rx="4.5" fill="#0E2A47" />
          </g>
        </svg>
      `,
      emojiClue: '',
      hint: 'בדיוק כמו המילה Spoil באנגלית (לקלקל) — איזו מילה בנויה מהשורש ק-ל-ק-ל?',
      options: ['מְגַלֶּה', 'הַרְסָן', 'קַלְקְלָן', 'פַּטְפְּטָן'],
      correctIndex: 2,
      didYouKnow:
        'האקדמיה ללשון העברית מחדשת מילים גם לעולם המסכים: במקום "פודקאסט" אומרים הֶסְכֵּת (אושר בתש"ף), ובמקום "בינג\'" אומרים צְפִיַּת רֶצֶף (אושר בתשע"ז)!',
    },
    {
      id: 3,
      dayLabel: 'יום 3',
      icon: '🖍️',
      badgeName: 'צייד/ת המילים',
      category: 'תפוס את המילה האמיתית',
      shortDesc: 'שלוש מילים הומצאו הרגע — רק אחת היא מילה תקנית אמיתית!',
      question:
        'שלוש מהמילים הבאות הומצאו הרגע, אבל אחת היא מילה תקנית אמיתית של האקדמיה ללשון. מי היא?',
      svgIllustration: '',
      emojiClue: '',
      hint: 'זו מילה מהשורש צ-ב-ע — כלי כתיבה וצביעה צבעוני שיש כמעט בכל קלמר!',
      options: ['שַׁרְבּוּטוֹן', 'מַדְגֵּשׁוֹן', 'צַבְעָנִית', 'מַצְבֵּעַ'],
      correctIndex: 3,
      didYouKnow:
        'מַצְבֵּעַ הוא השם התקני שקבעה האקדמיה לטוש (לורד) בשנת תשס"ג (2003), מהשורש צ-ב-ע ובהשראת המילה "מַכְתֵּב" מהמשנה. ולמרקר (טוש מדגיש) קבעה האקדמיה את השם מַדְגֵּשׁ!',
    },
    {
      id: 4,
      dayLabel: 'יום 4',
      icon: '😊',
      badgeName: 'פותר/ת המשוואות',
      category: 'משוואת תמונות',
      shortDesc: 'חברו שתי תמונות מימין לשמאל וגלו איזו מילה תקנית נוצרת!',
      question: 'חברו את שתי התמונות (פַּרְצוּף + סיומת הקטנה "-וֹן"): מהי המילה התקנית שקבעה האקדמיה לאמוטיקון ולאימוג\'י?',
      svgIllustration: `
        <svg viewBox="0 0 360 170" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="משוואה חזותית מימין לשמאל: פרצוף מחייך ועוד תגית הקטנה ון שווה סימן שאלה">
          <rect x="12" y="10" width="336" height="150" rx="22" fill="#F0F9FF" />

          <!-- צד ימין: פרצוף מחייך (פַּרְצוּף) -->
          <rect x="252" y="34" width="76" height="82" rx="18" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2" />
          <circle cx="290" cy="75" r="26" fill="#F5C443" stroke="#0E2A47" stroke-width="2.4" />
          <ellipse cx="276" cy="78" rx="4" ry="2.4" fill="#FB7185" opacity="0.65" />
          <ellipse cx="304" cy="78" rx="4" ry="2.4" fill="#FB7185" opacity="0.65" />
          <path d="M278 69 Q282 64 286 69" stroke="#0E2A47" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <path d="M294 69 Q298 64 302 69" stroke="#0E2A47" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <path d="M278 81 Q290 93 302 81" stroke="#0E2A47" stroke-width="2.8" stroke-linecap="round" fill="none" />
          <text x="290" y="138" text-anchor="middle" fill="#43586F" font-family="Heebo, sans-serif" font-size="13" font-weight="800">פַּרְצוּף</text>

          <!-- סימן פלוס -->
          <g stroke="#0E2A47" stroke-width="4.5" stroke-linecap="round">
            <line x1="234" y1="65" x2="234" y2="85" />
            <line x1="224" y1="75" x2="244" y2="75" />
          </g>

          <!-- אמצע: תגית הקטנה (-וֹן) -->
          <rect x="142" y="34" width="76" height="82" rx="18" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2" />
          <g class="svg-heartbeat">
            <rect x="155" y="53" width="50" height="44" rx="14" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.4" />
            <text x="180" y="83" text-anchor="middle" fill="#0E2A47" font-family="Heebo, sans-serif" font-size="24" font-weight="900">-וֹן</text>
          </g>
          <text x="180" y="138" text-anchor="middle" fill="#43586F" font-family="Heebo, sans-serif" font-size="13" font-weight="800">קָטָן</text>

          <!-- סימן שווה -->
          <g stroke="#0E2A47" stroke-width="4.5" stroke-linecap="round">
            <line x1="114" y1="69" x2="132" y2="69" />
            <line x1="114" y1="81" x2="132" y2="81" />
          </g>

          <!-- צד שמאל: סימן שאלה מעוצב -->
          <g class="svg-q-pulse">
            <rect x="30" y="34" width="76" height="82" rx="18" fill="#0E2A47" stroke="#F5C443" stroke-width="3" />
            <circle cx="68" cy="75" r="27" fill="rgba(56, 189, 248, 0.16)" stroke="#F5C443" stroke-width="1.8" stroke-dasharray="4 4" />
            <text x="68" y="88" text-anchor="middle" fill="#F5C443" font-family="Heebo, sans-serif" font-size="40" font-weight="900">?</text>
          </g>
          <text x="68" y="138" text-anchor="middle" fill="#0284C7" font-family="Heebo, sans-serif" font-size="13" font-weight="800">המילה?</text>
        </svg>
      `,
      emojiClue: '',
      hint: 'חברו את המילה "פַּרְצוּף" עם הסיומת "-וֹן" שמציינת משהו קטן — בדיוק כמו מִסְרוֹן או סִרְטוֹן!',
      options: ['פַּרְצוּפוֹן', 'חַיְכָן', 'צַחֲקָן', 'הַבָּעוֹן'],
      correctIndex: 0,
      didYouKnow:
        'האקדמיה ללשון העברית קבעה בשנת תשס"ד (2004) את המילה "פַּרְצוּפוֹן" לסימנים המביעים רגשות (אמוטיקון / אימוג\'י). ובציבור רווחת לצידה גם המילה "רִגְשׁוֹן"!',
    },
    {
      id: 5,
      dayLabel: 'יום 5',
      icon: '🎨',
      badgeName: 'כוכב/ת הרשת',
      category: 'עברית של רשת ומותגים',
      shortDesc: 'איך קבעה האקדמיה ללשון העברית לקרוא ל"לוֹגוֹ" (Logo)?',
      question: 'לכל אפליקציה, חברה ובית ספר יש סמל מזהה משלהם — איך קבעה האקדמיה ללשון העברית לקרוא ל"לוֹגוֹ" (Logo)?',
      svgIllustration: `
        <svg viewBox="0 0 360 185" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="מסך טאבלט מציג מגן סמליל מעוצב עם כוכב זהב וניצוצות אור מנצנצים">
          <rect x="14" y="10" width="332" height="165" rx="22" fill="#EBF6FF" />

          <!-- ניצוצות אור מנצנצים ב-CSS -->
          <g transform="translate(68, 52)">
            <g class="svg-sparkle">
              <polygon points="0,-13 3,-3 13,0 3,3 0,13 -3,3 -13,0 -3,-3" fill="#F5C443" />
            </g>
          </g>
          <g transform="translate(292, 48)">
            <g class="svg-sparkle svg-sparkle--delay">
              <polygon points="0,-11 2.6,-2.6 11,0 2.6,2.6 0,11 -2.6,2.6 -11,0 -2.6,-2.6" fill="#0EA5E9" />
            </g>
          </g>
          <g transform="translate(284, 136)">
            <g class="svg-sparkle">
              <polygon points="0,-9 2,-2 9,0 2,2 0,9 -2,2 -9,0 -2,-2" fill="#F5C443" />
            </g>
          </g>
          <circle cx="76" cy="134" r="4" fill="#38BDF8" opacity="0.6" />

          <!-- מסך עיצוב במרכז המציג סמליל (לוגו) -->
          <g transform="translate(96, 24)">
            <rect x="5" y="7" width="168" height="134" rx="20" fill="#0E2A47" opacity="0.14" />
            <rect x="0" y="0" width="168" height="134" rx="20" fill="#0E2A47" />
            <rect x="10" y="20" width="148" height="104" rx="12" fill="#FFFFFF" />
            <!-- נקודות חלון עיצוב למעלה -->
            <circle cx="22" cy="10" r="3" fill="#F5C443" />
            <circle cx="33" cy="10" r="3" fill="#38BDF8" />
            <circle cx="44" cy="10" r="3" fill="#BAE6FD" />

            <!-- מגן סמליל (לוגו) מעוצב במרכז המסך -->
            <g transform="translate(84, 72)">
              <g class="svg-q-pulse">
                <circle cx="0" cy="0" r="38" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2" stroke-dasharray="5 4" />
                <path d="M0 -28 L24 -18 V4 C24 18 14 27 0 33 C-14 27 -24 18 -24 4 V-18 Z" fill="#0E2A47" stroke="#F5C443" stroke-width="2.6" stroke-linejoin="round" />
                <path d="M0 -20 L17 -13 V3 C17 12 9 20 0 24 C-9 20 -17 12 -17 3 V-13 Z" fill="#0284C7" />
                <polygon points="0,-12 3.5,-3.6 12,-2.6 5.5,3 7.5,11 0,6.5 -7.5,11 -5.5,3 -12,-2.6 -3.5,-3.6" fill="#F5C443" />
              </g>
            </g>

            <!-- נקודות אחיזה של עיצוב וקטורי בפינות -->
            <rect x="34" y="28" width="7" height="7" rx="1.5" fill="#0EA5E9" />
            <rect x="127" y="28" width="7" height="7" rx="1.5" fill="#0EA5E9" />
            <rect x="34" y="109" width="7" height="7" rx="1.5" fill="#0EA5E9" />
            <rect x="127" y="109" width="7" height="7" rx="1.5" fill="#0EA5E9" />
          </g>
        </svg>
      `,
      emojiClue: '',
      hint: 'המילה נגזרה מהשורש ס-מ-ל (כמו "סֵמֶל") בצורת הקטנה מיוחדת!',
      options: ['סַמְלָן', 'סַמְלִיל', 'מוֹתְגוֹן', 'אוֹתִית'],
      correctIndex: 1,
      didYouKnow:
        'המילה "סַמְלִיל" אושרה באקדמיה ללשון העברית בשנת תשנ"ד (1994) כחלופה ל"לוֹגוֹ" — שילוב של "סֵמֶל" בצורת הקטנה, לתיאור הסמל הקטן והמזהה של מוסד, חברה או אפליקציה!',
    },
    {
      id: 6,
      dayLabel: 'יום 6',
      icon: '☁️',
      badgeName: 'בלש/ית השפה',
      category: 'בלשי השפה',
      shortDesc: 'הסתכלו היטב על האיור — איזה ביטוי עברי מוכר מסתתר בו?',
      question: 'הסתכלו היטב על האיור: איזה ביטוי עברי מוכר מסתתר בתמונה?',
      svgIllustration: `
        <svg viewBox="0 0 360 185" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="איור של דמות שהראש שלה נמצא ממש בתוך ענן לבן ורך">
          <!-- רקע שמיים רכים -->
          <rect x="14" y="10" width="332" height="165" rx="22" fill="#E0F2FE" />
          <circle cx="72" cy="48" r="3" fill="#F5C443" />
          <circle cx="294" cy="44" r="3.5" fill="#F5C443" />
          <circle cx="272" cy="116" r="2.5" fill="#0EA5E9" />
          <circle cx="90" cy="126" r="2.5" fill="#0EA5E9" />

          <!-- גוף הדמות שעומדת רגועה -->
          <g transform="translate(132, 96)">
            <!-- סוודר כחול עמוק עם פס חרדל -->
            <path d="M8 78 C8 32 24 14 48 14 C72 14 88 32 88 78 Z" fill="#0E2A47" />
            <path d="M13 44 H83" stroke="#F5C443" stroke-width="8" stroke-linecap="round" />
            <path d="M10 58 H86" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round" />
            <!-- צווארון וצוואר שנכנס ישר לתוך הענן -->
            <rect x="39" y="-8" width="18" height="26" rx="7" fill="#FDE4C8" stroke="#0E2A47" stroke-width="2.2" />
            <path d="M34 15 Q48 25 62 15" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" fill="none" />
          </g>

          <!-- ענן לבן גדול ורך שעוטף לגמרי את הראש של הדמות -->
          <g class="svg-cloud-drift">
            <!-- צל רך תחתון לענן -->
            <path d="M126 100 H238 C254 100 264 89 264 76 C264 63 254 53 240 52 C236 33 218 20 196 20 C179 20 164 29 157 42 C152 39 146 38 139 38 C122 38 109 50 109 66 C100 70 96 78 96 86 C96 95 107 100 126 100 Z" fill="#BAE6FD" transform="translate(0, 5)" />
            <!-- גוף הענן הלבן -->
            <path d="M126 98 H238 C254 98 264 87 264 74 C264 61 254 51 240 50 C236 31 218 18 196 18 C179 18 164 27 157 40 C152 37 146 36 139 36 C122 36 109 48 109 64 C100 68 96 76 96 84 C96 93 107 98 126 98 Z" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="2.2" stroke-linejoin="round" />
            <!-- קווי רכות עדינים בתוך הענן -->
            <path d="M142 54 Q152 46 164 52" stroke="#E0F2FE" stroke-width="3" stroke-linecap="round" fill="none" />
            <path d="M210 42 Q222 38 229 48" stroke="#E0F2FE" stroke-width="3" stroke-linecap="round" fill="none" />
            <!-- נצנוצי חלום קטנים סביב הענן -->
            <polygon points="104,34 106,40 112,42 106,44 104,50 102,44 96,42 102,40" fill="#F5C443" />
            <polygon points="266,28 267.5,33 272.5,34.5 267.5,36 266,41 264.5,36 259.5,34.5 264.5,33" fill="#0EA5E9" />
          </g>
        </svg>
      `,
      emojiClue: '',
      hint: 'איפה בדיוק נמצא הראש של הדמות באיור? אמרו את המשפט בקול רם!',
      options: ['רֹאשׁ בְּרֹאשׁ', 'עָנָן שֶׁל כָּבוֹד', 'הָרֹאשׁ שֶׁלּוֹ בָּעֲנָנִים', 'מְרַחֵף בֶּחָלָל'],
      correctIndex: 2,
      didYouKnow:
        'כשמישהו חולם בהקיץ או לא מרוכז אומרים ש"הראש שלו בעננים" – אבל בעברית תקנית יש מילה אחת למי שנמצא במצב הזה: מְרֻחָף או חוֹלְמָנִי.',
    },
    {
      id: 7,
      dayLabel: 'יום 7 · יום השיא',
      category: 'חידת סיום חגיגית',
      badgeName: 'אלוף/ת הגמר',
      icon: '🛹',
      closeHour: 13,
      question:
        'בפארק ובמגרש עומדים עליו וגולשים על ארבעה גלגלים: איך האקדמיה ללשון העברית קוראת ל"סקייטבורד"?',
      svgIllustration: `
        <svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="איור צבעוני של סקייטבורד גולש על מסלול עם כוכבים">
          <defs>
            <linearGradient id="d7-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#E0F2FE" />
              <stop offset="100%" stop-color="#FEF9C3" />
            </linearGradient>
            <linearGradient id="d7-deck" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#0E2A47" />
              <stop offset="50%" stop-color="#0284C7" />
              <stop offset="100%" stop-color="#0E2A47" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="344" height="154" rx="22" fill="url(#d7-bg)" stroke="#BAE6FD" stroke-width="2" />
          <!-- מסלול גלישה תחתון -->
          <path d="M44 138 Q180 132 316 138" stroke="#94A3B8" stroke-width="3" stroke-dasharray="8 7" stroke-linecap="round" fill="none" />
          <ellipse cx="180" cy="136" rx="82" ry="7" fill="#0E2A47" opacity="0.12" />

          <!-- סקייטבורד מונפש -->
          <g class="svg-skate-glide">
            <!-- קווי מהירות מאחורי הלוח -->
            <line x1="274" y1="74" x2="312" y2="74" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round" />
            <line x1="282" y1="88" x2="306" y2="88" stroke="#F5C443" stroke-width="3" stroke-linecap="round" />

            <!-- צירי הגלגלים (טראקס) -->
            <rect x="115" y="99" width="18" height="14" rx="4" fill="#64748B" stroke="#0E2A47" stroke-width="2" />
            <rect x="227" y="99" width="18" height="14" rx="4" fill="#64748B" stroke="#0E2A47" stroke-width="2" />

            <!-- לוח הסקייטבורד -->
            <path d="M84 82 Q100 98 122 98 H238 Q260 98 276 82 Q279 75 271 73 Q255 86 238 86 H122 Q105 86 89 73 Q81 75 84 82 Z" fill="url(#d7-deck)" stroke="#0E2A47" stroke-width="2.5" stroke-linejoin="round" />
            <!-- פס זהב מרכזי על הלוח -->
            <path d="M124 91 H236" stroke="#F5C443" stroke-width="4.5" stroke-linecap="round" />

            <!-- גלגל שמאלי -->
            <circle cx="124" cy="117" r="14" fill="#F5C443" stroke="#0E2A47" stroke-width="2.8" />
            <circle cx="124" cy="117" r="5" fill="#FFFFFF" stroke="#0E2A47" stroke-width="2" />

            <!-- גלגל ימני -->
            <circle cx="236" cy="117" r="14" fill="#F5C443" stroke="#0E2A47" stroke-width="2.8" />
            <circle cx="236" cy="117" r="5" fill="#FFFFFF" stroke="#0E2A47" stroke-width="2" />
          </g>

          <!-- כוכבי ניצחון מעל -->
          <polygon points="72,38 75,46 83,48 75,50 72,58 69,50 61,48 69,46" fill="#F5C443" />
          <polygon points="292,34 294.5,41 301.5,43 294.5,45 292,52 289.5,45 282.5,43 289.5,41" fill="#0EA5E9" />
          <circle cx="180" cy="40" r="5" fill="#22C55E" opacity="0.8" />
        </svg>
      `,
      emojiClue: '',
      hint: 'שימו לב לשתי מילים עבריות שמתחבאות יחד בתוך המילה התקנית: גַּלְגַּל + גָּלַשׁ!',
      options: ['גַּלְשׁוֹנִית', 'לוּחַ־גַּלְגַּל', 'גַּלְגֶּשֶׁת', 'מַחְלִיקוֹן'],
      correctIndex: 2,
      didYouKnow:
        'המילה "גַּלְגֶּשֶׁת" אושרה באקדמיה ללשון העברית בשנת תשס"ג (2003) כחלופה לסקייטבורד — שילוב מבריק המרמז גם על "גַּלְגַּל" וגם על הפועל "גָּלַשׁ" (וברבים: גַּלְגָּשׁוֹת)!',
    },
  ],

  // --- 8ב. קטעי מידע יומיים ("דקה של עברית") לכל אחד מ-7 הימים ---
  dailyStories: {
    1: {
      title: 'נס היסטורי: איך העברית קמה לתחייה?',
      paragraphs: [
        'במשך כמעט 2,000 שנה העברית כמעט לא נשמעה ברחובות — אנשים קראו בה בתפילה ובספרים, אך בבית דיברו שפות אחרות. לפני כ-140 שנה החליט אליעזר בן-יהודה לשנות את ההיסטוריה ולהפוך את העברית שוב לשפת יומיום חיה.',
        'כדי להוכיח שזה אפשרי, הוא ואשתו דבורה גידלו את בנם איתמר בן-אב"י כילד הראשון בעת החדשה ששמע ודיבר אך ורק עברית. כשחסרו מילים לחיי היומיום — כמו גלידה, בובה, מטרייה או עיתון — בן-יהודה פשוט חידש אותן!',
      ],
      highlight:
        'העברית היא השפה היחידה בעולם שהפסיקה להיות מדוברת ביומיום במשך מאות שנים — וחזרה בהצלחה להיות שפת אם של מיליוני אנשים.',
      discussion:
        'אילו מילים חדשות מהחיים שלכם הייתם חייבים להמציא מיד, אילו הייתם גדלים בבית שבו עדיין אין מילים עבריות לעולם המודרני?',
    },
    2: {
      title: 'מילים עבריות שכבשו את האנגלית ואת העולם!',
      paragraphs: [
        'לפעמים נדמה לנו שרק העברית שואלת מילים מאנגלית — אבל האמת מפתיעה הרבה יותר: עשרות מילים עבריות עתיקות עשו את הדרך ההפוכה ונטמעו עמוק בשפות העולם.',
        'כך, למשל, המילה האנגלית Camel נולדה מהמילה העברית גָּמָל, המילה Cinnamon הגיעה מקִנָּמוֹן, המילה Sabbath מקורה בשַׁבָּת, ואפילו המילים Amen (אָמֵן) ו-Jubilee (יוֹבֵל) עברו מהתנ"ך היישר לשפה הבינלאומית.',
      ],
      highlight:
        'גם המילה האנגלית Alphabet (אלפבית) מגיעה משתי האותיות הראשונות של השפות השמיות העתיקות — אלף ובית!',
      discussion:
        'מכירים עוד מילה באנגלית או בשפה אחרת שנשמעת דומה מאוד למילה בעברית? נסו לגלות יחד מאיזו שפה היא התחילה.',
    },
    3: {
      title: 'מאחורי הקלעים של האקדמיה ללשון העברית',
      paragraphs: [
        'איך נולדת מילה תקנית חדשה בישראל? ועדות של חוקרי לשון, סופרים ומומחים בודקות מה חסר בשיח היומיומי, ובונות מילים חדשות לפי שורשים ומשקלים — או בחיבור חכם של שתי מילים יחד (הלחם בסיסים), כמו "כדור" + "רגל" = כַּדּוּרֶגֶל או "רכב" + "כבל" = רַכֶּבֶל.',
        'לא כל מילה שממציאים תופסת: מילים כמו "מחשב", "קלטת" ו"מסרון" הפכו לחלק טבעי מחיינו, בעוד שהכינוי "שח-רחוק" לטלפון ששימש בבית בן-יהודה לא התקבל בוועד הלשון ונשאר בספרי ההיסטוריה — ובסוף הציבור הוא שמכריע.',
      ],
      highlight:
        'כל תלמיד ותלמידה בישראל יכולים לשלוח הצעה למילה עברית חדשה באתר האקדמיה ללשון — וחלק מהחידושים המפורסמים ביותר הגיעו דווקא מילדים ונוער!',
      discussion:
        'איזו מילה לועזית שאתם משתמשים בה בכל יום הייתם שמחים להחליף במילה עברית קליטה וחדשה?',
    },
    4: {
      title: 'הלגו הגאוני של השפה העברית: קסם השורשים',
      paragraphs: [
        'העברית נחשבת לאחת השפות החכמות והחסכוניות בעולם בזכות שיטת השורשים שלה. במקום לשנן מילים שונות לגמרי לכל רעיון, לוקחים שלוש אותיות שורש ומלבישים אותן בתבניות שונות — ממש כמו קוביות לגו.',
        'קחו לדוגמה את השורש כ-ת-ב: ממנו נוצרות המילים כָּתַב, מִכְתָּב, כְּתֹבֶת, כַּתָּבָה, כְּתִיבָה, הִתְכַּתְּבוּת ומַכְתֵּבָה. גם אם פוגשים מילה עברית בפעם הראשונה בחיים, אפשר לזהות את השורש שלה ולנחש מיד למה היא קשורה!',
      ],
      highlight:
        'משורש עברי אחד בן שלוש אותיות בלבד אפשר לבנות לעיתים יותר מ-30 מילים שונות בעלות קשר משפחתי ברור.',
      discussion:
        'נסו תחרות בזק בכיתה: כמה מילים אמיתיות תצליחו למצוא בתוך 30 שניות מהשורש ס-פ-ר או ל-מ-ד?',
    },
    5: {
      title: 'מילים מהתנ"ך שקיבלו חיים חדשים בעידן הטכנולוגי',
      paragraphs: [
        'כשאנחנו משתמשים היום במילים מעולם המדע והטכנולוגיה, קשה להאמין שרבות מהן נכתבו כבר לפני אלפי שנים. מחדשי השפה העברית פתחו את התנ"ך, מצאו מילים נדירות ומדויקות והעניקו להן משמעות מודרנית.',
        'המילה "חַשְׁמַל", למשל, מופיעה כבר בספר יחזקאל לתיאור אור זוהר ומסתורי; המילה "תּוֹתָח" מופיעה בספר איוב; והמילה "מְכוֹנִית" נגזרה מהמילה המקראית "מְכוֹנָה" ששימשה לתיאור עגלה מיוחדת על גלגלים.',
      ],
      highlight:
        'בזכות החיבור הזה, תלמיד בכיתה ה\' בבית ספר הראל מסוגל לקרוא היום מגילות עתיקות בנות יותר מ-2,000 שנה ולהבין חלק גדול מהמילים בהן!',
      discussion:
        'איזו מילה מודרנית מהטלפון או מהמחשב מפתיע אתכם לדעת שמתבססת על מילה עברית עתיקה?',
    },
    6: {
      title: 'הסיפורים המפתיעים מאחורי הביטויים שלנו',
      paragraphs: [
        'העברית מלאה בביטויים ציוריים שאנחנו אומרים כמעט בלי לחשוב על מקורם. כשאומרים "על קצה המזלג" מתכוונים לטעימה קצרצרה בלבד — ממש כמו כמות זעירה שנאחזת בקצה המזלג.',
        'והביטוי "יצא המרצע מן השק"? מַרְצֵעַ הוא כלי חד של סנדלרים; אם מנסים להחביא אותו בתוך שק בד, החוד הדק מנקב את השק ויוצא החוצה — ולכן משתמשים בביטוי כשסוד מתגלה לפתע.',
      ],
      highlight:
        'והפתעה קטנה: למרות הביטוי המפורסם "טמן את ראשו בחול", יענים בטבע כלל לא טומנות את הראש בחול — הן רק מתכופפות להפוך את הביצים שלהן בקן!',
      discussion:
        'איזה ביטוי עברי אהוב עליכם במיוחד, ואיך הייתם מציירים אותו כחידת איור לחברים?',
    },
    7: {
      title: 'עברית בתנועה — איך ממציאים שמות לכלי גלישה וגלגלים?',
      paragraphs: [
        'הגענו ליום השביעי והחגיגי של שבוע השפה העברית בבית ספר הראל! לאורך כל השבוע גילינו שהעברית היא שפה חיה, יצירתית ומתחדשת — שמתאימה את עצמה לכל המצאה חדשה, גם על גלגלים.',
        'אליעזר בן-יהודה חידש את המילה "אוֹפַנַּיִם" (שני אופנים = שני גלגלים), ובהמשך חידשה האקדמיה ללשון גם את "קַטְנוֹעַ" (קטן + מנוע), את "גַּלְגִּלִּיוֹת לַהַב" לרולרבליידס ואת המילה המיוחדת של חידת היום!',
      ],
      highlight:
        'כל הכבוד על שבוע שלם של סקרנות, משחק ושפה עברית עשירה — בסיום החידה מחכה לכם למטה מחולל תעודת אלוף/ת העברית האישית שלכם! 🎓',
      discussion:
        'איזו מילה עברית חדשה שלמדתם במהלך השבוע הכי הפתיעה אתכם — והייתם רוצים לאמץ בדיבור היומיומי?',
    },
  },

  // --- 8ג. 6 שאלות "בונוס לבית 🏠" (10 נק' כל אחת · בימי א'–ה' בשעות 16:00–17:00, ובשישי 13:00–14:00) ---
  bonusRiddles: {
    1: {
      id: 1,
      startHour: 16,
      endHour: 17,
      category: 'משחקי חצר ובית',
      question: 'איך האקדמיה ללשון העברית קוראת לחבל קפיצה?',
      svgIllustration: `
        <svg viewBox="0 0 360 185" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="איור מונפש של חבל קפיצה צבעוני מתנופף באוויר עם ידיות אחיזה">
          <rect x="14" y="10" width="332" height="165" rx="22" fill="#EBF6FF" />
          <circle cx="58" cy="46" r="4" fill="#F5C443" class="svg-sparkle" />
          <circle cx="304" cy="44" r="4.5" fill="#38BDF8" class="svg-sparkle svg-sparkle--delay" />
          <circle cx="290" cy="144" r="3.5" fill="#F5C443" />

          <!-- קשת החבל המתנופפת באנימציה עדינה -->
          <g class="svg-rope-swing">
            <path d="M98 70 C118 164 242 164 262 70" stroke="#0EA5E9" stroke-width="9" stroke-linecap="round" fill="none" />
            <path d="M104 78 C126 156 234 156 256 78" stroke="#F5C443" stroke-width="4" stroke-dasharray="14 12" stroke-linecap="round" fill="none" />
          </g>

          <!-- ידית שמאל -->
          <g transform="translate(80, 42) rotate(-24 14 26)">
            <rect x="4" y="0" width="20" height="46" rx="9" fill="#0E2A47" stroke="#FFFFFF" stroke-width="2" />
            <rect x="7" y="10" width="14" height="6" rx="3" fill="#F5C443" />
            <rect x="7" y="21" width="14" height="6" rx="3" fill="#38BDF8" />
            <circle cx="14" cy="48" r="5" fill="#F5C443" stroke="#0E2A47" stroke-width="2" />
          </g>

          <!-- ידית ימין -->
          <g transform="translate(252, 42) rotate(24 14 26)">
            <rect x="4" y="0" width="20" height="46" rx="9" fill="#0E2A47" stroke="#FFFFFF" stroke-width="2" />
            <rect x="7" y="10" width="14" height="6" rx="3" fill="#F5C443" />
            <rect x="7" y="21" width="14" height="6" rx="3" fill="#38BDF8" />
            <circle cx="14" cy="48" r="5" fill="#F5C443" stroke="#0E2A47" stroke-width="2" />
          </g>

          <!-- קווי תנועה עדינים במרכז -->
          <path d="M156 58 Q180 46 204 58" stroke="#38BDF8" stroke-width="3" stroke-linecap="round" opacity="0.55" />
          <path d="M168 44 Q180 37 192 44" stroke="#F5C443" stroke-width="3" stroke-linecap="round" opacity="0.7" />
        </svg>
      `,
      options: ['קַפְצִית', 'דִּלְגִּית', 'חַבְלוֹן', 'נַתָּרִית'],
      correctIndex: 1,
      didYouKnow:
        'המילה "דִּלְגִּית" נוצרה מהשורש ד-ל-ג (לדלג) במשקל שמיועד למכשירים קטנים – בדיוק כמו כַּפִּית, שַׂקִּית וזְכוּכִית מגדלת!',
    },
    2: {
      id: 2,
      startHour: 16,
      endHour: 17,
      category: "עברית של גאדג'טים",
      question: "קניתם אביזר טכנולוגי חכם לבית – איך אומרים בעברית תקנית 'גאדג'ט' (Gadget)?",
      svgIllustration: `
        <svg viewBox="0 0 360 185" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="מכשיר טכנולוגי חכם עתידני עם אייקונים זעירים וניצוצות אור מנצנצים">
          <rect x="14" y="10" width="332" height="165" rx="22" fill="#EEF6FF" />

          <!-- ניצוצות אור מנצנצים ב-CSS -->
          <g transform="translate(76, 48)">
            <g class="svg-sparkle">
              <polygon points="0,-13 3,-3 13,0 3,3 0,13 -3,3 -13,0 -3,-3" fill="#F5C443" />
            </g>
          </g>
          <g transform="translate(284, 50)">
            <g class="svg-sparkle svg-sparkle--delay">
              <polygon points="0,-11 2.6,-2.6 11,0 2.6,2.6 0,11 -2.6,2.6 -11,0 -2.6,-2.6" fill="#0EA5E9" />
            </g>
          </g>
          <g transform="translate(278, 134)">
            <g class="svg-sparkle">
              <polygon points="0,-9 2,-2 9,0 2,2 0,9 -2,2 -9,0 -2,-2" fill="#F5C443" />
            </g>
          </g>

          <!-- כנפי אולר דיגיטלי חכם משני הצדדים -->
          <g transform="translate(114, 28)">
            <!-- זרוע שמאלית עם גלגל שיניים -->
            <path d="M12 52 L-30 34 C-38 30 -44 38 -38 46 L4 74 Z" fill="#17416C" stroke="#0E2A47" stroke-width="2" />
            <circle cx="-24" cy="46" r="7" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2" />
            <!-- זרוע ימנית עם סמל ברק -->
            <path d="M120 52 L162 34 C170 30 176 38 170 46 L128 74 Z" fill="#17416C" stroke="#0E2A47" stroke-width="2" />
            <polygon points="154,39 147,49 153,49 150,57 159,46 153,46" fill="#F5C443" />

            <!-- גוף הגאדג'ט המרכזי -->
            <rect x="6" y="4" width="120" height="122" rx="26" fill="#0E2A47" />
            <rect x="16" y="16" width="100" height="74" rx="14" fill="#0284C7" class="svg-screen-glow" />

            <!-- אייקונים זעירים על המסך החכם -->
            <path d="M48 48 Q66 34 84 48" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" fill="none" />
            <path d="M55 57 Q66 48 77 57" stroke="#BAE6FD" stroke-width="3" stroke-linecap="round" fill="none" />
            <circle cx="66" cy="66" r="4.5" fill="#F5C443" />
            <rect x="26" y="24" width="20" height="6" rx="3" fill="rgba(255,255,255,0.45)" />
            <circle cx="102" cy="27" r="4" fill="#F5C443" />

            <!-- כפתורי שליטה בתחתית -->
            <circle cx="42" cy="108" r="7" fill="#38BDF8" />
            <rect x="57" y="102" width="38" height="12" rx="6" fill="#F5C443" />
          </g>
        </svg>
      `,
      options: ['שִׁמּוּשׁוֹן', 'פְּטַנְטוֹן', 'חֲפִיץ', 'מַכְשִׁירוֹן'],
      correctIndex: 2,
      didYouKnow:
        'האקדמיה ללשון העברית קבעה בשנת תשס"ו (2006) את המילה "חֲפִיץ" לגאדג\'ט — משחק מילים מבריק על "חֵפֶץ" ו"חָפֵץ" (רוצה): חפץ קטן ומתוחכם שכולם חפצים בו!',
    },
    3: {
      id: 3,
      startHour: 16,
      endHour: 17,
      category: 'תפוס את המילה האמיתית',
      question:
        'פיזרתם על השולחן בבית מאות חלקים קטנים כדי להרכיב תמונה שלמה (פאזל). אחת המילים הבאות היא החלופה הרשמית של האקדמיה ללשון לפאזל – מי היא?',
      svgIllustration: '',
      options: ['חַלְקוֹן', 'רַכֶּבֶת־תְּמוּנָה', 'חִבּוּרוֹן', 'תַּצְרֵף'],
      correctIndex: 3,
      didYouKnow:
        'המילה "תַּצְרֵף" אושרה באקדמיה ללשון העברית בשנת תשס"ו (2006) מהשורש צ-ר-ף (לצרף חלקים יחד), בדיוק באותו משקל של המילה תַּשְׁבֵּץ!',
    },
    4: {
      id: 4,
      startHour: 13,
      endHour: 14,
      category: 'משוואת תמונות',
      question: 'חברו את שתי התמונות (שֵׁן + הַב, שמו העתיק של הפיל): איזו מילה עברית נוצרת?',
      svgIllustration: `
        <svg viewBox="0 0 360 170" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="משוואה חזותית מימין לשמאל: שן לבנה ועוד פיל אפור חמוד שווה סימן שאלה">
          <rect x="12" y="10" width="336" height="150" rx="22" fill="#F0F9FF" />

          <!-- צד ימין: שן לבנה מבריקה (שֵׁן) -->
          <rect x="252" y="34" width="76" height="82" rx="18" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2" />
          <path d="M277 54 C272 54 268 60 269 70 C270 81 274 96 280 96 C284 96 287 86 290 86 C293 86 296 96 300 96 C306 96 310 81 311 70 C312 60 308 54 303 54 C298 54 294 58 290 58 C286 58 282 54 277 54 Z" fill="#F8FAFC" stroke="#0E2A47" stroke-width="2.4" stroke-linejoin="round" />
          <path d="M276 62 Q278 58 283 60" stroke="#38BDF8" stroke-width="2.4" stroke-linecap="round" />
          <text x="290" y="138" text-anchor="middle" fill="#43586F" font-family="Heebo, sans-serif" font-size="13" font-weight="800">שֵׁן</text>

          <!-- סימן פלוס -->
          <g stroke="#0E2A47" stroke-width="4.5" stroke-linecap="round">
            <line x1="234" y1="65" x2="234" y2="85" />
            <line x1="224" y1="75" x2="244" y2="75" />
          </g>

          <!-- אמצע: פיל אפור חמוד (הַב = פיל) -->
          <rect x="142" y="34" width="76" height="82" rx="18" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2" />
          <!-- אוזניים גדולות -->
          <ellipse cx="159" cy="70" rx="12" ry="16" fill="#94A3B8" stroke="#0E2A47" stroke-width="2" />
          <ellipse cx="201" cy="70" rx="12" ry="16" fill="#94A3B8" stroke="#0E2A47" stroke-width="2" />
          <ellipse cx="160" cy="72" rx="6" ry="9" fill="#CBD5E1" />
          <ellipse cx="200" cy="72" rx="6" ry="9" fill="#CBD5E1" />
          <!-- ראש פיל וחדק חמוד -->
          <circle cx="180" cy="70" r="18" fill="#94A3B8" stroke="#0E2A47" stroke-width="2.2" />
          <circle cx="173" cy="67" r="2.5" fill="#0E2A47" />
          <circle cx="187" cy="67" r="2.5" fill="#0E2A47" />
          <path d="M180 76 C180 86 183 94 191 93 C194 92 194 88 191 88" stroke="#0E2A47" stroke-width="5.5" stroke-linecap="round" fill="none" />
          <path d="M180 76 C180 86 183 94 191 93 C194 92 194 88 191 88" stroke="#94A3B8" stroke-width="3" stroke-linecap="round" fill="none" />
          <!-- חטים לבנים זעירים -->
          <path d="M170 79 Q166 84 169 87" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
          <path d="M190 79 Q194 84 191 87" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
          <text x="180" y="138" text-anchor="middle" fill="#43586F" font-family="Heebo, sans-serif" font-size="13" font-weight="800">הַב (פיל)</text>

          <!-- סימן שווה -->
          <g stroke="#0E2A47" stroke-width="4.5" stroke-linecap="round">
            <line x1="114" y1="69" x2="132" y2="69" />
            <line x1="114" y1="81" x2="132" y2="81" />
          </g>

          <!-- צד שמאל: סימן שאלה מעוצב -->
          <g class="svg-q-pulse">
            <rect x="30" y="34" width="76" height="82" rx="18" fill="#0E2A47" stroke="#F5C443" stroke-width="3" />
            <circle cx="68" cy="75" r="27" fill="rgba(56, 189, 248, 0.16)" stroke="#F5C443" stroke-width="1.8" stroke-dasharray="4 4" />
            <text x="68" y="88" text-anchor="middle" fill="#F5C443" font-family="Heebo, sans-serif" font-size="40" font-weight="900">?</text>
          </g>
          <text x="68" y="138" text-anchor="middle" fill="#0284C7" font-family="Heebo, sans-serif" font-size="13" font-weight="800">המילה?</text>
        </svg>
      `,
      options: ['פִּילוֹן', 'שֶׁנְהַב', 'חֶטְפִּיל', 'שִׁנִּית'],
      correctIndex: 1,
      didYouKnow:
        'המילה "שֶׁנְהַב" מופיעה כבר בתנ"ך! היא נוצרה מחיבור של המילה "שֵׁן" והמילה העתיקה "הַב" שפירושה פיל (מכיוון שבעבר ייצרו חפצי יוקרה מחטי הפיל).',
    },
    5: {
      id: 5,
      startHour: 16,
      endHour: 17,
      category: 'אנימציה מול המראה',
      question: "בבוקר מול המראה מורחים אותו כדי לעצב קוצים: איך אומרים בעברית תקנית 'ג'ל לשיער'?",
      svgIllustration: `
        <svg viewBox="0 0 360 185" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="דמות מצוירת מול מראה שהשיער שלה קופץ למעלה לצורת קוצים באנימציית CSS">
          <rect x="14" y="10" width="332" height="165" rx="22" fill="#EBF6FF" />

          <!-- מסגרת מראה מעוצבת במרכז -->
          <rect x="112" y="20" width="136" height="138" rx="26" fill="#0E2A47" />
          <rect x="120" y="28" width="120" height="122" rx="19" fill="#E0F2FE" />
          <!-- הברקות על זכוכית המראה -->
          <path d="M132 46 L154 34" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.7" />
          <path d="M132 60 L146 52" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.55" />

          <!-- דמות מחייכת משתקפת בתוך המראה -->
          <path d="M144 150 C146 122 160 114 180 114 C200 114 214 122 216 150 Z" fill="#0284C7" />
          <circle cx="180" cy="92" r="24" fill="#FDE4C8" stroke="#0E2A47" stroke-width="2.4" />
          <!-- עיניים וחיוך גאה -->
          <circle cx="171" cy="90" r="3" fill="#0E2A47" />
          <circle cx="189" cy="90" r="3" fill="#0E2A47" />
          <path d="M171 101 Q180 109 189 101" stroke="#0E2A47" stroke-width="2.5" stroke-linecap="round" fill="none" />

          <!-- קוצי שיער קופצים למעלה באנימציית CSS -->
          <g class="svg-hair-pop">
            <path d="M156 80 L152 58 L167 70 L172 44 L182 68 L192 46 L196 70 L209 58 L204 80 C196 72 164 72 156 80 Z" fill="#0E2A47" stroke="#0E2A47" stroke-width="1.5" stroke-linejoin="round" />
            <polygon points="180,32 182,37 187,38 182,40 180,45 178,40 173,38 178,37" fill="#F5C443" />
          </g>

          <!-- מדף קטן וצנצנת ג'ל לשיער בצד -->
          <rect x="92" y="156" width="176" height="8" rx="4" fill="#17416C" />
          <g transform="translate(268, 126)">
            <rect x="0" y="6" width="32" height="24" rx="6" fill="#0EA5E9" stroke="#0E2A47" stroke-width="2" />
            <rect x="3" y="0" width="26" height="8" rx="3" fill="#F5C443" stroke="#0E2A47" stroke-width="2" />
            <circle cx="16" cy="18" r="4" fill="#FFFFFF" opacity="0.8" />
          </g>
        </svg>
      `,
      options: ['מִשְׁחַת עִצּוּב', 'דֶּבֶק שֵׂעָר', 'תַּקְרִישׁ', 'מַקְשִׁיחַ'],
      correctIndex: 2,
      didYouKnow:
        'המילה "תַּקְרִישׁ" אושרה באקדמיה ללשון העברית בשנת תשס"ז (2007) מהשורש ק-ר-ש – נוזל שנקרש והופך לחומר גמיש ויציב, בדיוק כמו ג\'ל לעיצוב שיער!',
    },
    6: {
      id: 6,
      startHour: 16,
      endHour: 17,
      category: 'בלשי השפה',
      question: 'הסתכלו על האיור: איזה ביטוי עברי מתאר מישהו שמצליח בגדול והכול הולך לו?',
      svgIllustration: `
        <svg viewBox="0 0 360 185" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="דמות שמחה גולשת על גלשן בראש גל כחול גדול עם כוכבי הצלחה מסביב">
          <rect x="14" y="10" width="332" height="165" rx="22" fill="#E0F2FE" />

          <!-- כוכבי הצלחה מנצנצים -->
          <g transform="translate(76, 48)">
            <g class="svg-sparkle">
              <polygon points="0,-12 3,-3 12,0 3,3 0,12 -3,3 -12,0 -3,-3" fill="#F5C443" />
            </g>
          </g>
          <g transform="translate(284, 44)">
            <g class="svg-sparkle svg-sparkle--delay">
              <polygon points="0,-14 3.5,-3.5 14,0 3.5,3.5 0,14 -3.5,3.5 -14,0 -3.5,-3.5" fill="#F5C443" />
            </g>
          </g>
          <circle cx="122" cy="36" r="3.5" fill="#0EA5E9" />
          <circle cx="242" cy="54" r="3" fill="#0284C7" />

          <!-- גל כחול גדול ומסולסל -->
          <path d="M24 164 C56 122 104 88 176 92 C236 96 274 72 292 98 C306 118 294 146 336 164 Z" fill="#0284C7" />
          <path d="M24 164 C78 134 144 120 218 126 C268 130 302 142 336 164 Z" fill="#0E2A47" opacity="0.22" />
          <!-- קצף לבן על ראש הגל -->
          <path d="M90 116 Q134 88 188 94 Q234 99 266 86" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" fill="none" />
          <circle cx="276" cy="84" r="4" fill="#FFFFFF" />
          <circle cx="288" cy="92" r="3" fill="#FFFFFF" />

          <!-- דמות שמחה גולשת על גלשן בראש הגל -->
          <g transform="translate(132, 26)">
            <g class="svg-surf-bob">
              <!-- גלשן חרדל -->
              <ellipse cx="48" cy="66" rx="44" ry="9" transform="rotate(-10 48 66)" fill="#F5C443" stroke="#0E2A47" stroke-width="2.4" />
              <line x1="16" y1="71" x2="80" y2="60" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" />
              <!-- רגליים וגוף הגולש -->
              <path d="M38 64 L44 45 L56 45 L62 61" stroke="#0E2A47" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
              <rect x="40" y="28" width="20" height="20" rx="7" fill="#0E2A47" />
              <!-- ידיים פתוחות לשיווי משקל ושמחה -->
              <path d="M40 34 L22 25" stroke="#FDE4C8" stroke-width="5" stroke-linecap="round" />
              <path d="M60 34 L78 23" stroke="#FDE4C8" stroke-width="5" stroke-linecap="round" />
              <!-- ראש שמח -->
              <circle cx="50" cy="17" r="12" fill="#FDE4C8" stroke="#0E2A47" stroke-width="2.2" />
              <path d="M40 12 Q50 3 61 12" fill="#0E2A47" />
              <circle cx="46" cy="17" r="1.6" fill="#0E2A47" />
              <circle cx="54" cy="17" r="1.6" fill="#0E2A47" />
              <path d="M46 22 Q50 26 54 22" stroke="#0E2A47" stroke-width="1.8" stroke-linecap="round" fill="none" />
            </g>
          </g>
        </svg>
      `,
      options: ['לִהְיוֹת עַל הַגַּל', 'לִקְפֹּץ לַמַּיִם', 'לִשְׂחוֹת נֶגֶד הַזֶּרֶם', 'גַּל שֶׁל שְׁמוּעוֹת'],
      correctIndex: 0,
      didYouKnow:
        'הביטוי "עַל הַגַּל" הגיע לעברית מעולם גלישת הגלים – כשגולש מצליח לתפוס גל טוב, הוא נישא קדימה במהירות ובקלות מעל כולם!',
    },
  },

  // --- 9. כרטיסיות "מילת היום" המתהפכות (חידושי האקדמיה ללשון העברית) ---
  wordsOfTheDay: [
    {
      word: 'סֻלָּמִית',
      meaning: 'הסימן # (האשטאג / סימן מספר)',
      example:
        'מהמילה "סֻלָּם" בסיומת הקטנה "-ִית" — על שם צורת הסימן שמזכירה סולם קטן. לדוגמה: "הוספנו סֻלָּמִית לכותרת המצגת של הכיתה!"',
    },
    {
      word: 'יִשּׂוּמוֹן',
      meaning: 'אפליקציה (App)',
      example: 'מילה עברית חמודה ליישום קטן בטלפון. לדוגמה: "פתחנו את היישומון של שבוע השפה העברית!"',
    },
    {
      word: 'כְּרוּכִית',
      meaning: 'הסמל @ (שטרודל)',
      example: 'בדיוק כמו עוגת שטרודל מגולגלת! גם הסימן במייל נקרא בעברית תקנית "כְּרוּכִית".',
    },
    {
      word: 'מִרְשֶׁתֶת',
      meaning: 'אינטרנט',
      example: 'מהמילה "רֶשֶׁת" — רשת הרשתות הגדולה שמחברת מחשבים בכל העולם.',
    },
    {
      word: 'מִסְרוֹן',
      meaning: 'הודעת טקסט (SMS)',
      example: 'מהמילה "מֶסֶר" בתוספת הסיומת "-וֹן" להקטנה — מסר קצר ומהיר.',
    },
    {
      word: 'תַּקְרִיב',
      meaning: 'צילום מקרוב (קלוז-אפ / Close-up)',
      example: 'מהשורש ק-ר-ב — צילום מקרוב המבליט פרטים קטנים. לדוגמה: "צילמתי תַּקְרִיב של הפרח בחצר!"',
    },
  ],

  // --- 10. זוגות למיני-משחק המובנה של יום השיא ("שידוך ניבים!") ---
  idiomMatchPairs: [
    { id: 1, idiom: 'ראש קטן', meaning: 'להתחמק מאחריות ולעשות רק את המינימום' },
    { id: 2, idiom: 'לשבור את הקרח', meaning: 'להפיג מבוכה וליצור אווירה נעימה' },
    { id: 3, idiom: 'עשרת מונים', meaning: 'הרבה יותר, פי כמה וכמה' },
    { id: 4, idiom: 'על קצה המזלג', meaning: 'בקצרה, רק טעימה מהנושא' },
    { id: 5, idiom: 'יוצא מן הכלל', meaning: 'מיוחד ונפלא במיוחד' },
    { id: 6, idiom: 'טמן את ראשו בחול', meaning: 'התעלם מבעיה במקום להתמודד איתה' },
  ],

  // --- 11. לו"ז פעילויות יום השיא (יום ז') ---
  peakDaySchedule: [
    {
      time: '08:15',
      title: 'פתיחה חגיגית והתכנסות שכבתית',
      description: 'דברי פתיחה, סרטון קצר על מחייה השפה העברית והכרזה על הכיתה המובילה בתחרות.',
      location: 'אולם הספורט / רחבת בית הספר',
    },
    {
      time: '09:00',
      title: 'סדנת "ממציאים מילה חדשה"',
      description: 'עבודה בקבוצות: בוחרים תופעה יומיומית שאין לה מילה בעברית וממציאים לה שם מקורי לפי שורש ומשקל.',
      location: 'כיתות האם',
    },
    {
      time: '10:15',
      title: 'הפסקה פעילה ותחנות שפה בחצר',
      description: 'תשבץ ענק, דומינו ניבים, חידות אימוג\'ים ועמדת צילום עם משפטי השראה בעברית.',
      location: 'חצר בית הספר',
    },
    {
      time: '11:00',
      title: 'חידון השפה הגדול בין הכיתות',
      description: 'תחרות טריוויה אינטראקטיבית בשידור חי בין נציגי כיתות ה\'–ח\'.',
      location: 'אולם הכינוסים',
    },
    {
      time: '12:15',
      title: 'טקס סיום, הכרזת הכיתה הזוכה וחלוקת תעודות',
      description: 'הכרזה על המילים הזוכות, הענקת גביע לאלופת השבוע והפקת תעודות אישיות לכל תלמיד ותלמידה.',
      location: 'כיתות האם',
    },
  ],
};

/* ============================================================================
   קוד האפליקציה — אין צורך לערוך מתחת לקו זה לצורך עדכון תוכן
   ============================================================================ */

const STORAGE_KEYS = {
  SOLVED: 'hlw_solved_meta_v2',
  SOLVED_BONUS: 'hlw_solved_bonus_meta_v1',
  CERT_PROFILE: 'hlw_cert_profile_v2',
  SELECTED_CLASS: 'hlw_selected_class_v2',
  LOCAL_SCORES: 'hlw_class_scores_v2',
  SOUND_ENABLED: 'hlw_sound_enabled_v2',
  DEVICE_ID: 'hlw_device_id_v1',
  INVENTED_WORD: 'hlw_invented_word_v1',
};

const COOKIE_KEYS = {
  DEVICE_ID: 'hlw_dev_id',
  SOLVED_IDS: 'hlw_solved_ids',
  BONUS_IDS: 'hlw_bonus_ids',
};

const SITE_SHARE_URL = 'https://esti178-sys.github.io/hebrew-language-week/';

const HEBREW_LETTERS = ["א'", "ב'", "ג'", "ד'"];
const HEBREW_WEEKDAYS_SHORT = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const PRAISE_PHRASES = [
  'קליעה למטרה! 🎯',
  'אלופים בעברית! 🏆',
  'שפה ברמה גבוהה! ✨',
  'תשובה מדויקת! 🌟',
  'חשיבה חדה ומצוינת! 🧠',
];

const state = {
  deviceId: '',
  // מיפוי riddleId -> { points, className, solvedAt }
  solvedMeta: {},
  // מיפוי riddleId -> { points, className, solvedAt } עבור חידות הבונוס לבית (+10 נק')
  solvedBonusMeta: {},
  selectedClass: '',
  activeLeague: 'junior', // 'junior' (ה'-ו') | 'senior' (ז'-ח')
  // מיפוי className -> { total, solves, byDay: {1..7}, solvesByDay: {1..7} }
  classScores: {},
  leaderboardTab: 'today', // 'today' | 'weekly'
  boardTab: 'today', // 'today' | 'weekly'
  boardLeague: 'junior', // 'junior' | 'senior'
  leaderboardGradeFilter: 'junior', // 'junior' | 'senior' | 'all' | 'ה' | 'ו' | 'ז' | 'ח'
  teacherMode: false,
  teacherReportOpen: false,
  activeRiddleId: null,
  activeRiddleHadWrongAttempt: false,
  soundEnabled: true,
  wordIndex: 0,
  cloudSyncMode: 'local', // 'local' | 'firebase' | 'sheets' | 'both'
  inventedWord: null,
  certProfile: {
    name: '',
    className: '',
    gender: 'female',
  },
  // מצב מיני-משחק שידוך ניבים
  matchGame: {
    selectedIdiomId: null,
    selectedMeaningId: null,
    matchedIds: new Set(),
    shuffledMeanings: [],
  },
};

let countdownInterval = null;
let bonusCountdownInterval = null;
let toastTimer = null;
let lastFocusedElement = null;
let firebaseApi = null;
let cloudInitPromise = null;
let latestRemoteScores = null;
let audioCtx = null;
let preTeacherSnapshot = null;

// --- עזרי עוגיות ומזהה מכשיר קבוע (למניעת הגשות כפולות מאותו מכשיר) ---

function readCookie(name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : '';
}

function writeCookie(name, value, days = 90) {
  try {
    const expires = new Date(Date.now() + days * 86400 * 1000).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
  } catch {
    // התעלמות שקטה אם עוגיות חסומות
  }
}

function getOrCreateDeviceId() {
  let id = '';
  try {
    id = localStorage.getItem(STORAGE_KEYS.DEVICE_ID) || '';
  } catch {
    id = '';
  }
  if (!id) {
    id = readCookie(COOKIE_KEYS.DEVICE_ID);
  }
  if (!id) {
    const rand = Math.random().toString(36).slice(2, 10);
    const ts = Date.now().toString(36);
    id = `dev_${ts}_${rand}`;
  }
  try {
    localStorage.setItem(STORAGE_KEYS.DEVICE_ID, id);
  } catch {
    // התעלמות שקטה
  }
  writeCookie(COOKIE_KEYS.DEVICE_ID, id, 120);
  return id;
}

// יוצר מזהה אחיד לשם תלמיד+כיתה לצורך חסימת כפילויות בצד השרת (גם מגלישה בסתר)
function normalizeStudentKey(className, fullName) {
  const cleanClass = String(className || '')
    .trim()
    .replace(/['"`\s]/g, '');
  const cleanName = String(fullName || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^\u0590-\u05FFa-z0-9_]/g, '');
  return `${cleanClass}__${cleanName}`;
}

function hasValidStudentName() {
  const trimmed = state.certProfile.name.trim();
  const letters = trimmed.match(/[\u0590-\u05FFa-zA-Z]/g) || [];
  return trimmed.length >= 2 && letters.length >= 2;
}

// מצב קישור בדיקה (?preview=day1) ומצב מסך הקרנה ישיר למסדרון (?board=1)
const URL_PARAMS = new URLSearchParams(window.location.search);
const PREVIEW_MODE = URL_PARAMS.get('preview') || '';
const IS_DAY1_PREVIEW = PREVIEW_MODE === 'day1';
const IS_DIRECT_BOARD =
  URL_PARAMS.get('board') === '1' ||
  URL_PARAMS.get('board') === 'true' ||
  URL_PARAMS.get('mode') === 'board';
const BOARD_PINNED_TAB = URL_PARAMS.get('tab') || '';
const BOARD_PINNED_LEAGUE = URL_PARAMS.get('league') || '';
const PREVIEW_START_MS = Date.now();
let boardAutoRotateInterval = null;
let boardSlideIndex = 0;

// --- עזרי תאריכים, ליגות ושעון ישראל (Asia/Jerusalem) ---

function parseLocalDate(isoDateStr) {
  const [year, month, day] = isoDateStr.split('-').map(Number);
  return new Date(year, month - 1, day, 0, 0, 0, 0);
}

function isFridayIsoDate(isoDateStr) {
  if (!isoDateStr) return false;
  return parseLocalDate(isoDateStr).getDay() === 5;
}

function getLeagueForClass(cls) {
  if (!cls) return null;
  const grade = String(cls).trim().charAt(0);
  if (grade === 'ז' || grade === 'ח') return 'senior';
  if (grade === 'ה' || grade === 'ו') return 'junior';
  return null;
}

function getActiveLeague() {
  return getLeagueForClass(state.selectedClass) || state.activeLeague || 'junior';
}

function getLeagueConfig(leagueId = getActiveLeague()) {
  if (leagueId === 'senior' && CONFIG.leagues?.senior) {
    return CONFIG.leagues.senior;
  }
  return (
    CONFIG.leagues?.junior || {
      id: 'junior',
      label: "כיתות ה'–ו'",
      shortLabel: "ה'–ו'",
      grades: ['ה', 'ו'],
      peakDayDateTime: CONFIG.peakDayDateTime,
      dayDates: CONFIG.dayDates,
    }
  );
}

function getLeagueDayDates(leagueId = getActiveLeague()) {
  return getLeagueConfig(leagueId).dayDates;
}

function setActiveLeague(leagueId, fromUserClick = false) {
  const normalized = leagueId === 'senior' ? 'senior' : 'junior';
  const classLeague = getLeagueForClass(state.selectedClass);
  if (fromUserClick && classLeague && classLeague !== normalized && !state.teacherMode) {
    const myLeague = getLeagueConfig(classLeague);
    showToast(
      `אתם רשומים בכיתה ${state.selectedClass} (ליגת ${myLeague.shortLabel}). לצפייה בניקוד הליגה השנייה השתמשו בטבלת האליפות למטה! 🏆`
    );
    return;
  }
  state.activeLeague = normalized;
  state.leaderboardGradeFilter = normalized;
  initCountdown();
  renderRoadmap();
  renderLeaderboard();
  renderPeakDaySection();
}

function getIsraelClock() {
  const previewDates = getLeagueDayDates(getActiveLeague());
  if (IS_DAY1_PREVIEW && previewDates[0]) {
    const elapsedSec = Math.floor((Date.now() - PREVIEW_START_MS) / 1000) % 2700;
    const totalSeconds = 16 * 3600 + 15 * 60 + elapsedSec;
    const hour = Math.floor(totalSeconds / 3600);
    const minute = Math.floor((totalSeconds % 3600) / 60);
    const second = totalSeconds % 60;
    return {
      isoDate: previewDates[0],
      hour,
      minute,
      second,
      totalSeconds,
    };
  }

  const now = new Date();
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Jerusalem',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(now);

    const map = {};
    parts.forEach((p) => {
      if (p.type !== 'literal') map[p.type] = p.value;
    });

    const hour = Number(map.hour) === 24 ? 0 : Number(map.hour) || 0;
    const minute = Number(map.minute) || 0;
    const second = Number(map.second) || 0;
    return {
      isoDate: `${map.year}-${map.month}-${map.day}`,
      hour,
      minute,
      second,
      totalSeconds: hour * 3600 + minute * 60 + second,
    };
  } catch {
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const hour = now.getHours();
    const minute = now.getMinutes();
    const second = now.getSeconds();
    return {
      isoDate: `${y}-${m}-${d}`,
      hour,
      minute,
      second,
      totalSeconds: hour * 3600 + minute * 60 + second,
    };
  }
}

function getTodayStart() {
  return parseLocalDate(getIsraelClock().isoDate);
}

function formatShortHebrewDate(isoDateStr) {
  const d = parseLocalDate(isoDateStr);
  const weekday = HEBREW_WEEKDAYS_SHORT[d.getDay()] || '';
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${weekday} · ${day}.${month}`;
}

function formatFullHebrewDate(dateObj) {
  try {
    return new Intl.DateTimeFormat('he-IL', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(dateObj);
  } catch {
    return dateObj.toLocaleDateString('he-IL');
  }
}

function formatHourRange(startHour, endHour) {
  const s = `${String(startHour).padStart(2, '0')}:00`;
  const e = `${String(endHour).padStart(2, '0')}:00`;
  return `${s}\u2060–\u2060${e}`;
}

function formatCountdownHms(totalSec) {
  const clamped = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(clamped / 3600);
  const m = Math.floor((clamped % 3600) / 60);
  const s = clamped % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function hasBonusRiddle(riddleId) {
  return Boolean(CONFIG.bonusRiddles?.[riddleId]);
}

function getDayWindowState(dayIndex, leagueId = getActiveLeague()) {
  const riddle = CONFIG.riddles[dayIndex];
  const dateStr = getLeagueDayDates(leagueId)[dayIndex];
  const isFriday = Boolean(dateStr) && isFridayIsoDate(dateStr);
  const openHour = riddle?.openHour ?? CONFIG.dailyOpenHour ?? 8;
  // יום 7 נסגר ב-13:00; ימים 1–6 נסגרים אוטומטית עם סיום חידת הבונוס (14:00 בשישי, 17:00 בימי חול)
  const closeHour = riddle?.closeHour ?? (isFriday ? 14 : 17);
  const windowLabel = formatHourRange(openHour, closeHour);

  if (state.teacherMode) {
    return { status: 'teacher', openHour, closeHour, windowLabel, secondsRemaining: 0 };
  }

  if (!dateStr) {
    return { status: 'upcoming', openHour, closeHour, windowLabel, secondsRemaining: 0 };
  }

  const clock = getIsraelClock();
  if (clock.isoDate < dateStr) {
    return { status: 'upcoming', openHour, closeHour, windowLabel, secondsRemaining: 0 };
  }
  if (clock.isoDate > dateStr) {
    return { status: 'closed', openHour, closeHour, windowLabel, secondsRemaining: 0 };
  }

  const openSec = openHour * 3600;
  const closeSec = closeHour * 3600;
  if (clock.totalSeconds < openSec) {
    return {
      status: 'upcoming',
      openHour,
      closeHour,
      windowLabel,
      secondsRemaining: openSec - clock.totalSeconds,
    };
  }
  if (clock.totalSeconds < closeSec) {
    return {
      status: 'open',
      openHour,
      closeHour,
      windowLabel,
      secondsRemaining: closeSec - clock.totalSeconds,
    };
  }
  return { status: 'closed', openHour, closeHour, windowLabel, secondsRemaining: 0 };
}

function isDayUnlocked(dayIndex, leagueId = getActiveLeague()) {
  const status = getDayWindowState(dayIndex, leagueId).status;
  return status === 'open' || status === 'teacher';
}

function isDayToday(dayIndex, leagueId = getActiveLeague()) {
  const dateStr = getLeagueDayDates(leagueId)[dayIndex];
  if (!dateStr) return false;
  return getIsraelClock().isoDate === dateStr;
}

function getBonusWindowState(riddleId, leagueId = getActiveLeague()) {
  const bonus = CONFIG.bonusRiddles?.[riddleId];
  if (!bonus) {
    return { status: 'none', startHour: 0, endHour: 0, secondsRemaining: 0, windowLabel: '' };
  }
  const dateStr = getLeagueDayDates(leagueId)[riddleId - 1];
  const isFriday = Boolean(dateStr) && isFridayIsoDate(dateStr);
  // בשישי (יום 4 לה'-ו', יום 2 לז'-ח'): 13:00–14:00; בשאר הימים: 16:00–17:00
  const startHour = isFriday ? 13 : 16;
  const endHour = isFriday ? 14 : 17;
  const windowLabel = formatHourRange(startHour, endHour);

  if (state.teacherMode) {
    return { status: 'teacher', startHour, endHour, secondsRemaining: 0, windowLabel };
  }

  const clock = getIsraelClock();

  if (!dateStr || clock.isoDate < dateStr) {
    return { status: 'upcoming_day', startHour, endHour, secondsRemaining: 0, windowLabel };
  }
  if (clock.isoDate > dateStr) {
    return { status: 'closed', startHour, endHour, secondsRemaining: 0, windowLabel };
  }

  const startSec = startHour * 3600;
  const endSec = endHour * 3600;
  if (clock.totalSeconds < startSec) {
    return {
      status: 'before',
      startHour,
      endHour,
      secondsRemaining: startSec - clock.totalSeconds,
      windowLabel,
    };
  }
  if (clock.totalSeconds < endSec) {
    return {
      status: 'open',
      startHour,
      endHour,
      secondsRemaining: endSec - clock.totalSeconds,
      windowLabel,
    };
  }
  return { status: 'closed', startHour, endHour, secondsRemaining: 0, windowLabel };
}

// מחזיר את מזהה היום הנוכחי (1–7) בליגה נתונה לצורך לשונית "ניקוד היום"
function getCurrentCompetitionDayId(leagueId = getActiveLeague()) {
  const dates = getLeagueDayDates(leagueId);
  for (let i = 0; i < CONFIG.riddles.length; i += 1) {
    if (isDayToday(i, leagueId)) return CONFIG.riddles[i].id;
  }
  const todayIso = getIsraelClock().isoDate;
  let lastOpen = 1;
  for (let i = 0; i < CONFIG.riddles.length; i += 1) {
    if (dates[i] && todayIso >= dates[i]) {
      lastOpen = CONFIG.riddles[i].id;
    }
  }
  return lastOpen;
}

// --- אתחול מבנה ניקוד כיתות ---

function createEmptyClassRecord() {
  return {
    total: 0,
    solves: 0,
    byDay: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
    solvesByDay: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
    morningSolvesByDay: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
    bonusSolvesByDay: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
  };
}

function createEmptyScoresMap() {
  const map = {};
  CONFIG.classes.forEach((cls) => {
    map[cls] = createEmptyClassRecord();
  });
  return map;
}

function ensureClassEntry(cls) {
  if (!state.classScores[cls]) {
    state.classScores[cls] = createEmptyClassRecord();
  }
  if (!state.classScores[cls].solvesByDay) {
    state.classScores[cls].solvesByDay = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
  }
  if (!state.classScores[cls].morningSolvesByDay) {
    state.classScores[cls].morningSolvesByDay = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
  }
  if (!state.classScores[cls].bonusSolvesByDay) {
    state.classScores[cls].bonusSolvesByDay = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
  }
  if (typeof state.classScores[cls].solves !== 'number') {
    state.classScores[cls].solves = 0;
  }
  return state.classScores[cls];
}

// בודק אם הכיתה הגיעה לתקרת מספר התלמידים שלה לחידה זו (בוקר או בונוס בנפרד + תקרה משולבת ליום)
function getClassDailyCapMessage(className, riddleId, isBonus = false, remoteDocData = null) {
  if (!className || !riddleId) return null;
  const maxStudents = getClassSize(className);
  const localRec = state.classScores[className];
  const combinedCount = remoteDocData
    ? Number(remoteDocData[`solves_day_${riddleId}`]) || 0
    : Number(localRec?.solvesByDay?.[riddleId]) || 0;
  const morningCount = remoteDocData
    ? Number(remoteDocData[`morning_solves_day_${riddleId}`]) || 0
    : Number(localRec?.morningSolvesByDay?.[riddleId]) || 0;
  const bonusCount = remoteDocData
    ? Number(remoteDocData[`bonus_solves_day_${riddleId}`]) || 0
    : Number(localRec?.bonusSolvesByDay?.[riddleId]) || 0;

  const hasBonus = hasBonusRiddle(riddleId);
  if (isBonus) {
    if (bonusCount >= maxStudents || combinedCount >= maxStudents * 2) {
      return `מכסת כיתה ${className} (${maxStudents} תלמידים) לשאלת הבונוס של יום ${riddleId} כבר הושלמה! 🎉`;
    }
    return null;
  }

  const combinedLimit = hasBonus ? maxStudents * 2 : maxStudents;
  if (morningCount >= maxStudents || combinedCount >= combinedLimit) {
    return `מכסת כיתה ${className} (${maxStudents} תלמידים) לחידת יום ${riddleId} כבר הושלמה! 🎉`;
  }
  return null;
}

// --- שמירה וטעינה מ-localStorage + גיבוי בעוגייה למניעת כפל ניקוד ---

function loadStateFromStorage() {
  state.deviceId = getOrCreateDeviceId();
  state.classScores = createEmptyScoresMap();

  // בקישור בדיקה (?preview=day1) מתחילים תמיד נקי בלי לטעון או לנעול מידע מהדפדפן
  if (IS_DAY1_PREVIEW) {
    try {
      if (localStorage.getItem(STORAGE_KEYS.SOUND_ENABLED) === 'false') {
        state.soundEnabled = false;
      }
    } catch {
      // התעלמות שקטה
    }
    return;
  }

  try {
    const rawSolved = localStorage.getItem(STORAGE_KEYS.SOLVED);
    if (rawSolved) {
      const parsed = JSON.parse(rawSolved);
      if (parsed && typeof parsed === 'object') {
        state.solvedMeta = parsed;
      }
    }

    // שחזור מגיבוי עוגייה אם תלמיד ניסה למחוק localStorage בלבד
    const cookieSolved = readCookie(COOKIE_KEYS.SOLVED_IDS);
    if (cookieSolved) {
      cookieSolved
        .split(',')
        .map((n) => Number(n))
        .filter((n) => Number.isInteger(n) && n >= 1 && n <= CONFIG.riddles.length)
        .forEach((id) => {
          if (!state.solvedMeta[id]) {
            state.solvedMeta[id] = {
              points: CONFIG.pointsPerRiddle,
              className: '',
              solvedAt: '',
              restoredFromCookie: true,
            };
          }
        });
    }

    const rawBonusSolved = localStorage.getItem(STORAGE_KEYS.SOLVED_BONUS);
    if (rawBonusSolved) {
      const parsedBonus = JSON.parse(rawBonusSolved);
      if (parsedBonus && typeof parsedBonus === 'object') {
        state.solvedBonusMeta = parsedBonus;
      }
    }

    const cookieBonus = readCookie(COOKIE_KEYS.BONUS_IDS);
    if (cookieBonus) {
      cookieBonus
        .split(',')
        .map((n) => Number(n))
        .filter((n) => Number.isInteger(n) && n >= 1 && n <= CONFIG.riddles.length)
        .forEach((id) => {
          if (!state.solvedBonusMeta[id]) {
            state.solvedBonusMeta[id] = {
              points: CONFIG.bonusPoints || 10,
              className: '',
              solvedAt: '',
              restoredFromCookie: true,
            };
          }
        });
    }

    const rawClass = localStorage.getItem(STORAGE_KEYS.SELECTED_CLASS);
    if (rawClass && CONFIG.classes.includes(rawClass)) {
      state.selectedClass = rawClass;
    }

    const rawScores = localStorage.getItem(STORAGE_KEYS.LOCAL_SCORES);
    if (rawScores) {
      const parsedScores = JSON.parse(rawScores);
      if (parsedScores && typeof parsedScores === 'object') {
        CONFIG.classes.forEach((cls) => {
          if (parsedScores[cls]) {
            state.classScores[cls] = {
              total: Number(parsedScores[cls].total) || 0,
              solves: Number(parsedScores[cls].solves) || 0,
              byDay: {
                1: Number(parsedScores[cls].byDay?.[1]) || 0,
                2: Number(parsedScores[cls].byDay?.[2]) || 0,
                3: Number(parsedScores[cls].byDay?.[3]) || 0,
                4: Number(parsedScores[cls].byDay?.[4]) || 0,
                5: Number(parsedScores[cls].byDay?.[5]) || 0,
                6: Number(parsedScores[cls].byDay?.[6]) || 0,
                7: Number(parsedScores[cls].byDay?.[7]) || 0,
              },
              solvesByDay: {
                1: Number(parsedScores[cls].solvesByDay?.[1]) || 0,
                2: Number(parsedScores[cls].solvesByDay?.[2]) || 0,
                3: Number(parsedScores[cls].solvesByDay?.[3]) || 0,
                4: Number(parsedScores[cls].solvesByDay?.[4]) || 0,
                5: Number(parsedScores[cls].solvesByDay?.[5]) || 0,
                6: Number(parsedScores[cls].solvesByDay?.[6]) || 0,
                7: Number(parsedScores[cls].solvesByDay?.[7]) || 0,
              },
            };
          }
        });
      }
    }

    const rawProfile = localStorage.getItem(STORAGE_KEYS.CERT_PROFILE);
    if (rawProfile) {
      const parsedProfile = JSON.parse(rawProfile);
      if (parsedProfile && typeof parsedProfile === 'object') {
        state.certProfile.name = typeof parsedProfile.name === 'string' ? parsedProfile.name : '';
        state.certProfile.className =
          typeof parsedProfile.className === 'string' ? parsedProfile.className : '';
        state.certProfile.gender = parsedProfile.gender === 'male' ? 'male' : 'female';
      }
    }

    if (!state.certProfile.className && state.selectedClass) {
      state.certProfile.className = state.selectedClass;
    }

    const rawInvented = localStorage.getItem(STORAGE_KEYS.INVENTED_WORD);
    if (rawInvented) {
      const parsedInv = JSON.parse(rawInvented);
      if (parsedInv && typeof parsedInv.word === 'string' && parsedInv.word.trim()) {
        state.inventedWord = parsedInv;
      }
    }

    const rawSound = localStorage.getItem(STORAGE_KEYS.SOUND_ENABLED);
    if (rawSound === 'false') {
      state.soundEnabled = false;
    }
  } catch {
    // ממשיכים בזיכרון במקרה של הגבלת אחסון
  }
}

function saveLocalState() {
  // במצב בדיקה למורה או בקישור התנסות (?preview=day1) לא שומרים פרטים או נקודות בדפדפן!
  if (state.teacherMode || IS_DAY1_PREVIEW) {
    try {
      localStorage.setItem(STORAGE_KEYS.SOUND_ENABLED, String(state.soundEnabled));
    } catch {
      // התעלמות שקטה
    }
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEYS.SOLVED, JSON.stringify(state.solvedMeta));
    localStorage.setItem(STORAGE_KEYS.SOLVED_BONUS, JSON.stringify(state.solvedBonusMeta));
    localStorage.setItem(STORAGE_KEYS.SELECTED_CLASS, state.selectedClass);
    localStorage.setItem(STORAGE_KEYS.LOCAL_SCORES, JSON.stringify(state.classScores));
    localStorage.setItem(STORAGE_KEYS.CERT_PROFILE, JSON.stringify(state.certProfile));
    localStorage.setItem(STORAGE_KEYS.SOUND_ENABLED, String(state.soundEnabled));
    if (state.inventedWord) {
      localStorage.setItem(STORAGE_KEYS.INVENTED_WORD, JSON.stringify(state.inventedWord));
    } else {
      localStorage.removeItem(STORAGE_KEYS.INVENTED_WORD);
    }
  } catch {
    // התעלמות שקטה
  }
  const solvedKeys = Object.keys(state.solvedMeta);
  writeCookie(COOKIE_KEYS.SOLVED_IDS, solvedKeys.join(','), 90);
  const bonusKeys = Object.keys(state.solvedBonusMeta);
  writeCookie(COOKIE_KEYS.BONUS_IDS, bonusKeys.join(','), 90);
}

function getSolvedCount() {
  return Object.keys(state.solvedMeta).length;
}

function getSolvedBonusCount() {
  return Object.keys(state.solvedBonusMeta).length;
}

function getMyEarnedPoints() {
  const mainPts = Object.values(state.solvedMeta).reduce((sum, entry) => sum + (Number(entry.points) || 0), 0);
  const bonusPts = Object.values(state.solvedBonusMeta).reduce(
    (sum, entry) => sum + (Number(entry.points) || 0),
    0
  );
  return mainPts + bonusPts;
}

// --- צלילים עדינים (Web Audio API ללא קבצים חיצוניים) ---

function playChime(type) {
  if (!state.soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const notes = type === 'success' ? [523.25, 659.25, 783.99, 1046.5] : [260, 215];
    const step = type === 'success' ? 0.085 : 0.1;

    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type === 'success' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * step);

      gain.gain.setValueAtTime(0.001, now + idx * step);
      gain.gain.exponentialRampToValueAtTime(0.11, now + idx * step + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * step + 0.28);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * step);
      osc.stop(now + idx * step + 0.3);
    });
  } catch {
    // אם הדפדפן חוסם שמע — ממשיכים בשקט
  }
}

function updateSoundButtonUI() {
  const btn = document.getElementById('sound-toggle-btn');
  const icon = document.getElementById('sound-toggle-icon');
  const label = document.getElementById('sound-toggle-label');
  if (!btn) return;
  btn.setAttribute('aria-pressed', String(state.soundEnabled));
  if (icon) icon.textContent = state.soundEnabled ? '🔊' : '🔇';
  if (label) label.textContent = state.soundEnabled ? 'צלילים פעילים' : 'צלילים מושתקים';
}

// --- חגיגת קונפטי צבעונית (HTML5 Canvas) ---

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#0ea5e9', '#f5c443', '#16a34a', '#0e2a47', '#38bdf8', '#fb923c'];
  const particles = Array.from({ length: 85 }, () => ({
    x: canvas.width * (0.2 + Math.random() * 0.6),
    y: canvas.height * 0.35 + (Math.random() - 0.5) * 60,
    vx: (Math.random() - 0.5) * 12,
    vy: -6 - Math.random() * 9,
    size: 6 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.25,
    alpha: 1,
  }));

  let frame = 0;
  function animate() {
    frame += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let alive = false;
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.32;
      p.rot += p.vRot;
      if (frame > 55) p.alpha -= 0.022;

      if (p.alpha > 0 && p.y < canvas.height + 20) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
        ctx.restore();
      }
    });

    if (alive && frame < 140) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(animate);
}

// --- סנכרון ענן אופציונלי (Firebase Firestore + Google Sheets Webhook) ---

function hasFirebaseConfigured() {
  const fc = CONFIG.firebaseConfig;
  return Boolean(fc && fc.apiKey && fc.projectId);
}

function hasSheetsConfigured() {
  return Boolean(CONFIG.googleSheetWebhookUrl && CONFIG.googleSheetWebhookUrl.trim().startsWith('http'));
}

function updateCloudSyncLabels() {
  const syncPill = document.getElementById('leaderboard-sync-pill');
  const teacherSync = document.getElementById('teacher-sync-status');

  const fbOn = state.cloudSyncMode === 'firebase' || state.cloudSyncMode === 'both';
  const sheetsOn = hasSheetsConfigured();

  let pillText = 'מצב תצוגה מקומי';
  let teacherText =
    'מצב סנכרון: מקומי בדפדפן. לחיבור ניקוד חי מכל התלמידים ודוח מייל יומי אוטומטי — ראו TEACHER_CLOUD_SETUP.md.';

  if (fbOn && sheetsOn) {
    pillText = 'מחובר חי · Firebase + גיליון מורה';
    teacherText = 'מחובר ל-Firebase Firestore (ניקוד חי בזמן אמת) ול-Google Sheets (יומן + מייל יומי אוטומטי).';
  } else if (fbOn) {
    pillText = 'ניקוד חי בזמן אמת · Firebase';
    teacherText = 'מחובר ל-Firebase Firestore! כל ניקוד מכל תלמיד מתעדכן כאן אוטומטית בזמן אמת.';
  } else if (sheetsOn) {
    pillText = 'מחובר לגיליון מורה · Google Sheets';
    teacherText = 'מחובר ל-Google Sheets! כל פתרון נשלח אוטומטית לטבלה שלך ונשלח אלייך בסיכום היומי.';
  }

  if (syncPill) {
    syncPill.textContent = pillText;
    syncPill.classList.toggle('is-live', fbOn || sheetsOn);
  }
  if (teacherSync) {
    teacherSync.textContent = teacherText;
  }
}

async function initCloudSync() {
  // בקישור בדיקה (?preview=day1) מציגים ניקוד מקומי להתנסות בלי להזרים נתוני בדיקה לענן
  if (IS_DAY1_PREVIEW) {
    const syncPill = document.getElementById('leaderboard-sync-pill');
    if (syncPill) {
      syncPill.textContent = 'מצב התנסות לבדיקה · יום 1 (שלישי, 22.12)';
      syncPill.classList.remove('is-live');
    }
    return;
  }

  const sheetsOn = hasSheetsConfigured();
  if (sheetsOn) {
    state.cloudSyncMode = 'sheets';
    // משיכת ניקוד עדכני מגיליון Google Sheets אם מוגדר
    try {
      const resp = await fetch(`${CONFIG.googleSheetWebhookUrl}?action=scores`);
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.scores) {
          applyRemoteScoresSnapshot(data.scores);
        }
      }
    } catch {
      // ממשיכים עם נתונים מקומיים אם אין תשובת קריאה
    }
  }

  if (hasFirebaseConfigured()) {
    try {
      const [{ initializeApp }, firestore] = await Promise.all([
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'),
      ]);

      const app = initializeApp(CONFIG.firebaseConfig);
      const db = firestore.getFirestore(app);
      firebaseApi = { db, ...firestore };
      state.cloudSyncMode = sheetsOn ? 'both' : 'firebase';

      // האזנה חיה לטבלת ניקוד הכיתות ב-Firestore
      const scoresCol = firestore.collection(db, 'classScores');
      firestore.onSnapshot(
        scoresCol,
        (snapshot) => {
          const fresh = createEmptyScoresMap();
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            const cls = docSnap.id;
            if (!fresh[cls]) {
              fresh[cls] = createEmptyClassRecord();
            }
            fresh[cls].total = Number(data.total) || 0;
            fresh[cls].solves = Number(data.solves) || 0;
            for (let d = 1; d <= 7; d += 1) {
              fresh[cls].byDay[d] = Number(data[`day_${d}`]) || 0;
              fresh[cls].solvesByDay[d] = Number(data[`solves_day_${d}`]) || 0;
              fresh[cls].morningSolvesByDay[d] = Number(data[`morning_solves_day_${d}`]) || 0;
              fresh[cls].bonusSolvesByDay[d] = Number(data[`bonus_solves_day_${d}`]) || 0;
            }
          });
          latestRemoteScores = JSON.parse(JSON.stringify(fresh));
          if (!state.teacherMode) {
            state.classScores = fresh;
            renderLeaderboard();
            renderTeacherReportTable();
            renderBoardMode();
          }
        },
        () => {
          // ניתוק רגעי מ-Firestore — ממשיכים לפעול חלק בלי לשבור את העמוד
        }
      );
    } catch {
      // במקרה של הגדרת Firebase חלקית או חוסר אינטרנט נשארים במצב מקומי
    }
  }

  updateCloudSyncLabels();
}

function applyRemoteScoresSnapshot(remoteMap) {
  const merged = createEmptyScoresMap();
  Object.keys(remoteMap).forEach((cls) => {
    const entry = remoteMap[cls];
    merged[cls] = {
      total: Number(entry.total) || 0,
      solves: Number(entry.solves) || 0,
      byDay: {
        1: Number(entry.byDay?.[1]) || 0,
        2: Number(entry.byDay?.[2]) || 0,
        3: Number(entry.byDay?.[3]) || 0,
        4: Number(entry.byDay?.[4]) || 0,
        5: Number(entry.byDay?.[5]) || 0,
        6: Number(entry.byDay?.[6]) || 0,
        7: Number(entry.byDay?.[7]) || 0,
      },
      solvesByDay: {
        1: Number(entry.solvesByDay?.[1]) || 0,
        2: Number(entry.solvesByDay?.[2]) || 0,
        3: Number(entry.solvesByDay?.[3]) || 0,
        4: Number(entry.solvesByDay?.[4]) || 0,
        5: Number(entry.solvesByDay?.[5]) || 0,
        6: Number(entry.solvesByDay?.[6]) || 0,
        7: Number(entry.solvesByDay?.[7]) || 0,
      },
    };
  });
  latestRemoteScores = JSON.parse(JSON.stringify(merged));
  if (!state.teacherMode) {
    state.classScores = merged;
    renderLeaderboard();
    renderTeacherReportTable();
    renderBoardMode();
  }
}

async function recordClassPoints({ className, riddleId, points, studentName, isBonus = false }) {
  if (!className || !points) return;

  // אם הרשת איטית ותלמיד/ה פתרו מיד עם פתיחת האתר — ממתינים לטעינת Firebase לפני השליחה!
  if (!state.teacherMode && !IS_DAY1_PREVIEW && !firebaseApi && cloudInitPromise) {
    try {
      await cloudInitPromise;
    } catch {
      // ממשיכים לנתיב הגיבוי המקומי
    }
  }

  // במצב בדיקה למורה או בקישור התנסות (?preview=day1): עדכון מקומי בלבד לתצוגה, לא נשלח לענן!
  if (state.teacherMode || IS_DAY1_PREVIEW || !firebaseApi) {
    const entry = ensureClassEntry(className);
    entry.total += points;
    entry.solves += 1;
    entry.byDay[riddleId] = (entry.byDay[riddleId] || 0) + points;
    entry.solvesByDay[riddleId] = (entry.solvesByDay[riddleId] || 0) + 1;
    saveLocalState();
    renderLeaderboard();
    renderTeacherReportTable();
    renderBoardMode();
    if (state.teacherMode || IS_DAY1_PREVIEW) return;
  }

  const cleanName = (studentName || '').trim() || 'תלמיד/ה';
  const studentKey = normalizeStudentKey(className, cleanName);
  const lockPrefix = isBonus ? `bonus_${riddleId}` : String(riddleId);

  // שליחה אוטומטית ל-Firebase Firestore עם חסימת כפילויות (מכשיר + שם מלא, בנפרד לבוקר ולבונוס)
  if (firebaseApi) {
    try {
      const { db, doc, getDoc, setDoc, increment, collection, addDoc, serverTimestamp } = firebaseApi;
      const devLockRef = doc(db, 'submissionLocks', `${lockPrefix}_dev_${state.deviceId}`);
      const stuLockRef = doc(db, 'submissionLocks', `${lockPrefix}_stu_${studentKey}`);

      const classDocRef = doc(db, 'classScores', className);
      const [devSnap, stuSnap, classSnap] = await Promise.all([
        getDoc(devLockRef),
        getDoc(stuLockRef),
        getDoc(classDocRef),
      ]);
      if (devSnap.exists() || stuSnap.exists()) {
        showToast(
          isBonus
            ? 'חידת הבונוס הזו כבר נרשמה בעבר עבור מכשיר או תלמיד/ה זה — הנקודות לא נוספו פעמיים 🔒'
            : 'החידה הזו כבר נרשמה בעבר עבור מכשיר או תלמיד/ה זה — הנקודות לא נוספו פעמיים 🔒'
        );
        return;
      }

      const capMsg = getClassDailyCapMessage(
        className,
        riddleId,
        Boolean(isBonus),
        classSnap.exists() ? classSnap.data() : null
      );
      if (capMsg) {
        showToast(capMsg);
        return;
      }

      // נעילת המכשיר ושם התלמיד/ה ליום זה לפני זקיפת הניקוד (ללא שמירת שם גלוי במסמך הנעילה)
      await Promise.all([
        setDoc(devLockRef, { className, riddleId, isBonus: Boolean(isBonus), createdAt: serverTimestamp() }),
        setDoc(stuLockRef, { className, riddleId, isBonus: Boolean(isBonus), createdAt: serverTimestamp() }),
      ]);

      const splitCounterField = isBonus
        ? `bonus_solves_day_${riddleId}`
        : `morning_solves_day_${riddleId}`;
      await setDoc(
        classDocRef,
        {
          total: increment(points),
          solves: increment(1),
          [`day_${riddleId}`]: increment(points),
          [`solves_day_${riddleId}`]: increment(1),
          [splitCounterField]: increment(1),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      // תיעוד פתרון בודד — בלוק נפרד כך שתקלה זמנית בתיעוד לא תשפיע על הניקוד שכבר נרשם
      try {
        await addDoc(collection(db, 'dailySubmissions'), {
          className,
          riddleId,
          isBonus: Boolean(isBonus),
          points,
          studentName: cleanName,
          studentKey,
          deviceId: state.deviceId,
          dateIso: getIsraelClock().isoDate,
          createdAt: serverTimestamp(),
        });
      } catch {
        // הניקוד כבר נזקף ב-classScores
      }
    } catch {
      // במקרה של ניתוק רגעי מהאינטרנט — שומרים מקומית כגיבוי
      const entry = ensureClassEntry(className);
      entry.total += points;
      entry.solves += 1;
      entry.byDay[riddleId] = (entry.byDay[riddleId] || 0) + points;
      entry.solvesByDay[riddleId] = (entry.solvesByDay[riddleId] || 0) + 1;
      saveLocalState();
      renderLeaderboard();
      renderTeacherReportTable();
      renderBoardMode();
    }
  }

  // 3. שליחה אוטומטית ל-Google Sheets Webhook (כולל deviceId + studentKey לחסימת כפילויות)
  if (hasSheetsConfigured()) {
    try {
      const baseDayLabel = CONFIG.riddles.find((r) => r.id === riddleId)?.dayLabel || `יום ${riddleId}`;
      await fetch(CONFIG.googleSheetWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          dateIso: getIsraelClock().isoDate,
          timeStr: new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }),
          riddleId,
          isBonus: Boolean(isBonus),
          dayLabel: isBonus ? `${baseDayLabel} (בונוס לבית)` : baseDayLabel,
          className,
          studentName: cleanName,
          studentKey,
          deviceId: state.deviceId,
          points,
        }),
      });
    } catch {
      // התעלמות שקטה במקרה של ניתוק רגעי
    }
  }
}

// --- טוסט הודעות ---

function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3400);
}

// --- עדכון בועת הדיבור המזמינה בכותרת ---

function updateMascotSpeech() {
  const headingEl = document.getElementById('mascot-heading');
  const speechEl = document.getElementById('mascot-speech');
  if (!speechEl) return;

  const solved = getSolvedCount();
  const bonusSolved = getSolvedBonusCount();
  const total = CONFIG.riddles.length;
  const pts = getMyEarnedPoints();
  const firstName = state.certProfile.name.trim().split(/\s+/)[0] || '';

  if (!state.selectedClass || !hasValidStudentName()) {
    if (headingEl) headingEl.textContent = 'מוכנים לאתגר העברית של הראל? 🚀';
    speechEl.textContent =
      'בחרו את הכיתה שלכם, הכניסו את שמכם והתחילו לצבור נקודות לאליפות!';
  } else if (solved === 0 && bonusSolved === 0) {
    if (headingEl) headingEl.textContent = `קדימה ${firstName}, כיתה ${state.selectedClass} יוצאת לדרך! 🚀`;
    speechEl.textContent = `חידה אחת מדויקת שווה עד ${
      CONFIG.pointsPerRiddle + CONFIG.firstTryBonus
    } נקודות לכיתה (+${CONFIG.bonusPoints || 10} נק' בבונוס לבית)!`;
  } else if (solved < total) {
    if (headingEl) headingEl.textContent = `כיתה ${state.selectedClass} בדרך לפסגה! ✨`;
    const bonusText = bonusSolved > 0 ? ` וגם ${bonusSolved} חידות בונוס לבית` : '';
    speechEl.textContent = `כל הכבוד ${firstName} — כבר פיצחת ${solved} מתוך ${total} חידות${bonusText} והבאת ${pts} נקודות לכיתה!`;
  } else {
    if (headingEl) headingEl.textContent = `אלופי העברית של הראל! 🏆`;
    speechEl.textContent = `הישג נפלא, ${firstName}! פיצחת את כל ${total} החידות והבאת ${pts} נקודות נהדרות לכיתה ${state.selectedClass}!`;
  }
}

// --- סנכרון שם תלמיד/ה בין הכותרת, המודאל ומחולל התעודה ---

function syncStudentName(newName) {
  state.certProfile.name = newName;
  const heroInput = document.getElementById('hero-student-name');
  const modalInput = document.getElementById('modal-student-name');
  const certInput = document.getElementById('student-name-input');

  if (heroInput && heroInput.value !== newName) heroInput.value = newName;
  if (modalInput && modalInput.value !== newName) modalInput.value = newName;
  if (certInput && certInput.value !== newName) certInput.value = newName;

  saveLocalState();
  updateMascotSpeech();
  updateCertificatePreview();

  const modalPrompt = document.getElementById('modal-class-prompt');
  if (modalPrompt && state.selectedClass && hasValidStudentName()) {
    modalPrompt.hidden = true;
  }
}

// מציג את 20 הכיתות בצורה מסודרת לפי שורות שכבה (ה', ו', ז', ח')
function renderGroupedClassChips(containerEl) {
  if (!containerEl) return;
  containerEl.innerHTML = '';
  containerEl.classList.add('class-chips--grouped');

  const gradeOrder = [];
  const byGrade = {};
  CONFIG.classes.forEach((cls) => {
    const grade = cls.charAt(0);
    if (!byGrade[grade]) {
      byGrade[grade] = [];
      gradeOrder.push(grade);
    }
    byGrade[grade].push(cls);
  });

  gradeOrder.forEach((grade) => {
    const row = document.createElement('div');
    row.className = 'class-grade-row';

    const label = document.createElement('span');
    label.className = 'class-grade-row__label';
    label.textContent = `שכבת ${grade}':`;
    row.appendChild(label);

    byGrade[grade].forEach((cls) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `class-chip${state.selectedClass === cls ? ' is-selected' : ''}`;
      btn.textContent = cls;
      btn.addEventListener('click', () => selectStudentClass(cls));
      row.appendChild(btn);
    });

    containerEl.appendChild(row);
  });
}

// --- בוחר הכיתה והשם בכותרת ---

function renderClassPicker() {
  const setupFields = document.getElementById('student-setup-fields');
  const heroNameInput = document.getElementById('hero-student-name');
  const chipsEl = document.getElementById('hero-class-chips');
  const selectedBar = document.getElementById('class-selected-bar');
  const changeBtn = document.getElementById('change-class-btn');
  const titleEl = document.getElementById('class-picker-title');
  const badgeEl = document.getElementById('selected-class-badge');
  const ptsEl = document.getElementById('selected-class-points-text');

  if (!chipsEl) return;
  if (heroNameInput && heroNameInput.value !== state.certProfile.name) {
    heroNameInput.value = state.certProfile.name;
  }

  const classLocked = getSolvedCount() + getSolvedBonusCount() > 0 && !state.teacherMode;
  renderGroupedClassChips(chipsEl);

  const isRegistered = Boolean(state.selectedClass && hasValidStudentName());
  if (isRegistered) {
    if (setupFields) setupFields.hidden = true;
    selectedBar.hidden = false;
    changeBtn.hidden = classLocked;
    titleEl.textContent = classLocked
      ? '🔒 הכיתה והשם שלך נעולים לשבוע התחרות (למניעת כפל ניקוד):'
      : '🏫 הפרטים שלך בתחרות השבועית:';
    badgeEl.textContent = `${state.certProfile.name.trim()} · כיתה ${state.selectedClass}`;
    ptsEl.textContent = `צברת עד כה ${getMyEarnedPoints()} נקודות לכיתה! 🌟`;
  } else {
    if (setupFields) setupFields.hidden = false;
    selectedBar.hidden = true;
    changeBtn.hidden = true;
    titleEl.textContent = '🏫 בחרו את הכיתה שלכם, הכניסו שם מלא והתחילו לצבור נקודות:';
  }
}

function selectStudentClass(cls) {
  if (
    getSolvedCount() + getSolvedBonusCount() > 0 &&
    !state.teacherMode &&
    state.selectedClass &&
    state.selectedClass !== cls
  ) {
    showToast('לא ניתן להחליף כיתה לאחר שכבר נצברו נקודות מהמכשיר הזה 🔒');
    return;
  }

  state.selectedClass = cls;
  state.certProfile.className = cls;

  const newLeague = getLeagueForClass(cls);
  if (newLeague) {
    state.activeLeague = newLeague;
    state.leaderboardGradeFilter = newLeague;
  }

  const classInput = document.getElementById('student-class-input');
  if (classInput) classInput.value = cls;

  saveLocalState();
  renderClassPicker();
  renderModalClassChips();
  initCountdown();
  renderRoadmap();
  renderLeaderboard();
  renderPeakDaySection();
  updateMascotSpeech();
  updateCertificatePreview();

  // הגנה: אם תלמיד/ת ז'-ח' פתח/ה מודאל של יום שעדיין לא נפתח בליגה שלו/ה לפני בחירת כיתה
  if (state.activeRiddleId && !state.teacherMode && newLeague) {
    const activeDayWin = getDayWindowState(state.activeRiddleId - 1, newLeague);
    if (activeDayWin.status !== 'open') {
      const activeRiddle = CONFIG.riddles.find((r) => r.id === state.activeRiddleId);
      const league = getLeagueConfig(newLeague);
      const dateLabel = formatShortHebrewDate(getLeagueDayDates(newLeague)[state.activeRiddleId - 1]);
      const openLabel = `${String(activeDayWin.openHour).padStart(2, '0')}:00`;
      closeRiddleModal();
      const msg =
        activeDayWin.status === 'upcoming'
          ? `נבחרה כיתה ${cls} (ליגת ${league.shortLabel})! ${activeRiddle?.dayLabel || 'האתגר'} ייפתח אצלכם ב-${dateLabel} בשעה ${openLabel} ⏳`
          : `נבחרה כיתה ${cls} (ליגת ${league.shortLabel})! זמן המענה ל${activeRiddle?.dayLabel || 'אתגר זה'} כבר הסתיים.`;
      showToast(msg);
      return;
    }
  }

  const modalPrompt = document.getElementById('modal-class-prompt');
  if (modalPrompt && hasValidStudentName()) {
    modalPrompt.hidden = true;
  }

  if (!hasValidStudentName()) {
    const heroName = document.getElementById('hero-student-name');
    const modalName = document.getElementById('modal-student-name');
    if (modalPrompt && !modalPrompt.hidden && modalName) {
      modalName.focus();
    } else if (heroName) {
      heroName.focus();
    }
    showToast(`נבחרה כיתה ${cls}! כעת הקלידו שם פרטי ושם משפחה כדי להשלים את ההרשמה.`);
  } else {
    showToast(`מעולה! כל חידה שתפתרו תוסיף נקודות לכיתה ${cls} 🏆`);
  }
}

// --- עדכון מד התקדמות ---

function renderProgressSummary() {
  const total = CONFIG.riddles.length;
  const solvedCount = getSolvedCount();
  const percentage = total > 0 ? Math.round((solvedCount / total) * 100) : 0;

  const countText = document.getElementById('progress-count-text');
  const fill = document.getElementById('progress-bar-fill');
  const track = document.getElementById('progress-bar-track');

  if (countText) {
    countText.textContent =
      solvedCount === total
        ? `כל הכבוד! השלמת ${solvedCount} מתוך ${total} חידות 🎉`
        : `${solvedCount} מתוך ${total} חידות הושלמו`;
  }
  if (fill) fill.style.width = `${percentage}%`;
  if (track) {
    track.setAttribute('aria-valuemax', String(total));
    track.setAttribute('aria-valuenow', String(solvedCount));
  }
}

// --- טיימר ספירה לאחור ---

function initCountdown() {
  const league = getLeagueConfig(getActiveLeague());
  const targetDate = new Date(league.peakDayDateTime);
  const dateDisplay = document.getElementById('peak-date-display');
  const grid = document.getElementById('countdown-grid');
  const liveMsg = document.getElementById('countdown-live-msg');
  const heading = document.getElementById('countdown-heading');

  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');

  if (dateDisplay && !Number.isNaN(targetDate.getTime())) {
    const timeStr = `${String(targetDate.getHours()).padStart(2, '0')}:${String(
      targetDate.getMinutes()
    ).padStart(2, '0')}`;
    dateDisplay.textContent = `יום השיא (${league.shortLabel}): ${formatFullHebrewDate(targetDate)} · שעה ${timeStr}`;
  }

  function tick() {
    const diff = targetDate.getTime() - Date.now();
    if (Number.isNaN(diff) || diff <= 0) {
      if (grid) grid.hidden = true;
      if (liveMsg) liveMsg.hidden = false;
      if (heading) heading.textContent = `יום השיא (${league.shortLabel}) בעיצומו!`;
      if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
      }
      return;
    }

    if (grid) grid.hidden = false;
    if (liveMsg) liveMsg.hidden = true;
    if (heading) heading.textContent = `הספירה לאחור ליום השיא (${league.shortLabel})`;

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');
  }

  tick();
  if (countdownInterval) clearInterval(countdownInterval);
  countdownInterval = setInterval(tick, 1000);
}

// --- אייקוני SVG קומפקטיים ---

function getLockSvg() {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <rect x="4" y="11" width="16" height="10" rx="2.5"></rect>
    <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
  </svg>`;
}

function getCheckSvg() {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>`;
}

function getArrowLeftSvg() {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>`;
}

// --- רינדור מפת המסע של 7 הימים ---

function renderLeagueSwitcher() {
  const activeLeague = getActiveLeague();
  const juniorBtn = document.getElementById('league-btn-junior');
  const seniorBtn = document.getElementById('league-btn-senior');
  if (juniorBtn) {
    juniorBtn.classList.toggle('is-active', activeLeague === 'junior');
    juniorBtn.setAttribute('aria-pressed', String(activeLeague === 'junior'));
  }
  if (seniorBtn) {
    seniorBtn.classList.toggle('is-active', activeLeague === 'senior');
    seniorBtn.setAttribute('aria-pressed', String(activeLeague === 'senior'));
  }
}

function renderRoadmap() {
  const grid = document.getElementById('days-grid');
  if (!grid) return;
  grid.innerHTML = '';

  renderLeagueSwitcher();

  const activeLeague = getActiveLeague();
  const leagueDates = getLeagueDayDates(activeLeague);
  const openHourLabel = `${String(CONFIG.dailyOpenHour || 8).padStart(2, '0')}:00`;

  CONFIG.riddles.forEach((riddle, index) => {
    const dayWin = getDayWindowState(index, activeLeague);
    const isClosed = dayWin.status === 'closed';
    const isUpcoming = dayWin.status === 'upcoming';
    const closeHourLabel = `${String(dayWin.closeHour).padStart(2, '0')}:00`;
    const today = isDayToday(index, activeLeague);
    const solvedEntry = state.solvedMeta[riddle.id];
    const solved = Boolean(solvedEntry);
    const hasBonus = hasBonusRiddle(riddle.id);
    const bonusSolved = hasBonus && Boolean(state.solvedBonusMeta[riddle.id]);
    const bonusWindow = getBonusWindowState(riddle.id, activeLeague);
    const dateLabel = formatShortHebrewDate(leagueDates[index]);
    const isFinale = index === CONFIG.riddles.length - 1 && CONFIG.riddles.length % 3 === 1;

    const card = document.createElement('button');
    card.type = 'button';
    card.setAttribute('role', 'listitem');
    card.id = `day-card-${riddle.id}`;

    const classes = ['day-card'];
    if (isFinale) classes.push('day-card--finale');
    if (isUpcoming) classes.push('day-card--locked');
    else if (solved) classes.push('day-card--done');
    else if (isClosed) classes.push('day-card--locked', 'day-card--closed');
    else if (today) classes.push('day-card--today');
    card.className = classes.join(' ');

    let statusHtml = '';
    let ptsHtml = '';
    let ctaHtml = '';
    let cardTitle = '';
    let cardDesc = '';

    if (isUpcoming) {
      statusHtml = `<span class="day-card__status day-card__status--locked">${getLockSvg()}<span>ייפתח ב-${dateLabel}</span></span>`;
      ptsHtml = `<span class="day-card__pts">+${CONFIG.pointsPerRiddle} נק'</span>`;
      ctaHtml = `<span class="day-card__cta">${getLockSvg()}<span>נעול</span></span>`;
      cardTitle = hasBonus ? 'אתגר סודי' : 'חידת הבוקר של יום השיא';
      cardDesc = hasBonus
        ? `החידה תיפתח ב-${dateLabel} בשעות ${dayWin.windowLabel} — יש למה לחכות!`
        : `משימת בוקר חגיגית בלבד (${dayWin.windowLabel}) + פתיחת מחולל תעודת אלוף/ת העברית!`;
    } else if (solved) {
      statusHtml = `<span class="day-card__status day-card__status--done">${getCheckSvg()}<span>הושלם!</span></span>`;
      const dayTotalPts =
        (Number(solvedEntry.points) || 0) + (bonusSolved ? Number(state.solvedBonusMeta[riddle.id]?.points) || CONFIG.bonusPoints : 0);
      ptsHtml = `<span class="day-card__pts">+${dayTotalPts} נק' נצברו ✓</span>`;
      ctaHtml = isClosed || !hasBonus
        ? `<span class="day-card__cta"><span>לצפייה מחדש</span>${getArrowLeftSvg()}</span>`
        : `<span class="day-card__cta"><span>לחידה ולבונוס לבית</span>${getArrowLeftSvg()}</span>`;
      cardTitle = riddle.category;
      if (!hasBonus) {
        cardDesc = 'כל הכבוד! השלמת את חידת הבוקר של יום השיא — אל תשכחו להוריד למטה את התעודה האישית! 🎓';
      } else {
        cardDesc = bonusSolved
          ? 'הושלמו גם חידת היום וגם שאלת הבונוס לבית! לחצו לצפייה מחדש.'
          : isClosed
            ? 'כל הכבוד! השלמת את חידת היום בזמן. לחצו לצפייה מחדש ב"דקה של עברית" וב-"הידעת?".'
            : `החידה נפתרה בהצלחה! אל תשכחו את שאלת הבונוס לבית (${bonusWindow.windowLabel} · +${CONFIG.bonusPoints} נק').`;
      }
    } else if (isClosed) {
      statusHtml = `<span class="day-card__status day-card__status--closed">⏰ ההגשה נסגרה</span>`;
      ptsHtml = bonusSolved
        ? `<span class="day-card__pts">+${Number(state.solvedBonusMeta[riddle.id]?.points) || CONFIG.bonusPoints} נק' בונוס ✓</span>`
        : `<span class="day-card__pts">נסגר ב-${closeHourLabel}</span>`;
      ctaHtml = bonusSolved
        ? `<span class="day-card__cta"><span>לצפייה מחדש</span>${getArrowLeftSvg()}</span>`
        : `<span class="day-card__cta">${getLockSvg()}<span>הסתיים</span></span>`;
      cardTitle = riddle.category;
      cardDesc = hasBonus
        ? `זמן המענה ליום זה הסתיים ב-${dateLabel} בשעה ${closeHourLabel}. נתראה בחידה הבאה!`
        : `זמן המענה לחידת הבוקר הסתיים בשעה ${closeHourLabel}. מחולל התעודה האישית פתוח למטה! 🎓`;
    } else if (today && dayWin.status === 'open') {
      statusHtml = `<span class="day-card__status day-card__status--today">🔥 פתוח עד ${closeHourLabel}!</span>`;
      ptsHtml = `<span class="day-card__pts">עד +${CONFIG.pointsPerRiddle + CONFIG.firstTryBonus} נק'</span>`;
      ctaHtml = `<span class="day-card__cta"><span>לפתיחת אתגר היום</span>${getArrowLeftSvg()}</span>`;
      cardTitle = riddle.category;
      cardDesc = hasBonus
        ? `לחצו כדי לקרוא את "דקה של עברית", לפתור את חידת היום (פתוחה עד ${closeHourLabel}) ולגלות את הבונוס לבית!`
        : `משימת הבוקר החגיגית של יום השיא (פתוחה עד ${closeHourLabel}) — ולאחר מכן הפיקו את התעודה האישית למטה! 🎓`;
    } else {
      statusHtml = `<span class="day-card__status day-card__status--open">פתוח לבדיקה</span>`;
      ptsHtml = `<span class="day-card__pts">עד +${CONFIG.pointsPerRiddle + CONFIG.firstTryBonus} נק'</span>`;
      ctaHtml = `<span class="day-card__cta"><span>לפתיחת אתגר היום</span>${getArrowLeftSvg()}</span>`;
      cardTitle = riddle.category;
      cardDesc = hasBonus
        ? `לחצו כדי לפתור את החידה היומית (שעות התלמידים: ${dayWin.windowLabel}) ולקרוא את "דקה של עברית"!`
        : `משימת בוקר בלבד לתלמידים (${dayWin.windowLabel}) + מחולל התעודה האישית למטה!`;
    }

    let bonusTagHtml = '';
    if (!hasBonus) {
      bonusTagHtml = `<span class="day-card__bonus-tag">☀️ משימת בוקר בלבד (${dayWin.windowLabel}) · ללא בונוס אחה"צ · 🎓 כולל תעודה אישית</span>`;
    } else if (bonusSolved) {
      bonusTagHtml = `<span class="day-card__bonus-tag day-card__bonus-tag--done">🏠 בונוס לבית הושלם ✓ (+${CONFIG.bonusPoints} נק')</span>`;
    } else if (bonusWindow.status === 'open') {
      bonusTagHtml = `<span class="day-card__bonus-tag day-card__bonus-tag--live">🔥 בונוס לבית פתוח עכשיו! (${bonusWindow.windowLabel} · +${CONFIG.bonusPoints} נק')</span>`;
    } else if (bonusWindow.status === 'teacher') {
      bonusTagHtml = `<span class="day-card__bonus-tag day-card__bonus-tag--live">🏠 בונוס לבית: ${bonusWindow.windowLabel} (פתוח למורה)</span>`;
    } else if (bonusWindow.status === 'closed') {
      bonusTagHtml = `<span class="day-card__bonus-tag">🏠 בונוס לבית הסתיים (${bonusWindow.windowLabel})</span>`;
    } else {
      bonusTagHtml = `<span class="day-card__bonus-tag">🏠 בונוס לבית: ${bonusWindow.windowLabel} (+${CONFIG.bonusPoints} נק')</span>`;
    }

    card.innerHTML = `
      <div>
        <div class="day-card__top">
          <div class="day-card__day-group">
            <span class="day-card__icon-badge" aria-hidden="true">${isUpcoming ? '🔒' : isClosed && !solved ? '⏰' : riddle.icon}</span>
            <div>
              <span class="day-card__day-name">${riddle.dayLabel}</span>
              <span class="day-card__date">${dateLabel}</span>
            </div>
          </div>
          ${statusHtml}
        </div>
        <h3 class="day-card__topic">${cardTitle}</h3>
        <p class="day-card__desc">${cardDesc}</p>
        ${bonusTagHtml}
      </div>
      <div class="day-card__bottom">
        ${ptsHtml}
        ${ctaHtml}
      </div>
    `;

    card.addEventListener('click', () => {
      if (isUpcoming) {
        showToast(`חידת ${riddle.dayLabel} תיפתח אוטומטית ב-${dateLabel} בשעה ${openHourLabel} (ותיסגר ב-${closeHourLabel}). סבלנות! ⏳`);
        return;
      }
      if (isClosed && !solved && !bonusSolved) {
        showToast(`זמן המענה ל${riddle.dayLabel} הסתיים (${dateLabel} בשעה ${closeHourLabel}). נתראה באתגר הבא! ⏳`);
        return;
      }
      openRiddleModal(riddle.id);
    });

    grid.appendChild(card);
  });

  renderHeroTodayButton();
}

function getTargetTodayRiddle() {
  const activeLeague = getActiveLeague();
  // 1. אם היום הוא אחד מ-7 ימי התחרות והוא פתוח כעת — מחזירים אותו
  for (let i = 0; i < CONFIG.riddles.length; i += 1) {
    if (isDayToday(i, activeLeague) && isDayUnlocked(i, activeLeague)) {
      return CONFIG.riddles[i];
    }
  }
  // 2. במצב בדיקה למורה, מחזירים את החידה הראשונה שטרם נפתרה
  if (state.teacherMode) {
    const unsolved = CONFIG.riddles.filter((r) => !state.solvedMeta[r.id]);
    return unsolved[0] || CONFIG.riddles[0] || null;
  }
  return null;
}

function getNextUpcomingDayIndex() {
  const activeLeague = getActiveLeague();
  for (let i = 0; i < CONFIG.riddles.length; i += 1) {
    if (getDayWindowState(i, activeLeague).status === 'upcoming') {
      return i;
    }
  }
  return -1;
}

function renderHeroTodayButton() {
  const btn = document.getElementById('hero-today-challenge-btn');
  if (!btn) return;

  const activeLeague = getActiveLeague();
  const league = getLeagueConfig(activeLeague);
  const leagueDates = getLeagueDayDates(activeLeague);
  const openHourLabel = `${String(CONFIG.dailyOpenHour || 8).padStart(2, '0')}:00`;
  const target = getTargetTodayRiddle();
  if (!target) {
    const nextIdx = getNextUpcomingDayIndex();
    btn.classList.add('hero-today-btn--upcoming');
    if (nextIdx === 0) {
      const firstDate = formatShortHebrewDate(leagueDates[0]);
      btn.textContent = `🗓️ מסלול ${league.shortLabel}: האתגר הראשון ייפתח ב-${firstDate} בשעה ${openHourLabel} · למפת המסע ↓`;
    } else if (nextIdx > 0) {
      const nextRiddle = CONFIG.riddles[nextIdx];
      const nextDate = formatShortHebrewDate(leagueDates[nextIdx]);
      btn.textContent = `⏳ מסלול ${league.shortLabel}: האתגר הבא (${nextRiddle.dayLabel}) ייפתח ב-${nextDate} ב-${openHourLabel} ↓`;
    } else {
      btn.textContent = `🎓 מסלול ${league.shortLabel}: כל 7 החידות הסתיימו — להפקת התעודה האישית ↓`;
    }
    return;
  }

  btn.classList.remove('hero-today-btn--upcoming');
  const dayWin = getDayWindowState(target.id - 1, activeLeague);
  const closeHourLabel = `${String(dayWin.closeHour).padStart(2, '0')}:00`;
  const isSolved = Boolean(state.solvedMeta[target.id]);
  const hasBonus = hasBonusRiddle(target.id);
  const bonusSolved = hasBonus && Boolean(state.solvedBonusMeta[target.id]);
  const bonusWindow = getBonusWindowState(target.id, activeLeague);

  if (isSolved && hasBonus && !bonusSolved && bonusWindow.status === 'open') {
    btn.textContent = `🏠 שאלת בונוס לבית פתוחה עכשיו! (${target.dayLabel} · +${CONFIG.bonusPoints} נק') ←`;
  } else if (isSolved) {
    btn.textContent = `✅ אתגר ${target.dayLabel} הושלם — לפתיחה מחדש ←`;
  } else if (dayWin.status === 'open') {
    btn.textContent = `🚀 ישר לאתגר של היום (${target.dayLabel} · פתוח עד ${closeHourLabel}) ←`;
  } else {
    btn.textContent = `🚀 ישר לאתגר של היום (${target.dayLabel}) ←`;
  }
}

function handleHeroTodayClick() {
  const activeLeague = getActiveLeague();
  const league = getLeagueConfig(activeLeague);
  const leagueDates = getLeagueDayDates(activeLeague);
  const openHourLabel = `${String(CONFIG.dailyOpenHour || 8).padStart(2, '0')}:00`;
  const target = getTargetTodayRiddle();
  if (!target) {
    const nextIdx = getNextUpcomingDayIndex();
    if (nextIdx >= 0) {
      const nextRiddle = CONFIG.riddles[nextIdx];
      const nextDate = formatShortHebrewDate(leagueDates[nextIdx]);
      const roadmap = document.getElementById('roadmap-section');
      if (roadmap) roadmap.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const label = nextIdx === 0 ? 'האתגר הראשון' : `אתגר ${nextRiddle.dayLabel}`;
      showToast(`במסלול ${league.label}, ${label} ייפתח ב-${nextDate} בשעה ${openHourLabel} — בינתיים בחרו כיתה והתכוננו! ⏳`);
    } else {
      const cert = document.getElementById('certificate-section');
      if (cert) cert.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('כל 7 חידות שבוע השפה הסתיימו! הפיקו עכשיו את תעודת אלוף/ת העברית האישית 🎓');
    }
    return;
  }
  const openBonusDirect =
    hasBonusRiddle(target.id) &&
    Boolean(state.solvedMeta[target.id]) &&
    !state.solvedBonusMeta[target.id] &&
    getBonusWindowState(target.id, activeLeague).status === 'open';
  openRiddleModal(target.id, openBonusDirect ? 'bonus' : 'story');
}

// --- מדף תגי ההישגים (מדבקות) ---

function renderBadgesShelf() {
  const grid = document.getElementById('badges-grid');
  const summary = document.getElementById('badges-summary-text');
  if (!grid) return;

  grid.innerHTML = '';
  const solvedCount = getSolvedCount();

  if (summary) {
    summary.textContent =
      solvedCount === CONFIG.riddles.length
        ? `מדהים! אספת את כל ${CONFIG.riddles.length} תגי ההישגים של שבוע השפה העברית! 🏆`
        : `נאספו ${solvedCount} מתוך ${CONFIG.riddles.length} מדבקות — פתרו עוד חידות כדי להשלים את האוסף!`;
  }

  CONFIG.riddles.forEach((riddle) => {
    const unlocked = Boolean(state.solvedMeta[riddle.id]);
    const item = document.createElement('div');
    const isFinale = riddle.id === CONFIG.riddles.length && CONFIG.riddles.length % 3 === 1;
    item.className = `badge-sticker${unlocked ? ' is-unlocked' : ''}${isFinale ? ' badge-sticker--finale' : ''}`;
    item.title = unlocked
      ? `הושג ב${riddle.dayLabel}!`
      : `פתרו את חידת ${riddle.dayLabel} כדי לפתוח תג זה`;
    item.innerHTML = `
      <span class="badge-sticker__icon" aria-hidden="true">${riddle.icon}</span>
      <span class="badge-sticker__name">${riddle.badgeName}</span>
    `;
    grid.appendChild(item);
  });
}

// --- כרטיסיית "מילת היום" המתהפכת ---

function renderWordOfTheDay() {
  const list = CONFIG.wordsOfTheDay;
  if (!list.length) return;
  const item = list[state.wordIndex % list.length];

  const frontEl = document.getElementById('word-front-text');
  const meaningEl = document.getElementById('word-back-meaning');
  const exampleEl = document.getElementById('word-back-example');
  const idxEl = document.getElementById('word-index-label');
  const cardEl = document.getElementById('word-flip-card');

  if (frontEl) frontEl.textContent = item.word;
  if (meaningEl) meaningEl.textContent = item.meaning;
  if (exampleEl) exampleEl.textContent = item.example;
  if (idxEl) idxEl.textContent = `${state.wordIndex + 1} / ${list.length}`;
  if (cardEl) {
    cardEl.classList.remove('is-flipped');
    cardEl.setAttribute('aria-pressed', 'false');
  }
}

// --- 🏆 לוח תחרות הניקוד בין הכיתות (דירוג הוגן לפי ממוצע נקודות לתלמיד בכיתה) ---

function getClassSize(cls) {
  return Math.max(1, Number(CONFIG.classSizes?.[cls]) || Number(CONFIG.defaultClassSize) || 24);
}

function formatAverageScore(avg) {
  const num = Number(avg) || 0;
  if (num <= 0) return '0';
  return num.toFixed(1);
}

function formatSolvesCount(count) {
  const num = Number(count) || 0;
  return num === 1 ? 'פתרון 1' : `${num} פתרונות`;
}

function getSortedClassStandings(mode, gradeFilter = 'all') {
  return CONFIG.classes
    .filter((cls) => {
      if (gradeFilter === 'all') return true;
      if (gradeFilter === 'junior' || gradeFilter === 'senior') {
        return getLeagueForClass(cls) === gradeFilter;
      }
      return cls.startsWith(gradeFilter);
    })
    .map((cls) => {
      const leagueId = getLeagueForClass(cls) || 'junior';
      const activeDayId = getCurrentCompetitionDayId(leagueId);
      const entry = state.classScores[cls] || createEmptyClassRecord();
      const rawScore = mode === 'today' ? Number(entry.byDay?.[activeDayId]) || 0 : Number(entry.total) || 0;
      const solves =
        mode === 'today' ? Number(entry.solvesByDay?.[activeDayId]) || 0 : Number(entry.solves) || 0;
      const classSize = getClassSize(cls);
      const avgScore = rawScore / classSize;
      return { className: cls, leagueId, score: avgScore, avgScore, rawScore, solves, classSize };
    })
    .sort(
      (a, b) =>
        b.avgScore - a.avgScore ||
        b.rawScore - a.rawScore ||
        b.solves - a.solves ||
        a.className.localeCompare(b.className, 'he')
    );
}

function getDisplayLeagueForFilter(filter) {
  if (filter === 'junior' || filter === 'ה' || filter === 'ו') return 'junior';
  if (filter === 'senior' || filter === 'ז' || filter === 'ח') return 'senior';
  return getActiveLeague();
}

function renderLeaderboard() {
  const podiumEl = document.getElementById('podium-grid');
  const listEl = document.getElementById('rankings-list');
  const todayTabBtn = document.getElementById('tab-today-scores');
  const weeklyTabBtn = document.getElementById('tab-weekly-scores');
  if (!podiumEl || !listEl) return;

  const displayLeague = getDisplayLeagueForFilter(state.leaderboardGradeFilter);
  const activeDayId = getCurrentCompetitionDayId(displayLeague);
  const activeDayLabel = CONFIG.riddles.find((r) => r.id === activeDayId)?.dayLabel || 'יום 1';
  if (todayTabBtn) {
    todayTabBtn.textContent =
      state.leaderboardGradeFilter === 'all' ? 'ניקוד היום' : `ניקוד היום (${activeDayLabel})`;
    todayTabBtn.classList.toggle('is-active', state.leaderboardTab === 'today');
    todayTabBtn.setAttribute('aria-selected', String(state.leaderboardTab === 'today'));
  }
  if (weeklyTabBtn) {
    weeklyTabBtn.classList.toggle('is-active', state.leaderboardTab === 'weekly');
    weeklyTabBtn.setAttribute('aria-selected', String(state.leaderboardTab === 'weekly'));
  }

  document.querySelectorAll('.grade-filter-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.grade === state.leaderboardGradeFilter);
  });

  const standings = getSortedClassStandings(state.leaderboardTab, state.leaderboardGradeFilter);
  const maxAvg = Math.max(1, standings[0]?.avgScore || 0);
  const medals = ['🥇', '🥈', '🥉'];

  // פודיום 3 הראשונים
  podiumEl.innerHTML = '';
  standings.slice(0, 3).forEach((item, idx) => {
    const isMine = item.className === state.selectedClass;
    const card = document.createElement('div');
    card.className = `podium-card podium-card--${idx + 1}`;
    card.innerHTML = `
      <div class="podium-card__medal" aria-hidden="true">${medals[idx]}</div>
      <div class="podium-card__class">כיתה ${item.className}</div>
      <div class="podium-card__pts">${formatAverageScore(item.avgScore)} נק' לתלמיד</div>
      <div class="podium-card__solves">${formatSolvesCount(item.solves)} · ${item.rawScore} נק' סה"כ</div>
      ${isMine ? '<span class="podium-card__mine">הכיתה שלך!</span>' : ''}
    `;
    podiumEl.appendChild(card);
  });

  // רשימת כל הכיתות
  listEl.innerHTML = '';
  standings.forEach((item, idx) => {
    const isMine = item.className === state.selectedClass;
    const widthPct = item.avgScore > 0 ? Math.max(8, Math.round((item.avgScore / maxAvg) * 100)) : 0;

    const row = document.createElement('div');
    row.className = `rank-row${isMine ? ' is-my-class' : ''}`;
    row.innerHTML = `
      <span class="rank-row__pos">${idx + 1}</span>
      <span class="rank-row__name">${item.className}${isMine ? ' ⭐' : ''}</span>
      <div class="rank-row__bar" aria-hidden="true">
        <div class="rank-row__fill" style="width: ${widthPct}%"></div>
      </div>
      <div class="rank-row__meta">
        <span class="rank-row__pts">${formatAverageScore(item.avgScore)} ממוצע</span>
        <span class="rank-row__solves">${formatSolvesCount(item.solves)}</span>
      </div>
    `;
    listEl.appendChild(row);
  });
}

// --- 📺 מסך הקרנה ללוח / טלוויזיה במסדרון (מתעדכן חי מ-Firebase ומחלק אוטומטית בין 2 הליגות) ---

function getBoardSchedulePlan() {
  const todayIso = getIsraelClock().isoDate;
  const seniorStart = CONFIG.leagues.senior.dayDates[0]; // 2026-12-24
  const juniorEnd = CONFIG.leagues.junior.dayDates[6]; // 2026-12-29

  if (BOARD_PINNED_LEAGUE === 'junior' || BOARD_PINNED_LEAGUE === 'senior') {
    const tabList = BOARD_PINNED_TAB ? [BOARD_PINNED_TAB === 'weekly' ? 'weekly' : 'today'] : ['today', 'weekly'];
    return {
      slides: tabList.map((tab) => ({ league: BOARD_PINNED_LEAGUE, tab })),
      ticker: '',
      seniorActive: true,
    };
  }

  if (todayIso < seniorStart) {
    // שלישי–רביעי 22.12–23.12 (ולפני הפתיחה): מציגים רק את ליגת ה'–ו' בלי כיתות עם 0 נקודות!
    const tabList = BOARD_PINNED_TAB ? [BOARD_PINNED_TAB === 'weekly' ? 'weekly' : 'today'] : ['today', 'weekly'];
    return {
      slides: tabList.map((tab) => ({ league: 'junior', tab })),
      ticker: "📣 ליגת כיתות ז'–ח' יוצאת לדרך ביום חמישי 24.12 בשעה 08:00!",
      seniorActive: false,
    };
  }

  if (todayIso <= juniorEnd) {
    // חמישי 24.12 – שלישי 29.12: שתי הליגות פעילות במקביל — המסך מתחלף אוטומטית ביניהן!
    const slides = BOARD_PINNED_TAB
      ? [
          { league: 'junior', tab: BOARD_PINNED_TAB === 'weekly' ? 'weekly' : 'today' },
          { league: 'senior', tab: BOARD_PINNED_TAB === 'weekly' ? 'weekly' : 'today' },
        ]
      : [
          { league: 'junior', tab: 'today' },
          { league: 'junior', tab: 'weekly' },
          { league: 'senior', tab: 'today' },
          { league: 'senior', tab: 'weekly' },
        ];
    return {
      slides,
      ticker: "🔄 המסך מתחלף אוטומטית בין ליגת ה'–ו' (22.12–29.12) לליגת ז'–ח' (24.12–31.12)",
      seniorActive: true,
    };
  }

  const seniorEnd = CONFIG.leagues.senior.dayDates[6]; // 2026-12-31
  if (todayIso > seniorEnd) {
    return {
      slides: [
        { league: 'junior', tab: 'weekly', finalLabel: true },
        { league: 'senior', tab: 'weekly', finalLabel: true },
      ],
      ticker: "🏆 שבוע השפה העברית הסתיים בהצלחה! תוצאות סופיות של שתי הליגות 🎉",
      seniorActive: true,
    };
  }

  // רביעי–חמישי 30.12–31.12: ליגת ה'–ו' סיימה (תוצאות סופיות) וליגת ז'–ח' במרוץ הסיום!
  const slides = BOARD_PINNED_TAB
    ? [
        { league: 'senior', tab: BOARD_PINNED_TAB === 'weekly' ? 'weekly' : 'today' },
        { league: 'junior', tab: 'weekly', finalLabel: true },
      ]
    : [
        { league: 'senior', tab: 'today' },
        { league: 'senior', tab: 'weekly' },
        { league: 'junior', tab: 'weekly', finalLabel: true },
      ];
  return {
    slides,
    ticker: "🎉 ליגת ה'–ו' השלימה את 7 ימי האתגר · ליגת ז'–ח' במרוץ אל קו הסיום!",
    seniorActive: true,
  };
}

function renderBoardMode() {
  const overlay = document.getElementById('board-mode-overlay');
  if (!overlay || overlay.hidden) return;

  const podiumEl = document.getElementById('board-podium');
  const gridEl = document.getElementById('board-grid');
  const titleEl = document.getElementById('board-mode-title');
  const tickerEl = document.getElementById('board-ticker');
  const todayBtn = document.getElementById('board-tab-today');
  const weeklyBtn = document.getElementById('board-tab-weekly');
  const juniorBtn = document.getElementById('board-league-junior');
  const seniorBtn = document.getElementById('board-league-senior');
  const leagueSwitch = document.getElementById('board-league-switch');
  if (!podiumEl || !gridEl) return;

  const plan = getBoardSchedulePlan();
  const leagueId = state.boardLeague === 'senior' ? 'senior' : 'junior';
  const league = getLeagueConfig(leagueId);
  const activeDayId = getCurrentCompetitionDayId(leagueId);
  const activeDayLabel = CONFIG.riddles.find((r) => r.id === activeDayId)?.dayLabel || 'יום 1';
  const leagueEnded = getIsraelClock().isoDate > league.dayDates[6];

  if (titleEl) {
    if (leagueEnded) {
      titleEl.textContent = `🏆 ליגת ${league.label} · תוצאות סופיות!`;
    } else if (state.boardTab === 'today') {
      titleEl.textContent = `🏆 ליגת ${league.label} · ניקוד היום (${activeDayLabel})`;
    } else {
      titleEl.textContent = `🏆 ליגת ${league.label} · מצטבר שבועי`;
    }
  }

  if (leagueSwitch) {
    leagueSwitch.hidden = IS_DIRECT_BOARD && !plan.seniorActive;
  }
  if (juniorBtn) juniorBtn.classList.toggle('is-active', leagueId === 'junior');
  if (seniorBtn) seniorBtn.classList.toggle('is-active', leagueId === 'senior');

  if (todayBtn) {
    todayBtn.textContent = `ניקוד היום (${activeDayLabel})`;
    todayBtn.classList.toggle('is-active', state.boardTab === 'today');
  }
  if (weeklyBtn) {
    weeklyBtn.classList.toggle('is-active', state.boardTab === 'weekly');
  }

  if (tickerEl) {
    if (plan.ticker) {
      tickerEl.textContent = plan.ticker;
      tickerEl.hidden = false;
    } else {
      tickerEl.hidden = true;
    }
  }

  const standings = getSortedClassStandings(state.boardTab, leagueId);
  const maxAvg = Math.max(1, standings[0]?.avgScore || 0);
  const medals = ['🥇', '🥈', '🥉'];

  podiumEl.innerHTML = '';
  standings.slice(0, 3).forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = `board-podium__card board-podium__card--${idx + 1}`;
    card.innerHTML = `
      <div class="board-podium__medal" aria-hidden="true">${medals[idx]}</div>
      <div class="board-podium__class">כיתה ${item.className}</div>
      <div class="board-podium__pts">${formatAverageScore(item.avgScore)} נק' לתלמיד</div>
      <div class="board-podium__solves">${formatSolvesCount(item.solves)} · ${item.rawScore} נק' סה"כ</div>
    `;
    podiumEl.appendChild(card);
  });

  gridEl.innerHTML = '';
  gridEl.classList.toggle('board-grid--compact', standings.length <= 5);
  standings.forEach((item, idx) => {
    const widthPct = item.avgScore > 0 ? Math.max(8, Math.round((item.avgScore / maxAvg) * 100)) : 0;
    const row = document.createElement('div');
    row.className = 'board-row';
    row.innerHTML = `
      <div class="board-row__top">
        <span class="board-row__name">#${idx + 1} · כיתה ${item.className}</span>
        <span class="board-row__pts">${formatAverageScore(item.avgScore)} ממוצע</span>
      </div>
      <div class="board-row__bar" aria-hidden="true">
        <div class="board-row__fill" style="width: ${widthPct}%"></div>
      </div>
      <div class="board-row__sub">${formatSolvesCount(item.solves)} · ${item.rawScore} נק' סה"כ</div>
    `;
    gridEl.appendChild(row);
  });
}

function openBoardMode() {
  const overlay = document.getElementById('board-mode-overlay');
  if (!overlay) return;

  const plan = getBoardSchedulePlan();
  boardSlideIndex = 0;
  if (IS_DIRECT_BOARD) {
    state.boardLeague = plan.slides[0]?.league || 'junior';
    state.boardTab = plan.slides[0]?.tab || 'today';
  } else {
    state.boardLeague = getDisplayLeagueForFilter(state.leaderboardGradeFilter);
    state.boardTab = state.leaderboardTab;
  }

  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  renderBoardMode();

  const closeBtn = document.getElementById('board-close-btn');
  if (closeBtn) {
    closeBtn.hidden = IS_DIRECT_BOARD;
    if (!IS_DIRECT_BOARD) closeBtn.focus();
  }

  if (IS_DIRECT_BOARD && !boardAutoRotateInterval) {
    boardAutoRotateInterval = setInterval(() => {
      const currentPlan = getBoardSchedulePlan();
      if (!currentPlan.slides.length) return;
      boardSlideIndex = (boardSlideIndex + 1) % currentPlan.slides.length;
      const next = currentPlan.slides[boardSlideIndex];
      state.boardLeague = next.league;
      state.boardTab = next.tab;
      renderBoardMode();
    }, 12000);
  }
}

function closeBoardMode() {
  if (IS_DIRECT_BOARD) return;
  const overlay = document.getElementById('board-mode-overlay');
  if (!overlay || overlay.hidden) return;
  overlay.hidden = true;
  document.body.style.overflow = '';
}

// --- מודאל החידה היומית (כולל רמז, בדיקת כיתה, קונפטי וניקוד אוטומטי) ---

function renderModalClassChips() {
  const container = document.getElementById('modal-class-chips');
  renderGroupedClassChips(container);
}

function openRiddleModal(riddleId, initialTab = 'story') {
  const riddle = CONFIG.riddles.find((r) => r.id === riddleId);
  if (!riddle) return;

  const solvedEntry = state.solvedMeta[riddle.id];
  const alreadySolved = Boolean(solvedEntry);
  const bonusSolvedEntry = state.solvedBonusMeta[riddle.id];
  const dayWin = getDayWindowState(riddle.id - 1);
  const dayClosed = !state.teacherMode && dayWin.status === 'closed';
  const dayUpcoming = !state.teacherMode && dayWin.status === 'upcoming';

  if (dayUpcoming) {
    const dateLabel = formatShortHebrewDate(getLeagueDayDates()[riddle.id - 1]);
    const openHourLabel = `${String(dayWin.openHour).padStart(2, '0')}:00`;
    showToast(`חידת ${riddle.dayLabel} תיפתח אוטומטית ב-${dateLabel} בשעה ${openHourLabel}. סבלנות! ⏳`);
    return;
  }
  if (dayClosed && !alreadySolved && !bonusSolvedEntry) {
    const closeLabel = `${String(dayWin.closeHour).padStart(2, '0')}:00`;
    showToast(`זמן המענה ל${riddle.dayLabel} הסתיים בשעה ${closeLabel}. נתראה באתגר הבא! ⏳`);
    return;
  }

  lastFocusedElement = document.activeElement;
  state.activeRiddleId = riddleId;
  state.activeRiddleHadWrongAttempt = false;

  const modal = document.getElementById('riddle-modal');
  const iconEl = document.getElementById('modal-day-icon');
  const dayLabel = document.getElementById('modal-day-label');
  const categoryLabel = document.getElementById('modal-category-label');
  const titleEl = document.getElementById('modal-title');
  const emojiEl = document.getElementById('modal-emoji-clue');
  const hintArea = document.getElementById('modal-hint-area');
  const hintBtn = document.getElementById('modal-hint-btn');
  const hintText = document.getElementById('modal-hint-text');
  const optionsEl = document.getElementById('modal-options');
  const feedbackEl = document.getElementById('modal-feedback');
  const dykEl = document.getElementById('modal-dyk');
  const dykTextEl = document.getElementById('modal-dyk-text');
  const unlockedBadgeEl = document.getElementById('modal-unlocked-badge');
  const modalClassPrompt = document.getElementById('modal-class-prompt');

  if (!modal || !optionsEl) return;

  const illustrationEl = document.getElementById('modal-illustration');

  if (iconEl) iconEl.textContent = riddle.icon;
  dayLabel.textContent = riddle.dayLabel;
  categoryLabel.textContent = riddle.category;
  titleEl.textContent = riddle.question;

  if (illustrationEl) {
    if (riddle.svgIllustration && riddle.svgIllustration.trim()) {
      illustrationEl.innerHTML = riddle.svgIllustration;
      illustrationEl.hidden = false;
    } else {
      illustrationEl.innerHTML = '';
      illustrationEl.hidden = true;
    }
  }

  if (riddle.emojiClue) {
    emojiEl.textContent = riddle.emojiClue;
    emojiEl.hidden = false;
  } else {
    emojiEl.hidden = true;
    emojiEl.textContent = '';
  }

  // תזכורת למילוי שם מלא וכיתה אם טרם מולאו והחידה טרם נפתרה (במצב בדיקה למורה או כשהיום סגור לא נדרש)
  if (modalClassPrompt) {
    const modalNameInput = document.getElementById('modal-student-name');
    if (modalNameInput) modalNameInput.value = state.certProfile.name;

    if (!state.teacherMode && !alreadySolved && !dayClosed && (!state.selectedClass || !hasValidStudentName())) {
      renderModalClassChips();
      modalClassPrompt.hidden = false;
    } else {
      modalClassPrompt.hidden = true;
    }
  }

  // רמז
  if (hintArea && hintBtn && hintText) {
    if (riddle.hint && !alreadySolved && !dayClosed) {
      hintArea.hidden = false;
      hintText.textContent = `💡 רמז: ${riddle.hint}`;
      hintText.hidden = true;
      hintBtn.setAttribute('aria-expanded', 'false');
      hintBtn.textContent = '💡 צריכים רמז קטן?';
    } else {
      hintArea.hidden = true;
    }
  }

  optionsEl.innerHTML = '';
  riddle.options.forEach((optionText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.id = `riddle-opt-${idx}`;
    btn.innerHTML = `
      <span class="option-btn__letter">${HEBREW_LETTERS[idx] || idx + 1}</span>
      <span>${optionText}</span>
    `;

    if (alreadySolved) {
      btn.disabled = true;
      if (idx === riddle.correctIndex) btn.classList.add('option-btn--correct');
    } else if (dayClosed) {
      btn.disabled = true;
    } else {
      btn.addEventListener('click', () => handleOptionSelect(riddle, idx, btn));
    }
    optionsEl.appendChild(btn);
  });

  if (alreadySolved) {
    feedbackEl.className = 'feedback-box feedback-box--success';
    feedbackEl.textContent = `חידה זו כבר נפתרה בהצלחה! (+${solvedEntry.points} נקודות${
      solvedEntry.className ? ` לכיתה ${solvedEntry.className}` : ''
    })`;
    feedbackEl.hidden = false;
    dykTextEl.textContent = riddle.didYouKnow;
    if (unlockedBadgeEl) unlockedBadgeEl.textContent = `🏅 תג פתוח: ${riddle.badgeName}`;
    dykEl.hidden = false;
    const combinedPts =
      (Number(solvedEntry.points) || 0) + (bonusSolvedEntry ? Number(bonusSolvedEntry.points) || CONFIG.bonusPoints : 0);
    updateWhatsappShareButton(riddle, combinedPts, solvedEntry.className || state.selectedClass);
  } else if (dayClosed) {
    const closeLabel = `${String(dayWin.closeHour).padStart(2, '0')}:00`;
    feedbackEl.className = 'feedback-box feedback-box--error';
    feedbackEl.textContent = `⏰ זמן המענה לחידת הבוקר של ${riddle.dayLabel} הסתיים בשעה ${closeLabel}.`;
    feedbackEl.hidden = false;
    dykEl.hidden = true;
    dykTextEl.textContent = '';
    if (bonusSolvedEntry) {
      updateWhatsappShareButton(
        riddle,
        Number(bonusSolvedEntry.points) || CONFIG.bonusPoints,
        bonusSolvedEntry.className || state.selectedClass
      );
    } else {
      updateWhatsappShareButton(null, 0, '');
    }
  } else {
    feedbackEl.hidden = true;
    feedbackEl.textContent = '';
    dykEl.hidden = true;
    dykTextEl.textContent = '';
    if (bonusSolvedEntry) {
      updateWhatsappShareButton(
        riddle,
        Number(bonusSolvedEntry.points) || CONFIG.bonusPoints,
        bonusSolvedEntry.className || state.selectedClass
      );
    } else {
      updateWhatsappShareButton(null, 0, '');
    }
  }

  renderDailyStory(riddle);
  renderBonusPanel(riddle);
  startBonusWindowTicker(riddle);
  setRiddleModalTab(initialTab);

  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  const closeBtn = document.getElementById('modal-close-btn');
  if (closeBtn) closeBtn.focus();
}

function renderDailyStory(riddle) {
  const story = CONFIG.dailyStories?.[riddle.id];
  const kickerEl = document.getElementById('story-kicker');
  const titleEl = document.getElementById('story-title');
  const bodyEl = document.getElementById('story-paragraphs');
  const highlightEl = document.getElementById('story-highlight-text');
  const discussionEl = document.getElementById('story-discussion-text');
  const backBtn = document.getElementById('story-back-riddle-btn');

  if (!story) return;

  if (kickerEl) kickerEl.textContent = `📖 דקה של עברית · ${riddle.dayLabel} · קריאה של 30 שניות`;
  if (titleEl) titleEl.textContent = story.title;
  if (bodyEl) {
    bodyEl.innerHTML = '';
    story.paragraphs.forEach((paraText) => {
      const p = document.createElement('p');
      p.textContent = paraText;
      bodyEl.appendChild(p);
    });
  }
  if (highlightEl) highlightEl.textContent = story.highlight;
  if (discussionEl) discussionEl.textContent = story.discussion;
  if (backBtn) {
    const isSolved = Boolean(state.solvedMeta[riddle.id]);
    backBtn.textContent = isSolved
      ? '🧩 חזרה לפתרון החידה ←'
      : '🧩 סיימתם לקרוא? לחצו כאן למעבר לחידת היום ←';
  }
}

function updateBonusStatusText(riddle, win, bonusSolvedEntry) {
  const statusBar = document.getElementById('bonus-status-bar');
  const countdownEl = document.getElementById('bonus-countdown-timer');
  const bonusTab = document.getElementById('modal-tab-bonus');
  const goBonusBtn = document.getElementById('modal-go-bonus-btn');
  const dateLabel = formatShortHebrewDate(getLeagueDayDates()[riddle.id - 1]);
  const bonusPts = CONFIG.bonusPoints || 10;
  const bonusSolved = Boolean(bonusSolvedEntry);

  if (bonusTab) {
    bonusTab.classList.toggle('is-live-now', win.status === 'open' && !bonusSolved);
    if (bonusSolved) {
      bonusTab.textContent = '🏠 בונוס ✓';
    } else if (win.status === 'open') {
      bonusTab.textContent = '🏠 בונוס (פתוח!)';
    } else {
      bonusTab.textContent = '🏠 בונוס לבית';
    }
  }

  if (goBonusBtn) {
    if (bonusSolved) {
      goBonusBtn.textContent = '🏠 צפייה בפתרון הבונוס לבית ✓ ←';
    } else if (win.status === 'open' || win.status === 'teacher') {
      goBonusBtn.textContent = `🏠 שאלת הבונוס לבית פתוחה עכשיו (+${bonusPts} נק') ←`;
    } else {
      goBonusBtn.textContent = `🏠 מעבר לשאלת בונוס לבית (${win.windowLabel} · +${bonusPts} נק') ←`;
    }
  }

  if (statusBar) {
    statusBar.classList.remove('is-open', 'is-done');
    if (bonusSolved) {
      statusBar.classList.add('is-done');
      statusBar.textContent = `✅ כל הכבוד! פתרת את שאלת הבונוס לבית של ${riddle.dayLabel} (+${
        bonusSolvedEntry.points || bonusPts
      } נקודות לכיתה!)`;
    } else if (win.status === 'teacher') {
      statusBar.classList.add('is-open');
      statusBar.textContent = `🔓 מצב בדיקה למורה — שאלת הבונוס פתוחה לבדיקה (לתלמידים: ${dateLabel} בין ${win.windowLabel})`;
    } else if (win.status === 'open') {
      statusBar.classList.add('is-open');
      statusBar.textContent = `🟢 שאלת הבונוס לבית פתוחה עכשיו! (${win.windowLabel}) · נותרו ${formatCountdownHms(
        win.secondsRemaining
      )}`;
    } else if (win.status === 'before') {
      statusBar.textContent = `⏳ שאלת הבונוס לבית תיפתח היום (${dateLabel}) בשעות ${win.windowLabel} · נפתחת בעוד ${formatCountdownHms(
        win.secondsRemaining
      )}`;
    } else if (win.status === 'upcoming_day') {
      statusBar.textContent = `🗓️ שאלת הבונוס לבית תיפתח ב-${dateLabel} בין השעות ${win.windowLabel}`;
    } else {
      statusBar.textContent = `🔒 חלון הבונוס לבית של ${riddle.dayLabel} (${dateLabel}, ${win.windowLabel}) הסתיים`;
    }
  }

  if (countdownEl && !bonusSolved && win.status === 'before') {
    countdownEl.textContent = `נפתח בעוד ${formatCountdownHms(win.secondsRemaining)}`;
    countdownEl.hidden = false;
  }
}

function renderBonusPanel(riddle) {
  const bonus = CONFIG.bonusRiddles?.[riddle.id];
  const bonusTab = document.getElementById('modal-tab-bonus');
  const bonusPanel = document.getElementById('modal-panel-bonus');
  const goBonusBtn = document.getElementById('modal-go-bonus-btn');
  const modalTabs = document.querySelector('#riddle-modal .modal-tabs');
  const lockedView = document.getElementById('bonus-locked-view');
  const activeView = document.getElementById('bonus-active-view');
  const lockedTitle = document.getElementById('bonus-locked-title');
  const lockedDesc = document.getElementById('bonus-locked-desc');
  const countdownEl = document.getElementById('bonus-countdown-timer');
  const categoryPill = document.getElementById('bonus-category-pill');
  const illustrationEl = document.getElementById('bonus-illustration');
  const questionEl = document.getElementById('bonus-question');
  const optionsEl = document.getElementById('bonus-options');
  const feedbackEl = document.getElementById('bonus-feedback');
  const dykEl = document.getElementById('bonus-dyk');
  const dykTextEl = document.getElementById('bonus-dyk-text');

  const hasBonus = Boolean(bonus);
  if (bonusTab) bonusTab.hidden = !hasBonus;
  if (goBonusBtn) goBonusBtn.hidden = !hasBonus;
  if (modalTabs) {
    modalTabs.classList.toggle('modal-tabs--2', !hasBonus);
    modalTabs.classList.toggle('modal-tabs--3', hasBonus);
  }
  if (!hasBonus) {
    if (bonusPanel) bonusPanel.hidden = true;
    return;
  }

  if (!lockedView || !activeView || !optionsEl) return;

  const bonusSolvedEntry = state.solvedBonusMeta[riddle.id];
  const bonusSolved = Boolean(bonusSolvedEntry);
  const win = getBonusWindowState(riddle.id);
  const dateLabel = formatShortHebrewDate(getLeagueDayDates()[riddle.id - 1]);
  const bonusPts = CONFIG.bonusPoints || 10;

  updateBonusStatusText(riddle, win, bonusSolvedEntry);

  const canShowBonus = bonusSolved || win.status === 'open' || win.status === 'teacher';
  if (!canShowBonus) {
    lockedView.hidden = false;
    activeView.hidden = true;

    if (win.status === 'before') {
      if (lockedTitle) lockedTitle.textContent = 'שאלת הבונוס לבית תיפתח היום! 🏠';
      if (lockedDesc) {
        lockedDesc.textContent = `חלון הבונוס של ${riddle.dayLabel} (${dateLabel}) פתוח לשעה אחת בלבד בין ${win.windowLabel} ושווה +${bonusPts} נקודות נוספות לכיתה!`;
      }
      if (countdownEl) {
        countdownEl.textContent = `נפתח בעוד ${formatCountdownHms(win.secondsRemaining)}`;
        countdownEl.hidden = false;
      }
    } else if (win.status === 'upcoming_day') {
      if (lockedTitle) lockedTitle.textContent = 'שאלת הבונוס לבית תיפתח בקרוב! 🗓️';
      if (lockedDesc) {
        lockedDesc.textContent = `החידה תיפתח בתאריך ${dateLabel} בין השעות ${win.windowLabel} למשך שעה אחת (+${bonusPts} נקודות לכיתה).`;
      }
      if (countdownEl) countdownEl.hidden = true;
    } else {
      if (lockedTitle) lockedTitle.textContent = 'חלון הבונוס לבית הסתיים ⏳';
      if (lockedDesc) {
        lockedDesc.textContent = `שאלת הבונוס של ${riddle.dayLabel} הייתה פתוחה ב-${dateLabel} בין ${win.windowLabel}. נתראה בשאלת הבונוס של היום הבא!`;
      }
      if (countdownEl) countdownEl.hidden = true;
    }
    return;
  }

  lockedView.hidden = true;
  activeView.hidden = false;

  if (categoryPill) categoryPill.textContent = `🏠 בונוס לבית · ${bonus.category}`;
  if (questionEl) questionEl.textContent = bonus.question;

  if (illustrationEl) {
    if (bonus.svgIllustration && bonus.svgIllustration.trim()) {
      illustrationEl.innerHTML = bonus.svgIllustration;
      illustrationEl.hidden = false;
    } else {
      illustrationEl.innerHTML = '';
      illustrationEl.hidden = true;
    }
  }

  optionsEl.innerHTML = '';
  bonus.options.forEach((optionText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.id = `bonus-opt-${idx}`;
    btn.innerHTML = `
      <span class="option-btn__letter">${HEBREW_LETTERS[idx] || idx + 1}</span>
      <span>${optionText}</span>
    `;

    if (bonusSolved) {
      btn.disabled = true;
      if (idx === bonus.correctIndex) btn.classList.add('option-btn--correct');
    } else {
      btn.addEventListener('click', () => handleBonusOptionSelect(riddle, bonus, idx, btn));
    }
    optionsEl.appendChild(btn);
  });

  if (bonusSolved) {
    if (feedbackEl) {
      feedbackEl.className = 'feedback-box feedback-box--success';
      feedbackEl.textContent = `שאלת הבונוס לבית נפתרה בהצלחה! (+${bonusSolvedEntry.points || bonusPts} נקודות${
        bonusSolvedEntry.className ? ` לכיתה ${bonusSolvedEntry.className}` : ''
      })`;
      feedbackEl.hidden = false;
    }
    if (dykTextEl) dykTextEl.textContent = bonus.didYouKnow;
    if (dykEl) dykEl.hidden = false;
  } else {
    if (feedbackEl) {
      feedbackEl.hidden = true;
      feedbackEl.textContent = '';
    }
    if (dykEl) dykEl.hidden = true;
    if (dykTextEl) dykTextEl.textContent = '';
  }
}

function startBonusWindowTicker(riddle) {
  if (bonusCountdownInterval) {
    clearInterval(bonusCountdownInterval);
    bonusCountdownInterval = null;
  }

  const hasBonus = hasBonusRiddle(riddle.id);
  let lastStatus = hasBonus ? getBonusWindowState(riddle.id).status : 'none';
  let lastDayStatus = getDayWindowState(riddle.id - 1).status;

  bonusCountdownInterval = setInterval(() => {
    const modal = document.getElementById('riddle-modal');
    if (!modal || modal.hidden || state.activeRiddleId !== riddle.id) {
      clearInterval(bonusCountdownInterval);
      bonusCountdownInterval = null;
      return;
    }

    const win = hasBonus ? getBonusWindowState(riddle.id) : { status: 'none' };
    const dayWin = getDayWindowState(riddle.id - 1);
    if (win.status !== lastStatus || dayWin.status !== lastDayStatus) {
      lastStatus = win.status;
      lastDayStatus = dayWin.status;
      if (dayWin.status === 'closed' && !state.solvedMeta[riddle.id]) {
        const closeLabel = `${String(dayWin.closeHour).padStart(2, '0')}:00`;
        const optionsEl = document.getElementById('modal-options');
        const feedbackEl = document.getElementById('modal-feedback');
        const hintArea = document.getElementById('modal-hint-area');
        if (optionsEl) {
          optionsEl.querySelectorAll('.option-btn').forEach((b) => {
            b.disabled = true;
          });
        }
        if (hintArea) hintArea.hidden = true;
        if (feedbackEl) {
          feedbackEl.className = 'feedback-box feedback-box--error';
          feedbackEl.textContent = `⏰ זמן המענה לחידת ${riddle.dayLabel} הסתיים בשעה ${closeLabel}.`;
          feedbackEl.hidden = false;
        }
      }
      renderBonusPanel(riddle);
      renderRoadmap();
      return;
    }

    if (hasBonus) {
      updateBonusStatusText(riddle, win, state.solvedBonusMeta[riddle.id]);
    }
  }, 1000);
}

function handleBonusOptionSelect(riddle, bonus, chosenIndex, clickedBtn) {
  if (state.solvedBonusMeta[riddle.id]) return;
  const optionsEl = document.getElementById('bonus-options');
  const feedbackEl = document.getElementById('bonus-feedback');
  const dykEl = document.getElementById('bonus-dyk');
  const dykTextEl = document.getElementById('bonus-dyk-text');
  const modalClassPrompt = document.getElementById('modal-class-prompt');

  const effectiveLeague = getLeagueForClass(state.selectedClass) || getActiveLeague();
  const win = getBonusWindowState(riddle.id, effectiveLeague);
  if (!state.teacherMode && win.status !== 'open') {
    const league = getLeagueConfig(effectiveLeague);
    const dateLabel = formatShortHebrewDate(getLeagueDayDates(effectiveLeague)[riddle.id - 1]);
    showToast(
      win.status === 'upcoming_day' || win.status === 'before'
        ? `במסלול ${league.label}, שאלת הבונוס של ${riddle.dayLabel} נפתחת ב-${dateLabel} (${win.windowLabel}) ⏳`
        : 'חלון הבונוס לבית הסתיים — נתראה בשאלת הבונוס של היום הבא! ⏳'
    );
    renderBonusPanel(riddle);
    renderRoadmap();
    return;
  }

  // מחייבים שם מלא + כיתה לפני זקיפת נקודות הבונוס (במצב בדיקה למורה לא נדרש)
  if (
    !state.teacherMode &&
    (!state.selectedClass || !hasValidStudentName()) &&
    chosenIndex === bonus.correctIndex
  ) {
    setRiddleModalTab('riddle');
    if (modalClassPrompt) {
      const modalNameInput = document.getElementById('modal-student-name');
      if (modalNameInput) modalNameInput.value = state.certProfile.name;
      renderModalClassChips();
      modalClassPrompt.hidden = false;
      modalClassPrompt.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      if (!hasValidStudentName() && modalNameInput) modalNameInput.focus();
    }
    showToast('רגע לפני נקודות הבונוס — הקלידו שם מלא ובחרו כיתה כדי שהניקוד יירשם לכיתה! 🏫');
    return;
  }

  if (!state.teacherMode && !IS_DAY1_PREVIEW && state.selectedClass) {
    const capMsg = getClassDailyCapMessage(state.selectedClass, riddle.id, true);
    if (capMsg) {
      if (feedbackEl) {
        feedbackEl.className = 'feedback-box feedback-box--error';
        feedbackEl.textContent = capMsg;
        feedbackEl.hidden = false;
      }
      showToast(capMsg);
      return;
    }
  }

  if (chosenIndex === bonus.correctIndex) {
    const allButtons = optionsEl.querySelectorAll('.option-btn');
    allButtons.forEach((b) => {
      b.disabled = true;
      b.classList.remove('option-btn--wrong');
    });
    clickedBtn.classList.add('option-btn--correct');

    const bonusPts = CONFIG.bonusPoints || 10;
    const praise = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];

    if (feedbackEl) {
      feedbackEl.className = 'feedback-box feedback-box--success';
      feedbackEl.textContent =
        state.teacherMode && !state.selectedClass
          ? `${praise} (מצב בדיקה למורה — לא נרשמות נקודות בענן)`
          : `${praise} +${bonusPts} נקודות בונוס לבית נוספו אוטומטית לכיתה ${state.selectedClass}! 🏠⭐`;
      feedbackEl.hidden = false;
    }

    if (dykTextEl) dykTextEl.textContent = bonus.didYouKnow;
    if (dykEl) {
      dykEl.hidden = false;
      dykEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    state.solvedBonusMeta[riddle.id] = {
      points: bonusPts,
      className: state.selectedClass,
      solvedAt: new Date().toISOString(),
    };
    saveLocalState();

    recordClassPoints({
      className: state.selectedClass,
      riddleId: riddle.id,
      points: bonusPts,
      studentName: state.certProfile.name,
      isBonus: true,
    });

    const mainPts = Number(state.solvedMeta[riddle.id]?.points) || 0;
    updateWhatsappShareButton(riddle, mainPts + bonusPts, state.selectedClass);
    updateBonusStatusText(riddle, getBonusWindowState(riddle.id), state.solvedBonusMeta[riddle.id]);

    playChime('success');
    launchConfetti();
    renderProgressSummary();
    renderRoadmap();
    renderClassPicker();
    updateMascotSpeech();
    updateCertificatePreview();
  } else {
    clickedBtn.classList.remove('option-btn--wrong');
    void clickedBtn.offsetWidth;
    clickedBtn.classList.add('option-btn--wrong');

    playChime('error');
    if (feedbackEl) {
      feedbackEl.className = 'feedback-box feedback-box--error';
      feedbackEl.textContent = `כמעט! נסו שוב — שאלת הבונוס שווה +${CONFIG.bonusPoints || 10} נקודות לכיתה ⭐`;
      feedbackEl.hidden = false;
    }
  }
}

function setRiddleModalTab(tab) {
  const canUseBonus = state.activeRiddleId ? hasBonusRiddle(state.activeRiddleId) : true;
  const activeTab = tab === 'riddle' ? 'riddle' : tab === 'bonus' && canUseBonus ? 'bonus' : 'story';
  const riddleTab = document.getElementById('modal-tab-riddle');
  const storyTab = document.getElementById('modal-tab-story');
  const bonusTab = document.getElementById('modal-tab-bonus');
  const riddlePanel = document.getElementById('modal-panel-riddle');
  const storyPanel = document.getElementById('modal-panel-story');
  const bonusPanel = document.getElementById('modal-panel-bonus');
  const dialog = document.querySelector('#riddle-modal .modal-dialog');

  if (storyTab) {
    storyTab.classList.toggle('is-active', activeTab === 'story');
    storyTab.setAttribute('aria-selected', String(activeTab === 'story'));
  }
  if (riddleTab) {
    riddleTab.classList.toggle('is-active', activeTab === 'riddle');
    riddleTab.setAttribute('aria-selected', String(activeTab === 'riddle'));
  }
  if (bonusTab) {
    bonusTab.classList.toggle('is-active', activeTab === 'bonus');
    bonusTab.setAttribute('aria-selected', String(activeTab === 'bonus'));
  }

  if (storyPanel) storyPanel.hidden = activeTab !== 'story';
  if (riddlePanel) riddlePanel.hidden = activeTab !== 'riddle';
  if (bonusPanel) bonusPanel.hidden = activeTab !== 'bonus';
  if (dialog) dialog.scrollTop = 0;

  if (activeTab === 'story' && state.activeRiddleId) {
    const backBtn = document.getElementById('story-back-riddle-btn');
    if (backBtn) {
      const isSolved = Boolean(state.solvedMeta[state.activeRiddleId]);
      backBtn.textContent = isSolved
        ? '🧩 חזרה לפתרון החידה ←'
        : '🧩 סיימתם לקרוא? לחצו כאן למעבר לחידת היום ←';
    }
  }
}

function updateWhatsappShareButton(riddle, earnedPoints, className) {
  const waBtn = document.getElementById('modal-whatsapp-btn');
  if (!waBtn) return;

  if (!riddle) {
    waBtn.hidden = true;
    waBtn.href = '#';
    return;
  }

  const text = className
    ? `פיצחתי את חידת ${riddle.dayLabel} בשבוע השפה העברית של בית ספר הראל והוספתי ${earnedPoints} נקודות לכיתה ${className}! 🏆 הצטרפו וצברו נקודות לכיתה שלנו: ${SITE_SHARE_URL}`
    : `פיצחתי את חידת ${riddle.dayLabel} בשבוע השפה העברית של בית ספר הראל! 🏆 הצטרפו לאתגר היומי וצברו נקודות לכיתה שלכם: ${SITE_SHARE_URL}`;

  waBtn.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
  waBtn.hidden = false;
}

function handleOptionSelect(riddle, chosenIndex, clickedBtn) {
  if (state.solvedMeta[riddle.id]) return;
  const effectiveLeague = getLeagueForClass(state.selectedClass) || getActiveLeague();
  const dayWin = getDayWindowState(riddle.id - 1, effectiveLeague);
  if (!state.teacherMode && dayWin.status !== 'open') {
    const league = getLeagueConfig(effectiveLeague);
    const dateLabel = formatShortHebrewDate(getLeagueDayDates(effectiveLeague)[riddle.id - 1]);
    const openLabel = `${String(dayWin.openHour).padStart(2, '0')}:00`;
    const closeLabel = `${String(dayWin.closeHour).padStart(2, '0')}:00`;
    showToast(
      dayWin.status === 'upcoming'
        ? `במסלול ${league.label}, חידת ${riddle.dayLabel} נפתחת ב-${dateLabel} בשעה ${openLabel} — נתראה אז! ⏳`
        : `זמן המענה לחידת ${riddle.dayLabel} הסתיים בשעה ${closeLabel} — נתראה באתגר הבא! ⏳`
    );
    closeRiddleModal();
    renderRoadmap();
    return;
  }
  const optionsEl = document.getElementById('modal-options');
  const feedbackEl = document.getElementById('modal-feedback');
  const dykEl = document.getElementById('modal-dyk');
  const dykTextEl = document.getElementById('modal-dyk-text');
  const unlockedBadgeEl = document.getElementById('modal-unlocked-badge');
  const hintArea = document.getElementById('modal-hint-area');
  const modalClassPrompt = document.getElementById('modal-class-prompt');

  // מחייבים שם מלא + כיתה לפני זקיפת ניקוד (רק לתלמידים; במצב בדיקה למורה אפשר לבדוק חופשי!)
  if (
    !state.teacherMode &&
    (!state.selectedClass || !hasValidStudentName()) &&
    chosenIndex === riddle.correctIndex &&
    modalClassPrompt
  ) {
    const modalNameInput = document.getElementById('modal-student-name');
    if (modalNameInput) modalNameInput.value = state.certProfile.name;
    renderModalClassChips();
    modalClassPrompt.hidden = false;
    modalClassPrompt.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (!hasValidStudentName() && modalNameInput) modalNameInput.focus();
    showToast('רגע לפני הנקודות — הקלידו שם מלא ובחרו כיתה למעלה כדי שהניקוד יירשם פעם אחת! 🏫');
    return;
  }

  if (!state.teacherMode && !IS_DAY1_PREVIEW && state.selectedClass) {
    const capMsg = getClassDailyCapMessage(state.selectedClass, riddle.id, false);
    if (capMsg) {
      if (feedbackEl) {
        feedbackEl.className = 'feedback-box feedback-box--error';
        feedbackEl.textContent = capMsg;
        feedbackEl.hidden = false;
      }
      showToast(capMsg);
      return;
    }
  }

  if (chosenIndex === riddle.correctIndex) {
    const allButtons = optionsEl.querySelectorAll('.option-btn');
    allButtons.forEach((b) => {
      b.disabled = true;
      b.classList.remove('option-btn--wrong');
    });
    clickedBtn.classList.add('option-btn--correct');
    if (hintArea) hintArea.hidden = true;
    if (modalClassPrompt) modalClassPrompt.hidden = true;

    const earnedPoints = state.activeRiddleHadWrongAttempt
      ? CONFIG.pointsPerRiddle
      : CONFIG.pointsPerRiddle + CONFIG.firstTryBonus;
    const praise = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
    const bonusNote = state.activeRiddleHadWrongAttempt ? '' : ' (כולל +2 בונוס לניסיון ראשון!)';

    feedbackEl.className = 'feedback-box feedback-box--success';
    feedbackEl.textContent =
      state.teacherMode && !state.selectedClass
        ? `${praise} (מצב בדיקה למורה — לא נרשמות נקודות בענן)`
        : `${praise} +${earnedPoints} נקודות נוספו אוטומטית לכיתה ${state.selectedClass}${bonusNote}`;
    feedbackEl.hidden = false;

    dykTextEl.textContent = riddle.didYouKnow;
    if (unlockedBadgeEl) unlockedBadgeEl.textContent = `🏅 זכית במדבקה: ${riddle.badgeName}`;
    dykEl.hidden = false;
    dykEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    const bonusPts = Number(state.solvedBonusMeta[riddle.id]?.points) || 0;
    updateWhatsappShareButton(riddle, earnedPoints + bonusPts, state.selectedClass);

    state.solvedMeta[riddle.id] = {
      points: earnedPoints,
      className: state.selectedClass,
      solvedAt: new Date().toISOString(),
    };
    saveLocalState();

    // שליחת ניקוד אוטומטית לכיתה (במצב בדיקה למורה לא נשלח לענן!)
    recordClassPoints({
      className: state.selectedClass,
      riddleId: riddle.id,
      points: earnedPoints,
      studentName: state.certProfile.name,
    });

    playChime('success');
    launchConfetti();
    renderProgressSummary();
    renderRoadmap();
    renderBadgesShelf();
    renderClassPicker();
    updateMascotSpeech();
    updateCertificatePreview();
  } else {
    state.activeRiddleHadWrongAttempt = true;
    clickedBtn.classList.remove('option-btn--wrong');
    void clickedBtn.offsetWidth;
    clickedBtn.classList.add('option-btn--wrong');

    playChime('error');
    feedbackEl.className = 'feedback-box feedback-box--error';
    feedbackEl.textContent = 'כמעט! נסו שוב — אפשר גם להיעזר בכפתור הרמז למעלה 💡';
    feedbackEl.hidden = false;
  }
}

function closeRiddleModal() {
  const modal = document.getElementById('riddle-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  state.activeRiddleId = null;

  if (bonusCountdownInterval) {
    clearInterval(bonusCountdownInterval);
    bonusCountdownInterval = null;
  }

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

// --- מיני-משחק מובנה ליום השיא: שידוך ניבים ---

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function resetIdiomMatchGame() {
  state.matchGame = {
    selectedIdiomId: null,
    selectedMeaningId: null,
    matchedIds: new Set(),
    shuffledMeanings: shuffleArray(CONFIG.idiomMatchPairs),
  };
  const feedbackEl = document.getElementById('match-feedback');
  if (feedbackEl) feedbackEl.hidden = true;
  renderIdiomMatchGame();
}

function renderIdiomMatchGame() {
  const idiomsCol = document.getElementById('match-idioms-col');
  const meaningsCol = document.getElementById('match-meanings-col');
  const scorePill = document.getElementById('match-score-pill');
  if (!idiomsCol || !meaningsCol) return;

  const { selectedIdiomId, selectedMeaningId, matchedIds, shuffledMeanings } = state.matchGame;
  if (scorePill) {
    scorePill.textContent = `זוגות שנמצאו: ${matchedIds.size} / ${CONFIG.idiomMatchPairs.length}`;
  }

  idiomsCol.innerHTML = '';
  CONFIG.idiomMatchPairs.forEach((pair) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const matched = matchedIds.has(pair.id);
    btn.className = `match-tile${matched ? ' is-matched' : ''}${
      selectedIdiomId === pair.id ? ' is-selected' : ''
    }`;
    btn.disabled = matched;
    btn.textContent = matched ? `✓ ${pair.idiom}` : pair.idiom;
    btn.addEventListener('click', () => handleMatchClick('idiom', pair.id, btn));
    idiomsCol.appendChild(btn);
  });

  meaningsCol.innerHTML = '';
  shuffledMeanings.forEach((pair) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const matched = matchedIds.has(pair.id);
    btn.className = `match-tile${matched ? ' is-matched' : ''}${
      selectedMeaningId === pair.id ? ' is-selected' : ''
    }`;
    btn.disabled = matched;
    btn.textContent = matched ? `✓ ${pair.meaning}` : pair.meaning;
    btn.addEventListener('click', () => handleMatchClick('meaning', pair.id, btn));
    meaningsCol.appendChild(btn);
  });
}

function handleMatchClick(side, pairId, clickedEl) {
  if (side === 'idiom') {
    state.matchGame.selectedIdiomId = pairId;
  } else {
    state.matchGame.selectedMeaningId = pairId;
  }

  const { selectedIdiomId, selectedMeaningId } = state.matchGame;
  if (selectedIdiomId !== null && selectedMeaningId !== null) {
    if (selectedIdiomId === selectedMeaningId) {
      state.matchGame.matchedIds.add(selectedIdiomId);
      state.matchGame.selectedIdiomId = null;
      state.matchGame.selectedMeaningId = null;
      playChime('success');
      renderIdiomMatchGame();

      if (state.matchGame.matchedIds.size === CONFIG.idiomMatchPairs.length) {
        launchConfetti();
        const feedbackEl = document.getElementById('match-feedback');
        if (feedbackEl) {
          feedbackEl.textContent = '🎉 כל הכבוד! שידכתם בהצלחה את כל 6 הניבים העבריים!';
          feedbackEl.hidden = false;
        }
      }
    } else {
      playChime('error');
      clickedEl.classList.add('is-wrong');
      setTimeout(() => {
        state.matchGame.selectedIdiomId = null;
        state.matchGame.selectedMeaningId = null;
        renderIdiomMatchGame();
      }, 360);
    }
  } else {
    renderIdiomMatchGame();
  }
}

// --- משחק שידוך הניבים של יום 6 ---

function renderIdiomGameSection() {
  const leagueId = getActiveLeague();
  const league = getLeagueConfig(leagueId);
  const dates = getLeagueDayDates(leagueId);
  const day6Win = getDayWindowState(5, leagueId);
  const unlocked = day6Win.status === 'open' || day6Win.status === 'teacher';
  const kickerEl = document.getElementById('idiom-day6-kicker');
  const lockedPanel = document.getElementById('idiom-locked-panel');
  const gamePanel = document.getElementById('idiom-game-panel');
  const lockedTitle = document.getElementById('idiom-locked-title') || lockedPanel?.querySelector('.peak-locked__title');
  const lockedDesc = document.getElementById('idiom-locked-desc');
  const shortDay6 = formatShortHebrewDate(dates[5]);

  if (kickerEl) kickerEl.textContent = `🎮 משחק בונוס · יום 6 (${league.shortLabel}: ${shortDay6})`;
  if (lockedPanel) lockedPanel.hidden = unlocked;
  if (gamePanel) gamePanel.hidden = !unlocked;

  if (!unlocked) {
    const day6Date = formatFullHebrewDate(parseLocalDate(dates[5]));
    if (day6Win.status === 'closed') {
      if (lockedTitle) lockedTitle.textContent = `משחק שידוך הניבים של יום 6 (${league.shortLabel}) הסתיים! 🎉`;
      if (lockedDesc) {
        lockedDesc.textContent =
          'תודה לכל מי ששיחקו ופיצחו את הניבים העבריים ביום השישי של שבוע השפה העברית!';
      }
    } else {
      if (lockedTitle) lockedTitle.textContent = `משחק שידוך הניבים ייפתח ביום 6 (${shortDay6})!`;
      if (lockedDesc) {
        lockedDesc.textContent = `במסלול ${league.label}, המשחק ייפתח אוטומטית ב-${day6Date} בשעות ${day6Win.windowLabel} (יום 6 לאתגר). בינתיים המשיכו לפתור חידות ולצבור נקודות לכיתה!`;
      }
    }
  }

  if (unlocked && !state.matchGame.shuffledMeanings.length) {
    resetIdiomMatchGame();
  }
}

function renderCertificateSection() {
  const leagueId = getActiveLeague();
  const league = getLeagueConfig(leagueId);
  const dates = getLeagueDayDates(leagueId);
  const day7Win = getDayWindowState(6, leagueId);
  const unlocked = day7Win.status === 'open' || day7Win.status === 'closed' || day7Win.status === 'teacher';
  const kickerEl = document.getElementById('cert-section-kicker');
  const lockedTitle = document.getElementById('cert-locked-title');
  const lockedPanel = document.getElementById('cert-locked-panel');
  const unlockedContent = document.getElementById('cert-unlocked-content');
  const lockedDesc = document.getElementById('cert-locked-desc');
  const shortDay7 = formatShortHebrewDate(dates[6]);

  if (kickerEl) kickerEl.textContent = `🎓 יום 7 (${league.shortLabel}: ${shortDay7}) · תעודה אישית`;
  if (lockedPanel) lockedPanel.hidden = unlocked;
  if (unlockedContent) unlockedContent.hidden = !unlocked;

  if (!unlocked) {
    const day7Date = formatFullHebrewDate(parseLocalDate(dates[6]));
    const openHourLabel = `${String(CONFIG.dailyOpenHour || 8).padStart(2, '0')}:00`;
    if (lockedTitle) lockedTitle.textContent = `מחולל התעודה ייפתח ביום השביעי (${shortDay7})!`;
    if (lockedDesc) {
      lockedDesc.textContent = `במסלול ${league.label}, המחולל ייפתח אוטומטית ב-${day7Date} בשעה ${openHourLabel}. בינתיים המשיכו לפתור חידות, לאסוף מדבקות ולצבור נקודות לכיתה!`;
    }
  }

  updateCertificatePreview();
}

function renderPeakDaySection() {
  renderIdiomGameSection();
  renderCertificateSection();
}

function renderScheduleList() {
  const listEl = document.getElementById('schedule-list');
  if (!listEl) return;
  listEl.innerHTML = '';

  CONFIG.peakDaySchedule.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'timeline__item';
    li.innerHTML = `
      <span class="timeline__time">${item.time}</span>
      <div>
        <h4 class="timeline__title">${item.title}</h4>
        <p class="timeline__desc">${item.description}</p>
        ${item.location ? `<span class="timeline__location">${item.location}</span>` : ''}
      </div>
    `;
    listEl.appendChild(li);
  });
}

// --- מחולל תעודת אלוף/ת העברית (תצוגה חיה + PDF + PNG) ---

function getCertificateCopy() {
  const isMale = state.certProfile.gender === 'male';
  const total = CONFIG.riddles.length;
  const solved = getSolvedCount();
  const earnedPts = getMyEarnedPoints();
  const trimmedName = state.certProfile.name.trim();
  const trimmedClass = state.certProfile.className.trim();

  const title = isMale ? 'תעודת אלוף העברית' : 'תעודת אלופת העברית';
  const awardedTo = isMale
    ? 'מוענקת בזאת בהערכה רבה לתלמיד'
    : 'מוענקת בזאת בהערכה רבה לתלמידה';

  const solvedVerb = isMale ? 'ופתר' : 'ופתרה';
  const showedVerb = isMale ? 'גילה' : 'גילתה';
  const ptsClause = earnedPts > 0 ? ` וצבר${isMale ? '' : 'ה'} ${earnedPts} נקודות לכיתה` : '';
  const body = `על השתתפות פעילה ומעוררת השראה בשבוע השפה העברית, במהלכו ${showedVerb} סקרנות, יצירתיות ואהבת השפה, ${solvedVerb} ${solved} מתוך ${total} חידות השבוע${ptsClause}.`;

  let rank = '';
  if (solved >= total) {
    rank = isMale ? 'אלוף העברית בהצטיינות יתרה' : 'אלופת העברית בהצטיינות יתרה';
  } else if (solved >= 4) {
    rank = isMale ? 'אלוף העברית' : 'אלופת העברית';
  } else if (solved >= 1) {
    rank = isMale ? 'חוקר השפה העברית' : 'חוקרת השפה העברית';
  } else {
    rank = isMale ? 'משתתף בשבוע השפה העברית' : 'משתתפת בשבוע השפה העברית';
  }

  const todayDateText = new Intl.DateTimeFormat('he-IL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  return {
    title,
    awardedTo,
    displayName: trimmedName || 'שמך יופיע כאן',
    hasRealName: Boolean(trimmedName),
    classLabel: trimmedClass ? `כיתה ${trimmedClass}` : '',
    body,
    rank,
    solved,
    total,
    earnedPts,
    dateText: todayDateText,
  };
}

function updateCertificatePreview() {
  const copy = getCertificateCopy();

  const schoolEl = document.getElementById('cert-school-name');
  const titleEl = document.getElementById('cert-title-text');
  const awardedEl = document.getElementById('cert-awarded-text');
  const nameEl = document.getElementById('cert-student-name');
  const classEl = document.getElementById('cert-student-class');
  const bodyEl = document.getElementById('cert-body-text');
  const rankEl = document.getElementById('cert-rank-badge');
  const sigEl = document.getElementById('cert-signature-label');
  const dateEl = document.getElementById('cert-date-value');
  const formScoreEl = document.getElementById('cert-form-score');

  if (schoolEl) schoolEl.textContent = CONFIG.certificateSchoolLine;
  if (titleEl) titleEl.textContent = copy.title;
  if (awardedEl) awardedEl.textContent = copy.awardedTo;
  if (nameEl) nameEl.textContent = copy.displayName;
  if (classEl) {
    classEl.textContent = copy.classLabel;
    classEl.hidden = !copy.classLabel;
  }
  if (bodyEl) bodyEl.textContent = copy.body;
  if (rankEl) rankEl.textContent = copy.rank;
  if (sigEl) sigEl.textContent = CONFIG.certificateSignature;
  if (dateEl) dateEl.textContent = copy.dateText;
  if (formScoreEl) {
    formScoreEl.textContent = `${copy.solved} מתוך ${copy.total} חידות · ${copy.earnedPts} נקודות לכיתה`;
  }
}

function drawWrappedText(ctx, text, centerX, startY, maxWidth, lineHeight) {
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';

  words.forEach((word) => {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  });
  if (currentLine) lines.push(currentLine);

  lines.forEach((line, index) => {
    ctx.fillText(line, centerX, startY + index * lineHeight);
  });

  return startY + lines.length * lineHeight;
}

async function downloadCertificatePng() {
  const copy = getCertificateCopy();
  if (!copy.hasRealName) {
    const nameInput = document.getElementById('student-name-input');
    if (nameInput) nameInput.focus();
    showToast('אנא הזינו את שם התלמיד/ה לפני הורדת התעודה.');
    return;
  }

  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ממשיכים גם ללא טעינת פונט מלאה
    }
  }

  const width = 1600;
  const height = 1131;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#fffdf9');
  bgGrad.addColorStop(0.65, '#ffffff');
  bgGrad.addColorStop(1, '#f3f8ff');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = 'rgba(14, 165, 233, 0.065)';
  ctx.beginPath();
  ctx.arc(0, 0, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(width, height, 280, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#0e2a47';
  ctx.lineWidth = 10;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 3.5;
  ctx.strokeRect(70, 70, width - 140, height - 140);

  const cornerLen = 36;
  ctx.strokeStyle = '#0e2a47';
  ctx.lineWidth = 5;
  [
    [82, 82, 1, 1],
    [width - 82, 82, -1, 1],
    [82, height - 82, 1, -1],
    [width - 82, height - 82, -1, -1],
  ].forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * cornerLen);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * cornerLen, cy);
    ctx.stroke();
  });

  const emblemX = width / 2;
  const emblemY = 172;
  let drewLogo = false;
  try {
    const logoImg = new Image();
    logoImg.src = 'harel-logo.png';
    await new Promise((resolve, reject) => {
      if (logoImg.complete && logoImg.naturalWidth > 0) resolve();
      else {
        logoImg.onload = resolve;
        logoImg.onerror = reject;
      }
    });
    const maxLogoH = 136;
    const ratio = logoImg.naturalWidth / logoImg.naturalHeight;
    const drawH = maxLogoH;
    const drawW = drawH * ratio;
    ctx.drawImage(logoImg, emblemX - drawW / 2, emblemY - drawH / 2, drawW, drawH);
    drewLogo = true;
  } catch {
    drewLogo = false;
  }

  if (!drewLogo) {
    ctx.beginPath();
    ctx.arc(emblemX, emblemY, 56, 0, Math.PI * 2);
    ctx.fillStyle = '#fef5d4';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#d49a1a';
    ctx.stroke();

    ctx.beginPath();
    ctx.setLineDash([6, 6]);
    ctx.arc(emblemX, emblemY, 44, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#0e2a47';
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#0e2a47';
    ctx.font = '900 56px "Frank Ruhl Libre", Georgia, serif';
    ctx.fillText('ע', emblemX, emblemY + 5);
  }

  ctx.fillStyle = '#0284c7';
  ctx.font = '700 28px "Heebo", sans-serif';
  ctx.fillText(CONFIG.certificateSchoolLine, width / 2, 272);

  ctx.fillStyle = '#0e2a47';
  ctx.font = '900 84px "Frank Ruhl Libre", Georgia, serif';
  ctx.fillText(copy.title, width / 2, 365);

  ctx.fillStyle = '#43586f';
  ctx.font = '600 32px "Assistant", sans-serif';
  ctx.fillText(copy.awardedTo, width / 2, 448);

  ctx.fillStyle = '#0e2a47';
  ctx.font = '900 66px "Heebo", sans-serif';
  ctx.fillText(copy.displayName, width / 2, 536);

  const nameWidth = Math.max(460, Math.min(920, ctx.measureText(copy.displayName).width + 120));
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - nameWidth / 2, 588);
  ctx.lineTo(width / 2 + nameWidth / 2, 588);
  ctx.stroke();

  let nextY = 660;
  if (copy.classLabel) {
    ctx.fillStyle = '#6b7f96';
    ctx.font = '700 30px "Heebo", sans-serif';
    ctx.fillText(copy.classLabel, width / 2, 628);
    nextY = 690;
  }

  ctx.fillStyle = '#334155';
  ctx.font = '600 30px "Assistant", sans-serif';
  const afterBodyY = drawWrappedText(ctx, copy.body, width / 2, nextY, 1120, 46);

  const badgeY = Math.min(870, afterBodyY + 42);
  ctx.font = '800 28px "Heebo", sans-serif';
  const rankTextWidth = ctx.measureText(copy.rank).width;
  const pillW = rankTextWidth + 72;
  const pillH = 54;
  const pillX = width / 2 - pillW / 2;
  const pillY = badgeY - pillH / 2;
  const pillR = 27;
  ctx.fillStyle = '#fef5d4';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(pillX, pillY, pillW, pillH, pillR);
  } else {
    ctx.moveTo(pillX + pillR, pillY);
    ctx.lineTo(pillX + pillW - pillR, pillY);
    ctx.quadraticCurveTo(pillX + pillW, pillY, pillX + pillW, pillY + pillR);
    ctx.lineTo(pillX + pillW, pillY + pillH - pillR);
    ctx.quadraticCurveTo(pillX + pillW, pillY + pillH, pillX + pillW - pillR, pillY + pillH);
    ctx.lineTo(pillX + pillR, pillY + pillH);
    ctx.quadraticCurveTo(pillX, pillY + pillH, pillX, pillY + pillH - pillR);
    ctx.lineTo(pillX, pillY + pillR);
    ctx.quadraticCurveTo(pillX, pillY, pillX + pillR, pillY);
    ctx.closePath();
  }
  ctx.fill();
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#9a6b08';
  ctx.fillText(copy.rank, width / 2, badgeY + 2);

  const footerY = 988;
  const rightSigX = width - 340;
  const leftSigX = 340;

  ctx.strokeStyle = '#17416c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rightSigX - 135, footerY - 12);
  ctx.lineTo(rightSigX + 135, footerY - 12);
  ctx.stroke();

  ctx.fillStyle = '#6b7f96';
  ctx.font = '600 24px "Heebo", sans-serif';
  ctx.fillText(CONFIG.certificateSignature, rightSigX, footerY + 20);

  ctx.fillStyle = '#0e2a47';
  ctx.font = '700 26px "Heebo", sans-serif';
  ctx.fillText(copy.dateText, leftSigX, footerY - 34);

  ctx.beginPath();
  ctx.moveTo(leftSigX - 115, footerY - 12);
  ctx.lineTo(leftSigX + 115, footerY - 12);
  ctx.stroke();

  ctx.fillStyle = '#6b7f96';
  ctx.font = '600 24px "Heebo", sans-serif';
  ctx.fillText('תאריך', leftSigX, footerY + 20);

  const safeName = copy.displayName
    .replace(/[^\u0590-\u05FFa-zA-Z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
  const link = document.createElement('a');
  link.download = `תעודת-שבוע-השפה-העברית-${safeName || 'אישית'}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('התעודה ירדה בהצלחה! 🎉');
}

function handlePrintCertificate() {
  const copy = getCertificateCopy();
  if (!copy.hasRealName) {
    const nameInput = document.getElementById('student-name-input');
    if (nameInput) nameInput.focus();
    showToast('אנא הזינו את שם התלמיד/ה לפני ההדפסה או השמירה כ-PDF.');
    return;
  }
  window.print();
}

// --- לוח דוח ניקוד למורה (טבלה יומית, ייצוא CSV ל-Excel והעתקת סיכום יומי) ---

function renderTeacherReportTable() {
  const tbody = document.getElementById('teacher-report-tbody');
  if (!tbody) return;
  tbody.innerHTML = '';

  const rows = CONFIG.classes
    .map((cls) => {
      const data = state.classScores[cls] || createEmptyClassRecord();
      const total = Number(data.total) || 0;
      const solves = Number(data.solves) || 0;
      const classSize = getClassSize(cls);
      const avgPerStudent = total / classSize;
      const leagueId = getLeagueForClass(cls) || 'junior';
      const leagueLabel = getLeagueConfig(leagueId).shortLabel;
      return { cls, leagueId, leagueLabel, data, total, solves, classSize, avgPerStudent };
    })
    .sort(
      (a, b) =>
        a.leagueId.localeCompare(b.leagueId) ||
        b.avgPerStudent - a.avgPerStudent ||
        b.total - a.total ||
        b.solves - a.solves ||
        a.cls.localeCompare(b.cls, 'he')
    );

  rows.forEach(({ cls, leagueLabel, data, total, solves, classSize, avgPerStudent }) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>כיתה ${cls}</td>
      <td>${leagueLabel}</td>
      <td>${classSize}</td>
      <td>${data.byDay[1] || 0}</td>
      <td>${data.byDay[2] || 0}</td>
      <td>${data.byDay[3] || 0}</td>
      <td>${data.byDay[4] || 0}</td>
      <td>${data.byDay[5] || 0}</td>
      <td>${data.byDay[6] || 0}</td>
      <td>${data.byDay[7] || 0}</td>
      <td>${total}</td>
      <td>${solves}</td>
      <td class="teacher-table__total">${formatAverageScore(avgPerStudent)}</td>
    `;
    tbody.appendChild(tr);
  });
}

function exportTeacherCsv() {
  const header = [
    'כיתה',
    'ליגה',
    'תלמידים',
    'יום 1',
    'יום 2',
    'יום 3',
    'יום 4',
    'יום 5',
    'יום 6',
    'יום 7',
    'סה"כ נקודות',
    'מספר פתרונות',
    'ממוצע לתלמיד',
  ];
  const lines = [header.join(',')];

  const rows = CONFIG.classes
    .map((cls) => {
      const data = state.classScores[cls] || createEmptyClassRecord();
      const total = Number(data.total) || 0;
      const solves = Number(data.solves) || 0;
      const classSize = getClassSize(cls);
      const avgPerStudent = total / classSize;
      const leagueId = getLeagueForClass(cls) || 'junior';
      const leagueLabel = getLeagueConfig(leagueId).shortLabel;
      return { cls, leagueId, leagueLabel, data, total, solves, classSize, avgPerStudent };
    })
    .sort(
      (a, b) =>
        a.leagueId.localeCompare(b.leagueId) ||
        b.avgPerStudent - a.avgPerStudent ||
        b.total - a.total ||
        b.solves - a.solves ||
        a.cls.localeCompare(b.cls, 'he')
    );

  rows.forEach(({ cls, leagueLabel, data, total, solves, classSize, avgPerStudent }) => {
    lines.push(
      [
        `"כיתה ${cls}"`,
        `"${leagueLabel}"`,
        classSize,
        data.byDay[1] || 0,
        data.byDay[2] || 0,
        data.byDay[3] || 0,
        data.byDay[4] || 0,
        data.byDay[5] || 0,
        data.byDay[6] || 0,
        data.byDay[7] || 0,
        total,
        solves,
        formatAverageScore(avgPerStudent),
      ].join(',')
    );
  });

  // הוספת BOM כדי ש-Excel יפתח את העברית בצורה תקינה לחלוטין
  const blob = new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `דוח-ניקוד-שבוע-השפה-העברית-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('דוח הניקוד ירד כקובץ Excel/CSV בהצלחה! 📊');
}

async function copyDailySummaryForTeacher() {
  const juniorWeekly = getSortedClassStandings('weekly', 'junior');
  const seniorWeekly = getSortedClassStandings('weekly', 'senior');

  const lines = [
    `🏆 סיכום ניקוד שבוע השפה העברית — דירוג לפי ממוצע לתלמיד (${new Date().toLocaleDateString('he-IL')})`,
    '',
    "🌟 ליגת כיתות ה'–ו' (22.12–29.12) — מצטבר שבועי:",
    ...juniorWeekly.map(
      (s, i) =>
        `${i + 1}. כיתה ${s.className} — ממוצע ${formatAverageScore(s.avgScore)} נק' לתלמיד (${s.rawScore} נק', ${formatSolvesCount(s.solves)})`
    ),
    '',
    "🌟 ליגת כיתות ז'–ח' (24.12–31.12) — מצטבר שבועי:",
    ...seniorWeekly.map(
      (s, i) =>
        `${i + 1}. כיתה ${s.className} — ממוצע ${formatAverageScore(s.avgScore)} נק' לתלמיד (${s.rawScore} נק', ${formatSolvesCount(s.solves)})`
    ),
  ];

  const text = lines.join('\n');
  try {
    await navigator.clipboard.writeText(text);
    showToast('הסיכום היומי הועתק (מפוצל לפי ליגת ה׳–ו׳ וליגת ז׳–ח׳)! 📋');
  } catch {
    showToast('לא ניתן להעתיק אוטומטית בדפדפן זה — ניתן להוריד CSV במקום.');
  }
}

function addDemoClassScores() {
  CONFIG.classes.forEach((cls) => {
    const leagueId = getLeagueForClass(cls) || 'junior';
    const activeDayId = getCurrentCompetitionDayId(leagueId);
    const entry = ensureClassEntry(cls);
    const todaySolves = Math.floor(Math.random() * 8) + 2;
    const todayBonusSolves = Math.floor(Math.random() * (todaySolves + 1));
    const todayPts = todaySolves * CONFIG.pointsPerRiddle + todayBonusSolves * CONFIG.firstTryBonus;

    entry.byDay[activeDayId] = (entry.byDay[activeDayId] || 0) + todayPts;
    entry.solvesByDay[activeDayId] = (entry.solvesByDay[activeDayId] || 0) + todaySolves;

    const prevDay = activeDayId > 1 ? activeDayId - 1 : 1;
    if (prevDay !== activeDayId) {
      const prevSolves = Math.floor(Math.random() * 10) + 4;
      const prevBonus = Math.floor(Math.random() * (prevSolves + 1));
      const prevPts = prevSolves * CONFIG.pointsPerRiddle + prevBonus * CONFIG.firstTryBonus;
      entry.byDay[prevDay] = (entry.byDay[prevDay] || 0) + prevPts;
      entry.solvesByDay[prevDay] = (entry.solvesByDay[prevDay] || 0) + prevSolves;
    }

    entry.total = Object.values(entry.byDay).reduce((a, b) => a + b, 0);
    entry.solves = Object.values(entry.solvesByDay).reduce((a, b) => a + b, 0);
  });
  saveLocalState();
  renderLeaderboard();
  renderTeacherReportTable();
  renderBoardMode();
  showToast('נוספו נקודות דמה לבדיקת לוח התחרות והדוח! 🎲');
}

// --- 🖨️ מודאל כרזת QR מוכנה להדפסה (עמוד A4 נקי) ---

function openQrPosterModal() {
  const modal = document.getElementById('qr-poster-modal');
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = document.getElementById('qr-modal-close-btn');
  if (closeBtn) closeBtn.focus();
}

function closeQrPosterModal() {
  const modal = document.getElementById('qr-poster-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

function printQrPoster() {
  const svgContainer = document.getElementById('qr-svg-container');
  const qrSvgMarkup = svgContainer ? svgContainer.innerHTML : '';
  const logoUrl = new URL('harel-logo.png', window.location.href).href;
  const win = window.open('', '_blank', 'width=850,height=1100');
  if (!win) {
    showToast('הדפדפן חסם את חלון ההדפסה — אנא אפשרו חלונות קופצים ונסו שוב.');
    return;
  }

  win.document.write(`<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>כרזת QR — שבוע השפה העברית · בית ספר הראל</title>
  <link href="https://fonts.googleapis.com/css2?family=Heebo:wght@500;700;800;900&display=swap" rel="stylesheet" />
  <style>
    @page { size: A4 portrait; margin: 12mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body {
      font-family: 'Heebo', Arial, sans-serif;
      background: #ffffff;
      color: #0e2a47;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 8mm;
    }
    .poster {
      width: 100%;
      max-width: 175mm;
      border: 4px solid #0e2a47;
      border-radius: 26px;
      padding: 13mm 14mm;
      text-align: center;
      background: linear-gradient(180deg, #f0f9ff 0%, #ffffff 55%, #fffbeb 100%);
    }
    .school-logo {
      display: block;
      width: 28mm;
      height: auto;
      margin: 0 auto 5mm;
    }
    .kicker {
      display: inline-block;
      background: #f5c443;
      color: #081e36;
      font-size: 15pt;
      font-weight: 900;
      padding: 5px 22px;
      border-radius: 999px;
      margin-bottom: 6mm;
    }
    h1 {
      font-size: 38pt;
      font-weight: 900;
      color: #0e2a47;
      margin-bottom: 4mm;
      line-height: 1.1;
    }
    .sub {
      font-size: 15pt;
      font-weight: 700;
      color: #334155;
      margin-bottom: 9mm;
    }
    .qr-box {
      width: 86mm;
      height: 86mm;
      margin: 0 auto 8mm;
      padding: 5mm;
      background: #ffffff;
      border: 4px solid #0ea5e9;
      border-radius: 22px;
    }
    .qr-box svg { width: 100%; height: 100%; display: block; }
    .cta {
      font-size: 19pt;
      font-weight: 900;
      color: #0e2a47;
      margin-bottom: 3.5mm;
    }
    .steps {
      font-size: 13pt;
      color: #475569;
      margin-bottom: 6mm;
      line-height: 1.55;
    }
    .url {
      font-size: 13pt;
      font-weight: 800;
      color: #0284c7;
      direction: ltr;
    }
  </style>
</head>
<body>
  <div class="poster">
    <img src="${logoUrl}" alt='סמל בית ספר הראל לוד' class="school-logo" />
    <span class="kicker">בית ספר הראל לוד · כיתות ה'–ח'</span>
    <h1>שבוע השפה העברית</h1>
    <p class="sub">ה'–ו': 22.12–29.12 · ז'–ח': 24.12–31.12 · 7 חידות יומיות · אליפות הליגות!</p>
    <div class="qr-box">${qrSvgMarkup}</div>
    <p class="cta">📱 סרקו עם מצלמת הטלפון והצטרפו לאליפות!</p>
    <p class="steps">בוחרים כיתה · מזינים שם מלא · פותרים את חידת היום וצוברים נקודות לכיתה!</p>
    <p class="url">esti178-sys.github.io/hebrew-language-week</p>
  </div>
  <script>
    window.addEventListener('load', function () {
      setTimeout(function () { window.print(); }, 250);
    });
  </script>
</body>
</html>`);
  win.document.close();
}

// --- מצב בדיקה למורה (מוגן בקוד מורה) ואיפוס ---

function openTeacherPinModal() {
  const pinModal = document.getElementById('teacher-pin-modal');
  const pinInput = document.getElementById('teacher-pin-input');
  const pinError = document.getElementById('teacher-pin-error');
  if (!pinModal) return;

  if (pinInput) pinInput.value = '';
  if (pinError) pinError.hidden = true;
  pinModal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (pinInput) pinInput.focus();
}

function closeTeacherPinModal() {
  const pinModal = document.getElementById('teacher-pin-modal');
  if (!pinModal || pinModal.hidden) return;
  pinModal.hidden = true;
  document.body.style.overflow = '';
}

function setTeacherMode(enabled) {
  if (enabled && !state.teacherMode) {
    // שמירת תמונת מצב לפני הבדיקה — כך שביציאה כל נתוני הבדיקה נמחקים אוטומטית
    preTeacherSnapshot = {
      solvedMeta: JSON.parse(JSON.stringify(state.solvedMeta)),
      solvedBonusMeta: JSON.parse(JSON.stringify(state.solvedBonusMeta)),
      selectedClass: state.selectedClass,
      classScores: JSON.parse(JSON.stringify(state.classScores)),
      certProfile: { ...state.certProfile },
      inventedWord: state.inventedWord ? { ...state.inventedWord } : null,
    };
  }

  state.teacherMode = enabled;

  if (!enabled) {
    state.teacherReportOpen = false;
    closeBoardMode();
    closeQrPosterModal();
    if (preTeacherSnapshot) {
      state.solvedMeta = preTeacherSnapshot.solvedMeta;
      state.solvedBonusMeta = preTeacherSnapshot.solvedBonusMeta || {};
      state.selectedClass = preTeacherSnapshot.selectedClass;
      state.classScores = latestRemoteScores
        ? JSON.parse(JSON.stringify(latestRemoteScores))
        : preTeacherSnapshot.classScores;
      state.certProfile = preTeacherSnapshot.certProfile;
      state.inventedWord = preTeacherSnapshot.inventedWord;
      preTeacherSnapshot = null;

      const heroNameInput = document.getElementById('hero-student-name');
      const modalNameInput = document.getElementById('modal-student-name');
      const nameInput = document.getElementById('student-name-input');
      const classInput = document.getElementById('student-class-input');
      if (heroNameInput) heroNameInput.value = state.certProfile.name;
      if (modalNameInput) modalNameInput.value = state.certProfile.name;
      if (nameInput) nameInput.value = state.certProfile.name;
      if (classInput) classInput.value = state.certProfile.className;
    }
  }

  const banner = document.getElementById('teacher-banner');
  const drawer = document.getElementById('teacher-report-drawer');
  const footerBtn = document.getElementById('teacher-mode-btn');
  const footerResetBtn = document.getElementById('footer-reset-btn');

  if (banner) banner.hidden = !enabled;
  if (drawer) drawer.hidden = !enabled || !state.teacherReportOpen;
  if (footerBtn) {
    footerBtn.setAttribute('aria-pressed', String(enabled));
    footerBtn.textContent = enabled ? 'מצב בדיקה למורה (פעיל)' : 'מצב בדיקה למורה';
  }
  if (footerResetBtn) footerResetBtn.hidden = !enabled;

  closeRiddleModal();
  renderClassPicker();
  renderProgressSummary();
  renderRoadmap();
  renderBadgesShelf();
  renderLeaderboard();
  renderPeakDaySection();
  renderTeacherReportTable();
  updateMascotSpeech();
  updateCertificatePreview();

  showToast(
    enabled
      ? 'מצב בדיקה למורה הופעל — כל 7 החידות, שאלות הבונוס לבית, משחק הניבים ומחולל התעודה פתוחים ללא שמירה!'
      : 'יצאת ממצב בדיקה למורה — נתוני הבדיקה נוקו אוטומטית.'
  );
}

function toggleTeacherReport(open) {
  state.teacherReportOpen = open;
  const drawer = document.getElementById('teacher-report-drawer');
  if (drawer) {
    drawer.hidden = !open;
    if (open) {
      renderTeacherReportTable();
      drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
}

function resetProgressForTesting() {
  state.solvedMeta = {};
  state.solvedBonusMeta = {};
  state.selectedClass = '';
  state.inventedWord = null;
  if (!firebaseApi) {
    state.classScores = createEmptyScoresMap();
  }
  state.certProfile = { name: '', className: '', gender: 'female' };
  preTeacherSnapshot = {
    solvedMeta: {},
    solvedBonusMeta: {},
    selectedClass: '',
    classScores: createEmptyScoresMap(),
    certProfile: { name: '', className: '', gender: 'female' },
    inventedWord: null,
  };

  try {
    Object.values(STORAGE_KEYS).forEach((key) => {
      if (key !== STORAGE_KEYS.SOUND_ENABLED && key !== STORAGE_KEYS.DEVICE_ID) {
        localStorage.removeItem(key);
      }
    });
  } catch {
    // התעלמות שקטה
  }
  // ניקוי עוגיות החידות הפתורות לבדיקת המורה בלבד
  writeCookie(COOKIE_KEYS.SOLVED_IDS, '', -1);
  writeCookie(COOKIE_KEYS.BONUS_IDS, '', -1);

  const heroNameInput = document.getElementById('hero-student-name');
  const modalNameInput = document.getElementById('modal-student-name');
  const nameInput = document.getElementById('student-name-input');
  const classInput = document.getElementById('student-class-input');
  const femaleRadio = document.querySelector('input[name="cert-gender"][value="female"]');
  if (heroNameInput) heroNameInput.value = '';
  if (modalNameInput) modalNameInput.value = '';
  if (nameInput) nameInput.value = '';
  if (classInput) classInput.value = '';
  if (femaleRadio) femaleRadio.checked = true;

  closeRiddleModal();
  closeBoardMode();
  closeQrPosterModal();
  renderClassPicker();
  renderProgressSummary();
  renderRoadmap();
  renderBadgesShelf();
  renderLeaderboard();
  renderTeacherReportTable();
  resetIdiomMatchGame();
  updateMascotSpeech();
  updateCertificatePreview();
  showToast('ההתקדמות והניקוד המקומי אופסו בהצלחה לבדיקה מחדש.');
}

// --- חיבור אירועים ואתחול ---

function bindEvents() {
  // מתג צלילים
  const soundBtn = document.getElementById('sound-toggle-btn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      saveLocalState();
      updateSoundButtonUI();
      if (state.soundEnabled) playChime('success');
    });
  }

  // שדה שם התלמיד/ה בכותרת ובמודאל (מסונכרנים אוטומטית עם התעודה)
  const heroNameInput = document.getElementById('hero-student-name');
  const heroSaveBtn = document.getElementById('hero-save-student-btn');
  const modalNameInput = document.getElementById('modal-student-name');
  if (heroNameInput) {
    heroNameInput.value = state.certProfile.name;
    heroNameInput.addEventListener('input', (e) => {
      syncStudentName(e.target.value);
    });
    heroNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (heroSaveBtn) heroSaveBtn.click();
      }
    });
  }
  if (heroSaveBtn) {
    heroSaveBtn.addEventListener('click', () => {
      if (!hasValidStudentName()) {
        if (heroNameInput) heroNameInput.focus();
        showToast('אנא הקלידו שם פרטי ושם משפחה.');
        return;
      }
      if (!state.selectedClass) {
        showToast('מעולה! עכשיו בחרו את הכיתה שלכם למטה 👇');
        return;
      }
      renderClassPicker();
      updateMascotSpeech();
      showToast(`נרשמת בהצלחה! כל חידה שתפתרו תוסיף נקודות לכיתה ${state.selectedClass} 🏆`);
    });
  }
  if (modalNameInput) {
    modalNameInput.value = state.certProfile.name;
    modalNameInput.addEventListener('input', (e) => {
      syncStudentName(e.target.value);
      renderClassPicker();
    });
  }

  // עריכת פרטים בכותרת (זמינה רק לפני פתרון החידה הראשונה)
  const changeClassBtn = document.getElementById('change-class-btn');
  if (changeClassBtn) {
    changeClassBtn.addEventListener('click', () => {
      const setupFields = document.getElementById('student-setup-fields');
      if (setupFields) setupFields.hidden = !setupFields.hidden;
    });
  }

  // כפתור קיצור מהיר לאתגר של היום
  const heroTodayBtn = document.getElementById('hero-today-challenge-btn');
  if (heroTodayBtn) {
    heroTodayBtn.addEventListener('click', handleHeroTodayClick);
  }

  // מודאל חידה ורמז + לשוניות "דקה של עברית" ו-"בונוס לבית"
  const modal = document.getElementById('riddle-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const doneBtn = document.getElementById('modal-done-btn');
  const hintBtn = document.getElementById('modal-hint-btn');
  const hintText = document.getElementById('modal-hint-text');
  const modalTabRiddle = document.getElementById('modal-tab-riddle');
  const modalTabStory = document.getElementById('modal-tab-story');
  const modalTabBonus = document.getElementById('modal-tab-bonus');
  const modalGoStoryBtn = document.getElementById('modal-go-story-btn');
  const modalGoBonusBtn = document.getElementById('modal-go-bonus-btn');
  const storyBackRiddleBtn = document.getElementById('story-back-riddle-btn');
  const bonusBackRiddleBtn = document.getElementById('bonus-back-riddle-btn');

  if (closeBtn) closeBtn.addEventListener('click', closeRiddleModal);
  if (doneBtn) doneBtn.addEventListener('click', closeRiddleModal);
  if (modalTabRiddle) modalTabRiddle.addEventListener('click', () => setRiddleModalTab('riddle'));
  if (modalTabStory) modalTabStory.addEventListener('click', () => setRiddleModalTab('story'));
  if (modalTabBonus) modalTabBonus.addEventListener('click', () => setRiddleModalTab('bonus'));
  if (modalGoStoryBtn) modalGoStoryBtn.addEventListener('click', () => setRiddleModalTab('story'));
  if (modalGoBonusBtn) modalGoBonusBtn.addEventListener('click', () => setRiddleModalTab('bonus'));
  if (storyBackRiddleBtn) storyBackRiddleBtn.addEventListener('click', () => setRiddleModalTab('riddle'));
  if (bonusBackRiddleBtn) bonusBackRiddleBtn.addEventListener('click', () => setRiddleModalTab('riddle'));
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeRiddleModal();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeRiddleModal();
      closeTeacherPinModal();
      closeBoardMode();
      closeQrPosterModal();
    }
  });

  if (hintBtn && hintText) {
    hintBtn.addEventListener('click', () => {
      const willShow = hintText.hidden;
      hintText.hidden = !willShow;
      hintBtn.setAttribute('aria-expanded', String(willShow));
      hintBtn.textContent = willShow ? '💡 הסתרת הרמז' : '💡 צריכים רמז קטן?';
    });
  }

  // כרטיסיית מילת היום מתהפכת
  const flipCard = document.getElementById('word-flip-card');
  const prevWordBtn = document.getElementById('word-prev-btn');
  const nextWordBtn = document.getElementById('word-next-btn');

  if (flipCard) {
    flipCard.addEventListener('click', () => {
      const flipped = flipCard.classList.toggle('is-flipped');
      flipCard.setAttribute('aria-pressed', String(flipped));
    });
  }
  if (prevWordBtn) {
    prevWordBtn.addEventListener('click', () => {
      state.wordIndex = (state.wordIndex - 1 + CONFIG.wordsOfTheDay.length) % CONFIG.wordsOfTheDay.length;
      renderWordOfTheDay();
    });
  }
  if (nextWordBtn) {
    nextWordBtn.addEventListener('click', () => {
      state.wordIndex = (state.wordIndex + 1) % CONFIG.wordsOfTheDay.length;
      renderWordOfTheDay();
    });
  }

  // טאבים בלוח התחרות בין הכיתות
  const todayTabBtn = document.getElementById('tab-today-scores');
  const weeklyTabBtn = document.getElementById('tab-weekly-scores');
  if (todayTabBtn) {
    todayTabBtn.addEventListener('click', () => {
      state.leaderboardTab = 'today';
      renderLeaderboard();
    });
  }
  if (weeklyTabBtn) {
    weeklyTabBtn.addEventListener('click', () => {
      state.leaderboardTab = 'weekly';
      renderLeaderboard();
    });
  }
  document.querySelectorAll('.grade-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.leaderboardGradeFilter = btn.dataset.grade || 'all';
      renderLeaderboard();
    });
  });

  // משחק שידוך ניבים
  const matchResetBtn = document.getElementById('match-reset-btn');
  if (matchResetBtn) matchResetBtn.addEventListener('click', resetIdiomMatchGame);

  // טופס תעודה
  const nameInput = document.getElementById('student-name-input');
  const classInput = document.getElementById('student-class-input');
  const genderRadios = document.querySelectorAll('input[name="cert-gender"]');
  const pngBtn = document.getElementById('download-png-btn');
  const printBtn = document.getElementById('print-pdf-btn');

  if (nameInput) {
    nameInput.value = state.certProfile.name;
    nameInput.addEventListener('input', (e) => {
      syncStudentName(e.target.value);
    });
  }
  if (classInput) {
    classInput.value = state.certProfile.className;
    classInput.addEventListener('input', (e) => {
      state.certProfile.className = e.target.value;
      saveLocalState();
      updateCertificatePreview();
    });
  }
  genderRadios.forEach((radio) => {
    radio.checked = radio.value === state.certProfile.gender;
    radio.addEventListener('change', (e) => {
      if (e.target.checked) {
        state.certProfile.gender = e.target.value;
        saveLocalState();
        updateCertificatePreview();
      }
    });
  });

  if (pngBtn) pngBtn.addEventListener('click', downloadCertificatePng);
  if (printBtn) printBtn.addEventListener('click', handlePrintCertificate);

  // מודאל קוד כניסה למורה
  const pinModal = document.getElementById('teacher-pin-modal');
  const pinForm = document.getElementById('teacher-pin-form');
  const pinInput = document.getElementById('teacher-pin-input');
  const pinError = document.getElementById('teacher-pin-error');
  const pinCloseBtn = document.getElementById('pin-modal-close-btn');
  const pinCancelBtn = document.getElementById('pin-modal-cancel-btn');

  if (pinCloseBtn) pinCloseBtn.addEventListener('click', closeTeacherPinModal);
  if (pinCancelBtn) pinCancelBtn.addEventListener('click', closeTeacherPinModal);
  if (pinModal) {
    pinModal.addEventListener('click', (event) => {
      if (event.target === pinModal) closeTeacherPinModal();
    });
  }
  if (pinForm) {
    pinForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const entered = (pinInput?.value || '').trim();
      if (!CONFIG.teacherPin || entered === String(CONFIG.teacherPin)) {
        closeTeacherPinModal();
        setTeacherMode(true);
      } else {
        if (pinError) pinError.hidden = false;
        if (pinInput) {
          pinInput.value = '';
          pinInput.focus();
        }
      }
    });
  }

  // בורר מסלול חטיבות (ה'–ו' / ז'–ח') במפת המסע
  document.querySelectorAll('#roadmap-league-switcher .league-switch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLeague = btn.dataset.league === 'senior' ? 'senior' : 'junior';
      setActiveLeague(targetLeague, true);
    });
  });

  // מסך הקרנה ללוח (טלוויזיית מסדרון / לוח כיתה)
  const bannerBoardBtn = document.getElementById('banner-board-btn');
  const boardCloseBtn = document.getElementById('board-close-btn');
  const boardTabToday = document.getElementById('board-tab-today');
  const boardTabWeekly = document.getElementById('board-tab-weekly');
  const boardLeagueJunior = document.getElementById('board-league-junior');
  const boardLeagueSenior = document.getElementById('board-league-senior');

  if (bannerBoardBtn) bannerBoardBtn.addEventListener('click', openBoardMode);
  if (boardCloseBtn) boardCloseBtn.addEventListener('click', closeBoardMode);
  if (boardTabToday) {
    boardTabToday.addEventListener('click', () => {
      state.boardTab = 'today';
      renderBoardMode();
    });
  }
  if (boardTabWeekly) {
    boardTabWeekly.addEventListener('click', () => {
      state.boardTab = 'weekly';
      renderBoardMode();
    });
  }
  if (boardLeagueJunior) {
    boardLeagueJunior.addEventListener('click', () => {
      state.boardLeague = 'junior';
      renderBoardMode();
    });
  }
  if (boardLeagueSenior) {
    boardLeagueSenior.addEventListener('click', () => {
      state.boardLeague = 'senior';
      renderBoardMode();
    });
  }

  // מודאל כרזת QR להדפסה
  const bannerQrBtn = document.getElementById('banner-qr-btn');
  const qrModal = document.getElementById('qr-poster-modal');
  const qrCloseBtn = document.getElementById('qr-modal-close-btn');
  const qrDoneBtn = document.getElementById('qr-modal-done-btn');
  const printQrBtn = document.getElementById('print-qr-poster-btn');

  if (bannerQrBtn) bannerQrBtn.addEventListener('click', openQrPosterModal);
  if (qrCloseBtn) qrCloseBtn.addEventListener('click', closeQrPosterModal);
  if (qrDoneBtn) qrDoneBtn.addEventListener('click', closeQrPosterModal);
  if (printQrBtn) printQrBtn.addEventListener('click', printQrPoster);
  if (qrModal) {
    qrModal.addEventListener('click', (event) => {
      if (event.target === qrModal) closeQrPosterModal();
    });
  }

  // כפתורי מצב מורה ודוח ניקוד
  const teacherModeBtn = document.getElementById('teacher-mode-btn');
  const bannerExitBtn = document.getElementById('banner-exit-btn');
  const bannerResetBtn = document.getElementById('banner-reset-btn');
  const footerResetBtn = document.getElementById('footer-reset-btn');
  const bannerReportBtn = document.getElementById('banner-report-btn');
  const closeReportBtn = document.getElementById('close-report-btn');
  const bannerDemoBtn = document.getElementById('banner-demo-btn');
  const exportCsvBtn = document.getElementById('export-csv-btn');
  const copySummaryBtn = document.getElementById('copy-daily-summary-btn');

  if (teacherModeBtn) {
    teacherModeBtn.addEventListener('click', () => {
      if (state.teacherMode) {
        setTeacherMode(false);
      } else if (CONFIG.teacherPin) {
        openTeacherPinModal();
      } else {
        setTeacherMode(true);
      }
    });
  }
  if (bannerExitBtn) bannerExitBtn.addEventListener('click', () => setTeacherMode(false));
  if (bannerResetBtn) bannerResetBtn.addEventListener('click', resetProgressForTesting);
  if (footerResetBtn) footerResetBtn.addEventListener('click', resetProgressForTesting);
  if (bannerReportBtn) {
    bannerReportBtn.addEventListener('click', () => toggleTeacherReport(!state.teacherReportOpen));
  }
  if (closeReportBtn) closeReportBtn.addEventListener('click', () => toggleTeacherReport(false));
  if (bannerDemoBtn) bannerDemoBtn.addEventListener('click', addDemoClassScores);
  if (exportCsvBtn) exportCsvBtn.addEventListener('click', exportTeacherCsv);
  if (copySummaryBtn) copySummaryBtn.addEventListener('click', copyDailySummaryForTeacher);
}

function initApp() {
  loadStateFromStorage();

  // קביעת הליגה הפעילה כברירת מחדל לפי הכיתה שנבחרה או לפי התאריך הנוכחי
  const classLeague = getLeagueForClass(state.selectedClass);
  if (classLeague) {
    state.activeLeague = classLeague;
    state.leaderboardGradeFilter = classLeague;
  } else {
    const todayIso = getIsraelClock().isoDate;
    const defaultLeague = todayIso >= '2026-12-30' ? 'senior' : 'junior';
    state.activeLeague = defaultLeague;
    state.leaderboardGradeFilter = defaultLeague;
  }

  if (IS_DAY1_PREVIEW) {
    const previewBanner = document.getElementById('preview-banner');
    if (previewBanner) previewBanner.hidden = false;
  }

  // מילת היום מתחילה אוטומטית לפי היום הנוכחי של המסלול הפעיל
  state.wordIndex = (getCurrentCompetitionDayId(getActiveLeague()) - 1) % CONFIG.wordsOfTheDay.length;

  const eyebrow = document.getElementById('school-eyebrow');
  if (eyebrow) eyebrow.textContent = CONFIG.schoolSubtitle;

  updateSoundButtonUI();
  bindEvents();
  initCountdown();
  renderClassPicker();
  renderProgressSummary();
  renderRoadmap();
  renderBadgesShelf();
  renderWordOfTheDay();
  renderLeaderboard();
  renderPeakDaySection();
  updateMascotSpeech();
  cloudInitPromise = initCloudSync();

  if (IS_DIRECT_BOARD) {
    openBoardMode();
  }

  const getScheduleSignature = () => {
    const league = getActiveLeague();
    const daysSig = CONFIG.riddles.map((_, idx) => getDayWindowState(idx, league).status).join(',');
    const bonusSig = CONFIG.riddles.map((r) => getBonusWindowState(r.id, league).status).join(',');
    const dateSig = getIsraelClock().isoDate;
    return `${league}|${dateSig}|${daysSig}|${bonusSig}`;
  };
  let lastScheduleSig = getScheduleSignature();

  // רענון אוטומטי רק ברגע שמצב פתיחה או סגירה משתנה באמת (08:00 / 13:00 / 14:00 / 16:00 / 17:00)
  setInterval(() => {
    if (state.teacherMode) return;
    const nextSig = getScheduleSignature();
    if (nextSig !== lastScheduleSig) {
      lastScheduleSig = nextSig;
      renderRoadmap();
      renderPeakDaySection();
      renderLeaderboard();
      renderBoardMode();
    }
  }, 30000);
}

document.addEventListener('DOMContentLoaded', initApp);
