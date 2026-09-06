import type { GrammarRule } from './types';

/** Prepositions, conjunctions and the clock - small words, big effect. */
export const OVRIGT_RULES: GrammarRule[] = [
  {
    id: 'ovr-prepositioner',
    level: 'B',
    category: 'ovrigt',
    icon: '📍',
    title: 'Prepositioner',
    titleFa: 'حروف اضافه',
    summaryFa: 'i, på, till, från, med, av — کوچک‌اند ولی سخت.',
    explanationFa: [
      'حروف اضافه در هیچ زبانی یک‌به‌یک ترجمه نمی‌شوند، و سوئدی هم استثنا نیست.',
      'بهترین راه این است که آن‌ها را با عبارتِ کامل حفظ کنی، نه تک‌تک.',
      '«på» برای سطح و برای بعضی مکان‌ها: på bordet، på jobbet، på svenska.',
      '«i» برای داخل و برای شهر و کشور: i huset، i Sverige، i dag.',
      'کشور با «i» می‌آید ولی «till» برای حرکت: «Jag bor i Sverige» ولی «Jag reser till Sverige».',
    ],
    keyPointsFa: [
      'i = داخل، در · på = روی، در (محل کار/رویداد)',
      'till = به (حرکت) · från = از',
      'med = با · av = از (جنس/عامل) · för = برای',
    ],
    examples: [
      { sv: 'Boken ligger på bordet.', fa: 'کتاب روی میز است.', highlight: 'på' },
      { sv: 'Jag bor i Malmö.', fa: 'در مالمو زندگی می‌کنم.', highlight: 'i' },
      { sv: 'Vi åker till Stockholm.', fa: 'به استکهلم می‌رویم.', highlight: 'till' },
      { sv: 'Hon kommer från Iran.', fa: 'او از ایران است.', highlight: 'från' },
      { sv: 'Jag pratar med min granne.', fa: 'با همسایه‌ام حرف می‌زنم.', highlight: 'med' },
      { sv: 'Jag arbetar på ett sjukhus.', fa: 'در یک بیمارستان کار می‌کنم.', highlight: 'på' },
    ],
    table: {
      captionFa: 'عبارت‌هایی که ارزش حفظ کردن دارند:',
      headers: ['Uttryck', 'Betydelse'],
      rows: [
        ['på jobbet', 'سر کار'],
        ['i skolan', 'در مدرسه'],
        ['på svenska', 'به سوئدی'],
        ['till exempel', 'برای مثال'],
        ['i dag / i morgon', 'امروز / فردا'],
        ['på fredag', 'جمعه'],
        ['av misstag', 'اشتباهی'],
      ],
    },
    pitfallFa:
      'برای زبان‌ها «på» به کار می‌رود، نه «i». بگو «på svenska»، نه «i svenska».',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Jag arbetar ___ ett kontor.',
        options: ['på', 'i', 'till'],
        answer: 'på',
        explainFa: 'برای محل کار «på» به کار می‌رود.',
      },
      {
        kind: 'choice',
        sentence: 'Vi reser ___ Iran i sommar.',
        options: ['till', 'i', 'på'],
        answer: 'till',
        explainFa: 'حرکت به سمت جایی، پس «till».',
      },
      {
        kind: 'choice',
        sentence: 'Kan du säga det ___ svenska?',
        options: ['på', 'i', 'med'],
        answer: 'på',
        explainFa: 'زبان‌ها همیشه با «på» می‌آیند.',
      },
      {
        kind: 'choice',
        sentence: 'Nyckeln ligger ___ väskan.',
        options: ['i', 'på', 'av'],
        answer: 'i',
        explainFa: 'داخل چیزی، پس «i».',
      },
    ],
  },

  {
    id: 'ovr-subjunktioner',
    level: 'C',
    category: 'ovrigt',
    icon: '🪢',
    title: 'Konjunktioner och subjunktioner',
    titleFa: 'کلمات ربط',
    summaryFa: 'och, men, eller وصل می‌کنند؛ att, om, när, eftersom جملهٔ پیرو می‌سازند.',
    explanationFa: [
      'دو نوع کلمهٔ ربط وجود دارد و فرقشان روی ترتیب کلمات اثر می‌گذارد.',
      'och، men، eller، för دو جملهٔ هم‌سطح را وصل می‌کنند و ترتیب را عوض نمی‌کنند.',
      'att، om، när، eftersom، fastän، för att جملهٔ پیرو می‌سازند — و در جملهٔ پیرو قانون BIFF صدق می‌کند.',
      'اگر جمله با یک جملهٔ پیرو شروع شود، جملهٔ اصلی باید ترتیب معکوس بگیرد: «När jag kommer hem, lagar jag mat.»',
    ],
    keyPointsFa: [
      'وصل‌کننده‌ها: och (و)، men (اما)، eller (یا)',
      'پیروساز: att (که)، om (اگر)، när (وقتی)، eftersom (چون)، fastän (اگرچه)',
      'بعد از جملهٔ پیرو در ابتدای جمله، فعل جملهٔ اصلی بلافاصله می‌آید.',
    ],
    examples: [
      { sv: 'Jag är trött men glad.', fa: 'خسته‌ام ولی خوشحال.', highlight: 'men' },
      { sv: 'Jag tror att hon kommer.', fa: 'فکر می‌کنم که او می‌آید.', highlight: 'att' },
      { sv: 'Ring mig om du behöver hjälp.', fa: 'اگر کمک خواستی به من زنگ بزن.', highlight: 'om' },
      {
        sv: 'När jag kommer hem, lagar jag mat.',
        fa: 'وقتی به خانه می‌رسم، غذا می‌پزم.',
        highlight: 'lagar jag',
      },
      {
        sv: 'Jag stannar hemma eftersom jag är sjuk.',
        fa: 'خانه می‌مانم چون مریضم.',
        highlight: 'eftersom',
      },
    ],
    pitfallFa:
      'وقتی جمله با «När...» یا «Om...» شروع می‌شود، در جملهٔ دوم فعل قبل از فاعل می‌آید: «När jag kommer hem, lagar jag mat» — نه «jag lagar».',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Jag stannar hemma ___ jag är sjuk.',
        options: ['eftersom', 'och', 'men'],
        answer: 'eftersom',
        explainFa: 'دلیل را بیان می‌کند، پس «eftersom».',
      },
      {
        kind: 'choice',
        sentence: 'Vill du ha te ___ kaffe?',
        options: ['eller', 'och', 'att'],
        answer: 'eller',
        explainFa: 'انتخاب بین دو چیز، پس «eller».',
      },
      {
        kind: 'wordorder',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['När', 'jag', 'kommer', 'hem', 'lagar', 'jag', 'mat'],
        fa: 'وقتی به خانه می‌رسم، غذا می‌پزم.',
        explainFa: 'جملهٔ پیرو اول آمده، پس در جملهٔ اصلی فعل قبل از فاعل می‌آید.',
      },
    ],
  },

  {
    id: 'ovr-klockan',
    level: 'A',
    category: 'ovrigt',
    icon: '🕐',
    title: 'Klockan och datum',
    titleFa: 'ساعت و تاریخ',
    summaryFa: 'گفتن ساعت در سوئدی الگوی خودش را دارد — و همه‌جا لازم می‌شود.',
    explanationFa: [
      'برای پرسیدن ساعت می‌گویی: «Vad är klockan?»',
      'ساعتِ کامل ساده است: «Klockan är tre.»',
      'ربع و نیم الگوی خاصی دارد: «kvart över» و «kvart i»، و «halv» که یک ساعت جلوتر را می‌گوید.',
      'مهم: «halv tre» یعنی دو و نیم، نه سه و نیم. این با فارسی فرق دارد و باعث سوءتفاهم می‌شود.',
      'روزهای هفته با «på» می‌آیند: «på måndag».',
    ],
    keyPointsFa: [
      'Vad är klockan? = ساعت چند است؟',
      'kvart över tre = سه و ربع · kvart i tre = یک ربع به سه',
      '⚠️ halv tre = دو و نیم (یک ساعت عقب‌تر از آنچه انتظار داری)',
    ],
    examples: [
      { sv: 'Vad är klockan?', fa: 'ساعت چند است؟', highlight: 'klockan' },
      { sv: 'Klockan är tre.', fa: 'ساعت سه است.', highlight: 'tre' },
      { sv: 'Klockan är halv fyra.', fa: 'ساعت سه و نیم است.', highlight: 'halv fyra' },
      { sv: 'Kvart över sju.', fa: 'هفت و ربع.', highlight: 'Kvart över' },
      { sv: 'Vi ses på måndag.', fa: 'دوشنبه می‌بینمت.', highlight: 'på måndag' },
    ],
    table: {
      headers: ['Svenska', 'Betydelse'],
      rows: [
        ['klockan tre', '۳:۰۰'],
        ['kvart över tre', '۳:۱۵'],
        ['halv fyra', '۳:۳۰'],
        ['kvart i fyra', '۳:۴۵'],
        ['fem över tre', '۳:۰۵'],
        ['tjugo i fyra', '۳:۴۰'],
      ],
    },
    pitfallFa:
      '«halv fyra» یعنی سه و نیم، نه چهار و نیم. سوئدی به ساعتِ بعدی اشاره می‌کند، نه ساعتِ گذشته.',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Klockan 15:30 säger man "___".',
        options: ['halv fyra', 'halv tre', 'tre och halv'],
        answer: 'halv fyra',
        explainFa: 'سوئدی به ساعت بعدی اشاره می‌کند: نیمِ راهِ چهار.',
      },
      {
        kind: 'choice',
        sentence: 'Klockan 08:15 säger man "___".',
        options: ['kvart över åtta', 'kvart i åtta', 'halv åtta'],
        answer: 'kvart över åtta',
        explainFa: '«över» یعنی گذشته از.',
      },
      {
        kind: 'choice',
        sentence: 'Vi ses ___ fredag.',
        options: ['på', 'i', 'till'],
        answer: 'på',
        explainFa: 'روزهای هفته با «på» می‌آیند.',
      },
    ],
  },
];
