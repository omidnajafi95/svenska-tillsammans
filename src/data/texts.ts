import type { SfiLevel } from './grammar/types';

/**
 * Reading and listening comprehension - two of the four parts of the SFI
 * national test.
 *
 * A listening text is the same data as a reading text; the only difference is
 * that the app hides the words and reads them aloud instead. That keeps the
 * content easy to write and lets any text be practised either way.
 *
 * TO ADD A TEXT: append to COMPREHENSION_TEXTS. Keep sentences short at level
 * B, and let them grow at C and D - that mirrors how the real test scales.
 */

export interface TextQuestion {
  /** The question in Swedish - she will meet it in Swedish on the test. */
  sv: string;
  /** The same question in Persian, so a misunderstood question is not a wrong answer. */
  fa: string;
  options: string[];
  answer: string;
}

export interface ComprehensionText {
  id: string;
  kind: 'reading' | 'listening';
  level: SfiLevel;
  icon: string;
  title: string;
  titleFa: string;
  /** Rough time to work through it, in minutes. */
  minutes: number;
  /** Paragraphs of Swedish. Kept short so they fit a phone screen. */
  body: string[];
  /** Persian translation, shown only after she has answered. */
  bodyFa: string[];
  /** Words worth pre-teaching, with Persian glosses. */
  glossary: { sv: string; fa: string }[];
  questions: TextQuestion[];
}

export const COMPREHENSION_TEXTS: ComprehensionText[] = [
  {
    id: 'txt-vardcentral',
    kind: 'reading',
    level: 'B',
    icon: '🏥',
    title: 'På vårdcentralen',
    titleFa: 'در درمانگاه',
    minutes: 5,
    body: [
      'Sara mår inte bra. Hon har feber och ont i halsen sedan tre dagar.',
      'Hon ringer vårdcentralen på morgonen. En sjuksköterska svarar och frågar om hennes symtom.',
      'Sara får en tid klockan två samma dag. Hon tar bussen dit.',
      'Läkaren undersöker henne och säger att hon har en vanlig förkylning. Sara behöver inte medicin, men hon ska dricka mycket vatten och vila hemma i några dagar.',
    ],
    bodyFa: [
      'حال سارا خوب نیست. سه روز است که تب دارد و گلویش درد می‌کند.',
      'صبح به درمانگاه زنگ می‌زند. یک پرستار جواب می‌دهد و دربارهٔ علائمش می‌پرسد.',
      'سارا برای ساعت دو همان روز وقت می‌گیرد. با اتوبوس به آنجا می‌رود.',
      'دکتر او را معاینه می‌کند و می‌گوید سرماخوردگی معمولی است. سارا دارو لازم ندارد، ولی باید آب زیاد بنوشد و چند روز خانه استراحت کند.',
    ],
    glossary: [
      { sv: 'vårdcentral', fa: 'درمانگاه' },
      { sv: 'feber', fa: 'تب' },
      { sv: 'sjuksköterska', fa: 'پرستار' },
      { sv: 'symtom', fa: 'علائم' },
      { sv: 'undersöka', fa: 'معاینه کردن' },
      { sv: 'förkylning', fa: 'سرماخوردگی' },
      { sv: 'vila', fa: 'استراحت کردن' },
    ],
    questions: [
      {
        sv: 'Hur länge har Sara varit sjuk?',
        fa: 'سارا چند وقت است مریض است؟',
        options: ['I tre dagar', 'I en vecka', 'Sedan i går'],
        answer: 'I tre dagar',
      },
      {
        sv: 'Hur tar Sara sig till vårdcentralen?',
        fa: 'سارا چطور به درمانگاه می‌رود؟',
        options: ['Med buss', 'Med bil', 'Hon går'],
        answer: 'Med buss',
      },
      {
        sv: 'Vad säger läkaren?',
        fa: 'دکتر چه می‌گوید؟',
        options: [
          'Hon har en förkylning',
          'Hon måste till sjukhuset',
          'Hon behöver antibiotika',
        ],
        answer: 'Hon har en förkylning',
      },
      {
        sv: 'Vad ska Sara göra?',
        fa: 'سارا باید چه کار کند؟',
        options: ['Dricka vatten och vila', 'Ta medicin varje dag', 'Arbeta som vanligt'],
        answer: 'Dricka vatten och vila',
      },
    ],
  },

  {
    id: 'txt-lagenhet',
    kind: 'reading',
    level: 'B',
    icon: '🏠',
    title: 'En ny lägenhet',
    titleFa: 'یک آپارتمان جدید',
    minutes: 5,
    body: [
      'Familjen Ahmadi har flyttat till en ny lägenhet i Malmö. Lägenheten har tre rum och ett kök.',
      'Den ligger på fjärde våningen, men huset har hiss.',
      'Tvättstugan finns i källaren. Man bokar en tid på en tavla vid dörren.',
      'Soporna sorteras i fyra kärl på gården: papper, plast, glas och matavfall.',
      'Hyran är 7 500 kronor i månaden och ska betalas före den sista varje månad.',
    ],
    bodyFa: [
      'خانوادهٔ احمدی به یک آپارتمان جدید در مالمو نقل مکان کرده‌اند. آپارتمان سه اتاق و یک آشپزخانه دارد.',
      'در طبقهٔ چهارم است، ولی ساختمان آسانسور دارد.',
      'رختشویخانه در زیرزمین است. روی تابلوی کنار در وقت می‌گیرند.',
      'زباله‌ها در حیاط در چهار سطل تفکیک می‌شوند: کاغذ، پلاستیک، شیشه و پسماند غذا.',
      'اجاره ماهی ۷۵۰۰ کرون است و باید قبل از آخرین روز هر ماه پرداخت شود.',
    ],
    glossary: [
      { sv: 'våning', fa: 'طبقه' },
      { sv: 'hiss', fa: 'آسانسور' },
      { sv: 'tvättstuga', fa: 'رختشویخانه' },
      { sv: 'källare', fa: 'زیرزمین' },
      { sv: 'sopor', fa: 'زباله' },
      { sv: 'sortera', fa: 'تفکیک کردن' },
      { sv: 'hyra', fa: 'اجاره' },
    ],
    questions: [
      {
        sv: 'Hur många rum har lägenheten?',
        fa: 'آپارتمان چند اتاق دارد؟',
        options: ['Tre rum', 'Fyra rum', 'Två rum'],
        answer: 'Tre rum',
      },
      {
        sv: 'Var ligger tvättstugan?',
        fa: 'رختشویخانه کجاست؟',
        options: ['I källaren', 'På gården', 'På fjärde våningen'],
        answer: 'I källaren',
      },
      {
        sv: 'Hur mycket kostar hyran?',
        fa: 'اجاره چقدر است؟',
        options: ['7 500 kronor', '5 700 kronor', '7 000 kronor'],
        answer: '7 500 kronor',
      },
      {
        sv: 'När ska hyran betalas?',
        fa: 'اجاره کِی باید پرداخت شود؟',
        options: [
          'Före den sista varje månad',
          'Den första varje månad',
          'När som helst',
        ],
        answer: 'Före den sista varje månad',
      },
    ],
  },

  {
    id: 'txt-buss',
    kind: 'listening',
    level: 'B',
    icon: '🚌',
    title: 'Ett meddelande på bussen',
    titleFa: 'یک اعلان در اتوبوس',
    minutes: 4,
    body: [
      'Hej och välkommen ombord. Den här bussen går till Centralstationen.',
      'Nästa hållplats är Sjukhuset. Där kan du byta till buss nummer fyra.',
      'På grund av vägarbete kör vi en annan väg i dag. Resan tar ungefär tio minuter längre än vanligt.',
      'Glöm inte att visa din biljett. Tack för att du reser med oss.',
    ],
    bodyFa: [
      'سلام و خوش آمدید. این اتوبوس به ایستگاه مرکزی می‌رود.',
      'ایستگاه بعدی بیمارستان است. آنجا می‌توانید به اتوبوس شمارهٔ چهار تغییر دهید.',
      'به دلیل کار در جاده، امروز از مسیر دیگری می‌رویم. سفر حدود ده دقیقه بیشتر از معمول طول می‌کشد.',
      'یادتان نرود بلیتتان را نشان دهید. ممنون که با ما سفر می‌کنید.',
    ],
    glossary: [
      { sv: 'ombord', fa: 'سوار، داخل' },
      { sv: 'hållplats', fa: 'ایستگاه' },
      { sv: 'byta', fa: 'عوض کردن' },
      { sv: 'vägarbete', fa: 'کار در جاده' },
      { sv: 'ungefär', fa: 'حدوداً' },
      { sv: 'biljett', fa: 'بلیت' },
    ],
    questions: [
      {
        sv: 'Vart går bussen?',
        fa: 'اتوبوس کجا می‌رود؟',
        options: ['Till Centralstationen', 'Till sjukhuset', 'Till flygplatsen'],
        answer: 'Till Centralstationen',
      },
      {
        sv: 'Vilken buss kan man byta till vid Sjukhuset?',
        fa: 'در ایستگاه بیمارستان به کدام اتوبوس می‌شود تغییر داد؟',
        options: ['Buss nummer fyra', 'Buss nummer tio', 'Buss nummer två'],
        answer: 'Buss nummer fyra',
      },
      {
        sv: 'Varför tar resan längre tid i dag?',
        fa: 'چرا امروز سفر بیشتر طول می‌کشد؟',
        options: ['På grund av vägarbete', 'På grund av snö', 'Bussen är gammal'],
        answer: 'På grund av vägarbete',
      },
    ],
  },

  {
    id: 'txt-jobb',
    kind: 'listening',
    level: 'C',
    icon: '💼',
    title: 'Ett telefonsamtal om jobb',
    titleFa: 'یک تماس تلفنی دربارهٔ کار',
    minutes: 6,
    body: [
      'Hej, det är Anna Lindqvist från Restaurang Solen. Jag ringer om din ansökan.',
      'Vi har läst ditt brev och vi tycker att det ser intressant ut. Vi skulle gärna vilja träffa dig.',
      'Passar det på torsdag klockan tio? Intervjun tar ungefär en halvtimme.',
      'Ta med legitimation och ditt personnummer. Du behöver inte ta med några betyg.',
      'Om tiden inte passar kan du ringa mig på det här numret. Vi hörs snart. Ha en fin dag!',
    ],
    bodyFa: [
      'سلام، آنا لیندکویست از رستوران سولن هستم. دربارهٔ درخواستت زنگ می‌زنم.',
      'نامه‌ات را خواندیم و به نظرمان جالب آمد. دوست داریم تو را ببینیم.',
      'پنجشنبه ساعت ده مناسب است؟ مصاحبه حدود نیم ساعت طول می‌کشد.',
      'کارت شناسایی و شمارهٔ شخصی‌ات را بیاور. مدرک تحصیلی لازم نیست.',
      'اگر این وقت مناسب نیست، به همین شماره زنگ بزن. به‌زودی صحبت می‌کنیم. روز خوبی داشته باشی!',
    ],
    glossary: [
      { sv: 'ansökan', fa: 'درخواست' },
      { sv: 'intressant', fa: 'جالب' },
      { sv: 'intervju', fa: 'مصاحبه' },
      { sv: 'halvtimme', fa: 'نیم ساعت' },
      { sv: 'legitimation', fa: 'کارت شناسایی' },
      { sv: 'betyg', fa: 'مدرک، نمره' },
    ],
    questions: [
      {
        sv: 'Varför ringer Anna?',
        fa: 'آنا چرا زنگ می‌زند؟',
        options: [
          'Om en jobbansökan',
          'För att boka ett bord',
          'För att sälja något',
        ],
        answer: 'Om en jobbansökan',
      },
      {
        sv: 'När ska intervjun vara?',
        fa: 'مصاحبه کِی است؟',
        options: ['På torsdag klockan tio', 'På tisdag klockan tio', 'På torsdag klockan två'],
        answer: 'På torsdag klockan tio',
      },
      {
        sv: 'Hur lång är intervjun?',
        fa: 'مصاحبه چقدر طول می‌کشد؟',
        options: ['Ungefär en halvtimme', 'Ungefär två timmar', 'Tio minuter'],
        answer: 'Ungefär en halvtimme',
      },
      {
        sv: 'Vad ska man ta med?',
        fa: 'باید چه چیزی برد؟',
        options: [
          'Legitimation och personnummer',
          'Betyg från skolan',
          'Ingenting alls',
        ],
        answer: 'Legitimation och personnummer',
      },
    ],
  },

  {
    id: 'txt-skola',
    kind: 'reading',
    level: 'C',
    icon: '🎒',
    title: 'Brev från skolan',
    titleFa: 'نامه از مدرسه',
    minutes: 6,
    body: [
      'Hej vårdnadshavare!',
      'Nästa vecka har vi utvecklingssamtal. Det är ett samtal mellan läraren, eleven och dig som förälder.',
      'Samtalet handlar om hur det går i skolan och vad eleven behöver hjälp med.',
      'Varje samtal tar tjugo minuter. Du kan välja tid på måndag eller onsdag mellan klockan 14 och 18.',
      'Om du behöver tolk, hör av dig senast på fredag så bokar vi en.',
      'Med vänliga hälsningar, Karin Ek, klasslärare',
    ],
    bodyFa: [
      'سلام سرپرست گرامی!',
      'هفتهٔ آینده جلسهٔ پیشرفت تحصیلی داریم. این گفتگویی است بین معلم، دانش‌آموز و شما به عنوان والد.',
      'موضوع جلسه این است که کارها در مدرسه چطور پیش می‌رود و دانش‌آموز در چه چیزی کمک لازم دارد.',
      'هر جلسه بیست دقیقه است. می‌توانید دوشنبه یا چهارشنبه بین ساعت ۱۴ تا ۱۸ وقت انتخاب کنید.',
      'اگر مترجم لازم دارید، حداکثر تا جمعه خبر دهید تا برایتان رزرو کنیم.',
      'با احترام، کارین اِک، معلم کلاس',
    ],
    glossary: [
      { sv: 'vårdnadshavare', fa: 'سرپرست قانونی' },
      { sv: 'utvecklingssamtal', fa: 'جلسهٔ پیشرفت تحصیلی' },
      { sv: 'elev', fa: 'دانش‌آموز' },
      { sv: 'förälder', fa: 'والد' },
      { sv: 'tolk', fa: 'مترجم' },
      { sv: 'senast', fa: 'حداکثر تا' },
    ],
    questions: [
      {
        sv: 'Vad handlar brevet om?',
        fa: 'نامه دربارهٔ چیست؟',
        options: ['Ett utvecklingssamtal', 'En skolresa', 'Ett prov'],
        answer: 'Ett utvecklingssamtal',
      },
      {
        sv: 'Hur länge är varje samtal?',
        fa: 'هر جلسه چقدر طول می‌کشد؟',
        options: ['Tjugo minuter', 'En timme', 'Tio minuter'],
        answer: 'Tjugo minuter',
      },
      {
        sv: 'Vilka dagar kan man välja?',
        fa: 'چه روزهایی می‌شود انتخاب کرد؟',
        options: ['Måndag eller onsdag', 'Tisdag eller torsdag', 'Bara på fredag'],
        answer: 'Måndag eller onsdag',
      },
      {
        sv: 'När ska man höra av sig om man behöver tolk?',
        fa: 'اگر مترجم لازم باشد، تا کِی باید خبر داد؟',
        options: ['Senast på fredag', 'Senast på måndag', 'Samma dag'],
        answer: 'Senast på fredag',
      },
    ],
  },

  {
    id: 'txt-forsakringskassan',
    kind: 'reading',
    level: 'D',
    icon: '🏛️',
    title: 'Ett brev från Försäkringskassan',
    titleFa: 'نامه از سازمان بیمهٔ اجتماعی',
    minutes: 8,
    body: [
      'Du har ansökt om bostadsbidrag. Vi har tagit emot din ansökan den 3 mars.',
      'För att kunna fatta ett beslut behöver vi fler uppgifter. Du måste skicka in kopior på dina tre senaste lönespecifikationer samt ditt hyreskontrakt.',
      'Handlingarna ska ha kommit in senast den 31 mars. Om vi inte får dem i tid kan ärendet avslutas utan beslut.',
      'Du kan skicka handlingarna digitalt med BankID på vår webbplats, eller med post till adressen nedan.',
      'Handläggningstiden är normalt fyra till sex veckor från det att alla uppgifter har kommit in.',
      'Har du frågor kan du ringa vår kundtjänst på vardagar mellan klockan 8 och 16.',
    ],
    bodyFa: [
      'شما برای کمک‌هزینهٔ مسکن درخواست داده‌اید. درخواست شما را در سوم مارس دریافت کردیم.',
      'برای اینکه بتوانیم تصمیم بگیریم، به اطلاعات بیشتری نیاز داریم. باید کپی سه فیش حقوقی آخر و قرارداد اجاره‌تان را بفرستید.',
      'مدارک باید حداکثر تا سی‌ویکم مارس رسیده باشد. اگر به موقع نرسد، ممکن است پرونده بدون تصمیم بسته شود.',
      'می‌توانید مدارک را با بانک‌آیدی از طریق وب‌سایت ما بفرستید، یا با پست به آدرس زیر.',
      'زمان رسیدگی معمولاً چهار تا شش هفته است، از زمانی که همهٔ اطلاعات رسیده باشد.',
      'اگر سؤالی دارید، در روزهای کاری بین ساعت ۸ تا ۱۶ با خدمات مشتریان ما تماس بگیرید.',
    ],
    glossary: [
      { sv: 'bostadsbidrag', fa: 'کمک‌هزینهٔ مسکن' },
      { sv: 'fatta ett beslut', fa: 'تصمیم گرفتن' },
      { sv: 'uppgifter', fa: 'اطلاعات' },
      { sv: 'lönespecifikation', fa: 'فیش حقوقی' },
      { sv: 'hyreskontrakt', fa: 'قرارداد اجاره' },
      { sv: 'handlingar', fa: 'مدارک' },
      { sv: 'ärende', fa: 'پرونده' },
      { sv: 'handläggningstid', fa: 'زمان رسیدگی' },
    ],
    questions: [
      {
        sv: 'Vad har personen ansökt om?',
        fa: 'این شخص برای چه درخواست داده است؟',
        options: ['Bostadsbidrag', 'Sjukpenning', 'Föräldrapenning'],
        answer: 'Bostadsbidrag',
      },
      {
        sv: 'Vilka handlingar behöver Försäkringskassan?',
        fa: 'سازمان به چه مدارکی نیاز دارد؟',
        options: [
          'Lönespecifikationer och hyreskontrakt',
          'Pass och personbevis',
          'Betyg från skolan',
        ],
        answer: 'Lönespecifikationer och hyreskontrakt',
      },
      {
        sv: 'Vad händer om handlingarna kommer för sent?',
        fa: 'اگر مدارک دیر برسد چه می‌شود؟',
        options: [
          'Ärendet kan avslutas utan beslut',
          'Man får betala en avgift',
          'Ingenting händer',
        ],
        answer: 'Ärendet kan avslutas utan beslut',
      },
      {
        sv: 'Hur lång är handläggningstiden?',
        fa: 'زمان رسیدگی چقدر است؟',
        options: ['Fyra till sex veckor', 'En till två veckor', 'Tre månader'],
        answer: 'Fyra till sex veckor',
      },
      {
        sv: 'När kan man ringa kundtjänst?',
        fa: 'کِی می‌شود با خدمات مشتریان تماس گرفت؟',
        options: [
          'Vardagar mellan 8 och 16',
          'Alla dagar dygnet runt',
          'Bara på måndagar',
        ],
        answer: 'Vardagar mellan 8 och 16',
      },
    ],
  },

  {
    id: 'txt-arbetsplats',
    kind: 'listening',
    level: 'D',
    icon: '🧰',
    title: 'Information på arbetsplatsen',
    titleFa: 'اطلاعیه در محل کار',
    minutes: 7,
    body: [
      'Godmorgon allihop. Jag har tre saker att informera om innan vi börjar.',
      'För det första: från och med nästa månad byter vi schema. Morgonpasset börjar klockan sju i stället för halv åtta.',
      'För det andra: om du blir sjuk ska du sjukanmäla dig före klockan sex på morgonen. Ring, skicka inte sms.',
      'För det tredje: vi har fått nya skyddskläder. De hänger i omklädningsrummet och ska användas varje dag.',
      'Har någon frågor? Annars sätter vi igång.',
    ],
    bodyFa: [
      'صبح بخیر به همگی. قبل از شروع، سه موضوع را اطلاع می‌دهم.',
      'اول: از ماه آینده برنامه عوض می‌شود. شیفت صبح به‌جای هفت و نیم، ساعت هفت شروع می‌شود.',
      'دوم: اگر مریض شدید، باید قبل از ساعت شش صبح اطلاع دهید. زنگ بزنید، پیامک نفرستید.',
      'سوم: لباس ایمنی جدید گرفته‌ایم. در رختکن آویزان است و باید هر روز استفاده شود.',
      'کسی سؤالی دارد؟ وگرنه شروع می‌کنیم.',
    ],
    glossary: [
      { sv: 'informera', fa: 'اطلاع دادن' },
      { sv: 'schema', fa: 'برنامه' },
      { sv: 'morgonpass', fa: 'شیفت صبح' },
      { sv: 'sjukanmäla sig', fa: 'اعلام بیماری کردن' },
      { sv: 'skyddskläder', fa: 'لباس ایمنی' },
      { sv: 'omklädningsrum', fa: 'رختکن' },
    ],
    questions: [
      {
        sv: 'När börjar morgonpasset från nästa månad?',
        fa: 'از ماه آینده شیفت صبح کِی شروع می‌شود؟',
        options: ['Klockan sju', 'Klockan halv åtta', 'Klockan åtta'],
        answer: 'Klockan sju',
      },
      {
        sv: 'Hur ska man sjukanmäla sig?',
        fa: 'چطور باید اعلام بیماری کرد؟',
        options: ['Ringa före klockan sex', 'Skicka sms', 'Mejla chefen'],
        answer: 'Ringa före klockan sex',
      },
      {
        sv: 'Var finns de nya skyddskläderna?',
        fa: 'لباس‌های ایمنی جدید کجا هستند؟',
        options: ['I omklädningsrummet', 'På kontoret', 'I bilen'],
        answer: 'I omklädningsrummet',
      },
      {
        sv: 'Hur ofta ska skyddskläderna användas?',
        fa: 'لباس ایمنی هر چند وقت باید استفاده شود؟',
        options: ['Varje dag', 'Bara på fredagar', 'När man vill'],
        answer: 'Varje dag',
      },
    ],
  },

  {
    id: 'txt-vader',
    kind: 'listening',
    level: 'C',
    icon: '🌦️',
    title: 'Vädret i morgon',
    titleFa: 'هوای فردا',
    minutes: 4,
    body: [
      'God kväll. Här kommer vädret för i morgon.',
      'I södra Sverige blir det molnigt med regn på eftermiddagen. Temperaturen ligger runt åtta grader.',
      'I norr blir det kallare, med snö på kvällen och minus tre grader.',
      'Det blåser kraftigt längs kusten, så var försiktig om du cyklar.',
      'På söndag blir vädret bättre med sol i hela landet.',
    ],
    bodyFa: [
      'شب بخیر. هوای فردا را می‌گوییم.',
      'در جنوب سوئد هوا ابری است و بعدازظهر باران می‌آید. دما حدود هشت درجه است.',
      'در شمال سردتر می‌شود، عصر برف می‌بارد و دما منفی سه درجه است.',
      'در امتداد ساحل باد شدیدی می‌وزد، پس اگر دوچرخه‌سواری می‌کنی مواظب باش.',
      'یکشنبه هوا بهتر می‌شود و در کل کشور آفتابی است.',
    ],
    glossary: [
      { sv: 'molnigt', fa: 'ابری' },
      { sv: 'eftermiddag', fa: 'بعدازظهر' },
      { sv: 'temperatur', fa: 'دما' },
      { sv: 'grader', fa: 'درجه' },
      { sv: 'blåsa', fa: 'وزیدن' },
      { sv: 'kust', fa: 'ساحل' },
    ],
    questions: [
      {
        sv: 'Hur blir vädret i södra Sverige?',
        fa: 'هوای جنوب سوئد چطور است؟',
        options: ['Molnigt med regn', 'Soligt och varmt', 'Snö hela dagen'],
        answer: 'Molnigt med regn',
      },
      {
        sv: 'Hur många grader blir det i norr?',
        fa: 'در شمال چند درجه است؟',
        options: ['Minus tre grader', 'Åtta grader', 'Noll grader'],
        answer: 'Minus tre grader',
      },
      {
        sv: 'Hur blir vädret på söndag?',
        fa: 'یکشنبه هوا چطور است؟',
        options: ['Sol i hela landet', 'Regn i hela landet', 'Snö i söder'],
        answer: 'Sol i hela landet',
      },
    ],
  },
];

export function findText(id: string): ComprehensionText | undefined {
  return COMPREHENSION_TEXTS.find((text) => text.id === id);
}
