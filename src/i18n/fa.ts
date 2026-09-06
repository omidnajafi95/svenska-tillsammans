/**
 * Persian (Farsi) interface strings - the default language of the app.
 *
 * This file is the canonical shape: `Dict = typeof fa`, so any key added here
 * must also be added to sv.ts or TypeScript fails the build.
 *
 * Rules for the wording:
 *  - warm and encouraging, never school-teacherish
 *  - never blame the learner; there is no word for "wrong" anywhere in here
 *  - Swedish words are never embedded in these strings - they come from the
 *    data files and are rendered through <SwedishText> so direction stays right
 */

import type { LangMeta } from './types';

/** Persian-Indic digits, so numbers look native inside Persian text. */
const faDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
export function toFaDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => faDigits[Number(d)]);
}

const meta: LangMeta = {
  code: 'fa',
  name: 'فارسی',
  dir: 'rtl',
  htmlLang: 'fa',
  num: toFaDigits,
};

const fa = {
  meta,

  common: {
    appName: 'سوئدی با هم',
    back: 'بازگشت',
    next: 'بعدی',
    previous: 'قبلی',
    done: 'تمام',
    cancel: 'بی‌خیال',
    close: 'بستن',
    continueLabel: 'ادامه',
    start: 'شروع',
    tryAgain: 'یک بار دیگر',
    listen: 'گوش کن',
    listenSlow: 'آهسته',
    sayIt: 'بعد از من بگو',
    stopSpeaking: 'توقف صدا',
    stopListening: 'توقف ضبط',
    showAnswer: 'پاسخ را ببین',
    loading: 'کمی صبر کن…',
    skip: 'فعلاً نه',
    home: 'خانه',
    settings: 'تنظیمات',
    stats: 'پیشرفت',
    save: 'ذخیره',
    yes: 'بله',
    no: 'نه',
    listening: 'گوش می‌دهم…',
    counter: (current: number, total: number) =>
      `${toFaDigits(current)} از ${toFaDigits(total)}`,
    percent: (value: number) => `٪${toFaDigits(value)}`,
    days: (n: number) => (n === 1 ? 'یک روز' : `${toFaDigits(n)} روز`),
    words: (n: number) => `${toFaDigits(n)} کلمه`,
    phrasesCount: (n: number) => `${toFaDigits(n)} جمله`,
  },

  home: {
    greetingMorning: 'صبح‌ات بخیر!',
    greetingDay: 'سلام! خوش آمدی',
    greetingEvening: 'شب‌ات بخیر!',
    subtitle: 'امروز هم با هم چند قدم جلو می‌رویم',
    phraseOfDay: 'جملهٔ امروز',
    startSession: 'شروع تمرین امروز',
    sessionHint: 'پنج دقیقه · ۳ کلمهٔ نو، ۵ مرور، ۱ تمرین تلفظ',
    continueSession: 'ادامهٔ تمرین امروز',
    doneToday: 'تمرین امروز را انجام دادی 🌿',
    doneTodayAgain: 'باز هم تمرین کن',
    streakLabel: 'روزهای پیاپی',
    streakZero: 'امروز روز اول باشد',
    streakNudge: 'هر روز کمی — همین کافی است',
    streakBack: 'خوش آمدی! از همین‌جا ادامه می‌دهیم',
    modules: 'بخش‌ها',
  },

  modules: {
    phrases: { title: 'جمله‌های روزمره', subtitle: 'چیزهایی که هر روز لازم می‌شود' },
    flashcards: { title: 'کارت‌های واژه', subtitle: 'کلمه‌ها را کم‌کم به خاطر بسپار' },
    pronunciation: { title: 'آزمایشگاه تلفظ', subtitle: 'صداهای سختِ سوئدی' },
    dialogues: { title: 'گفتگو', subtitle: 'تمرین مکالمهٔ واقعی' },
  },

  session: {
    title: 'تمرین امروز',
    stepNewWords: 'کلمه‌های نو',
    stepReview: 'مرور',
    stepPronunciation: 'تلفظ',
    stepOf: (current: number, total: number) =>
      `گام ${toFaDigits(current)} از ${toFaDigits(total)}`,
    finishTitle: 'آفرین! تمرین امروز تمام شد',
    finishSubtitle: 'همین قدم‌های کوچک است که زبان می‌سازد',
    finishStreak: (n: number) => `${toFaDigits(n)} روز پشت سر هم — عالی است`,
    backHome: 'برگرد به خانه',
    keepGoing: 'کمی بیشتر تمرین کن',
    nothingDue: 'برای امروز چیزی برای مرور نمانده. اگر دوست داری، کلمه‌های تازه ببین.',
  },

  phrases: {
    title: 'جمله‌های روزمره',
    subtitle: 'یک دسته را انتخاب کن',
    pronunciationHelp: 'تلفظ',
    meaning: 'معنی',
    searchPlaceholder: 'جستجو در جمله‌ها…',
    noResults: 'چیزی پیدا نشد. یک کلمهٔ دیگر امتحان کن.',
    practiceThis: 'این جمله را تمرین کن',
    categoryCount: (n: number) => `${toFaDigits(n)} جمله`,
    backToCategories: 'همهٔ دسته‌ها',
  },

  flashcards: {
    title: 'کارت‌های واژه',
    subtitle: 'کارت را بزن تا برگردد',
    tapToFlip: 'برای دیدن معنی، کارت را لمس کن',
    hard: 'سخت بود',
    ok: 'بد نبود',
    easy: 'آسان بود',
    dueToday: 'مرور امروز',
    newWords: 'کلمهٔ نو',
    introduced: 'شروع‌شده',
    mastered: 'جا افتاده',
    remaining: (n: number) => `${toFaDigits(n)} کارت مانده`,
    emptyTitle: 'همه چیز مرتب است',
    emptyBody: 'امروز کارتی برای مرور نداری. فردا دوباره سر بزن، یا کلمه‌های نو را شروع کن.',
    startNew: 'کلمه‌های نو را شروع کن',
    finishTitle: 'دستهٔ امروز تمام شد',
    finishBody: (n: number) => `${toFaDigits(n)} کارت را مرور کردی`,
    example: 'مثال',
    chooseTheme: 'موضوع',
    allThemes: 'همهٔ موضوع‌ها',
    partOfSpeech: 'نوع کلمه',
  },

  pronunciation: {
    title: 'آزمایشگاه تلفظ',
    subtitle: 'صداهایی که برای فارسی‌زبان‌ها سخت است',
    commonMistake: 'اشتباه رایج',
    howToSay: 'چطور بگویی',
    minimalPairs: 'جفت‌های نزدیک',
    minimalPairsHint: 'این دو کلمه فقط در یک صدا فرق دارند — معنی‌شان کاملاً جداست',
    exampleWords: 'کلمه‌های تمرینی',
    listenFirst: 'اول گوش کن',
    nowYouSay: 'حالا تو بگو',
    iHeard: 'من این را شنیدم',
    resultGood: 'خیلی خوب بود! ✅',
    resultAlmost: 'نزدیک بود! یک بار دیگر گوش کن 🎧',
    resultAgain: 'دوباره امتحان کن — تو می‌توانی 💪',
    tipLabel: 'یک نکتهٔ کوچک',
    nextWord: 'کلمهٔ بعدی',
    finishTitle: 'این صدا را تمرین کردی',
    finishBody: (score: number) => `میانگین امتیازت: ٪${toFaDigits(score)}`,
    chooseSound: 'یک صدا را انتخاب کن',
    listenChoicePrompt: 'کدام کلمه را شنیدی؟',
    listenChoiceHint: 'گوشی‌ات ضبط صدا ندارد، پس با گوش دادن تمرین می‌کنیم',
    correctChoice: 'درست شنیدی! ✅',
    tryChoiceAgain: 'یک بار دیگر گوش کن 🎧',
    attempts: (n: number) => `${toFaDigits(n)} بار تمرین شده`,
  },

  dialogues: {
    title: 'گفتگو',
    subtitle: 'یک موقعیت را انتخاب کن و مکالمه کن',
    partnerSays: 'او می‌گوید',
    youSay: 'تو می‌گویی',
    chooseReply: 'یکی را انتخاب کن',
    orSpeak: 'یا خودت بگو',
    speakInstead: 'می‌خواهم خودم بگویم',
    chooseInstead: 'از بین گزینه‌ها انتخاب می‌کنم',
    summaryTitle: 'گفتگو تمام شد',
    summarySubtitle: 'این جمله‌ها را امروز به کار بردی',
    replay: 'یک بار دیگر',
    startDialogue: 'شروع گفتگو',
    finish: 'پایان',
    difficultyEasy: 'ساده',
    difficultyMedium: 'متوسط',
    turnsLabel: (n: number) => `${toFaDigits(n)} نوبت`,
    completedBadge: 'انجام شده',
    goodEnough: 'خوب بود! ✅',
    closeEnough: 'نزدیک بود — قبول است 🙂',
    letsTryChoice: 'اشکالی ندارد. از بین این‌ها انتخاب کن.',
  },

  stats: {
    title: 'پیشرفت تو',
    subtitle: 'فقط برای دلگرمی — هیچ‌کس دیگری این را نمی‌بیند',
    currentStreak: 'روزهای پیاپی',
    longestStreak: 'بهترین رکورد',
    daysStudied: 'روزهای تمرین',
    wordsIntroduced: 'کلمه‌های شروع‌شده',
    wordsMastered: 'کلمه‌های جا افتاده',
    totalReviews: 'کل مرورها',
    phrasesPracticed: 'جمله‌های تمرین‌شده',
    pronunciationAttempts: 'تمرین‌های تلفظ',
    averageScore: 'میانگین تلفظ',
    dialoguesDone: 'گفتگوهای انجام‌شده',
    lastSevenDays: 'هفت روز گذشته',
    emptyBody: 'هنوز چیزی برای نشان دادن نیست. اولین تمرین را شروع کن!',
  },

  settings: {
    title: 'تنظیمات',
    language: 'زبان برنامه',
    languageFa: 'فارسی',
    languageSv: 'سوئدی',
    theme: 'ظاهر',
    themeAuto: 'مثل گوشی',
    themeLight: 'روشن',
    themeDark: 'تاریک',
    animations: 'انیمیشن‌ها',
    animationsHint: 'اگر حرکت روی صفحه اذیتت می‌کند، خاموشش کن',
    on: 'روشن',
    off: 'خاموش',
    speechRate: 'سرعت صدای عادی',
    speechRateHint: 'دکمهٔ لاک‌پشت همیشه آهسته‌تر است',
    dataTitle: 'پشتیبان‌گیری',
    dataHint: 'اگر حافظهٔ مرورگر پاک شود، پیشرفتت از بین می‌رود. هر چند وقت یک بار یک نسخه ذخیره کن.',
    exportButton: 'ذخیرهٔ پیشرفت در یک فایل',
    importButton: 'بازگرداندن از فایل',
    importSuccess: 'پیشرفتت برگشت ✅',
    importFail: 'این فایل مالِ این برنامه نیست.',
    resetTitle: 'شروع از نو',
    resetButton: 'پاک کردن همهٔ پیشرفت',
    resetConfirm: 'مطمئنی؟ همهٔ کارت‌ها و روزهای پیاپی پاک می‌شود.',
    resetDone: 'همه چیز پاک شد.',
    deviceTitle: 'وضعیت گوشی',
    testSound: 'تست صدا',
    testSoundHint: 'اگر چیزی نشنیدی: صدای گوشی را زیاد کن، حالت بی‌صدا را خاموش کن، و مطمئن شو صدای سوئدی نصب است.',
    testSoundText: 'Hej! Det här är svenska.',
    voiceOk: (name: string) => `صدای سوئدی پیدا شد: ${name}`,
    voiceMissing: 'صدای سوئدی روی این گوشی نصب نیست',
    ttsMissing: 'این مرورگر پخش صدا را پشتیبانی نمی‌کند',
    sttOk: 'میکروفون کار می‌کند',
    sttMissing: 'این مرورگر ضبط صدا را پشتیبانی نمی‌کند',
    storageEphemeral: 'مرورگر اجازهٔ ذخیره‌سازی نمی‌دهد — پیشرفت فقط تا بسته شدن برنامه می‌ماند.',
    aboutTitle: 'دربارهٔ برنامه',
    aboutBody: 'این برنامه با محبت ساخته شده تا یاد گرفتن سوئدی کمی گرم‌تر و کم‌استرس‌تر باشد. همه چیز روی همین گوشی می‌ماند و جایی فرستاده نمی‌شود.',
    installTitle: 'نصب روی صفحهٔ اصلی',
    installBody: 'از منوی مرورگر گزینهٔ «افزودن به صفحهٔ اصلی» را بزن تا مثل یک برنامهٔ واقعی باز شود.',
  },

  speech: {
    noVoiceTitle: 'صدای سوئدی نصب نیست',
    noVoiceBody: 'برنامه می‌تواند سوئدی را برایت بخواند، ولی اول باید صدای سوئدی روی گوشی نصب شود. تا آن موقع می‌توانی نوشته‌ها و راهنمای تلفظ را بخوانی.',
    noVoiceAndroid: 'اندروید: تنظیمات ← مدیریت عمومی ← زبان ← تبدیل متن به گفتار ← نصب داده‌های صوتی ← سوئدی',
    noVoiceIos: 'آیفون: تنظیمات ← دسترسی‌پذیری ← محتوای گفتاری ← صداها ← سوئدی',
    noVoiceDismiss: 'باشد، فهمیدم',
    micTitle: 'اجازهٔ میکروفون',
    micBody: 'برای اینکه بتوانم تلفظت را بشنوم، مرورگر یک بار اجازه می‌خواهد. اگر «نه» را زدی، از تنظیمات مرورگر می‌شود دوباره اجازه داد.',
    micDeniedShort: 'میکروفون در دسترس نیست — با گزینه‌ها تمرین می‌کنیم',
    httpTitle: 'میکروفون به لینک امن نیاز دارد',
    httpBody: 'این صفحه با «http» باز شده و مرورگر اجازهٔ میکروفون نمی‌دهد. اگر لینکی که داری با «https» شروع می‌شود، همان را باز کن تا تمرین گفتن هم فعال شود. تا آن موقع همه چیز با گزینه‌های چندگزینه‌ای کار می‌کند.',
    sttUnsupportedTitle: 'ضبط صدا در این مرورگر نیست',
    sttUnsupportedBody: 'در سافاری آیفون امکان ضبط صدا وجود ندارد. نگران نباش — همهٔ تمرین‌ها با گزینه‌های چندگزینه‌ای هم کار می‌کنند. اگر خواستی تلفظت سنجیده شود، همین لینک را در مرورگر کروم باز کن.',
    noSpeechHeard: 'چیزی نشنیدم. نزدیک‌تر حرف بزن و دوباره امتحان کن.',
    networkError: 'اینترنت لازم است تا صدایت شنیده شود.',
    genericError: 'یک مشکل کوچک پیش آمد. دوباره امتحان کن.',
    tapToSpeak: 'برای حرف زدن، دکمه را بزن',
  },

  a11y: {
    listenTo: (text: string) => `گوش دادن به ${text}`,
    listenSlowlyTo: (text: string) => `گوش دادن آهسته به ${text}`,
    recordYourVoice: 'ضبط صدای تو',
    flipCard: 'برگرداندن کارت',
    goBack: 'بازگشت به صفحهٔ قبل',
    openModule: (name: string) => `باز کردن بخش ${name}`,
    progressBar: 'نوار پیشرفت',
  },

  offline: {
    ready: 'برنامه آماده است و بدون اینترنت هم کار می‌کند 🌿',
    updateAvailable: 'نسخهٔ تازه‌ای آماده است',
    updateAction: 'به‌روزرسانی',
  },
};

/** The canonical dictionary shape. sv.ts must satisfy this exactly. */
export type Dict = typeof fa;

export default fa;
