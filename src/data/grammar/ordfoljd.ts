import type { GrammarRule } from './types';

/**
 * Word order - the part of Swedish that most often gives a learner away, and
 * the part SFI marks hardest in written production.
 *
 * Persian is a verb-final language (من فردا به مدرسه می‌روم), Swedish is a
 * verb-second language. That single difference causes most of the mistakes,
 * so these rules are worth more practice than anything else here.
 */
export const ORDFOLJD_RULES: GrammarRule[] = [
  {
    id: 'ord-rak',
    level: 'A',
    category: 'ordfoljd',
    icon: '➡️',
    title: 'Rak ordföljd',
    titleFa: 'ترتیب ساده: فاعل – فعل',
    summaryFa: 'جملهٔ معمولی با فاعل شروع می‌شود و فعل بلافاصله بعد از آن می‌آید.',
    explanationFa: [
      'ساده‌ترین جملهٔ سوئدی این ترتیب را دارد: فاعل، بعد فعل، بعد بقیه.',
      'در فارسی فعل معمولاً آخر جمله می‌آید: «من هر روز قهوه می‌نوشم».',
      'در سوئدی فعل زود می‌آید، درست بعد از فاعل: «Jag dricker kaffe varje dag».',
      'اگر این را از اول درست کنی، نصف مشکل ترتیب کلمات حل شده است.',
    ],
    keyPointsFa: [
      'الگو: فاعل + فعل + مفعول + زمان/مکان',
      'فعل هرگز آخر جمله نمی‌رود.',
      'Jag (فاعل) dricker (فعل) kaffe (مفعول) varje dag (زمان).',
    ],
    examples: [
      { sv: 'Jag dricker kaffe varje dag.', fa: 'هر روز قهوه می‌نوشم.', highlight: 'dricker' },
      { sv: 'Hon arbetar på ett sjukhus.', fa: 'او در یک بیمارستان کار می‌کند.', highlight: 'arbetar' },
      { sv: 'Vi bor i Malmö.', fa: 'ما در مالمو زندگی می‌کنیم.', highlight: 'bor' },
      { sv: 'Barnen leker i parken.', fa: 'بچه‌ها در پارک بازی می‌کنند.', highlight: 'leker' },
    ],
    table: {
      headers: ['Subjekt', 'Verb', 'Objekt', 'Tid / plats'],
      rows: [
        ['Jag', 'dricker', 'kaffe', 'varje dag'],
        ['Hon', 'läser', 'en bok', 'på kvällen'],
        ['Vi', 'äter', 'middag', 'klockan sex'],
      ],
    },
    pitfallFa:
      'وسوسه نشو که مثل فارسی فعل را آخر بگذاری. «Jag varje dag kaffe dricker» بلافاصله غلط شنیده می‌شود.',
    exercises: [
      {
        kind: 'wordorder',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['Jag', 'läser', 'en', 'bok'],
        fa: 'من یک کتاب می‌خوانم.',
        explainFa: 'فاعل اول، فعل بلافاصله بعد از آن.',
      },
      {
        kind: 'wordorder',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['Hon', 'arbetar', 'på', 'ett', 'kontor'],
        fa: 'او در یک دفتر کار می‌کند.',
        explainFa: 'فاعل + فعل + مکان.',
      },
      {
        kind: 'wordorder',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['Vi', 'äter', 'middag', 'klockan', 'sex'],
        fa: 'ساعت شش شام می‌خوریم.',
        explainFa: 'زمان آخر می‌آید، نه اول.',
      },
    ],
  },

  {
    id: 'ord-fragor',
    level: 'A',
    category: 'ordfoljd',
    icon: '❓',
    title: 'Frågor',
    titleFa: 'ساختن سؤال',
    summaryFa: 'یا فعل اول می‌آید، یا کلمهٔ پرسشی و بعد فعل.',
    explanationFa: [
      'برای سؤالِ بله/خیر، فقط جای فاعل و فعل عوض می‌شود: «Du bor här» → «Bor du här?»',
      'در فارسی فقط لحن را عوض می‌کنیم («اینجا زندگی می‌کنی؟»). سوئدی واقعاً ترتیب را عوض می‌کند.',
      'با کلمهٔ پرسشی، آن کلمه اول می‌آید و فعل بلافاصله بعدش: «Var bor du?»',
      'در هر دو حالت فعل در جایگاه دوم است — همان قانونی که همه‌جای سوئدی حاکم است.',
    ],
    keyPointsFa: [
      'سؤال بله/خیر: فعل + فاعل → «Talar du svenska?»',
      'با کلمهٔ پرسشی: کلمه + فعل + فاعل → «Var bor du?»',
      'کلمات پرسشی: vad، var، vem، när، hur، varför، vilken',
    ],
    examples: [
      { sv: 'Talar du svenska?', fa: 'سوئدی حرف می‌زنی؟', highlight: 'Talar du' },
      { sv: 'Var bor du?', fa: 'کجا زندگی می‌کنی؟', highlight: 'Var bor' },
      { sv: 'Vad heter du?', fa: 'اسمت چیست؟', highlight: 'Vad heter' },
      { sv: 'När börjar kursen?', fa: 'کلاس کِی شروع می‌شود؟', highlight: 'När börjar' },
      { sv: 'Varför är du trött?', fa: 'چرا خسته‌ای؟', highlight: 'Varför är' },
    ],
    table: {
      headers: ['Frågeord', 'Betydelse', 'Exempel'],
      rows: [
        ['vad', 'چه', 'Vad gör du?'],
        ['var', 'کجا', 'Var är tåget?'],
        ['vem', 'چه کسی', 'Vem är hon?'],
        ['när', 'کِی', 'När kommer du?'],
        ['hur', 'چطور', 'Hur mår du?'],
        ['varför', 'چرا', 'Varför gråter du?'],
        ['vilken / vilket / vilka', 'کدام', 'Vilken buss går dit?'],
      ],
    },
    pitfallFa:
      'در سؤال، فاعل بعد از فعل می‌آید. ننویس «Var du bor?» — درستش «Var bor du?» است.',
    exercises: [
      {
        kind: 'wordorder',
        promptFa: 'یک سؤال بساز.',
        answer: ['Var', 'ligger', 'stationen'],
        fa: 'ایستگاه کجاست؟',
        explainFa: 'کلمهٔ پرسشی اول، بعد فعل، بعد فاعل.',
      },
      {
        kind: 'wordorder',
        promptFa: 'یک سؤال بساز.',
        answer: ['Har', 'du', 'tid', 'i', 'morgon'],
        fa: 'فردا وقت داری؟',
        explainFa: 'سؤال بله/خیر: فعل اول می‌آید.',
      },
      {
        kind: 'choice',
        sentence: '___ kostar biljetten?',
        options: ['Vad', 'Var', 'Vem'],
        answer: 'Vad',
        explainFa: 'دربارهٔ قیمت می‌پرسیم، پس «Vad».',
      },
      {
        kind: 'choice',
        sentence: '___ buss går till centrum?',
        options: ['Vilken', 'Vad', 'Vem'],
        answer: 'Vilken',
        explainFa: '«vilken» یعنی کدام، و برای en-ord به کار می‌رود.',
      },
    ],
  },

  {
    id: 'ord-inte',
    level: 'A',
    category: 'ordfoljd',
    icon: '🚫',
    title: 'Negation - inte',
    titleFa: 'منفی کردن با inte',
    summaryFa: 'در جملهٔ ساده، «inte» بعد از فعل می‌آید.',
    explanationFa: [
      'برای منفی کردن، کلمهٔ «inte» به جمله اضافه می‌شود.',
      'در جملهٔ اصلی، جایش بعد از فعل صرف‌شده است: «Jag förstår inte».',
      'اگر فعل کمکی باشد، «inte» بین فعل کمکی و مصدر می‌نشیند: «Jag kan inte komma».',
      'در جملهٔ پیرو جایش عوض می‌شود — آن قانون جداگانه است و در درس BIFF می‌آید.',
    ],
    keyPointsFa: [
      'جملهٔ ساده: فاعل + فعل + inte',
      'با فعل کمکی: kan + inte + مصدر',
      '«Jag förstår inte» — نه «Jag inte förstår».',
    ],
    examples: [
      { sv: 'Jag förstår inte.', fa: 'متوجه نمی‌شوم.', highlight: 'inte' },
      { sv: 'Hon är inte hemma.', fa: 'او خانه نیست.', highlight: 'inte' },
      { sv: 'Vi kan inte komma i dag.', fa: 'امروز نمی‌توانیم بیاییم.', highlight: 'inte' },
      { sv: 'Han tycker inte om fisk.', fa: 'او ماهی دوست ندارد.', highlight: 'inte' },
    ],
    pitfallFa:
      'در فارسی «نمی‌» به خودِ فعل می‌چسبد و قبل از آن می‌آید. در سوئدی «inte» یک کلمهٔ جداست و بعد از فعل می‌آید.',
    exercises: [
      {
        kind: 'wordorder',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['Jag', 'talar', 'inte', 'tyska'],
        fa: 'من آلمانی حرف نمی‌زنم.',
        explainFa: '«inte» بعد از فعل صرف‌شده می‌آید.',
      },
      {
        kind: 'wordorder',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['Hon', 'vill', 'inte', 'äta', 'kött'],
        fa: 'او نمی‌خواهد گوشت بخورد.',
        explainFa: 'با فعل کمکی، «inte» بین «vill» و مصدر می‌نشیند.',
      },
      {
        kind: 'choice',
        sentence: 'Jag ___ vet var han bor.',
        options: ['vet inte', 'inte vet', 'inte'],
        answer: 'vet inte',
        explainFa: 'در جملهٔ اصلی، «inte» بعد از فعل می‌آید.',
      },
    ],
  },

  {
    id: 'ord-v2',
    level: 'B',
    category: 'ordfoljd',
    icon: '🔀',
    title: 'Omvänd ordföljd - V2-regeln',
    titleFa: 'قانون فعلِ دوم',
    summaryFa: 'اگر جمله با چیزی غیر از فاعل شروع شود، فعل باز هم دوم می‌ماند.',
    explanationFa: [
      'این مهم‌ترین قانون ترتیب کلمات در سوئدی است، و همان جایی که فارسی‌زبان‌ها بیشترین امتیاز را در آزمون از دست می‌دهند.',
      'فعل همیشه در جایگاه دوم جمله است. همیشه.',
      'اگر جمله را با زمان یا مکان شروع کنی، فاعل مجبور می‌شود بعد از فعل برود.',
      '«Jag går till skolan i dag» → «I dag går jag till skolan». دقت کن که «jag» بعد از فعل رفت.',
      'در فارسی می‌گوییم «امروز من به مدرسه می‌روم» و ترتیب فاعل عوض نمی‌شود. در سوئدی عوض می‌شود.',
    ],
    keyPointsFa: [
      'فعل صرف‌شده همیشه کلمهٔ دوم است.',
      'اگر جمله با زمان/مکان شروع شود: قید + فعل + فاعل',
      'I dag (۱) går (۲) jag (۳) till skolan.',
    ],
    examples: [
      { sv: 'I dag går jag till skolan.', fa: 'امروز به مدرسه می‌روم.', highlight: 'går jag' },
      { sv: 'I morgon ska vi handla.', fa: 'فردا خرید می‌کنیم.', highlight: 'ska vi' },
      { sv: 'På sommaren reser vi till Iran.', fa: 'تابستان به ایران سفر می‌کنیم.', highlight: 'reser vi' },
      { sv: 'Nu förstår jag!', fa: 'حالا فهمیدم!', highlight: 'förstår jag' },
      { sv: 'Därför kommer hon sent.', fa: 'به همین دلیل دیر می‌آید.', highlight: 'kommer hon' },
    ],
    table: {
      captionFa: 'فعل همیشه در خانهٔ ۲ می‌نشیند:',
      headers: ['1', '2 (verb)', '3 (subjekt)', 'Resten'],
      rows: [
        ['Jag', 'går', '—', 'till skolan i dag'],
        ['I dag', 'går', 'jag', 'till skolan'],
        ['På fredag', 'ska', 'vi', 'handla mat'],
        ['Nu', 'förstår', 'jag', 'allt'],
      ],
    },
    pitfallFa:
      'اشتباه رایج: «I dag jag går till skolan». فاعل و فعل باید جا عوض کنند — «I dag går jag».',
    exercises: [
      {
        kind: 'wordorder',
        promptFa: 'با «I morgon» شروع کن.',
        answer: ['I', 'morgon', 'ska', 'jag', 'handla'],
        fa: 'فردا خرید می‌کنم.',
        explainFa: 'قید زمان اول، فعل دوم، فاعل سوم.',
      },
      {
        kind: 'wordorder',
        promptFa: 'با «På kvällen» شروع کن.',
        answer: ['På', 'kvällen', 'läser', 'hon', 'en', 'bok'],
        fa: 'عصرها او کتاب می‌خواند.',
        explainFa: 'بعد از قید، فعل می‌آید و فاعل بعد از آن.',
      },
      {
        kind: 'choice',
        sentence: 'I går ___ till läkaren.',
        options: ['gick jag', 'jag gick', 'jag går'],
        answer: 'gick jag',
        explainFa: 'جمله با قید زمان شروع شده، پس فعل دوم و فاعل سوم می‌آید.',
      },
      {
        kind: 'choice',
        sentence: 'Nu ___ jag vad du menar.',
        options: ['förstår', 'jag förstår', 'förstår jag'],
        answer: 'förstår',
        explainFa: '«Nu» جایگاه یک را گرفته، پس فعل باید دوم باشد.',
      },
    ],
  },

  {
    id: 'ord-biff',
    level: 'D',
    category: 'ordfoljd',
    icon: '🍖',
    title: 'Bisatser - BIFF-regeln',
    titleFa: 'جملهٔ پیرو و قانون BIFF',
    summaryFa: 'در جملهٔ پیرو، «inte» قبل از فعل می‌آید — برعکس جملهٔ اصلی.',
    explanationFa: [
      'جملهٔ پیرو با کلمه‌ای مثل «att»، «om»، «när»، «för att»، «eftersom» شروع می‌شود.',
      'در چنین جمله‌ای قانون عوض می‌شود: «inte» قبل از فعل می‌آید، نه بعد از آن.',
      'سوئدی‌ها این را با کلمهٔ BIFF یاد می‌گیرند: **B**isats – **I**nte **F**öre **F**inita verbet.',
      'یعنی: در جملهٔ پیرو، «inte» پیش از فعل صرف‌شده می‌نشیند.',
      'این نکته در SFI D امتیاز دارد و تفاوت بین نمرهٔ متوسط و خوب را می‌سازد.',
    ],
    keyPointsFa: [
      'جملهٔ اصلی: «Jag kommer inte.»',
      'جملهٔ پیرو: «...att jag inte kommer.»',
      'BIFF = در جملهٔ پیرو، inte قبل از فعل.',
    ],
    examples: [
      {
        sv: 'Jag vet att hon inte kommer.',
        fa: 'می‌دانم که او نمی‌آید.',
        highlight: 'att hon inte kommer',
      },
      {
        sv: 'Han säger att han inte förstår.',
        fa: 'او می‌گوید که نمی‌فهمد.',
        highlight: 'att han inte förstår',
      },
      {
        sv: 'Om du inte kan komma, ring mig.',
        fa: 'اگر نمی‌توانی بیایی، به من زنگ بزن.',
        highlight: 'du inte kan',
      },
      {
        sv: 'Jag stannar hemma eftersom jag inte mår bra.',
        fa: 'خانه می‌مانم چون حالم خوب نیست.',
        highlight: 'jag inte mår',
      },
    ],
    table: {
      captionFa: 'همان معنی، دو ترتیب:',
      headers: ['Typ', 'Mening'],
      rows: [
        ['Huvudsats', 'Hon kommer inte i dag.'],
        ['Bisats', 'Jag tror att hon inte kommer i dag.'],
        ['Huvudsats', 'Jag förstår inte.'],
        ['Bisats', 'Hon vet att jag inte förstår.'],
      ],
    },
    pitfallFa:
      'اشتباه رایج: «Jag vet att hon kommer inte». در جملهٔ پیرو باید «inte» قبل از فعل بیاید: «att hon inte kommer».',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Jag tror att han ___ hemma.',
        options: ['inte är', 'är inte', 'inte'],
        answer: 'inte är',
        explainFa: 'جملهٔ پیرو با «att»، پس BIFF: inte قبل از فعل.',
      },
      {
        kind: 'choice',
        sentence: 'Hon säger att hon ___ tid i dag.',
        options: ['inte har', 'har inte', 'inte'],
        answer: 'inte har',
        explainFa: 'باز هم جملهٔ پیرو: inte قبل از «har».',
      },
      {
        kind: 'wordorder',
        promptFa: 'این جملهٔ پیرو را مرتب کن.',
        answer: ['Jag', 'vet', 'att', 'du', 'inte', 'kan', 'komma'],
        fa: 'می‌دانم که نمی‌توانی بیایی.',
        explainFa: 'بعد از «att»، ترتیب می‌شود: فاعل + inte + فعل.',
      },
      {
        kind: 'wordorder',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['Hon', 'stannar', 'hemma', 'eftersom', 'hon', 'inte', 'mår', 'bra'],
        fa: 'او خانه می‌ماند چون حالش خوب نیست.',
        explainFa: '«eftersom» جملهٔ پیرو می‌سازد، پس inte قبل از «mår».',
      },
    ],
  },

  {
    id: 'ord-relativ',
    level: 'D',
    category: 'ordfoljd',
    icon: '🔗',
    title: 'Relativa satser - som',
    titleFa: 'جمله‌های وصفی با som',
    summaryFa: '«som» دو جمله را به هم وصل می‌کند و توضیح می‌دهد کدام یکی.',
    explanationFa: [
      '«som» تقریباً معادل «که» در فارسی است و برای توصیف اسم به کار می‌رود.',
      'در سوئدی «som» هرگز حذف نمی‌شود وقتی فاعلِ جملهٔ وصفی است.',
      'جملهٔ وصفی یک جملهٔ پیرو است، پس قانون BIFF در آن هم صدق می‌کند.',
      'با این ساختار می‌توانی جمله‌های بلندتر و طبیعی‌تر بسازی — چیزی که در SFI D انتظار می‌رود.',
    ],
    keyPointsFa: [
      'som = که (برای انسان و اشیا، هر دو)',
      '«Mannen som bor här heter Erik.»',
      'در جملهٔ وصفی هم inte قبل از فعل می‌آید.',
    ],
    examples: [
      {
        sv: 'Kvinnan som bor här är läkare.',
        fa: 'زنی که اینجا زندگی می‌کند دکتر است.',
        highlight: 'som bor här',
      },
      {
        sv: 'Jag har en vän som talar persiska.',
        fa: 'دوستی دارم که فارسی حرف می‌زند.',
        highlight: 'som talar persiska',
      },
      {
        sv: 'Bussen som går till centrum är nummer tre.',
        fa: 'اتوبوسی که به مرکز می‌رود شمارهٔ سه است.',
        highlight: 'som går',
      },
      {
        sv: 'Det är en kurs som inte kostar något.',
        fa: 'این دوره‌ای است که هیچ هزینه‌ای ندارد.',
        highlight: 'som inte kostar',
      },
    ],
    pitfallFa:
      'در انگلیسی گاهی «that» حذف می‌شود. در سوئدی وقتی «som» فاعل است هرگز حذف نمی‌شود.',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Jag känner en man ___ arbetar på sjukhuset.',
        options: ['som', 'vem', 'vilken'],
        answer: 'som',
        explainFa: '«som» برای وصل کردن جملهٔ وصفی به کار می‌رود.',
      },
      {
        kind: 'wordorder',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['Jag', 'har', 'en', 'granne', 'som', 'talar', 'persiska'],
        fa: 'همسایه‌ای دارم که فارسی حرف می‌زند.',
        explainFa: '«som» بلافاصله بعد از اسمی می‌آید که توصیفش می‌کند.',
      },
      {
        kind: 'choice',
        sentence: 'Det är en bok ___ jag inte har läst.',
        options: ['som', 'att', 'vad'],
        answer: 'som',
        explainFa: 'جملهٔ وصفی با «som» ساخته می‌شود، و «inte» قبل از فعل آمده.',
      },
    ],
  },
];
