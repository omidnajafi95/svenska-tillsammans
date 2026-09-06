import type { Phrase, PhraseCategory } from './types';

/**
 * Everyday Swedish phrases, grouped by situation.
 *
 * TO ADD A PHRASE: append an object to the right category's `phrases` array.
 * Give it a fresh id (`<category>-<number>`) and never reuse or renumber an
 * existing id - ids are the keys the app stores progress under.
 *
 * `fahint` = the Swedish pronunciation written in Persian letters. The scheme
 * is documented at the top of `types.ts`. Key points: ö -> «ؤ», å -> «ُ»,
 * sj- and tj-sounds -> «ش» (never «چ»), and "jag" is written «یا» because that
 * is how it is actually spoken.
 */

const greetings: Phrase[] = [
  { id: 'gr-01', sv: 'Hej!', fa: 'سلام!', fahint: 'هِی' },
  { id: 'gr-02', sv: 'God morgon!', fa: 'صبح بخیر!', fahint: 'گو مُرُن' },
  { id: 'gr-03', sv: 'God kväll!', fa: 'عصر بخیر!', fahint: 'گو کوِل' },
  { id: 'gr-04', sv: 'Hej då!', fa: 'خداحافظ!', fahint: 'هِی دُ' },
  { id: 'gr-05', sv: 'Vi ses!', fa: 'می‌بینمت!', fahint: 'وی سیس' },
  { id: 'gr-06', sv: 'Hur mår du?', fa: 'حالت چطور است؟', fahint: 'هور مُر دو' },
  { id: 'gr-07', sv: 'Jag mår bra, tack.', fa: 'خوبم، ممنون.', fahint: 'یا مُر برا، تَک' },
  { id: 'gr-08', sv: 'Vad heter du?', fa: 'اسمت چیست؟', fahint: 'وا هیتر دو' },
  {
    id: 'gr-09',
    sv: 'Jag heter Maryam.',
    fa: 'اسم من مریم است.',
    fahint: 'یا هیتر مریم',
    note: 'به‌جای «Maryam» اسم خودت را بگو.',
  },
  { id: 'gr-10', sv: 'Trevligt att träffas!', fa: 'از آشنایی خوشوقتم!', fahint: 'ترِولیت اَت ترَفاس' },
  { id: 'gr-11', sv: 'Varifrån kommer du?', fa: 'اهل کجایی؟', fahint: 'واری‌فرُن کُمر دو' },
  { id: 'gr-12', sv: 'Jag kommer från Iran.', fa: 'من از ایران هستم.', fahint: 'یا کُمر فرُن ایران' },
  {
    id: 'gr-13',
    sv: 'Jag pratar lite svenska.',
    fa: 'کمی سوئدی حرف می‌زنم.',
    fahint: 'یا پراتار لیته سوِنسکا',
    note: 'جملهٔ خیلی مفیدی است — مردم بلافاصله آهسته‌تر حرف می‌زنند.',
  },
  {
    id: 'gr-14',
    sv: 'Kan du prata långsammare?',
    fa: 'می‌شود آهسته‌تر حرف بزنی؟',
    fahint: 'کان دو پراتا لُنگ‌سامارِه',
  },
  { id: 'gr-15', sv: 'Förlåt, jag förstår inte.', fa: 'ببخشید، متوجه نمی‌شوم.', fahint: 'فؤرلُت، یا فؤشتُر اینته' },
  { id: 'gr-16', sv: 'Ha det så bra!', fa: 'موفق باشی!', fahint: 'ها دِ سُ برا' },
];

const groceries: Phrase[] = [
  { id: 'ma-01', sv: 'Var finns mjölken?', fa: 'شیر کجاست؟', fahint: 'وار فینس میؤلکن' },
  { id: 'ma-02', sv: 'Hur mycket kostar det?', fa: 'چقدر می‌شود؟', fahint: 'هور مؤکه کُستار دِ' },
  {
    id: 'ma-03',
    sv: 'Jag skulle vilja ha ett kilo äpplen.',
    fa: 'یک کیلو سیب می‌خواهم.',
    fahint: 'یا اسکوله ویلیا ها اِت شیلو اَپلن',
    note: '«Jag skulle vilja ha» مؤدبانه‌ترین راه برای گفتن «می‌خواهم» است.',
  },
  { id: 'ma-04', sv: 'Har ni färskt bröd?', fa: 'نان تازه دارید؟', fahint: 'هار نی فَشکت برؤد' },
  { id: 'ma-05', sv: 'Finns det något billigare?', fa: 'ارزان‌تر هم دارید؟', fahint: 'فینس دِ نُگُت بیلیگارِه' },
  { id: 'ma-06', sv: 'Kan jag betala med kort?', fa: 'می‌توانم با کارت پرداخت کنم؟', fahint: 'کان یا بتالا مِد کُرت' },
  { id: 'ma-07', sv: 'Jag tar den här.', fa: 'همین را برمی‌دارم.', fahint: 'یا تار دِن هَر' },
  { id: 'ma-08', sv: 'En påse, tack.', fa: 'یک کیسه، لطفاً.', fahint: 'اِن پُسه، تَک' },
  { id: 'ma-09', sv: 'Var är kassan?', fa: 'صندوق کجاست؟', fahint: 'وار اَر کاسان' },
  { id: 'ma-10', sv: 'Vad är det för kött?', fa: 'این چه گوشتی است؟', fahint: 'وا اَر دِ فؤر شؤت' },
  { id: 'ma-11', sv: 'Innehåller den gluten?', fa: 'گلوتن دارد؟', fahint: 'اینه‌هُلر دِن گلوتن' },
  { id: 'ma-12', sv: 'Jag letar efter ris.', fa: 'دنبال برنج می‌گردم.', fahint: 'یا لیتار افتر ریس' },
  { id: 'ma-13', sv: 'Är det här på rea?', fa: 'این حراج است؟', fahint: 'اَر دِ هَر پُ رِئا' },
  { id: 'ma-14', sv: 'Kan du hjälpa mig?', fa: 'می‌توانی کمکم کنی؟', fahint: 'کان دو یِلپا می' },
  { id: 'ma-15', sv: 'Ett halvt kilo, tack.', fa: 'نیم کیلو، لطفاً.', fahint: 'اِت هالوت شیلو، تَک' },
  { id: 'ma-16', sv: 'Tack så mycket!', fa: 'خیلی ممنون!', fahint: 'تَک سُ مؤکه' },
];

const appointments: Phrase[] = [
  {
    id: 'ti-01',
    sv: 'Jag skulle vilja boka en tid.',
    fa: 'می‌خواهم وقت بگیرم.',
    fahint: 'یا اسکوله ویلیا بوکا اِن تید',
  },
  { id: 'ti-02', sv: 'Har ni någon tid i morgon?', fa: 'برای فردا وقت دارید؟', fahint: 'هار نی نُگُن تید ای مُرُن' },
  { id: 'ti-03', sv: 'Jag är sjuk.', fa: 'مریض هستم.', fahint: 'یا اَر شوک' },
  { id: 'ti-04', sv: 'Jag har ont i huvudet.', fa: 'سرم درد می‌کند.', fahint: 'یا هار اونت ای هوووِدت' },
  { id: 'ti-05', sv: 'Jag har ont i magen.', fa: 'دلم درد می‌کند.', fahint: 'یا هار اونت ای ماگن' },
  { id: 'ti-06', sv: 'Jag har feber.', fa: 'تب دارم.', fahint: 'یا هار فیبر' },
  { id: 'ti-07', sv: 'Jag behöver träffa en läkare.', fa: 'باید دکتر ببینم.', fahint: 'یا به‌هؤور ترَفا اِن لَکارِه' },
  { id: 'ti-08', sv: 'När passar det?', fa: 'چه ساعتی مناسب است؟', fahint: 'نَر پاسار دِ' },
  { id: 'ti-09', sv: 'Klockan tre passar bra.', fa: 'ساعت سه خوب است.', fahint: 'کلُکان ترِه پاسار برا' },
  {
    id: 'ti-10',
    sv: 'Mitt personnummer är noll fyra...',
    fa: 'شمارهٔ شخصی من صفر چهار... است.',
    fahint: 'میت پَشون‌نومر اَر نُل فؤرا',
    note: 'در سوئد همه‌جا «personnummer» می‌پرسند — خوب است حفظش کنی.',
  },
  { id: 'ti-11', sv: 'Måste jag betala?', fa: 'باید پول بدهم؟', fahint: 'مُسته یا بتالا' },
  { id: 'ti-12', sv: 'Kan jag avboka?', fa: 'می‌توانم کنسل کنم؟', fahint: 'کان یا آو‌بوکا' },
  { id: 'ti-13', sv: 'Jag vill klippa mig.', fa: 'می‌خواهم موهایم را کوتاه کنم.', fahint: 'یا ویل کلیپا می' },
  { id: 'ti-14', sv: 'Bara lite kortare, tack.', fa: 'فقط کمی کوتاه‌تر، لطفاً.', fahint: 'بارا لیته کُرتارِه، تَک' },
  { id: 'ti-15', sv: 'Hur lång tid tar det?', fa: 'چقدر طول می‌کشد؟', fahint: 'هور لُنگ تید تار دِ' },
  { id: 'ti-16', sv: 'Var ligger mottagningen?', fa: 'مطب کجاست؟', fahint: 'وار لیگر مُت‌تاگنینگن' },
];

const transport: Phrase[] = [
  { id: 'ko-01', sv: 'Var ligger busshållplatsen?', fa: 'ایستگاه اتوبوس کجاست؟', fahint: 'وار لیگر بوس‌هُل‌پلاتسن' },
  { id: 'ko-02', sv: 'Vilken buss går till centrum?', fa: 'کدام اتوبوس به مرکز شهر می‌رود؟', fahint: 'ویلکن بوس گُر تیل سنتروم' },
  { id: 'ko-03', sv: 'När går nästa tåg?', fa: 'قطار بعدی کِی می‌رود؟', fahint: 'نَر گُر نَستا تُگ' },
  { id: 'ko-04', sv: 'En biljett till Stockholm, tack.', fa: 'یک بلیت استکهلم، لطفاً.', fahint: 'اِن بیل‌یِت تیل استُک‌هُلم، تَک' },
  { id: 'ko-05', sv: 'Går den här bussen till sjukhuset?', fa: 'این اتوبوس به بیمارستان می‌رود؟', fahint: 'گُر دِن هَر بوسن تیل شوک‌هوست' },
  { id: 'ko-06', sv: 'Var ska jag byta?', fa: 'کجا باید عوض کنم؟', fahint: 'وار اسکا یا بؤتا' },
  { id: 'ko-07', sv: 'Hur många hållplatser är det?', fa: 'چند ایستگاه است؟', fahint: 'هور مُنگا هُل‌پلاتسر اَر دِ' },
  { id: 'ko-08', sv: 'Är den här platsen ledig?', fa: 'این صندلی خالی است؟', fahint: 'اَر دِن هَر پلاتسن لیدی' },
  { id: 'ko-09', sv: 'Tåget är försenat.', fa: 'قطار تأخیر دارد.', fahint: 'تُگت اَر فؤشینات' },
  { id: 'ko-10', sv: 'Jag ska av här.', fa: 'اینجا پیاده می‌شوم.', fahint: 'یا اسکا آو هَر' },
  { id: 'ko-11', sv: 'Var köper man biljett?', fa: 'بلیت را از کجا می‌خرند؟', fahint: 'وار شؤپر مان بیل‌یِت' },
  { id: 'ko-12', sv: 'Kan jag betala i appen?', fa: 'می‌توانم در اپلیکیشن پرداخت کنم؟', fahint: 'کان یا بتالا ای آپن' },
  { id: 'ko-13', sv: 'Ursäkta, vilken hållplats är det här?', fa: 'ببخشید، اینجا کدام ایستگاه است؟', fahint: 'اوشَکتا، ویلکن هُل‌پلاتس اَر دِ هَر' },
  { id: 'ko-14', sv: 'Spår tre, tack.', fa: 'سکوی سه، لطفاً.', fahint: 'اسپُر ترِه، تَک' },
  { id: 'ko-15', sv: 'Hur långt är det till stationen?', fa: 'تا ایستگاه چقدر راه است؟', fahint: 'هور لُنگت اَر دِ تیل ستاشونن' },
  { id: 'ko-16', sv: 'Kan du säga till när vi är framme?', fa: 'وقتی رسیدیم می‌گویی؟', fahint: 'کان دو سَیا تیل نَر وی اَر فرامه' },
];

const neighbours: Phrase[] = [
  { id: 'gn-01', sv: 'Hej, jag är din nya granne.', fa: 'سلام، من همسایهٔ جدیدت هستم.', fahint: 'هِی، یا اَر دین نؤا گرانه' },
  { id: 'gn-02', sv: 'Vi bor i lägenheten bredvid.', fa: 'ما در آپارتمان بغلی هستیم.', fahint: 'وی بور ای لَگن‌هیتن برِدوید' },
  { id: 'gn-03', sv: 'Vad fint väder i dag!', fa: 'امروز چه هوای خوبی!', fahint: 'وا فینت وَدر ای داگ' },
  { id: 'gn-04', sv: 'Vilken kyla!', fa: 'چه سرمایی!', fahint: 'ویلکن شؤلا' },
  { id: 'gn-05', sv: 'Hur är det med dig?', fa: 'حال و احوالت چطور است؟', fahint: 'هور اَر دِ مِد دِی' },
  { id: 'gn-06', sv: 'Det är bra, tack.', fa: 'خوب است، ممنون.', fahint: 'دِ اَر برا، تَک' },
  { id: 'gn-07', sv: 'Har du bott här länge?', fa: 'خیلی وقت است اینجا زندگی می‌کنی؟', fahint: 'هار دو بوت هَر لَنگه' },
  { id: 'gn-08', sv: 'Vi flyttade hit förra månaden.', fa: 'ماه پیش به اینجا آمدیم.', fahint: 'وی فلؤتاده هیت فؤرا مُنادن' },
  { id: 'gn-09', sv: 'Ursäkta om vi låter mycket.', fa: 'ببخشید اگر سر و صدا می‌کنیم.', fahint: 'اوشَکتا اُم وی لُتر مؤکه' },
  { id: 'gn-10', sv: 'Vet du var tvättstugan ligger?', fa: 'می‌دانی رختشویخانه کجاست؟', fahint: 'ویت دو وار توَت‌ستوگان لیگر' },
  { id: 'gn-11', sv: 'När töms soporna?', fa: 'زباله‌ها کِی جمع می‌شود؟', fahint: 'نَر تؤمس سوپُرنا' },
  { id: 'gn-12', sv: 'Kan du hjälpa mig med en sak?', fa: 'می‌توانی در یک کار کمکم کنی؟', fahint: 'کان دو یِلپا می مِد اِن ساک' },
  { id: 'gn-13', sv: 'Trevlig helg!', fa: 'آخر هفتهٔ خوبی داشته باشی!', fahint: 'ترِولی هِلی' },
  { id: 'gn-14', sv: 'Vi ses i trapphuset!', fa: 'در راه‌پله می‌بینمت!', fahint: 'وی سیس ای تراپ‌هوست' },
  { id: 'gn-15', sv: 'Hälsa familjen!', fa: 'به خانواده سلام برسان!', fahint: 'هَلسا فامیلین' },
  { id: 'gn-16', sv: 'Tack detsamma!', fa: 'همچنین!', fahint: 'تَک دِت‌ساما' },
];

const restaurant: Phrase[] = [
  { id: 're-01', sv: 'Ett bord för två, tack.', fa: 'یک میز برای دو نفر، لطفاً.', fahint: 'اِت بورد فؤر توُ، تَک' },
  { id: 're-02', sv: 'Kan jag få se menyn?', fa: 'می‌توانم منو را ببینم؟', fahint: 'کان یا فُ سی مِنؤن' },
  { id: 're-03', sv: 'Vad rekommenderar du?', fa: 'چه چیزی پیشنهاد می‌کنی؟', fahint: 'وا رِکُمِندِرار دو' },
  { id: 're-04', sv: 'Jag tar dagens rätt.', fa: 'غذای روز را می‌گیرم.', fahint: 'یا تار داگنس رَت' },
  { id: 're-05', sv: 'En kaffe, tack.', fa: 'یک قهوه، لطفاً.', fahint: 'اِن کافه، تَک' },
  {
    id: 're-06',
    sv: 'En kanelbulle, tack.',
    fa: 'یک نان دارچینی، لطفاً.',
    fahint: 'اِن کانِل‌بوله، تَک',
    note: '«fika» یعنی قهوه خوردن با یک شیرینی — یک رسم مهم سوئدی است.',
  },
  { id: 're-07', sv: 'Har ni något vegetariskt?', fa: 'غذای گیاهی دارید؟', fahint: 'هار نی نُگُت وِگه‌تاریسکت' },
  { id: 're-08', sv: 'Jag är allergisk mot nötter.', fa: 'به آجیل حساسیت دارم.', fahint: 'یا اَر آلِرگیسک موت نؤتر' },
  { id: 're-09', sv: 'Kan jag få vatten?', fa: 'می‌شود آب بدهید؟', fahint: 'کان یا فُ واتن' },
  { id: 're-10', sv: 'Det smakar jättegott!', fa: 'خیلی خوشمزه است!', fahint: 'دِ اسماکار یَته‌گُت' },
  { id: 're-11', sv: 'Notan, tack.', fa: 'صورتحساب، لطفاً.', fahint: 'نوتان، تَک' },
  { id: 're-12', sv: 'Kan vi dela på notan?', fa: 'می‌شود حساب را نصف کنیم؟', fahint: 'کان وی دیلا پُ نوتان' },
  { id: 're-13', sv: 'Ska vi ta en fika?', fa: 'برویم قهوه بخوریم؟', fahint: 'اسکا وی تا اِن فیکا' },
  { id: 're-14', sv: 'Jag bjuder!', fa: 'مهمان من!', fahint: 'یا بیودر' },
  { id: 're-15', sv: 'Tack för maten!', fa: 'دستت درد نکند! (بابت غذا)', fahint: 'تَک فؤر ماتن' },
  { id: 're-16', sv: 'Det var jättetrevligt!', fa: 'خیلی خوش گذشت!', fahint: 'دِ وار یَته‌ترِولیت' },
];

const emergency: Phrase[] = [
  { id: 'no-01', sv: 'Hjälp!', fa: 'کمک!', fahint: 'یِلپ' },
  {
    id: 'no-02',
    sv: 'Ring 112!',
    fa: 'به ۱۱۲ زنگ بزن!',
    fahint: 'رینگ اِت اِت توُ',
    note: '۱۱۲ شمارهٔ اورژانس در سوئد است: پلیس، آتش‌نشانی و آمبولانس.',
  },
  { id: 'no-03', sv: 'Det brinner!', fa: 'آتش گرفته!', fahint: 'دِ برینر' },
  { id: 'no-04', sv: 'Jag behöver en ambulans.', fa: 'آمبولانس لازم دارم.', fahint: 'یا به‌هؤور اِن آمبولانس' },
  { id: 'no-05', sv: 'Någon har blivit skadad.', fa: 'کسی زخمی شده است.', fahint: 'نُگُن هار بلیویت اسکادا' },
  { id: 'no-06', sv: 'Jag har gått vilse.', fa: 'راه را گم کرده‌ام.', fahint: 'یا هار گُت ویلسه' },
  { id: 'no-07', sv: 'Jag har tappat min telefon.', fa: 'تلفنم را گم کرده‌ام.', fahint: 'یا هار تاپات مین تِلِفُن' },
  { id: 'no-08', sv: 'Var är närmaste sjukhus?', fa: 'نزدیک‌ترین بیمارستان کجاست؟', fahint: 'وار اَر نَرماسته شوک‌هوس' },
  { id: 'no-09', sv: 'Jag mår väldigt dåligt.', fa: 'حالم خیلی بد است.', fahint: 'یا مُر وَلدیت دُلیت' },
  { id: 'no-10', sv: 'Kan du ringa polisen?', fa: 'می‌توانی به پلیس زنگ بزنی؟', fahint: 'کان دو رینگا پولیسن' },
  { id: 'no-11', sv: 'Min man är sjuk.', fa: 'شوهرم مریض است.', fahint: 'مین مان اَر شوک' },
  { id: 'no-12', sv: 'Jag är allergisk mot penicillin.', fa: 'به پنی‌سیلین حساسیت دارم.', fahint: 'یا اَر آلِرگیسک موت پِنی‌سیلین' },
  { id: 'no-13', sv: 'Det gör väldigt ont.', fa: 'خیلی درد می‌کند.', fahint: 'دِ یؤر وَلدیت اونت' },
  { id: 'no-14', sv: 'Finns det en tolk?', fa: 'مترجم هست؟', fahint: 'فینس دِ اِن تُلک' },
  { id: 'no-15', sv: 'Vänta, jag hämtar hjälp.', fa: 'صبر کن، می‌روم کمک بیاورم.', fahint: 'وَنتا، یا هَمتار یِلپ' },
  { id: 'no-16', sv: 'Adressen är Storgatan tio.', fa: 'آدرس، خیابان استورگاتان شمارهٔ ده است.', fahint: 'آدرِسن اَر ستور‌گاتان تیو' },
];

const authorities: Phrase[] = [
  { id: 'my-01', sv: 'Jag har ett brev från Skatteverket.', fa: 'یک نامه از ادارهٔ مالیات دارم.', fahint: 'یا هار اِت برِو فرُن اسکاته‌وَرکت' },
  { id: 'my-02', sv: 'Var kan jag hämta mitt paket?', fa: 'بستهٔ من را کجا بگیرم؟', fahint: 'وار کان یا هَمتا میت پاکیت' },
  {
    id: 'my-03',
    sv: 'Jag behöver ett personnummer.',
    fa: 'شمارهٔ شخصی لازم دارم.',
    fahint: 'یا به‌هؤور اِت پَشون‌نومر',
    note: 'بدون personnummer خیلی کارها در سوئد سخت می‌شود.',
  },
  { id: 'my-04', sv: 'Jag vill anmäla en adressändring.', fa: 'می‌خواهم تغییر آدرس بدهم.', fahint: 'یا ویل آن‌مَلا اِن آدرِس‌اَندرینگ' },
  { id: 'my-05', sv: 'Har jag fått något besked?', fa: 'جوابی برایم آمده است؟', fahint: 'هار یا فُت نُگُت بِ‌شید' },
  { id: 'my-06', sv: 'Kan jag få en tolk?', fa: 'می‌شود مترجم بگیرم؟', fahint: 'کان یا فُ اِن تُلک' },
  { id: 'my-07', sv: 'Vilka papper behöver jag ta med?', fa: 'چه مدارکی باید بیاورم؟', fahint: 'ویلکا پاپر به‌هؤور یا تا مِد' },
  { id: 'my-08', sv: 'Var skriver jag under?', fa: 'کجا را امضا کنم؟', fahint: 'وار اسکریور یا اوندر' },
  { id: 'my-09', sv: 'Jag förstår inte det här brevet.', fa: 'این نامه را نمی‌فهمم.', fahint: 'یا فؤشتُر اینته دِ هَر برِوت' },
  {
    id: 'my-10',
    sv: 'Kan ni förklara det på enkel svenska?',
    fa: 'می‌شود به سوئدی ساده توضیح دهید؟',
    fahint: 'کان نی فؤرکلارا دِ پُ اِنکل سوِنسکا',
    note: 'خواستن «enkel svenska» کاملاً عادی است و کسی بد برداشت نمی‌کند.',
  },
  { id: 'my-11', sv: 'När får jag svar?', fa: 'کِی جواب می‌گیرم؟', fahint: 'نَر فُر یا سوار' },
  { id: 'my-12', sv: 'Jag vill boka en tid.', fa: 'می‌خواهم وقت بگیرم.', fahint: 'یا ویل بوکا اِن تید' },
  { id: 'my-13', sv: 'Jag har BankID.', fa: 'بانک‌آیدی دارم.', fahint: 'یا هار بانک‌ای‌دی' },
  { id: 'my-14', sv: 'Kan jag skicka det digitalt?', fa: 'می‌توانم دیجیتالی بفرستم؟', fahint: 'کان یا شیکا دِ دیگیتالت' },
  { id: 'my-15', sv: 'Hur lång är handläggningstiden?', fa: 'زمان رسیدگی چقدر است؟', fahint: 'هور لُنگ اَر هاند‌لَگنینگس‌تیدن' },
  { id: 'my-16', sv: 'Tack för hjälpen!', fa: 'ممنون از کمکت!', fahint: 'تَک فؤر یِلپن' },
];

export const PHRASE_CATEGORIES: PhraseCategory[] = [
  { id: 'greetings', icon: '👋', fa: 'سلام و معرفی', sv: 'Hälsa & presentera sig', phrases: greetings },
  { id: 'groceries', icon: '🛒', fa: 'خرید خوراکی', sv: 'Handla mat', phrases: groceries },
  { id: 'appointments', icon: '📅', fa: 'گرفتن وقت (دکتر، آرایشگاه)', sv: 'Boka tid', phrases: appointments },
  { id: 'transport', icon: '🚌', fa: 'اتوبوس و قطار', sv: 'Kollektivtrafik', phrases: transport },
  { id: 'neighbours', icon: '🏘️', fa: 'همسایه‌ها و گپ کوتاه', sv: 'Grannar & småprat', phrases: neighbours },
  { id: 'restaurant', icon: '☕', fa: 'رستوران و فیکا', sv: 'Restaurang & fika', phrases: restaurant },
  { id: 'emergency', icon: '🚨', fa: 'موقعیت اضطراری', sv: 'Nödsituationer', phrases: emergency },
  { id: 'authorities', icon: '🏛️', fa: 'ادارات و پست', sv: 'Myndigheter & post', phrases: authorities },
];

/** Flat list, handy for search and for picking a phrase of the day. */
export const ALL_PHRASES: Phrase[] = PHRASE_CATEGORIES.flatMap((c) => c.phrases);

export function findPhraseCategory(id: string): PhraseCategory | undefined {
  return PHRASE_CATEGORIES.find((c) => c.id === id);
}
