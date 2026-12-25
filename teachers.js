/* ==========================================================================
   ליגת המורות + דאשבורד דוחות חי למארגנת — שבוע השפה העברית · בית ספר הראל לוד
   קובץ עצמאי לחלוטין: לא משנה את אתר התלמידים (index.html / script.js).
   משתמש באותו Firebase (hebrew-language-week) עם קידומת TCH_ למורות.
   ========================================================================== */

const TEACHER_CONFIG = {
  pin: '2026',
  firebaseConfig: {
    apiKey: 'AIzaSyBsM09nV9G1c4Q_L6fR6o2K3y8f9x3x6hI', // overwritten below with exact repo config
    authDomain: 'hebrew-language-week.firebaseapp.com',
    projectId: 'hebrew-language-week',
    storageBucket: 'hebrew-language-week.firebasestorage.app',
    messagingSenderId: '803413993762',
    appId: '1:803413993762:web:20e929852f0258f7be5d7b',
    measurementId: 'G-9P4DYV46L0',
  },
  dayDates: [
    '2026-12-24', // יום 1 — חמישי 24.12 (10:00–22:00)
    '2026-12-25', // יום 2 — שישי 25.12 (10:00–15:00)
    '2026-12-27', // יום 3 — ראשון 27.12 (10:00–22:00)
    '2026-12-28', // יום 4 — שני 28.12 (10:00–22:00)
    '2026-12-29', // יום 5 — שלישי 29.12 (10:00–22:00)
    '2026-12-30', // יום 6 — רביעי 30.12 (10:00–22:00)
    '2026-12-31', // יום 7 — חמישי 31.12 (10:00–22:00)
  ],
  classSizes: {
    "ה'1": 24,
    "ה'4": 23,
    "ו'1": 25,
    "ו'4": 26,
    "ו'5": 30,
    "ז'1": 25,
    "ז'4": 23,
    "ז'5": 21,
    "ז'6": 21,
    "ח'1": 23,
    "ח'2": 27,
    "ח'3": 15,
    "ח'4": 22,
  },
  leagues: {
    junior: {
      id: 'junior',
      label: "ה'–ו'",
      classes: ["ה'1", "ה'4", "ו'1", "ו'4", "ו'5"],
      dayDates: ['2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-27', '2026-12-28', '2026-12-29'],
    },
    senior: {
      id: 'senior',
      label: "ז'–ח'",
      classes: ["ז'1", "ז'4", "ז'5", "ז'6", "ח'1", "ח'2", "ח'3", "ח'4"],
      dayDates: ['2026-12-24', '2026-12-25', '2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31'],
    },
  },
  days: [
    {
      id: 1,
      dayLabel: 'יום 1',
      story: {
        title: 'מילים שנולדו בזכות בן-יהודה — ומילים שהמיתוס המציא',
        paragraphs: [
          'נהוג לייחס לאליעזר בן-יהודה מאות מילים עבריות, אך בפועל חלק גדול מהחידושים המפורסמים ביותר נולדו בידי עמיתיו, בני משפחתו ואפילו דורות מאוחר יותר. עם זאת, מילים כמו "מִלּוֹן", "גְּלִידָה", "רִבָּה", "בּוּבָּה" ו"עִתּוֹן" אכן נקשרו ישירות לחידושיו ולעיתוניו.',
          'לעומת זאת, מילים רבות שרבים בטוחים שבן-יהודה המציא — או שאושרו באקדמיה — הן בכלל מיתוסים חביבים! כך למשל "נַמְנֶמֶת" לפיג\'מה מעולם לא אושרה רשמית, ו"שח-רחוק" לטלפון נדחה בוועד הלשון ונשאר כקוריוז היסטורי.',
        ],
        highlight: 'טיפ לקפה של הבוקר: בפעם הבאה שמישהו אומר "האקדמיה החליטה ש...", שווה לבדוק — לא פעם מדובר בשמועה משעשעת!',
      },
      easy: {
        type: 'mc',
        badge: 'אמריקאית · מקור ביטוי',
        question: 'כולם אומרים "יוצא דופן" כדי לתאר משהו חריג או מיוחד — אבל מה הפירוש המקורי והמילולי של הביטוי בתלמוד?',
        options: [
          'עץ שצמח מחוץ לגדר הכרם ונחשב חריג מבחינה הלכתית',
          'תינוק שנולד בניתוח קיסרי (שיצא דרך דופן הבטן)',
          'תלמיד שנכנס לבית המדרש מהצד ולא מהפתח הראשי',
          'כלי חרס שנעשה מחוץ לתבנית וצורתו אינה סימטרית',
        ],
        correctIndex: 1,
        hint: 'חשבו על המשמעות המילולית של המילה "דופן" בהקשר של לידה.',
        didYouKnow: 'בתלמוד, "יוצא דופן" הוא ולד שנולד דרך דופן הבטן ולא בדרך הטבע — ומשם התגלגל הביטוי לכל דבר חריג וייחודי.',
      },
      hard: {
        type: 'mc',
        badge: 'אמריקאית · מקור ביטוי ומפנה מפתיע',
        question: 'כולנו אומרים "לא דובים ולא יער" כדי לומר "לא היה ולא נברא". מאיפה הגיע הביטוי המוזר הזה לעברית?',
        options: [
          'ממשל אירופי עתיק על צייד שטעה ביער והמציא סיפור על דוב',
          "מספר מלכים ב' — שם דווקא הופיעו דובים מהיער, והביטוי התגלגל למשמעות הפוכה",
          "מהמילה הארמית 'יערה' שפירושה חלת דבש, שנמכרה לצד פרוות דובים",
          'מהלצה עממית של סוחרים בגליציה על עיירה קטנה ללא יערות',
        ],
        correctIndex: 1,
        hint: 'המקור הוא דווקא סיפור תנ"כי על הנביא אלישע.',
        didYouKnow: "בספר מלכים ב' (פרק ב') מסופר על שתי דובות שיצאו מן היער. ביידיש ובעברית החדשה התהפך הדימוי לביטוי ספקני שפירושו: 'דבר כזה לא קרה כלל'.",
      },
    },
    {
      id: 2,
      dayLabel: 'יום 2',
      story: {
        title: 'כשהביטוי אומר בדיוק את ההפך ממה שהתכוון במקור',
        paragraphs: [
          'שפה היא יצור חי — ולכן לא מעט ביטויים עבריים משנים משמעות לחלוטין עם השנים. אם היינו פוגשים דובר עברית מתקופת התנ"ך ואומרים לו "תודה רבה, יצאתי בשן ועין", הוא היה מניח שהפכנו לבני חורין!',
          'כך גם במילה "להתפעל" או בביטוי "יוצא דופן" (שפגשתן אתמול). אפילו "בעין יפה" ו"עין הרע" עברו גלגולים תרבותיים מרתקים לאורך הדורות.',
        ],
        highlight: 'מכירים ביטוי שנשמע שונה לגמרי כשהוא נלקח כפשוטו? זה כמעט תמיד סימן להיסטוריה לשונית עתיקה ומפתיעה.',
      },
      easy: {
        type: 'open',
        badge: 'פתוחה · ערבוב אותיות (אנגרם)',
        question: 'שלוש אותיות שאם מערבבים אותן: הדבר שבלעדיו קשה לדמיין כיתה — הופך למה שמקבלים כשזוכים בתחרות. (מספיק לכתוב אחת מהמילים או את שתיהן)',
        accepted: ['פרס', 'ספר', 'ספרפרס', 'פרסספר', 'ספרופרס', 'פרסוספר', 'ספר ופרס', 'פרס וספר'],
        displayAnswer: 'סֵפֶר ↔ פְּרָס (ס, פ, ר)',
        hint: 'האותיות הן ס\', פ\', ר\'.',
        didYouKnow: 'אנגרם מושלם של 3 אותיות: סֵפֶר ↔ פְּרָס!',
      },
      hard: {
        type: 'open',
        badge: 'פתוחה · אנגרם מתקדם (4 אותיות)',
        question: 'אותן 4 אותיות בדיוק: בסידור אחד — פתגם קצר וחכם; בסידור אחר — קללה. מי צמד המילים? (אפשר לכתוב אחת מהן או את שתיהן)',
        accepted: ['אמרה', 'מארה', 'אמרהמארה', 'מארהאמרה', 'אמרה ומארה', 'מארה ואמרה'],
        displayAnswer: 'אִמְרָה ↔ מְאֵרָה (א, מ, ר, ה)',
        hint: 'פתגם הוא אִמְרָה... ואיך קוראים לקללה מאותן 4 אותיות?',
        didYouKnow: 'אותן 4 אותיות (א, מ, ר, ה) יוצרות הפכים מוחלטים: אִמְרָה (דבר חוכמה) מול מְאֵרָה (קללה)!',
      },
    },
    {
      id: 3,
      dayLabel: 'יום 3',
      story: {
        title: 'אותיות קטנות, משמעות גדולה: שלוש טעויות שכמעט כולנו עושים',
        paragraphs: [
          'גם אנשי חינוך וכותבים מנוסים נופלים לפעמים בשלוש מלכודות עבריות קלאסיות: הראשונה — "כמעט ולא" (בתקן אומרים "כמעט לא", בלי ו\' החיבור!). השנייה — "הודות ל-" לתיאור דבר שלילי (הודות ל- מתאים רק לדבר חיובי; למצב שלילי אומרים "בגלל" או "עקב").',
          'והשלישית? "שני שופטות" או "שבעה תעודות" — התאמת שם המספר! הטריק הכי נוח לכיתה: לבדוק תמיד את צורת היחיד (תעודה אחת = נקבה ← שבע תעודות).',
        ],
        highlight: 'שינוי של אות אחת קטנה (כמעט לא / בגלל / שבע) — וכל הטקסט נראה מלוטש וחד פי כמה!',
      },
      easy: {
        type: 'mc',
        badge: 'אמריקאית · טעות נפוצה בביטוי',
        question: 'בביטוי "לשקוט על השמרים" (להיות שאנן ולא להתקדם) — על אילו "שמרים" מדובר בכלל?',
        options: [
          'שומרי לילה ששתקו במשמרת כשהעיר הייתה שקטה',
          'שמרי אפייה יבשים שנשכחו במדף ללא שימוש',
          'משקעי היין (שמרי היין) ששוקעים בתחתית החבית כשהיין עומד בלי תנועה',
          'תבלינים מיובשים שנשמרו בכד חרס סגור לאורך החורף',
        ],
        correctIndex: 2,
        hint: 'הפסוק המקורי בספר ירמיהו עוסק בחבית של יין.',
        didYouKnow: 'בספר ירמיהו נאמר: "וְשֹׁקֵט הוּא אֶל־שְׁמָרָיו" — יין שלא מוזז ושוקט על המשקעים שלו.',
      },
      hard: {
        type: 'mc',
        badge: 'אמריקאית · אטימולוגיה והלחם בסיסים',
        question: 'איזו מילה מבין הבאות נוצרה במקור כ"הלחם בסיסים" (חיבור של שתי מילים עבריות יחד)?',
        options: [
          'בַּרְזֶל (נראה כמו חיבור, אך זו מילה שמית עתיקה)',
          'קַנְקַן (מילה עתיקה מן התלמוד והאכדית)',
          'חַיְדַּק (חיבור של המילים חַי + דַּק)',
          'זַלְזַל (מילה מקראית לשיח/ענף גפן)',
        ],
        correctIndex: 2,
        hint: 'חשבו על יצור זעיר שחי — מורכב משתי מילים קצרות מאוד!',
        didYouKnow: 'רובנו בטוחים ש"חיידק" הוא שורש קדום, אבל זהו הלחם בסיסים מבריק של המילים "חַי" ו-"דַּק".',
      },
    },
    {
      id: 4,
      dayLabel: 'יום 4',
      story: {
        title: 'שורש אחד, עולם שלם: הפלא של המשקלים העבריים',
        paragraphs: [
          'אחד הדברים הכי מופלאים בעברית הוא היכולת לייצר עשרות מילים מאותו שורש בן 3 אותיות. קחו לדוגמה את השורש ס-פ-ר: ספר, סופר, סיפור, ספרייה, ספרות, מספר, מספריים — כולם יושבים על אותו עץ לשוני!',
          'ומה לגבי פוליסמיה (רב-משמעות)? מילים קצרות כמו "קרן", "כנף", "עין" ו"פנים" חיות בעברית כבר אלפי שנים — ובכל דור מצמיחות לעצמן משמעות חדשה בעולמות של טכנולוגיה, כלכלה, ספורט ופוליטיקה.',
        ],
        highlight: 'כשאנחנו מלמדים תלמידים שורש אחד לעומק — אנחנו נותנים להם מפתח לפענח עשרות מילים חדשות לבד.',
      },
      easy: {
        type: 'open',
        badge: 'פתוחה · מילה אחת, 4 עולמות',
        question: 'מה משותף לשמש, לאייל, לכדורגל ולבנק?',
        accepted: ['קרן', 'הקרן'],
        displayAnswer: 'קֶרֶן (קרן שמש · קרן אייל · בעיטת קרן · קרן חיסכון/השקעה)',
        hint: 'מילה בת 3 אותיות שמתחילה באות ק\'.',
        didYouKnow: 'מילה עברית אחת — ארבעה עולמות שונים לגמרי: טבע, חיות, ספורט וכלכלה!',
      },
      hard: {
        type: 'open',
        badge: 'פתוחה · מילה אחת, 4 עולמות',
        question: 'מה משותף למטוס, לעוף, לבניין ולפוליטיקה?',
        accepted: ['כנף', 'הכנף', 'כנפיים', 'הכנפיים'],
        displayAnswer: 'כָּנָף (כנף מטוס · כנף עוף · כנף בבניין · כנף ימין/שמאל בפוליטיקה)',
        hint: 'מילה בת 3 אותיות שמתחילה באות כ\'.',
        didYouKnow: 'מילה מקראית עתיקה שמלווה אותנו עד לכותרות החדשות ולעולם התעופה!',
      },
    },
    {
      id: 5,
      dayLabel: 'יום 5',
      story: {
        title: 'מילים שטיילו אלינו משפות אחרות — ונשמעות הכי עבריות שיש',
        paragraphs: [
          'העברית תמיד ידעה לאמץ מילים בחן ולהפוך אותן לחלק בלתי נפרד ממנה. למשל, "פַּרְדֵּס" הגיעה בכלל מפרסית עתיקה (ומשם גם התגלגלה לאנגלית כ-Paradise!), "אִצְטְרוּבָּל" הגיעה מיוונית, ו"אִמָּא" ו"אַבָּא" הן מתנה מארמית.',
          'גם היום, כשאנחנו חושבים על מילים שנשמעות "לועזיות", מתגלה לא פעם שהדרך היא דווקא הפוכה: המילים האנגליות Camel (גָּמָל), Cinnamon (קִנָּמוֹן) ו-Alphabet (אָלֶף-בֵּית) יצאו מהמרחב השמי והעברי היישר לעולם!',
        ],
        highlight: 'כל מילה בשפה שלנו היא כמו דרכון מלא בחותמות של תרבויות, תקופות ומפגשים.',
      },
      easy: {
        type: 'open',
        badge: 'פתוחה · היפוך אותיות',
        question: 'שלוש אותיות: מימין לשמאל זה כלי שנמצא על הכיריים, ומשמאל לימין זה משהו עדין ששומר לנו על העין. מי המילים? (מספיק לכתוב אחת או את שתיהן)',
        accepted: ['סיר', 'ריס', 'סירריס', 'ריססיר', 'סיר וריס', 'ריס וסיר'],
        displayAnswer: 'סִיר ↔ רִיס (אותיות: ס, י, ר)',
        hint: 'מה יש על הכיריים? ס-י-ר! ועכשיו קראו הפוך.',
        didYouKnow: 'סִיר ו-רִיס הן היפוך מושלם — אותן שלוש אותיות בסדר הפוך!',
      },
      hard: {
        type: 'open',
        badge: 'פתוחה · היפוך אותיות למורות',
        question: 'שלוש אותיות: מימין לשמאל — מה שמצפים לו בסוף החודש; משמאל לימין — אוסף של ציוד ונכסים שרוכשים לארגון. מי המילים?',
        accepted: ['שכר', 'רכש', 'שכררכש', 'רכששכר', 'שכר ורכש', 'רכש ושכר'],
        displayAnswer: 'שָׂכָר ↔ רֶכֶשׁ (אותיות: ש, כ, ר)',
        hint: 'המילה הראשונה היא משכורת (ב-3 אותיות). הפכו את סדר האותיות!',
        didYouKnow: 'שָׂכָר (תשלום חודשי) ↔ רֶכֶשׁ (רכישת ציוד ונכסים) — היפוך מושלם!',
      },
    },
    {
      id: 6,
      dayLabel: 'יום 6',
      story: {
        title: 'החידושים הכי מפתיעים של האקדמיה ללשון לשנות האלפיים',
        paragraphs: [
          'רבים חושבים שהאקדמיה ללשון עוסקת רק בחוקים עתיקים, אבל בכל שנה היא מחדשת עשרות מילים לעולם העכשווי: במקום "פודקאסט" יש לנו "הֶסְכֵּת" (אושר בתש"ף), במקום "בינג\'" — "צְפִיַּת רֶצֶף", ובמקום "אפליקציה" — "יִשּׂוּמוֹן".',
          'המפתיע מכל? האקדמיה אפילו מזמינה תלמידים, מורים והורים לשלוח הצעות לחידושי מילים דרך האתר שלה — וחלק גדול מן החידושים המצליחים ביותר התחילו מהצעה אישית של אזרח סקרן.',
        ],
        highlight: 'מילת החידוש של השנה בפי הילדים שלכן: אילו מילים לדעתכן חייבות חלופה עברית טובה יותר?',
      },
      easy: {
        type: 'mc',
        badge: 'אמריקאית · מקור ביטוי מהתנ"ך',
        question: 'במקור בתנ"ך, הביטוי "יצא בשן ועין" לא תיאר מישהו שניצל בקושי רב — אלא דווקא משהו טוב! מה קרה לעבד ש"יצא בשן ועין"?',
        options: [
          'שילם קנס כבד כדי לפדות את עצמו מעבדות',
          'ניצל בעור שיניו מקרב וחזר לביתו פצוע אך בחיים',
          'ויתר על חלק מירושתו תמורת שלום עם אדונו',
          'שוחרר לחופשי כפיצוי על פגיעה שפגע בו אדונו',
        ],
        correctIndex: 3,
        hint: 'ספר שמות פרק כ"א קובע חוק הגנה מפתיע לטובת עבד שנפגע.',
        didYouKnow: 'במקור: "וְשִׁלְּחוֹ לְחָפְשִׁי תַּחַת עֵינוֹ / שִׁנּוֹ" — העבד יצא לחופשי!',
      },
      hard: {
        type: 'mc',
        badge: 'אמריקאית · עין חדה לשיבושי לשון',
        question: 'באיזה מהמשפטים הבאים העברית תקנית לחלוטין (ללא אף שיבוש לשוני)?',
        options: [
          'בשבוע השפה יחולקו שבעה תעודות הצטיינות למצטיינים.',
          'השנה כמעט ולא נרשמו שגיאות כתיב במחברות התלמידים.',
          'הודות לגשם שירד הבוקר נאלצנו לבטל את הטיול.',
          'חמישה עטים כחולים ושתי מחברות חדשות מונחים על השולחן.',
        ],
        correctIndex: 3,
        hint: 'בדקו היטב: מין של "תעודה", הכלל של "כמעט לא", ומתי משתמשים ב-"הודות ל-".',
        didYouKnow: 'א. שבע תעודות (נקבה) · ב. כמעט לא (בלי ו\') · ג. "הודות ל-" רק לדבר חיובי · ד. תקני לחלוטין!',
      },
    },
    {
      id: 7,
      dayLabel: 'יום 7',
      story: {
        title: 'תודה על שבוע של עברית: שפה חיה, סקרנית ומחברת',
        paragraphs: [
          'הגענו ליום האחרון של ליגת המורות! תודה לכל אחת ואחת שלקחה דקה בבוקר, חייכה, התייעצה בחדר המורים, הפעילה את הראש — ונתנה דוגמה אישית נהדרת לתלמידים על סקרנות ואהבה לשפה העברית.',
          'העברית שלנו נשארת צעירה, עשירה ומפתיעה בדיוק בזכות הרגעים הקטנים האלה — מילה אחת טובה, סיפור קצר, וצחוק משותף סביב השולחן בחדר המורים.',
        ],
        highlight: 'מוזמנות לבדוק את טבלת המובילות ואת הדוחות להפקת הודעת הסיכום ותמונת הפודיום החגיגית לחדר המורים!',
      },
      easy: {
        type: 'open',
        badge: 'פתוחה · חידת היגיון לסיום',
        question: 'ככל שאני גדלה יותר — כך רואים בה פחות. מה אני?',
        accepted: ['חושך', 'חשכה', 'החושך', 'החשכה', 'חשך'],
        displayAnswer: 'חֲשֵׁכָה / חֹשֶׁךְ',
        hint: 'מה קורה בחדר כשמכבים עוד ועוד אורות?',
        didYouKnow: 'חידת היגיון קלאסית ואהובה: ככל שהחשיכה גדלה — רואים פחות!',
      },
      hard: {
        type: 'open',
        badge: 'פתוחה · חידת היגיון קלאסית',
        question: 'יש לי ערים — אבל לא בתים; יש לי הרים — אבל לא עצים; יש לי מים — אבל לא דגים. מה אני?',
        accepted: ['מפה', 'המפה', 'מפת עולם', 'אטלס', 'גלובוס'],
        displayAnswer: 'מַפָּה',
        hint: 'חפץ שמוצאים בכל כיתת גאוגרפיה ובכל נסיעה.',
        didYouKnow: 'מַפָּה! הכול מצויר בה — בלי בתים, עצים או דגים אמיתיים.',
      },
    },
  ],
};

// Fix exact Firebase API key from main script.js dynamically isn't possible; copy exact key from repo config!
TEACHER_CONFIG.firebaseConfig.apiKey = '';

const URL_PARAMS = new URLSearchParams(window.location.search);
const IS_PREVIEW_ALL = URL_PARAMS.get('preview') === 'all';
const IS_PREVIEW = URL_PARAMS.get('preview') === 'day1' || IS_PREVIEW_ALL;

const STORAGE = {
  NAME: 'harel_teacher_name_v1',
  SOLVED: 'harel_teacher_solved_v1',
  DEVICE: 'harel_teacher_dev_v1',
};

const state = {
  deviceId: '',
  teacherName: '',
  // key `${dayId}_${level}` -> { points, solvedAt }
  solved: {},
  wrongAttempts: {}, // key -> bool
  lbTab: 'today',
  adminMode: false,
  adminTab: 'junior',
  activeDayId: null,
  activeModalTab: 'story',
  cloudReady: false,
  classScores: {},
  teacherScores: {}, // docId -> { displayName, total, solves, byDay: {1..7}, easy: {1..7}, hard: {1..7} }
};

let fb = null;
let cloudPromise = null;
let toastTimer = null;

// --- עזרים ---

function readStorage(key, fallback = '') {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch {
    // quiet fallback
  }
}

function getOrCreateDeviceId() {
  let id = readStorage(STORAGE.DEVICE);
  if (!id) {
    id = `tdev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
    writeStorage(STORAGE.DEVICE, id);
  }
  return id;
}

function normalizeKey(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[\u0591-\u05C7]/g, '')
    .replace(/[^\u0590-\u05FFa-z0-9]/g, '');
}

function normalizeAnswer(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[\u0591-\u05C7]/g, '') // strip niqqud
    .replace(/['"`״׳.,!?:;()\-–—]/g, '')
    .replace(/\s+/g, ' ');
}

function checkOpenAnswer(input, acceptedList) {
  const norm = normalizeAnswer(input);
  if (!norm) return false;
  const compact = norm.replace(/\s+/g, '');
  const strippedHa = norm.startsWith('ה') && norm.length > 2 ? norm.slice(1) : norm;
  return acceptedList.some((acc) => {
    const a = normalizeAnswer(acc);
    const ac = a.replace(/\s+/g, '');
    return norm === a || compact === ac || strippedHa === a;
  });
}

function parseLocalDate(isoStr) {
  const [y, m, d] = isoStr.split('-').map(Number);
  return new Date(y, m - 1, d, 0, 0, 0, 0);
}

function isFridayIso(isoStr) {
  return Boolean(isoStr) && parseLocalDate(isoStr).getDay() === 5;
}

function getIsraelClock() {
  if (IS_PREVIEW) {
    return { isoDate: TEACHER_CONFIG.dayDates[0], hour: 10, minute: 0, totalSeconds: 10 * 3600 };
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
      hourCycle: 'h23',
    }).formatToParts(now);
    const map = {};
    parts.forEach((p) => {
      if (p.type !== 'literal') map[p.type] = p.value;
    });
    const hour = Number(map.hour) === 24 ? 0 : Number(map.hour) || 0;
    const minute = Number(map.minute) || 0;
    return {
      isoDate: `${map.year}-${map.month}-${map.day}`,
      hour,
      minute,
      totalSeconds: hour * 3600 + minute * 60,
    };
  } catch {
    return {
      isoDate: now.toISOString().slice(0, 10),
      hour: now.getHours(),
      minute: now.getMinutes(),
      totalSeconds: now.getHours() * 3600 + now.getMinutes() * 60,
    };
  }
}

function formatShortHebrewDate(isoStr) {
  const names = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  const d = parseLocalDate(isoStr);
  return `${names[d.getDay()]} · ${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function getDayWindow(dayIndex) {
  const dateStr = TEACHER_CONFIG.dayDates[dayIndex];
  const fri = isFridayIso(dateStr);
  const openHour = 10;
  const closeHour = fri ? 15 : 22;
  if (state.adminMode) return { status: 'admin', openHour, closeHour, dateStr };
  if (IS_PREVIEW_ALL) return { status: 'open', openHour, closeHour, dateStr };
  const clock = getIsraelClock();
  if (!dateStr || clock.isoDate < dateStr) return { status: 'upcoming', openHour, closeHour, dateStr };
  if (clock.isoDate > dateStr) return { status: 'closed', openHour, closeHour, dateStr };
  if (clock.totalSeconds < openHour * 3600) return { status: 'upcoming', openHour, closeHour, dateStr };
  if (clock.totalSeconds < closeHour * 3600) return { status: 'open', openHour, closeHour, dateStr };
  return { status: 'closed', openHour, closeHour, dateStr };
}

function getCurrentDayId(datesArr = TEACHER_CONFIG.dayDates) {
  const todayIso = getIsraelClock().isoDate;
  for (let i = 0; i < datesArr.length; i += 1) {
    if (datesArr[i] === todayIso) return i + 1;
  }
  let last = 1;
  for (let i = 0; i < datesArr.length; i += 1) {
    if (todayIso >= datesArr[i]) last = i + 1;
  }
  return last;
}

function hasValidName() {
  const letters = state.teacherName.trim().match(/[\u0590-\u05FFa-zA-Z]/g) || [];
  return state.teacherName.trim().length >= 2 && letters.length >= 2;
}

function getMyPoints() {
  return Object.values(state.solved).reduce((sum, rec) => sum + (Number(rec?.points) || 0), 0);
}

function getMySolves() {
  return Object.keys(state.solved).length;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3600);
}

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// --- סנכרון Firebase (מושך את המפתח הרשמי של האתר הקיים מ-script.js אוטומטית!) ---

async function resolveFirebaseConfig() {
  // מנסה לשאוב את ה-apiKey מ-script.js כך שלא יופיעו מפתחות כפולים או מיושנים
  try {
    const res = await fetch('script.js', { cache: 'force-cache' });
    if (res.ok) {
      const txt = await res.text();
      const apiKeyMatch = txt.match(/apiKey:\s*'([^']+)'/);
      if (apiKeyMatch && apiKeyMatch[1]) {
        TEACHER_CONFIG.firebaseConfig.apiKey = apiKeyMatch[1];
      }
    }
  } catch {
    // fallback if offline
  }
  return TEACHER_CONFIG.firebaseConfig;
}

async function initCloud() {
  const pill = document.getElementById('cloud-sync-pill');
  try {
    const cfg = await resolveFirebaseConfig();
    if (!cfg.apiKey) {
      if (pill) pill.textContent = 'מצב מקומי (אופליין)';
      return;
    }
    const [appMod, fsMod] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'),
    ]);
    const app = appMod.initializeApp(cfg, 'harel-teachers-app');
    const db = fsMod.getFirestore(app);
    fb = { db, ...fsMod };
    state.cloudReady = true;
    if (pill) {
      pill.textContent = '🟢 מחובר חי לענן';
      pill.style.background = '#ecfdf5';
      pill.style.borderColor = '#6ee7b7';
      pill.style.color = '#065f46';
    }

    fsMod.onSnapshot(
      fsMod.collection(db, 'classScores'),
      (snap) => {
        const clsMap = {};
        const tchMap = {};
        snap.forEach((docSnap) => {
          const id = docSnap.id;
          const d = docSnap.data() || {};
          if (id.startsWith('TCH_') || d.isTeacher) {
            const byDay = {};
            const easy = {};
            const hard = {};
            for (let day = 1; day <= 7; day += 1) {
              byDay[day] = Number(d[`day_${day}`]) || 0;
              easy[day] = Number(d[`easy_day_${day}`]) || 0;
              hard[day] = Number(d[`hard_day_${day}`]) || 0;
            }
            tchMap[id] = {
              id,
              displayName: d.displayName || id.replace(/^TCH_/, ''),
              total: Number(d.total) || 0,
              solves: Number(d.solves) || 0,
              byDay,
              easy,
              hard,
            };
          } else {
            const byDay = {};
            const solvesByDay = {};
            for (let day = 1; day <= 7; day += 1) {
              byDay[day] = Number(d[`day_${day}`]) || 0;
              solvesByDay[day] = Number(d[`solves_day_${day}`]) || 0;
            }
            clsMap[id] = {
              total: Number(d.total) || 0,
              solves: Number(d.solves) || 0,
              byDay,
              solvesByDay,
            };
          }
        });
        state.classScores = clsMap;
        state.teacherScores = tchMap;
        renderLeaderboard();
        if (state.adminMode) renderAdminDashboard();
      },
      () => {
        if (pill) pill.textContent = 'מצב מקומי (בעיית רשת זמנית)';
      }
    );
  } catch {
    if (pill) pill.textContent = 'מצב מקומי (אופליין)';
  }
}

async function submitTeacherPoints(dayId, level, points) {
  const recKey = `${dayId}_${level}`;
  state.solved[recKey] = { points, solvedAt: Date.now() };
  if (!IS_PREVIEW && !state.adminMode) {
    writeStorage(STORAGE.SOLVED, JSON.stringify(state.solved));
  }

  // Update local leaderboard immediately for instant UI feedback
  const nameKey = normalizeKey(state.teacherName);
  const docId = `TCH_${nameKey}`;
  if (!state.teacherScores[docId]) {
    state.teacherScores[docId] = {
      id: docId,
      displayName: state.teacherName.trim(),
      total: 0,
      solves: 0,
      byDay: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
      easy: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
      hard: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 },
    };
  }
  const localRec = state.teacherScores[docId];
  localRec.total += points;
  localRec.solves += 1;
  localRec.byDay[dayId] = (localRec.byDay[dayId] || 0) + points;
  if (level === 'easy') localRec.easy[dayId] = points;
  else localRec.hard[dayId] = points;

  renderRegisterBar();
  renderDaysGrid();
  renderLeaderboard();
  if (state.adminMode) renderAdminDashboard();

  // Do not write test scores to cloud during preview or admin mode
  if (IS_PREVIEW || state.adminMode) return;

  if (!fb && cloudPromise) {
    try {
      await cloudPromise;
    } catch {
      // ignore
    }
  }
  if (!fb) return;

  try {
    const { db, doc, getDoc, setDoc, increment, serverTimestamp } = fb;
    const devLockRef = doc(db, 'submissionLocks', `tch_${dayId}_${level}_dev_${state.deviceId}`);
    const nameLockRef = doc(db, 'submissionLocks', `tch_${dayId}_${level}_stu_${nameKey}`);
    const [devSnap, nameSnap] = await Promise.all([getDoc(devLockRef), getDoc(nameLockRef)]);
    if (devSnap.exists() || nameSnap.exists()) {
      showToast('החידה הזו כבר נרשמה בעבר עבורך — הנקודות לא נוספו פעמיים 🔒');
      return;
    }
    await Promise.all([
      setDoc(devLockRef, { isTeacher: true, dayId, level, createdAt: serverTimestamp() }),
      setDoc(nameLockRef, { isTeacher: true, dayId, level, createdAt: serverTimestamp() }),
    ]);
    await setDoc(
      doc(db, 'classScores', docId),
      {
        displayName: state.teacherName.trim(),
        isTeacher: true,
        total: increment(points),
        solves: increment(1),
        [`day_${dayId}`]: increment(points),
        [`solves_day_${dayId}`]: increment(1),
        [`${level}_day_${dayId}`]: points,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch {
    showToast('הפתרון נשמר במכשירך — ייתכן עיכוב רגעי בסנכרון הענן.');
  }
}

// --- רינדור ממשק המורות ---

function renderRegisterBar() {
  const formWrap = document.getElementById('register-form-wrap');
  const signedWrap = document.getElementById('signed-in-wrap');
  const nameEl = document.getElementById('signed-in-name');
  const statsEl = document.getElementById('signed-in-stats');
  if (!formWrap || !signedWrap) return;

  if (hasValidName()) {
    formWrap.hidden = true;
    signedWrap.hidden = false;
    if (nameEl) nameEl.textContent = `שלום, ${state.teacherName.trim()}! ☕`;
    if (statsEl) statsEl.textContent = `פתרת ${getMySolves()} מתוך 14 חידות · ${getMyPoints()} נקודות מצטברות`;
  } else {
    formWrap.hidden = false;
    signedWrap.hidden = true;
  }
}

function renderDaysGrid() {
  const grid = document.getElementById('days-grid');
  if (!grid) return;
  grid.innerHTML = '';

  TEACHER_CONFIG.days.forEach((day, idx) => {
    const win = getDayWindow(idx);
    const easySolved = Boolean(state.solved[`${day.id}_easy`]);
    const hardSolved = Boolean(state.solved[`${day.id}_hard`]);
    const bothDone = easySolved && hardSolved;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 't-day-card';
    if (win.status === 'open') btn.classList.add('is-today');
    if (bothDone) btn.classList.add('is-done');
    if (win.status === 'upcoming') btn.classList.add('is-upcoming');

    let statusHtml = '';
    if (bothDone) {
      statusHtml = '<span class="t-status t-status--done">✓ הושלם במלואו</span>';
    } else if (win.status === 'open') {
      statusHtml = `<span class="t-status t-status--open">🔥 פתוח עד ${String(win.closeHour).padStart(2, '0')}:00</span>`;
    } else if (win.status === 'admin') {
      statusHtml = '<span class="t-status t-status--open">מצב דוחות</span>';
    } else if (win.status === 'closed') {
      statusHtml = '<span class="t-status t-status--closed">נסגר — לקריאה</span>';
    } else {
      statusHtml = '<span class="t-status t-status--upcoming">🔒 ייפתח ב-10:00</span>';
    }

    btn.innerHTML = `
      <div class="t-day-card__top">
        <span class="t-day-card__label">${day.dayLabel}</span>
        ${statusHtml}
      </div>
      <div class="t-day-card__date">${formatShortHebrewDate(win.dateStr)}</div>
      <div class="t-day-card__title">📖 ${escapeHtml(day.story.title)}</div>
      <div class="t-day-card__pills">
        <span class="mini-pill${easySolved ? ' mini-pill--ok' : ''}">${easySolved ? '✓' : '✨'} חידה קלה</span>
        <span class="mini-pill${hardSolved ? ' mini-pill--ok' : ''}">${hardSolved ? '✓' : '🔥'} חידה מאתגרת</span>
      </div>
    `;

    btn.addEventListener('click', () => {
      if (win.status === 'upcoming') {
        showToast(`${day.dayLabel} ייפתח ב-${formatShortHebrewDate(win.dateStr)} בשעה 10:00 ☕`);
        return;
      }
      openDayModal(day.id);
    });
    grid.appendChild(btn);
  });
}

function getSortedTeacherStandings(tab = state.lbTab) {
  const activeDay = getCurrentDayId(TEACHER_CONFIG.dayDates);
  return Object.values(state.teacherScores)
    .filter((rec) => rec && rec.displayName)
    .map((rec) => {
      const score = tab === 'today' ? Number(rec.byDay?.[activeDay]) || 0 : Number(rec.total) || 0;
      const solves =
        tab === 'today'
          ? (rec.easy?.[activeDay] ? 1 : 0) + (rec.hard?.[activeDay] ? 1 : 0)
          : Number(rec.solves) || 0;
      return {
        ...rec,
        score,
        solves,
      };
    })
    .filter((r) => tab === 'weekly' || r.score > 0 || Object.keys(state.teacherScores).length <= 3)
    .sort((a, b) => b.score - a.score || b.solves - a.solves || a.displayName.localeCompare(b.displayName, 'he'));
}

function renderLeaderboard() {
  const todayBtn = document.getElementById('lb-tab-today');
  const weeklyBtn = document.getElementById('lb-tab-weekly');
  const podiumEl = document.getElementById('lb-podium');
  const listEl = document.getElementById('lb-list');
  const emptyEl = document.getElementById('lb-empty');
  if (!podiumEl || !listEl || !emptyEl) return;

  const activeDay = getCurrentDayId(TEACHER_CONFIG.dayDates);
  if (todayBtn) {
    todayBtn.textContent = `ניקוד היום (יום ${activeDay})`;
    todayBtn.classList.toggle('is-active', state.lbTab === 'today');
  }
  if (weeklyBtn) weeklyBtn.classList.toggle('is-active', state.lbTab === 'weekly');

  const standings = getSortedTeacherStandings(state.lbTab).filter((r) => r.score > 0);
  if (!standings.length) {
    podiumEl.innerHTML = '';
    listEl.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }
  emptyEl.hidden = true;

  const medals = ['🥇', '🥈', '🥉'];
  const myKey = normalizeKey(state.teacherName);
  const maxPts = Math.max(1, standings[0].score);

  podiumEl.innerHTML = standings
    .slice(0, 3)
    .map(
      (item, i) => `
      <div class="podium-card podium-card--${i + 1}">
        <div class="podium-card__medal">${medals[i]}</div>
        <div class="podium-card__name">${escapeHtml(item.displayName)}</div>
        <div class="podium-card__pts">${item.score} נקודות · ${item.solves} פתרונות</div>
      </div>`
    )
    .join('');

  listEl.innerHTML = standings
    .map((item, i) => {
      const pct = Math.max(8, Math.round((item.score / maxPts) * 100));
      const isMe = myKey && normalizeKey(item.displayName) === myKey;
      return `
      <div class="rank-row${isMe ? ' is-me' : ''}">
        <span class="rank-row__pos">${i + 1}</span>
        <span class="rank-row__name">${escapeHtml(item.displayName)}${isMe ? ' ⭐' : ''}</span>
        <div class="rank-row__bar"><div class="rank-row__fill" style="width:${pct}%"></div></div>
        <span class="rank-row__pts">${item.score} נק'</span>
        <span class="rank-row__solves">${item.solves} פתרונות</span>
      </div>`;
    })
    .join('');
}

// --- מודאל יומי ---

function openDayModal(dayId) {
  const day = TEACHER_CONFIG.days.find((d) => d.id === dayId);
  if (!day) return;
  state.activeDayId = dayId;

  const modal = document.getElementById('day-modal');
  const titleEl = document.getElementById('modal-title');
  const subEl = document.getElementById('modal-sub');
  const win = getDayWindow(dayId - 1);

  if (titleEl) titleEl.textContent = `${day.dayLabel} — ליגת המורות`;
  if (subEl) {
    subEl.textContent = `${formatShortHebrewDate(win.dateStr)} · פתוח ${String(win.openHour).padStart(2, '0')}:00–${String(win.closeHour).padStart(2, '0')}:00`;
  }

  renderStoryPanel(day);
  renderRiddlePanel(day, 'easy');
  renderRiddlePanel(day, 'hard');
  setModalTab('story');

  if (modal) modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDayModal() {
  const modal = document.getElementById('day-modal');
  if (modal) modal.hidden = true;
  document.body.style.overflow = '';
}

function setModalTab(tab) {
  state.activeModalTab = tab;
  ['story', 'easy', 'hard'].forEach((t) => {
    const btn = document.getElementById(`m-tab-${t}`);
    const panel = document.getElementById(`m-panel-${t}`);
    if (btn) btn.classList.toggle('is-active', t === tab);
    if (panel) panel.hidden = t !== tab;
  });
}

function renderStoryPanel(day) {
  const panel = document.getElementById('m-panel-story');
  if (!panel) return;
  panel.innerHTML = `
    <div class="story-box">
      <h3 class="story-box__title">${escapeHtml(day.story.title)}</h3>
      ${day.story.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      <div class="story-highlight">💡 ${escapeHtml(day.story.highlight)}</div>
    </div>
    <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap; justify-content:flex-end;">
      <button type="button" class="btn btn--gold" id="story-go-easy">✨ לחידה הקלה ←</button>
      <button type="button" class="btn btn--navy" id="story-go-hard">🔥 לחידה המאתגרת ←</button>
    </div>
  `;
  panel.querySelector('#story-go-easy')?.addEventListener('click', () => setModalTab('easy'));
  panel.querySelector('#story-go-hard')?.addEventListener('click', () => setModalTab('hard'));
}

function renderRiddlePanel(day, level) {
  const panel = document.getElementById(`m-panel-${level}`);
  if (!panel) return;
  const riddle = day[level];
  const recKey = `${day.id}_${level}`;
  const solvedMeta = state.solved[recKey];
  const win = getDayWindow(day.id - 1);
  const canAnswer = state.adminMode || win.status === 'open';
  const letters = ["א'", "ב'", "ג'", "ד'"];

  let inputHtml = '';
  if (riddle.type === 'mc') {
    inputHtml = `<div class="options-list" id="opts-${level}">
      ${riddle.options
        .map((opt, idx) => {
          const isCorrectSolved = solvedMeta && idx === riddle.correctIndex;
          const disabled = Boolean(solvedMeta) || !canAnswer ? 'disabled' : '';
          return `<button type="button" class="opt-btn${isCorrectSolved ? ' is-correct' : ''}" data-idx="${idx}" ${disabled}>
            <span class="opt-btn__letter">${letters[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`;
        })
        .join('')}
    </div>`;
  } else {
    inputHtml = `
      <form class="open-form" id="open-form-${level}">
        <input
          type="text"
          class="t-input t-input--light"
          id="open-input-${level}"
          placeholder="הקלידי את תשובתך..."
          ${solvedMeta || !canAnswer ? 'disabled' : ''}
          value="${solvedMeta ? escapeHtml(riddle.displayAnswer) : ''}"
        />
        <button type="submit" class="btn btn--navy" ${solvedMeta || !canAnswer ? 'disabled' : ''}>בדיקה</button>
      </form>
    `;
  }

  panel.innerHTML = `
    <span class="riddle-badge${level === 'hard' ? ' riddle-badge--hard' : ''}">${escapeHtml(riddle.badge)}</span>
    <p class="riddle-q">${escapeHtml(riddle.question)}</p>
    ${!canAnswer && !solvedMeta ? '<div class="feedback feedback--err" style="margin-bottom:12px;">⏰ זמן המענה לחידה זו הסתיים — ניתן לקרוא ולהתרשם מהשאלה.</div>' : ''}
    ${inputHtml}
    <div id="fb-${level}" class="feedback${solvedMeta ? ' feedback--ok' : ''}" ${solvedMeta ? '' : 'hidden'}>
      ${solvedMeta ? `✅ כל הכבוד! צברת ${solvedMeta.points} נקודות!` : ''}
    </div>
    <div id="dyk-${level}" class="dyk-box" ${solvedMeta ? '' : 'hidden'}>
      <strong>הידעת?</strong> ${escapeHtml(riddle.didYouKnow)}
    </div>
  `;

  if (riddle.type === 'mc') {
    panel.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleRiddleAnswer(day, level, Number(btn.dataset.idx), btn));
    });
  } else {
    panel.querySelector(`#open-form-${level}`)?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = panel.querySelector(`#open-input-${level}`)?.value || '';
      handleRiddleAnswer(day, level, val, null);
    });
  }
}

function handleRiddleAnswer(day, level, answer, clickedBtn) {
  const recKey = `${day.id}_${level}`;
  if (state.solved[recKey]) return;
  const riddle = day[level];
  const panel = document.getElementById(`m-panel-${level}`);
  const fbEl = panel?.querySelector(`#fb-${level}`);
  const dykEl = panel?.querySelector(`#dyk-${level}`);

  if (!state.adminMode && !IS_PREVIEW && !hasValidName()) {
    showToast('רגע לפני הבדיקה — הקלידי שם פרטי ושם משפחה למעלה כדי שהניקוד יירשם על שמך! ☕');
    closeDayModal();
    document.getElementById('teacher-name-input')?.focus();
    return;
  }

  const isCorrect =
    riddle.type === 'mc'
      ? answer === riddle.correctIndex
      : checkOpenAnswer(answer, riddle.accepted || []);

  if (isCorrect) {
    const pts = state.wrongAttempts[recKey] ? 10 : 12;
    if (clickedBtn) clickedBtn.classList.add('is-correct');
    if (fbEl) {
      fbEl.className = 'feedback feedback--ok';
      fbEl.textContent =
        riddle.type === 'open'
          ? `✅ תשובה מדויקת (${riddle.displayAnswer})! נוספו לך ${pts} נקודות! 🎉`
          : `✅ תשובה מדויקת! נוספו לך ${pts} נקודות! 🎉`;
      fbEl.hidden = false;
    }
    if (dykEl) dykEl.hidden = false;
    submitTeacherPoints(day.id, level, pts);
    panel?.querySelectorAll('button, input').forEach((el) => {
      if (!el.classList.contains('m-tab')) {
        if (el.tagName === 'BUTTON' || el.tagName === 'INPUT') el.disabled = true;
      }
    });
  } else {
    state.wrongAttempts[recKey] = true;
    if (clickedBtn) clickedBtn.classList.add('is-wrong');
    if (fbEl) {
      fbEl.className = 'feedback feedback--err';
      fbEl.textContent =
        riddle.type === 'open'
          ? 'לא בדיוק... נסי תשובה אחרת!'
          : 'לא הפעם — נסי תשובה אחרת!';
      fbEl.hidden = false;
    }
  }
}

// --- 📊 דוחות חיים (כיתות + מורות) ---

function getClassStandings(leagueId, mode = 'today') {
  const league = TEACHER_CONFIG.leagues[leagueId];
  if (!league) return [];
  const activeDay = getCurrentDayId(league.dayDates);
  return league.classes
    .map((cls) => {
      const rec = state.classScores[cls] || { total: 0, solves: 0, byDay: {}, solvesByDay: {} };
      const size = TEACHER_CONFIG.classSizes[cls] || 25;
      const rawScore = mode === 'today' ? Number(rec.byDay?.[activeDay]) || 0 : Number(rec.total) || 0;
      const solves = mode === 'today' ? Number(rec.solvesByDay?.[activeDay]) || 0 : Number(rec.solves) || 0;
      const avg = rawScore / size;
      return { className: cls, size, rawScore, solves, avg, byDay: rec.byDay || {} };
    })
    .sort((a, b) => b.avg - a.avg || b.rawScore - a.rawScore);
}

function fmtAvg(v) {
  return Number.isFinite(v) ? (Math.abs(v - Math.round(v)) < 1e-6 ? String(Math.round(v)) : v.toFixed(2)) : '0';
}

function buildWhatsAppSummary(tab) {
  if (tab === 'teachers') {
    const activeDay = getCurrentDayId(TEACHER_CONFIG.dayDates);
    const top = getSortedTeacherStandings('today').filter((r) => r.score > 0).slice(0, 3);
    if (!top.length) return `☕ ליגת המורות — יום ${activeDay}: עדיין ממתינות לפתרונות הראשונים!`;
    const medals = ['🥇', '🥈', '🥉'];
    const lines = top.map((t, i) => `${medals[i]} ${t.displayName} — ${t.score} נק'`);
    return `🏆 *ליגת המורות - שבוע השפה העברית | סיכום יום ${activeDay}!* ☕✨\n\n${lines.join('\n')}\n\nנתראה מחר ב-10:00 לחידות הבאות! 📚`;
  }

  const league = TEACHER_CONFIG.leagues[tab];
  const activeDay = getCurrentDayId(league.dayDates);
  const standings = getClassStandings(tab, 'today');
  const totalPts = standings.reduce((s, x) => s + x.rawScore, 0);
  const totalSolves = standings.reduce((s, x) => s + x.solves, 0);
  const medals = ['🥇', '🥈', '🥉'];
  const topLines = standings
    .slice(0, 3)
    .map((c, i) => `${medals[i]} כיתה ${c.className} — ${fmtAvg(c.avg)} נק' לתלמיד`);
  const nextLine =
    activeDay < 7
      ? `⏰ מחר בשעה 08:00 נפתחת חידת יום ${activeDay + 1}!`
      : '🎉 זהו יום הסיום — ברכות לכל הכיתות המשתתפות!';

  return `🏆 *סוגרים את יום ${activeDay} בליגת ${league.label}!* ✨\n\nכל הכבוד על ${totalSolves} פתרונות ו-${totalPts} נקודות!\n${topLines.join('\n')}\n\n${nextLine}`;
}

function renderAdminDashboard() {
  const section = document.getElementById('admin-dashboard');
  if (!section || !state.adminMode) return;
  section.hidden = false;

  ['junior', 'senior', 'teachers'].forEach((t) => {
    document.getElementById(`admin-tab-${t}`)?.classList.toggle('is-active', state.adminTab === t);
  });

  const kpisEl = document.getElementById('admin-kpis');
  const thead = document.getElementById('admin-thead');
  const tbody = document.getElementById('admin-tbody');
  const waEl = document.getElementById('wa-preview-text');

  if (state.adminTab === 'teachers') {
    const activeDay = getCurrentDayId(TEACHER_CONFIG.dayDates);
    const weekly = getSortedTeacherStandings('weekly');
    const today = getSortedTeacherStandings('today').filter((x) => x.score > 0);
    const totalPts = weekly.reduce((s, x) => s + x.total, 0);
    const totalSolves = weekly.reduce((s, x) => s + x.solves, 0);

    kpisEl.innerHTML = `
      <div class="kpi-card"><div class="kpi-card__label">מובילת היום (יום ${activeDay})</div><div class="kpi-card__val">${escapeHtml(today[0]?.displayName || '—')}</div><div class="kpi-card__sub">${today[0] ? `${today[0].score} נק'` : 'אין פתרונות עדיין'}</div></div>
      <div class="kpi-card"><div class="kpi-card__label">מובילה מצטברת</div><div class="kpi-card__val">${escapeHtml(weekly[0]?.displayName || '—')}</div><div class="kpi-card__sub">${weekly[0] ? `${weekly[0].total} נק'` : '—'}</div></div>
      <div class="kpi-card"><div class="kpi-card__label">מורות משתתפות</div><div class="kpi-card__val">${weekly.length}</div><div class="kpi-card__sub">${totalSolves} פתרונות סה"כ</div></div>
      <div class="kpi-card"><div class="kpi-card__label">סה"כ נקודות בצוות</div><div class="kpi-card__val">${totalPts}</div><div class="kpi-card__sub">דירוג אישי</div></div>
    `;

    thead.innerHTML = `<tr><th>#</th><th>שם המורה</th><th>יום 1</th><th>יום 2</th><th>יום 3</th><th>יום 4</th><th>יום 5</th><th>יום 6</th><th>יום 7</th><th>פתרונות</th><th>סה"כ</th></tr>`;
    tbody.innerHTML = weekly.length
      ? weekly
          .map(
            (r, i) => `<tr>
          <td>${i + 1}</td><td><strong>${escapeHtml(r.displayName)}</strong></td>
          ${[1, 2, 3, 4, 5, 6, 7].map((d) => `<td>${r.byDay[d] || 0}</td>`).join('')}
          <td>${r.solves}</td><td><strong>${r.total}</strong></td>
        </tr>`
          )
          .join('')
      : '<tr><td colspan="11">עדיין לא נרשמו פתרונות של מורות.</td></tr>';
  } else {
    const league = TEACHER_CONFIG.leagues[state.adminTab];
    const activeDay = getCurrentDayId(league.dayDates);
    const today = getClassStandings(state.adminTab, 'today');
    const weekly = getClassStandings(state.adminTab, 'weekly');
    const dayPts = today.reduce((s, c) => s + c.rawScore, 0);
    const daySolves = today.reduce((s, c) => s + c.solves, 0);

    kpisEl.innerHTML = `
      <div class="kpi-card"><div class="kpi-card__label">מובילת היום (יום ${activeDay})</div><div class="kpi-card__val">כיתה ${today[0]?.className || '—'}</div><div class="kpi-card__sub">${fmtAvg(today[0]?.avg || 0)} נק' לתלמיד</div></div>
      <div class="kpi-card"><div class="kpi-card__label">מובילה מצטברת</div><div class="kpi-card__val">כיתה ${weekly[0]?.className || '—'}</div><div class="kpi-card__sub">${fmtAvg(weekly[0]?.avg || 0)} נק' לתלמיד</div></div>
      <div class="kpi-card"><div class="kpi-card__label">פתרונות היום</div><div class="kpi-card__val">${daySolves}</div><div class="kpi-card__sub">${dayPts} נקודות</div></div>
      <div class="kpi-card"><div class="kpi-card__label">כיתות בליגה</div><div class="kpi-card__val">${league.classes.length}</div><div class="kpi-card__sub">ליגת ${league.label}</div></div>
    `;

    thead.innerHTML = `<tr><th>#</th><th>כיתה</th><th>תלמידים</th><th>יום 1</th><th>יום 2</th><th>יום 3</th><th>יום 4</th><th>יום 5</th><th>יום 6</th><th>יום 7</th><th>סה"כ</th><th>ממוצע</th></tr>`;
    tbody.innerHTML = weekly
      .map(
        (c, i) => `<tr>
        <td>${i + 1}</td><td><strong>${c.className}</strong></td><td>${c.size}</td>
        ${[1, 2, 3, 4, 5, 6, 7].map((d) => `<td>${Number(c.byDay?.[d]) || 0}</td>`).join('')}
        <td><strong>${c.rawScore}</strong></td><td><strong>${fmtAvg(c.avg)}</strong></td>
      </tr>`
      )
      .join('');
  }

  if (waEl) waEl.textContent = buildWhatsAppSummary(state.adminTab);
}

function exportAdminCsv() {
  let rows = [];
  let filename = '';
  if (state.adminTab === 'teachers') {
    filename = 'hebrew-week-teachers-report.csv';
    rows.push(['דירוג', 'שם המורה', 'יום 1', 'יום 2', 'יום 3', 'יום 4', 'יום 5', 'יום 6', 'יום 7', 'פתרונות', 'סה"כ']);
    getSortedTeacherStandings('weekly').forEach((r, i) => {
      rows.push([i + 1, r.displayName, ...[1, 2, 3, 4, 5, 6, 7].map((d) => r.byDay[d] || 0), r.solves, r.total]);
    });
  } else {
    const league = TEACHER_CONFIG.leagues[state.adminTab];
    filename = `hebrew-week-${state.adminTab}-report.csv`;
    rows.push(['דירוג', 'כיתה', 'תלמידים', 'יום 1', 'יום 2', 'יום 3', 'יום 4', 'יום 5', 'יום 6', 'יום 7', 'סה"כ', 'ממוצע']);
    getClassStandings(state.adminTab, 'weekly').forEach((c, i) => {
      rows.push([i + 1, c.className, c.size, ...[1, 2, 3, 4, 5, 6, 7].map((d) => Number(c.byDay?.[d]) || 0), c.rawScore, fmtAvg(c.avg)]);
    });
  }
  const csv = '\uFEFF' + rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast('הקובץ הורד בהצלחה (נפתח נקי בעברית ב-Excel)! ⬇️');
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function downloadPodiumPng(mode = 'today') {
  const isWeekly = mode === 'weekly';
  const tab = state.adminTab;
  let title = '';
  let items = [];
  let activeDay = 1;

  if (tab === 'teachers') {
    activeDay = getCurrentDayId(TEACHER_CONFIG.dayDates);
    title = isWeekly
      ? 'מובילות חדר המורים · מצטבר שבועי'
      : `אלופות חדר המורים · יום ${activeDay}`;
    items = getSortedTeacherStandings(isWeekly ? 'weekly' : 'today')
      .filter((x) => x.score > 0)
      .slice(0, 6)
      .map((x) => ({ name: x.displayName, value: x.score, label: `${x.score} נק'`, sub: `${x.solves} פתרונות` }));
  } else {
    const league = TEACHER_CONFIG.leagues[tab];
    activeDay = getCurrentDayId(league.dayDates);
    title = isWeekly
      ? `מצטבר שבועי · ליגת ${league.label}`
      : `אלופי יום ${activeDay} · ליגת ${league.label}`;
    items = getClassStandings(tab, isWeekly ? 'weekly' : 'today').map((c) => ({
      name: `כיתה ${c.className}`,
      value: c.avg,
      label: `${fmtAvg(c.avg)} נק' לתלמיד`,
      sub: `${c.solves} פתרונות · ${c.rawScore} נק'`,
    }));
  }

  if (!items.length) {
    showToast(isWeekly ? 'אין עדיין נתונים מצטברים להפקת תמונת פודיום.' : 'אין עדיין נתונים ליום זה להפקת תמונת פודיום.');
    return;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 1920;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  ctx.direction = 'rtl';

  const bg = ctx.createLinearGradient(0, 0, 1920, 1080);
  bg.addColorStop(0, '#071b30');
  bg.addColorStop(0.55, '#0e2a47');
  bg.addColorStop(1, '#164470');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1920, 1080);

  // Header
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fde68a';
  ctx.font = '800 32px Heebo, Arial, sans-serif';
  ctx.fillText('שבוע השפה העברית · בית ספר הראל לוד', 960, 88);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 72px "Frank Ruhl Libre", Heebo, Arial, serif';
  ctx.fillText(title, 960, 175);

  // Top 3 podium cards
  const cards = [
    { idx: 1, x: 1200, y: 270, w: 500, h: 300, border: '#cbd5e1', medal: '🥈', rank: 'מקום שני' },
    { idx: 0, x: 650, y: 230, w: 520, h: 340, border: '#f5c443', medal: '🥇', rank: 'מקום ראשון' },
    { idx: 2, x: 120, y: 290, w: 500, h: 280, border: '#fb923c', medal: '🥉', rank: 'מקום שלישי' },
  ];

  cards.forEach((c) => {
    const it = items[c.idx];
    if (!it) return;
    drawRoundedRect(ctx, c.x, c.y, c.w, c.h, 28);
    ctx.fillStyle = c.idx === 0 ? 'rgba(245, 196, 67, 0.25)' : 'rgba(255,255,255,0.10)';
    ctx.fill();
    ctx.lineWidth = c.idx === 0 ? 5 : 3;
    ctx.strokeStyle = c.border;
    ctx.stroke();

    const cx = c.x + c.w / 2;
    ctx.fillStyle = '#ffffff';
    ctx.font = '68px Arial';
    ctx.fillText(c.medal, cx, c.y + 82);
    ctx.fillStyle = '#dbeafe';
    ctx.font = '800 26px Heebo, Arial, sans-serif';
    ctx.fillText(c.rank, cx, c.y + 128);
    ctx.fillStyle = c.idx === 0 ? '#fde68a' : '#ffffff';
    ctx.font = '900 50px "Frank Ruhl Libre", Heebo, Arial, serif';
    ctx.fillText(it.name, cx, c.y + 194);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 30px Heebo, Arial, sans-serif';
    ctx.fillText(it.label, cx, c.y + 242);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 22px Heebo, Arial, sans-serif';
    ctx.fillText(it.sub, cx, c.y + 280);
  });

  // Compact list below
  const maxVal = Math.max(1, items[0].value);
  const startY = 620;
  items.slice(0, 6).forEach((it, i) => {
    const y = startY + i * 64;
    drawRoundedRect(ctx, 120, y, 1680, 52, 14);
    ctx.fillStyle = i === 0 ? 'rgba(245,196,67,0.18)' : 'rgba(255,255,255,0.08)';
    ctx.fill();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 26px Heebo, Arial, sans-serif';
    ctx.fillText(`${i + 1}.  ${it.name}`, 1770, y + 35);

    const barW = Math.max(40, Math.round((it.value / maxVal) * 780));
    drawRoundedRect(ctx, 560, y + 17, 780, 18, 9);
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fill();
    drawRoundedRect(ctx, 560 + (780 - barW), y + 17, barW, 18, 9);
    ctx.fillStyle = i === 0 ? '#f5c443' : '#38bdf8';
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#fde68a';
    ctx.font = '900 25px Heebo, Arial, sans-serif';
    ctx.fillText(`${it.label}  ·  ${it.sub}`, 150, y + 35);
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = '#bae6fd';
  ctx.font = '700 24px Heebo, Arial, sans-serif';
  ctx.fillText(`הופק אוטומטית מהאתר · ${getIsraelClock().isoDate}`, 960, 1040);

  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = isWeekly ? `podium-${tab}-weekly.png` : `podium-${tab}-day${activeDay}.png`;
  a.click();
  showToast(
    isWeekly
      ? 'תמונת הפודיום השבועית (מצטבר · 1920×1080) הורדה בהצלחה! 🏆'
      : 'תמונת הפודיום היומית (1920×1080) הורדה בהצלחה! 🖼️'
  );
}

function downloadDailyPodiumPng() {
  return downloadPodiumPng('today');
}

// --- מצב מארגנת (PIN 2026) ---

function setAdminMode(on) {
  state.adminMode = on;
  const banner = document.getElementById('admin-banner');
  const dash = document.getElementById('admin-dashboard');
  if (banner) banner.hidden = !on;
  if (dash) dash.hidden = !on;
  renderDaysGrid();
  if (on) {
    renderAdminDashboard();
    dash?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function bindEvents() {
  document.getElementById('teacher-save-btn')?.addEventListener('click', () => {
    const val = document.getElementById('teacher-name-input')?.value.trim() || '';
    const letters = val.match(/[\u0590-\u05FFa-zA-Z]/g) || [];
    if (letters.length < 2) {
      showToast('נא להקליד שם פרטי ושם משפחה (לפחות 2 אותיות).');
      return;
    }
    state.teacherName = val;
    if (!IS_PREVIEW) writeStorage(STORAGE.NAME, val);
    renderRegisterBar();
    renderLeaderboard();
    showToast(`ברוכה הבאה, ${val}! אפשר להתחיל בפתרון החידות ☕`);
  });

  document.getElementById('teacher-name-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      document.getElementById('teacher-save-btn')?.click();
    }
  });

  document.getElementById('teacher-change-name-btn')?.addEventListener('click', () => {
    if (getMySolves() > 0 && !state.adminMode) {
      showToast('לא ניתן לשנות שם לאחר שכבר נרשמו פתרונות ממכשיר זה 🔒');
      return;
    }
    state.teacherName = '';
    if (!IS_PREVIEW) writeStorage(STORAGE.NAME, '');
    renderRegisterBar();
    const inp = document.getElementById('teacher-name-input');
    if (inp) {
      inp.value = '';
      inp.focus();
    }
  });

  document.getElementById('lb-tab-today')?.addEventListener('click', () => {
    state.lbTab = 'today';
    renderLeaderboard();
  });
  document.getElementById('lb-tab-weekly')?.addEventListener('click', () => {
    state.lbTab = 'weekly';
    renderLeaderboard();
  });

  document.getElementById('modal-close-btn')?.addEventListener('click', closeDayModal);
  document.getElementById('day-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'day-modal') closeDayModal();
  });
  ['story', 'easy', 'hard'].forEach((t) => {
    document.getElementById(`m-tab-${t}`)?.addEventListener('click', () => setModalTab(t));
  });

  // Admin PIN modal
  const openPin = () => {
    if (state.adminMode) {
      document.getElementById('admin-dashboard')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const pm = document.getElementById('pin-modal');
    const err = document.getElementById('pin-error');
    const inp = document.getElementById('pin-input');
    if (err) err.hidden = true;
    if (inp) inp.value = '';
    if (pm) pm.hidden = false;
    inp?.focus();
  };
  document.getElementById('open-admin-btn')?.addEventListener('click', openPin);
  document.getElementById('footer-admin-btn')?.addEventListener('click', openPin);
  document.getElementById('pin-close-btn')?.addEventListener('click', () => {
    document.getElementById('pin-modal').hidden = true;
  });
  document.getElementById('pin-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('pin-input')?.value.trim() || '';
    if (val === TEACHER_CONFIG.pin) {
      document.getElementById('pin-modal').hidden = true;
      setAdminMode(true);
      showToast('נכנסת לדוחות בהצלחה! 📊');
    } else {
      const err = document.getElementById('pin-error');
      if (err) err.hidden = false;
    }
  });
  document.getElementById('admin-exit-btn')?.addEventListener('click', () => setAdminMode(false));

  ['junior', 'senior', 'teachers'].forEach((t) => {
    document.getElementById(`admin-tab-${t}`)?.addEventListener('click', () => {
      state.adminTab = t;
      renderAdminDashboard();
    });
  });

  document.getElementById('copy-wa-btn')?.addEventListener('click', async () => {
    const txt = buildWhatsAppSummary(state.adminTab);
    try {
      await navigator.clipboard.writeText(txt);
      showToast('ההודעה הועתקה! פשוט הדביקי בווטסאפ ושלחי 📋✨');
    } catch {
      showToast('לא ניתן להעתיק אוטומטית — סמני את הטקסט בתיבה למטה והעתיקי.');
    }
  });
  document.getElementById('download-podium-btn')?.addEventListener('click', () => downloadPodiumPng('today'));
  document.getElementById('download-weekly-podium-btn')?.addEventListener('click', () => downloadPodiumPng('weekly'));
  document.getElementById('export-csv-btn')?.addEventListener('click', exportAdminCsv);
  document.getElementById('admin-refresh-btn')?.addEventListener('click', () => {
    renderAdminDashboard();
    showToast('הנתונים רועננו! ↻');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDayModal();
      const pm = document.getElementById('pin-modal');
      if (pm) pm.hidden = true;
    }
  });
}

function init() {
  state.deviceId = getOrCreateDeviceId();
  if (IS_PREVIEW) {
    const pb = document.getElementById('preview-banner');
    if (pb) {
      if (IS_PREVIEW_ALL) {
        const badge = pb.querySelector('.top-banner__badge');
        const msg = badge?.nextElementSibling;
        if (badge) badge.textContent = '🧪 קישור בדיקה · כל 7 הימים פתוחים';
        if (msg) msg.textContent = 'מצב בדיקה בלבד: אפשר לעבור על כל "דקה של עברית" ועל כל 14 החידות — הניקוד כאן אינו נשמר ואינו נספר בתחרות.';
      }
      pb.hidden = false;
    }
  } else {
    state.teacherName = readStorage(STORAGE.NAME);
    try {
      state.solved = JSON.parse(readStorage(STORAGE.SOLVED, '{}')) || {};
    } catch {
      state.solved = {};
    }
  }
  bindEvents();
  renderRegisterBar();
  renderDaysGrid();
  renderLeaderboard();
  cloudPromise = initCloud();
}

document.addEventListener('DOMContentLoaded', init);
