import type { SfiLevel } from './grammar/types';

/**
 * Samhällsorientering - how Sweden works.
 *
 * SFI is not only language: the courses assume a working knowledge of the
 * healthcare system, the school system, the labour market and your rights. This
 * is also the part that makes daily life less frightening, so the explanations
 * are in Persian and the Swedish terms are given alongside - she will meet the
 * terms on letters and signs, not the translations.
 */

export interface SocietyTerm {
  sv: string;
  fa: string;
}

export interface SocietyQuestion {
  fa: string;
  options: string[];
  answer: string;
  explainFa: string;
}

export interface SocietyTopic {
  id: string;
  icon: string;
  title: string;
  titleFa: string;
  level: SfiLevel;
  /** The explanation, in Persian, as short paragraphs. */
  bodyFa: string[];
  /** The Swedish words she will actually see on letters and signs. */
  terms: SocietyTerm[];
  /** What to do in practice - the actionable part. */
  practicalFa: string[];
  questions: SocietyQuestion[];
}

export const SOCIETY_TOPICS: SocietyTopic[] = [
  {
    id: 'soc-vard',
    icon: '🏥',
    title: 'Sjukvården',
    titleFa: 'نظام درمانی',
    level: 'B',
    bodyFa: [
      'در سوئد درمان تقریباً رایگان است. برای هر ویزیت مبلغ کمی می‌پردازی و وقتی در یک سال به سقف مشخصی رسیدی، بقیهٔ سال رایگان می‌شود.',
      'اول به «vårdcentral» می‌روی، نه مستقیم به بیمارستان. آنجا پزشک عمومی است و اگر لازم باشد تو را به متخصص ارجاع می‌دهد.',
      'اگر شب یا آخر هفته مریض شدی و اورژانسی نیست، به شمارهٔ ۱۱۷۷ زنگ بزن. پرستار راهنمایی می‌کند و می‌گوید کجا بروی.',
      'برای وضعیت خطرناک — تنگی نفس شدید، خونریزی زیاد، بیهوشی — ۱۱۲ را بگیر.',
      'حق داری مترجم بخواهی و رایگان است. حتماً از این حق استفاده کن؛ سوءتفاهم در پزشکی خطرناک است.',
    ],
    terms: [
      { sv: 'vårdcentral', fa: 'درمانگاه محله' },
      { sv: 'akutmottagning', fa: 'اورژانس' },
      { sv: 'remiss', fa: 'ارجاع به متخصص' },
      { sv: 'högkostnadsskydd', fa: 'سقف هزینهٔ سالانه' },
      { sv: 'BVC (barnavårdscentral)', fa: 'مرکز بهداشت کودک' },
      { sv: '1177', fa: 'شمارهٔ مشاورهٔ پزشکی' },
    ],
    practicalFa: [
      'شمارهٔ ۱۱۷۷ را در گوشی‌ات ذخیره کن.',
      'وقتی وقت می‌گیری، همان موقع بگو مترجم فارسی لازم داری.',
      'شمارهٔ شخصی‌ات را همیشه همراه داشته باش.',
    ],
    questions: [
      {
        fa: 'اگر سرما خورده‌ای و حالت خیلی بد نیست، اول کجا می‌روی؟',
        options: ['Vårdcentralen', 'Akutmottagningen', 'Apoteket'],
        answer: 'Vårdcentralen',
        explainFa: 'اورژانس فقط برای موارد جدی است. درمانگاه محله نقطهٔ شروع است.',
      },
      {
        fa: 'شب است و نمی‌دانی باید به دکتر بروی یا نه. چه می‌کنی؟',
        options: ['Ringer 1177', 'Ringer 112', 'Väntar till måndag'],
        answer: 'Ringer 1177',
        explainFa: '۱۱۷۷ شبانه‌روزی مشاورهٔ پرستار می‌دهد و می‌گوید کجا بروی.',
      },
      {
        fa: 'مترجم در ویزیت پزشکی چقدر هزینه دارد؟',
        options: ['Det är gratis', 'Det kostar 200 kronor', 'Man får inte ha tolk'],
        answer: 'Det är gratis',
        explainFa: 'حق داشتن مترجم رایگان است و باید از آن استفاده کنی.',
      },
    ],
  },

  {
    id: 'soc-skola',
    icon: '🎒',
    title: 'Skolan',
    titleFa: 'نظام آموزشی',
    level: 'B',
    bodyFa: [
      'مدرسه در سوئد رایگان است و از ۶ تا ۱۶ سالگی اجباری. کتاب‌ها و ناهار هم رایگان است.',
      'قبل از آن «förskola» است، برای بچه‌های یک تا پنج ساله. رایگان نیست ولی هزینه‌اش به درآمد خانواده بستگی دارد و سقف دارد.',
      'دو بار در سال «utvecklingssamtal» برگزار می‌شود؛ جلسه‌ای بین معلم، دانش‌آموز و والدین دربارهٔ پیشرفت. حضور در آن مهم است.',
      'اگر بچه‌ات زبان مادری دیگری دارد، حق دارد «modersmålsundervisning» بگیرد. باید خودت درخواست بدهی — خودکار نیست.',
      'اگر بچه مریض است، باید همان صبح به مدرسه اطلاع بدهی. به این می‌گویند «sjukanmälan».',
    ],
    terms: [
      { sv: 'grundskola', fa: 'مدرسهٔ پایه (۶ تا ۱۶ سال)' },
      { sv: 'förskola', fa: 'مهدکودک' },
      { sv: 'fritids', fa: 'مرکز بعد از مدرسه' },
      { sv: 'utvecklingssamtal', fa: 'جلسهٔ پیشرفت تحصیلی' },
      { sv: 'modersmålsundervisning', fa: 'آموزش زبان مادری' },
      { sv: 'sjukanmälan', fa: 'اعلام بیماری' },
    ],
    practicalFa: [
      'شمارهٔ اعلام بیماری مدرسه را در گوشی ذخیره کن.',
      'برای آموزش زبان مادری خودت درخواست بده — خودکار انجام نمی‌شود.',
      'در جلسهٔ پیشرفت شرکت کن و اگر لازم است مترجم بخواه.',
    ],
    questions: [
      {
        fa: 'مدرسهٔ اجباری در سوئد از چه سنی تا چه سنی است؟',
        options: ['Från 6 till 16 år', 'Från 3 till 18 år', 'Från 7 till 15 år'],
        answer: 'Från 6 till 16 år',
        explainFa: 'کلاس آمادگی از شش‌سالگی اجباری است و تا شانزده‌سالگی ادامه دارد.',
      },
      {
        fa: 'برای اینکه بچه‌ات آموزش زبان مادری بگیرد چه باید بکنی؟',
        options: ['Ansöka själv', 'Skolan ordnar det automatiskt', 'Betala extra'],
        answer: 'Ansöka själv',
        explainFa: 'حق وجود دارد ولی باید درخواست بدهی.',
      },
      {
        fa: 'ناهار مدرسه در سوئد چطور است؟',
        options: ['Gratis för alla elever', 'Kostar 30 kronor per dag', 'Man tar med egen mat'],
        answer: 'Gratis för alla elever',
        explainFa: 'ناهار مدرسه در سوئد برای همهٔ دانش‌آموزان رایگان است.',
      },
    ],
  },

  {
    id: 'soc-arbete',
    icon: '💼',
    title: 'Arbetsmarknaden',
    titleFa: 'بازار کار',
    level: 'C',
    bodyFa: [
      'برای کار کردن به «personnummer» یا حداقل «samordningsnummer» نیاز داری، و باید مالیات بپردازی. کارفرما مالیات را از حقوقت کم می‌کند.',
      '«Arbetsförmedlingen» ادارهٔ دولتی کاریابی است. ثبت‌نام رایگان است و به کارآموزی و دوره‌های آموزشی دسترسی می‌دهد.',
      'خیلی از کارها هرگز آگهی نمی‌شوند. شبکهٔ آشنایان در سوئد نقش بزرگی دارد — به همه بگو دنبال کار می‌گردی.',
      'در سوئد اتحادیهٔ کارگری («fack») قوی است. عضویت اختیاری است ولی اگر مشکلی با کارفرما پیش بیاید، اتحادیه از تو دفاع می‌کند.',
      'قرارداد کتبی حق توست. قبل از امضا بخوان، و اگر نفهمیدی بخواه به سوئدی ساده توضیح دهند.',
    ],
    terms: [
      { sv: 'Arbetsförmedlingen', fa: 'ادارهٔ کاریابی' },
      { sv: 'CV', fa: 'رزومه' },
      { sv: 'personligt brev', fa: 'نامهٔ انگیزشی' },
      { sv: 'fackförbund', fa: 'اتحادیهٔ کارگری' },
      { sv: 'kollektivavtal', fa: 'قرارداد جمعی' },
      { sv: 'a-kassa', fa: 'بیمهٔ بیکاری' },
      { sv: 'praktik', fa: 'کارآموزی' },
    ],
    practicalFa: [
      'یک رزومه به سوئدی بنویس، حتی اگر کوتاه باشد.',
      'در Arbetsförmedlingen ثبت‌نام کن — رایگان است.',
      'قبل از امضای قرارداد آن را بخوان یا بده کسی بخواند.',
    ],
    questions: [
      {
        fa: 'ادارهٔ کاریابی دولتی چه نام دارد؟',
        options: ['Arbetsförmedlingen', 'Försäkringskassan', 'Skatteverket'],
        answer: 'Arbetsförmedlingen',
        explainFa: 'Försäkringskassan بیمهٔ اجتماعی و Skatteverket مالیات است.',
      },
      {
        fa: 'عضویت در اتحادیهٔ کارگری چگونه است؟',
        options: ['Frivilligt', 'Obligatoriskt för alla', 'Bara för svenskar'],
        answer: 'Frivilligt',
        explainFa: 'اختیاری است، ولی در صورت اختلاف با کارفرما بسیار مفید.',
      },
      {
        fa: 'چه کسی مالیات حقوق را به دولت می‌پردازد؟',
        options: ['Arbetsgivaren drar av den', 'Du betalar själv varje månad', 'Ingen betalar skatt på lön'],
        answer: 'Arbetsgivaren drar av den',
        explainFa: 'کارفرما مالیات را از حقوق کم می‌کند و به ادارهٔ مالیات می‌فرستد.',
      },
    ],
  },

  {
    id: 'soc-bostad',
    icon: '🏠',
    title: 'Att bo i Sverige',
    titleFa: 'مسکن و زندگی',
    level: 'C',
    bodyFa: [
      'دو نوع مسکن رایج است: «hyresrätt» که اجاره می‌کنی و «bostadsrätt» که می‌خری و عضو انجمن ساختمان می‌شوی.',
      'برای آپارتمان اجاره‌ای معمولاً باید در صف («bostadskö») ثبت‌نام کنی. در شهرهای بزرگ صف چند ساله است، پس هر چه زودتر ثبت‌نام کن — حتی اگر الان لازم نداری.',
      'مواظب کلاهبرداری باش. هرگز قبل از دیدن آپارتمان و امضای قرارداد پول نفرست.',
      'در ساختمان‌ها معمولاً «tvättstuga» مشترک است و باید وقت رزرو کنی. وقتِ رزرو را رعایت کن؛ این در سوئد جدی گرفته می‌شود.',
      'بعد از ساعت ۲۲ سر و صدا نکن. اگر مهمانی داری، از قبل به همسایه‌ها خبر بده — یک برگهٔ کوچک در راه‌پله کافی است.',
    ],
    terms: [
      { sv: 'hyresrätt', fa: 'آپارتمان اجاره‌ای' },
      { sv: 'bostadsrätt', fa: 'آپارتمان ملکی' },
      { sv: 'bostadskö', fa: 'صف مسکن' },
      { sv: 'andrahandskontrakt', fa: 'قرارداد دست دوم' },
      { sv: 'hyresvärd', fa: 'صاحب‌خانه' },
      { sv: 'tvättstuga', fa: 'رختشویخانه' },
    ],
    practicalFa: [
      'همین امروز در صف مسکن شهرت ثبت‌نام کن.',
      'هیچ‌وقت قبل از قرارداد کتبی پول نده.',
      'وقت رختشویخانه را رعایت کن.',
    ],
    questions: [
      {
        fa: 'کِی باید در صف مسکن ثبت‌نام کنی؟',
        options: [
          'Så tidigt som möjligt',
          'När man behöver en lägenhet',
          'Efter tre år i Sverige',
        ],
        answer: 'Så tidigt som möjligt',
        explainFa: 'صف بر اساس زمان ثبت‌نام است، پس هر روز زودتر ارزش دارد.',
      },
      {
        fa: 'کسی بدون قرارداد و بدون نشان دادن آپارتمان پول می‌خواهد. چه می‌کنی؟',
        options: ['Betalar inte', 'Betalar hälften', 'Betalar allt direkt'],
        answer: 'Betalar inte',
        explainFa: 'این الگوی کلاسیک کلاهبرداری مسکن است.',
      },
    ],
  },

  {
    id: 'soc-rattigheter',
    icon: '⚖️',
    title: 'Rättigheter och jämställdhet',
    titleFa: 'حقوق و برابری',
    level: 'D',
    bodyFa: [
      'در قانون سوئد زن و مرد برابرند — در خانه، در کار و در برابر قانون. این نه یک آرمان، بلکه قانون است.',
      'خشونت در خانواده جرم است، حتی بین همسران. پلیس می‌تواند بدون شکایت قربانی هم وارد شود.',
      'زدن بچه در سوئد از سال ۱۹۷۹ ممنوع است — حتی سیلی. مدرسه و درمانگاه موظف‌اند موارد مشکوک را گزارش کنند.',
      'همه حق دارند خودشان دربارهٔ ازدواج و بدنشان تصمیم بگیرند. ازدواج اجباری جرم است.',
      'اگر کمک لازم داری: «Kvinnofridslinjen» شمارهٔ ۰۲۰-۵۰ ۵۰ ۵۰ رایگان و محرمانه است و در قبض تلفن دیده نمی‌شود.',
      'تبعیض به‌خاطر جنسیت، دین، منشأ یا سن غیرقانونی است. اگر در کار یا مسکن با تبعیض روبه‌رو شدی، می‌توانی به «DO» شکایت کنی.',
    ],
    terms: [
      { sv: 'jämställdhet', fa: 'برابری جنسیتی' },
      { sv: 'diskriminering', fa: 'تبعیض' },
      { sv: 'barnkonventionen', fa: 'کنوانسیون حقوق کودک' },
      { sv: 'Kvinnofridslinjen', fa: 'خط کمک به زنان' },
      { sv: 'socialtjänsten', fa: 'خدمات اجتماعی' },
      { sv: 'anmälningsplikt', fa: 'وظیفهٔ گزارش‌دهی' },
    ],
    practicalFa: [
      'شمارهٔ ۰۲۰-۵۰ ۵۰ ۵۰ رایگان است و در صورتحساب نمی‌آید.',
      'در موقعیت خطر فوری ۱۱۲ را بگیر.',
      'خدمات اجتماعی («socialtjänsten») هم کمک می‌کند، نه فقط تنبیه.',
    ],
    questions: [
      {
        fa: 'زدن بچه در سوئد چه حکمی دارد؟',
        options: [
          'Det är förbjudet i lag',
          'Det är tillåtet hemma',
          'Det beror på barnets ålder',
        ],
        answer: 'Det är förbjudet i lag',
        explainFa: 'سوئد اولین کشوری بود که در ۱۹۷۹ تنبیه بدنی کودک را ممنوع کرد.',
      },
      {
        fa: 'شمارهٔ کمک رایگان برای زنان در معرض خشونت کدام است؟',
        options: ['020-50 50 50', '112', '1177'],
        answer: '020-50 50 50',
        explainFa: 'Kvinnofridslinjen شبانه‌روزی، رایگان و محرمانه است.',
      },
      {
        fa: 'اگر در محل کار به‌خاطر دینت با تبعیض روبه‌رو شوی چه می‌توانی بکنی؟',
        options: [
          'Anmäla till DO',
          'Ingenting, det är tillåtet',
          'Bara byta jobb',
        ],
        answer: 'Anmäla till DO',
        explainFa: 'DO یعنی Diskrimineringsombudsmannen و شکایت رایگان است.',
      },
    ],
  },

  {
    id: 'soc-ekonomi',
    icon: '💰',
    title: 'Skatt och trygghetssystem',
    titleFa: 'مالیات و نظام حمایتی',
    level: 'D',
    bodyFa: [
      'مالیات در سوئد بالاست، ولی همان مالیات درمان، مدرسه، جاده و مستمری را می‌پردازد. این معامله‌ای است که کل نظام روی آن بنا شده.',
      '«Försäkringskassan» پرداخت‌های اجتماعی را انجام می‌دهد: حق اولاد، مرخصی والدین، غرامت بیماری و کمک‌هزینهٔ مسکن.',
      '«barnbidrag» برای هر بچهٔ زیر ۱۶ سال به‌طور خودکار پرداخت می‌شود؛ لازم نیست درخواست بدهی.',
      'مرخصی والدین در سوئد ۴۸۰ روز برای هر بچه است و بین والدین تقسیم می‌شود. بخشی از آن مخصوص هر والد است و قابل انتقال نیست.',
      'اگر مریض شدی و نتوانستی کار کنی، از روز دوم «sjukpenning» می‌گیری. اولین روز «karensdag» است و پرداخت نمی‌شود.',
      'مواظب باش: اگر اطلاعات نادرست بدهی و پول اضافه بگیری، باید پس بدهی و ممکن است جرم حساب شود. همیشه تغییر درآمد یا آدرس را فوراً اطلاع بده.',
    ],
    terms: [
      { sv: 'barnbidrag', fa: 'حق اولاد' },
      { sv: 'föräldrapenning', fa: 'حقوق مرخصی والدین' },
      { sv: 'sjukpenning', fa: 'غرامت بیماری' },
      { sv: 'bostadsbidrag', fa: 'کمک‌هزینهٔ مسکن' },
      { sv: 'pension', fa: 'مستمری بازنشستگی' },
      { sv: 'deklaration', fa: 'اظهارنامهٔ مالیاتی' },
    ],
    practicalFa: [
      'هر تغییر درآمد یا آدرس را فوراً اطلاع بده.',
      'اظهارنامهٔ مالیاتی هر سال در ماه مارس می‌آید — نادیده‌اش نگیر.',
      'نامه‌های ادارات را نگه دار، حتی اگر نفهمیدی؛ بعداً می‌شود پرسید.',
    ],
    questions: [
      {
        fa: 'حق اولاد («barnbidrag») چطور پرداخت می‌شود؟',
        options: [
          'Automatiskt varje månad',
          'Man måste ansöka varje år',
          'Bara om man har låg inkomst',
        ],
        answer: 'Automatiskt varje månad',
        explainFa: 'برای هر بچهٔ زیر ۱۶ سال خودکار پرداخت می‌شود.',
      },
      {
        fa: 'کدام سازمان غرامت بیماری و کمک‌هزینهٔ مسکن را پرداخت می‌کند؟',
        options: ['Försäkringskassan', 'Skatteverket', 'Kommunen'],
        answer: 'Försäkringskassan',
        explainFa: 'Skatteverket مالیات می‌گیرد؛ Försäkringskassan پرداخت می‌کند.',
      },
      {
        fa: 'درآمدت تغییر کرده و کمک‌هزینه می‌گیری. چه باید بکنی؟',
        options: [
          'Meddela direkt',
          'Vänta till nästa år',
          'Ingenting, de vet redan',
        ],
        answer: 'Meddela direkt',
        explainFa: 'اگر بیش از حق خود بگیری باید پس بدهی، پس فوراً اطلاع بده.',
      },
    ],
  },

  {
    id: 'soc-demokrati',
    icon: '🗳️',
    title: 'Demokrati och val',
    titleFa: 'دموکراسی و انتخابات',
    level: 'D',
    bodyFa: [
      'سوئد یک دموکراسی پارلمانی با پادشاه تشریفاتی است. قدرت واقعی در دست پارلمان («riksdagen») و دولت است.',
      'هر چهار سال انتخابات برگزار می‌شود، در سه سطح هم‌زمان: پارلمان، منطقه و شهرداری.',
      'برای رأی دادن در انتخابات پارلمانی باید شهروند سوئد باشی. ولی برای انتخابات شهرداری و منطقه‌ای کافی است سه سال در سوئد ثبت‌شده باشی — حتی بدون شهروندی.',
      'این نکتهٔ مهمی است: تصمیم‌های شهرداری دربارهٔ مدرسه، مهدکودک و خدمات اجتماعی گرفته می‌شود، یعنی چیزهایی که مستقیم روی زندگی روزمره اثر دارند.',
      'آزادی بیان و آزادی دین در قانون اساسی تضمین شده است. انتقاد از دولت کاملاً قانونی است.',
      'اصل «offentlighetsprincipen» می‌گوید اسناد دولتی عمومی‌اند و هر کسی می‌تواند آن‌ها را ببیند.',
    ],
    terms: [
      { sv: 'riksdagen', fa: 'پارلمان' },
      { sv: 'regeringen', fa: 'دولت' },
      { sv: 'kommunfullmäktige', fa: 'شورای شهر' },
      { sv: 'yttrandefrihet', fa: 'آزادی بیان' },
      { sv: 'offentlighetsprincipen', fa: 'اصل دسترسی عمومی به اسناد' },
      { sv: 'rösträtt', fa: 'حق رأی' },
    ],
    practicalFa: [
      'بعد از سه سال اقامت ثبت‌شده، در انتخابات شهرداری حق رأی داری.',
      'کارت رأی خودکار به آدرست پست می‌شود.',
      'تصمیم‌های مدرسه و مهدکودک در سطح شهرداری گرفته می‌شود.',
    ],
    questions: [
      {
        fa: 'هر چند سال یک بار در سوئد انتخابات برگزار می‌شود؟',
        options: ['Vart fjärde år', 'Varje år', 'Vart sjätte år'],
        answer: 'Vart fjärde år',
        explainFa: 'هر چهار سال، و هر سه سطح هم‌زمان.',
      },
      {
        fa: 'برای رأی دادن در انتخابات شهرداری چه لازم است؟',
        options: [
          'Ha bott i Sverige i tre år',
          'Vara svensk medborgare',
          'Ha ett jobb',
        ],
        answer: 'Ha bott i Sverige i tre år',
        explainFa: 'شهروندی فقط برای انتخابات پارلمانی لازم است.',
      },
    ],
  },

  {
    id: 'soc-vardagsliv',
    icon: '🤝',
    title: 'Vardagskultur',
    titleFa: 'فرهنگ روزمره',
    level: 'C',
    bodyFa: [
      'وقت‌شناسی در سوئد خیلی جدی است. اگر ساعت ۱۰ قرار داری، یعنی ۱۰ — نه ۱۰:۱۵. اگر دیر می‌شوی، خبر بده.',
      '«Fika» فقط قهوه خوردن نیست؛ یک رسم اجتماعی است. دعوت به فیکا دعوت به گفتگوست و رد کردنش می‌تواند سرد به نظر برسد.',
      'در خانه‌ها کفش را درمی‌آورند. این تقریباً همیشه صادق است، حتی در مهمانی رسمی.',
      'سوئدی‌ها معمولاً فاصلهٔ شخصی بیشتری نگه می‌دارند و کمتر در خیابان با غریبه حرف می‌زنند. این سردی نیست، عادت فرهنگی است.',
      'قرار گذاشتن برای دیدار عادی است، حتی با دوستان نزدیک. سر زدن بدون خبر معمول نیست.',
      '«Lagom» کلمه‌ای است که ترجمهٔ دقیق ندارد: نه زیاد، نه کم — درست به اندازه. خیلی از رفتار اجتماعی سوئدی را توضیح می‌دهد.',
    ],
    terms: [
      { sv: 'fika', fa: 'قهوه و شیرینی با هم' },
      { sv: 'lagom', fa: 'درست به اندازه' },
      { sv: 'allemansrätten', fa: 'حق دسترسی همگانی به طبیعت' },
      { sv: 'midsommar', fa: 'جشن نیمهٔ تابستان' },
      { sv: 'kösystem', fa: 'سیستم نوبت‌دهی' },
      { sv: 'nummerlapp', fa: 'برگهٔ نوبت' },
    ],
    practicalFa: [
      'سر وقت برس، یا خبر بده.',
      'در مغازه و اداره اول برگهٔ نوبت («nummerlapp») بگیر.',
      'قبل از سر زدن به کسی، پیام بده.',
    ],
    questions: [
      {
        fa: 'قرار ساعت ۱۰ داری. کِی باید برسی؟',
        options: ['Klockan 10', 'Klockan 10.15', 'Runt halv elva'],
        answer: 'Klockan 10',
        explainFa: 'وقت‌شناسی در سوئد نشانهٔ احترام است.',
      },
      {
        fa: 'وارد یک اداره یا داروخانه می‌شوی. اول چه می‌کنی؟',
        options: [
          'Tar en nummerlapp',
          'Går fram till disken',
          'Ropar på personalen',
        ],
        answer: 'Tar en nummerlapp',
        explainFa: 'تقریباً همه‌جا سیستم نوبت با برگه است.',
      },
      {
        fa: 'به خانهٔ کسی دعوت شده‌ای. با کفش وارد می‌شوی؟',
        options: ['Nej, man tar av sig skorna', 'Ja, alltid', 'Bara på vintern'],
        answer: 'Nej, man tar av sig skorna',
        explainFa: 'درآوردن کفش تقریباً همیشه انتظار می‌رود.',
      },
    ],
  },
];

export function findSocietyTopic(id: string): SocietyTopic | undefined {
  return SOCIETY_TOPICS.find((t) => t.id === id);
}
