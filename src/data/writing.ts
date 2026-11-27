import type { SfiLevel } from './grammar/types';

/**
 * Written production - the fourth part of the SFI test.
 *
 * Free writing cannot be graded offline, so this module does the next best
 * thing and does it honestly: it gives her a real task, a checklist of what the
 * examiner looks for, and a model answer to compare against afterwards. The
 * self-assessment is hers, which is also how she will have to judge her own
 * writing in the exam room.
 *
 * Two task types are auto-corrected: `gapfill` (choose the right form inside a
 * real letter) and `order` (build a correct sentence). Those carry the grammar
 * that the free-writing task then has to use.
 */

export interface GapFillTask {
  kind: 'gapfill';
  /** Paragraphs. Use `___` where a blank goes; blanks are filled left to right. */
  body: string[];
  /** One entry per blank, in order. */
  blanks: { options: string[]; answer: string; explainFa: string }[];
}

export interface OrderTask {
  kind: 'order';
  promptFa: string;
  /** The correct word order. Shuffled at runtime. */
  answer: string[];
  fa: string;
  explainFa: string;
}

export interface GuidedTask {
  kind: 'guided';
  /** What she has to write, in Persian. */
  promptFa: string;
  /** How many words the examiner expects. */
  minWords: number;
  /** The things a marker ticks off. She checks them herself. */
  checklistFa: string[];
  /** A model answer, revealed only after she has written her own. */
  modelSv: string[];
  modelFa: string[];
  /** Sentence openers she can lean on. */
  phrasesSv: string[];
}

export type WritingTask = GapFillTask | OrderTask | GuidedTask;

export interface WritingExercise {
  id: string;
  level: SfiLevel;
  icon: string;
  title: string;
  titleFa: string;
  /** One line on the situation. */
  introFa: string;
  tasks: WritingTask[];
}

export const WRITING_EXERCISES: WritingExercise[] = [
  {
    id: 'wri-sms-larare',
    level: 'B',
    icon: '📱',
    title: 'Sms till läraren',
    titleFa: 'پیامک به معلم',
    introFa: 'صبح مریض شده‌ای و نمی‌توانی به کلاس بروی. به معلمت پیامک می‌دهی.',
    tasks: [
      {
        kind: 'gapfill',
        body: [
          'Hej Karin!',
          'Jag ___ komma till lektionen i dag. Jag ___ sjuk och har feber.',
          'Jag hoppas att jag ___ tillbaka på onsdag.',
          'Hälsningar, Maryam',
        ],
        blanks: [
          {
            options: ['kan inte', 'inte kan', 'kan'],
            answer: 'kan inte',
            explainFa: 'در جملهٔ اصلی، «inte» بعد از فعل کمکی می‌آید.',
          },
          {
            options: ['är', 'har', 'blir'],
            answer: 'är',
            explainFa: 'حالت الان با «vara» گفته می‌شود: «Jag är sjuk».',
          },
          {
            options: ['är', 'har', 'var'],
            answer: 'är',
            explainFa: 'دربارهٔ آینده‌ای نزدیک، زمان حال کافی است.',
          },
        ],
      },
      {
        kind: 'order',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['I', 'morgon', 'kommer', 'jag', 'till', 'skolan'],
        fa: 'فردا به مدرسه می‌آیم.',
        explainFa: 'جمله با قید زمان شروع شده، پس فعل دوم و فاعل سوم می‌آید.',
      },
      {
        kind: 'guided',
        promptFa: 'حالا خودت یک پیامک بنویس و بگو چرا امروز نمی‌توانی بیایی.',
        minWords: 25,
        checklistFa: [
          'با یک سلام شروع کرده‌ای',
          'گفته‌ای چرا نمی‌آیی',
          'گفته‌ای کِی برمی‌گردی',
          'با یک خداحافظی و اسمت تمام کرده‌ای',
        ],
        modelSv: [
          'Hej Karin!',
          'Jag kan tyvärr inte komma till lektionen i dag eftersom jag är sjuk. Jag har feber och ont i halsen.',
          'Jag tror att jag kan komma tillbaka på onsdag. Kan du säga vad vi gör på lektionen?',
          'Tack och hälsningar, Maryam',
        ],
        modelFa: [
          'سلام کارین!',
          'متأسفانه امروز نمی‌توانم به کلاس بیایم چون مریضم. تب دارم و گلویم درد می‌کند.',
          'فکر می‌کنم چهارشنبه بتوانم برگردم. می‌شود بگویی در کلاس چه کار می‌کنید؟',
          'ممنون و با احترام، مریم',
        ],
        phrasesSv: [
          'Jag kan tyvärr inte...',
          'eftersom jag är...',
          'Jag hoppas att...',
          'Tack och hälsningar,',
        ],
      },
    ],
  },

  {
    id: 'wri-presentation',
    level: 'B',
    icon: '🙋',
    title: 'Presentera dig själv',
    titleFa: 'معرفی خودت',
    introFa: 'در اولین روز کلاس باید خودت را به‌صورت نوشتاری معرفی کنی.',
    tasks: [
      {
        kind: 'gapfill',
        body: [
          'Jag ___ Maryam och jag kommer ___ Iran.',
          'Jag ___ i Malmö sedan ett år.',
          'Jag ___ två barn. De går i skolan.',
        ],
        blanks: [
          { options: ['heter', 'är', 'kallar'], answer: 'heter', explainFa: 'برای اسم از «heta» استفاده می‌شود.' },
          { options: ['från', 'i', 'till'], answer: 'från', explainFa: '«från» یعنی از، برای مبدأ.' },
          { options: ['bor', 'är', 'bo'], answer: 'bor', explainFa: 'زمان حال فعل «bo» می‌شود «bor».' },
          { options: ['har', 'är', 'finns'], answer: 'har', explainFa: 'مالکیت با «ha» بیان می‌شود.' },
        ],
      },
      {
        kind: 'order',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['Jag', 'vill', 'lära', 'mig', 'svenska'],
        fa: 'می‌خواهم سوئدی یاد بگیرم.',
        explainFa: 'بعد از «vill» مصدر بدون «att»، و «lära sig» ضمیر انعکاسی می‌خواهد.',
      },
      {
        kind: 'guided',
        promptFa: 'خودت را معرفی کن: اسم، اهل کجایی، کجا زندگی می‌کنی، خانواده، و چرا سوئدی یاد می‌گیری.',
        minWords: 40,
        checklistFa: [
          'اسمت را گفته‌ای',
          'گفته‌ای اهل کجایی و کجا زندگی می‌کنی',
          'چیزی دربارهٔ خانواده‌ات نوشته‌ای',
          'گفته‌ای چرا سوئدی یاد می‌گیری',
          'حداقل یک جمله با «eftersom» یا «för att» ساخته‌ای',
        ],
        modelSv: [
          'Jag heter Maryam och jag är trettio år. Jag kommer från Iran och bor i Malmö sedan ett år.',
          'Jag är gift och har två barn. Min man arbetar på ett lager och barnen går i skolan.',
          'Jag lär mig svenska eftersom jag vill arbeta här. Jag tycker att svenska är svårt men roligt.',
        ],
        modelFa: [
          'اسم من مریم است و سی سال دارم. اهل ایرانم و یک سال است در مالمو زندگی می‌کنم.',
          'متأهلم و دو بچه دارم. شوهرم در یک انبار کار می‌کند و بچه‌ها مدرسه می‌روند.',
          'سوئدی یاد می‌گیرم چون می‌خواهم اینجا کار کنم. به نظرم سوئدی سخت ولی جالب است.',
        ],
        phrasesSv: [
          'Jag heter... och jag är... år.',
          'Jag kommer från... och bor i...',
          'Jag lär mig svenska eftersom...',
          'Jag tycker att...',
        ],
      },
    ],
  },

  {
    id: 'wri-hyresvard',
    level: 'C',
    icon: '🔧',
    title: 'Mejl till hyresvärden',
    titleFa: 'ایمیل به صاحب‌خانه',
    introFa: 'ماشین لباسشویی در رختشویخانه دو هفته است خراب است. یک ایمیل می‌نویسی.',
    tasks: [
      {
        kind: 'gapfill',
        body: [
          'Hej!',
          'Jag bor på Storgatan 5. Tvättmaskinen i tvättstugan ___ sedan två veckor.',
          'Jag har ringt två gånger men ingen ___ svarat.',
          'Kan ni ___ den så snart som möjligt?',
          'Med vänliga hälsningar, Maryam Ahmadi',
        ],
        blanks: [
          {
            options: ['är trasig', 'trasig är', 'är trasigt'],
            answer: 'är trasig',
            explainFa: '«en tvättmaskin» یک en-ord است، پس صفت شکل پایه می‌گیرد.',
          },
          {
            options: ['har', 'är', 'hade'],
            answer: 'har',
            explainFa: 'ماضی نقلی با «har» ساخته می‌شود: har svarat.',
          },
          {
            options: ['laga', 'lagar', 'lagat'],
            answer: 'laga',
            explainFa: 'بعد از فعل کمکی «kan» مصدر می‌آید.',
          },
        ],
      },
      {
        kind: 'guided',
        promptFa: 'یک ایمیل به صاحب‌خانه بنویس و یک مشکل در آپارتمانت را گزارش کن.',
        minWords: 50,
        checklistFa: [
          'آدرست را نوشته‌ای',
          'مشکل را روشن توضیح داده‌ای',
          'گفته‌ای چقدر است که ادامه دارد',
          'خواسته‌ات را مؤدبانه بیان کرده‌ای',
          'با «Med vänliga hälsningar» و نامت تمام کرده‌ای',
        ],
        modelSv: [
          'Hej!',
          'Jag heter Maryam Ahmadi och bor på Storgatan 5, lägenhet 12.',
          'Värmen i lägenheten fungerar inte sedan förra veckan. Det är kallt i sovrummet, särskilt på natten, och vi har två små barn.',
          'Jag skulle vara tacksam om någon kunde komma och titta på det den här veckan. Ni kan ringa mig på 070-123 45 67.',
          'Med vänliga hälsningar, Maryam Ahmadi',
        ],
        modelFa: [
          'سلام!',
          'من مریم احمدی هستم و در خیابان استورگاتان ۵، واحد ۱۲ زندگی می‌کنم.',
          'از هفتهٔ پیش گرمایش آپارتمان کار نمی‌کند. اتاق خواب سرد است، به‌خصوص شب‌ها، و ما دو بچهٔ کوچک داریم.',
          'ممنون می‌شوم اگر کسی این هفته بیاید و نگاهی بیندازد. می‌توانید با شمارهٔ ۰۷۰-۱۲۳۴۵۶۷ تماس بگیرید.',
          'با احترام، مریم احمدی',
        ],
        phrasesSv: [
          'Jag heter... och bor på...',
          '... fungerar inte sedan...',
          'Jag skulle vara tacksam om...',
          'Med vänliga hälsningar,',
        ],
      },
    ],
  },

  {
    id: 'wri-min-dag',
    level: 'B',
    icon: '🌤️',
    title: 'Min vanliga dag',
    titleFa: 'یک روز معمولی من',
    introFa: 'یک متن کوتاه دربارهٔ روز معمولی‌ات بنویس. تمرین خوبی برای زمان حال و قیدهای زمان است.',
    tasks: [
      {
        kind: 'order',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['På', 'morgonen', 'dricker', 'jag', 'te'],
        fa: 'صبح‌ها چای می‌نوشم.',
        explainFa: 'جمله با قید زمان شروع شده، پس فعل قبل از فاعل می‌آید.',
      },
      {
        kind: 'order',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['Sedan', 'går', 'jag', 'till', 'skolan'],
        fa: 'بعد به مدرسه می‌روم.',
        explainFa: 'همان قانون: «Sedan» جای اول را می‌گیرد، فعل دوم می‌ماند.',
      },
      {
        kind: 'guided',
        promptFa: 'روز معمولی‌ات را از صبح تا شب توصیف کن.',
        minWords: 45,
        checklistFa: [
          'حداقل پنج جمله نوشته‌ای',
          'از قیدهای زمان استفاده کرده‌ای: på morgonen، sedan، efter det، på kvällen',
          'حداقل دو جمله را با قید زمان شروع کرده‌ای و فعل را دوم گذاشته‌ای',
          'همه‌جا زمان حال به کار برده‌ای',
        ],
        modelSv: [
          'På morgonen vaknar jag klockan sex. Jag dricker te och äter frukost med familjen.',
          'Sedan går jag till skolan. Lektionen börjar klockan nio och slutar klockan tolv.',
          'Efter skolan handlar jag mat. På eftermiddagen hämtar jag barnen.',
          'På kvällen lagar vi mat tillsammans och tittar på tv. Jag går och lägger mig vid elva.',
        ],
        modelFa: [
          'صبح ساعت شش بیدار می‌شوم. چای می‌نوشم و با خانواده صبحانه می‌خورم.',
          'بعد به مدرسه می‌روم. کلاس ساعت نه شروع و ساعت دوازده تمام می‌شود.',
          'بعد از مدرسه خرید می‌کنم. بعدازظهر بچه‌ها را می‌آورم.',
          'شب با هم غذا می‌پزیم و تلویزیون می‌بینیم. ساعت یازده می‌خوابم.',
        ],
        phrasesSv: ['På morgonen...', 'Sedan...', 'Efter det...', 'På kvällen...'],
      },
    ],
  },

  {
    id: 'wri-jobbansokan',
    level: 'D',
    icon: '💼',
    title: 'Ansöka om ett jobb',
    titleFa: 'درخواست کار',
    introFa: 'یک آگهی برای کار در رستوران دیده‌ای. یک نامهٔ درخواست کوتاه می‌نویسی.',
    tasks: [
      {
        kind: 'gapfill',
        body: [
          'Hej!',
          'Jag ___ om tjänsten som köksbiträde.',
          'Jag har arbetat i kök i tre år och jag ___ van vid stress.',
          'Jag skulle gärna ___ berätta mer på en intervju.',
        ],
        blanks: [
          { options: ['söker', 'sökte', 'söka'], answer: 'söker', explainFa: 'زمان حال، چون الان درخواست می‌دهی.' },
          { options: ['är', 'har', 'blir'], answer: 'är', explainFa: '«vara van vid» یعنی عادت داشتن به.' },
          { options: ['vilja', 'vill', 'ville'], answer: 'vilja', explainFa: 'بعد از «skulle» مصدر می‌آید: skulle vilja.' },
        ],
      },
      {
        kind: 'guided',
        promptFa: 'یک نامهٔ کوتاه درخواست کار بنویس. بگو چه کاری می‌خواهی، چه تجربه‌ای داری و چرا مناسب هستی.',
        minWords: 60,
        checklistFa: [
          'گفته‌ای برای کدام شغل درخواست می‌دهی',
          'تجربه‌ات را نوشته‌ای',
          'گفته‌ای چرا مناسب این کار هستی',
          'حداقل یک جملهٔ پیرو با «att» یا «eftersom» ساخته‌ای',
          'مؤدبانه تمام کرده‌ای و شماره‌ات را گذاشته‌ای',
        ],
        modelSv: [
          'Hej!',
          'Jag söker tjänsten som köksbiträde på Restaurang Solen.',
          'Jag heter Maryam Ahmadi och kommer från Iran. Jag har arbetat i restaurangkök i tre år och är van vid att jobba snabbt när det är mycket att göra.',
          'Jag tror att jag passar för jobbet eftersom jag är noggrann och tycker om att arbeta i grupp. Jag pratar svenska och engelska.',
          'Jag skulle gärna vilja berätta mer på en intervju. Ni kan nå mig på 070-123 45 67.',
          'Med vänliga hälsningar, Maryam Ahmadi',
        ],
        modelFa: [
          'سلام!',
          'برای شغل کمک‌آشپز در رستوران سولن درخواست می‌دهم.',
          'من مریم احمدی هستم و اهل ایرانم. سه سال در آشپزخانهٔ رستوران کار کرده‌ام و عادت دارم وقتی سرشلوغ است سریع کار کنم.',
          'فکر می‌کنم برای این کار مناسبم چون دقیق هستم و کار گروهی را دوست دارم. سوئدی و انگلیسی صحبت می‌کنم.',
          'خوشحال می‌شوم در یک مصاحبه بیشتر توضیح دهم. می‌توانید با شمارهٔ ۰۷۰-۱۲۳۴۵۶۷ با من تماس بگیرید.',
          'با احترام، مریم احمدی',
        ],
        phrasesSv: [
          'Jag söker tjänsten som...',
          'Jag har arbetat... i... år.',
          'Jag tror att jag passar för jobbet eftersom...',
          'Ni kan nå mig på...',
        ],
      },
    ],
  },

  {
    id: 'wri-insandare',
    level: 'D',
    icon: '📰',
    title: 'Skriva en åsikt',
    titleFa: 'نوشتن نظر',
    introFa: 'در آزمون SFI D معمولاً باید نظرت را دربارهٔ موضوعی بنویسی و دلیل بیاوری.',
    tasks: [
      {
        kind: 'order',
        promptFa: 'این جمله را مرتب کن.',
        answer: ['Jag', 'tycker', 'att', 'alla', 'ska', 'lära', 'sig', 'svenska'],
        fa: 'به نظرم همه باید سوئدی یاد بگیرند.',
        explainFa: '«att» جملهٔ پیرو می‌سازد، و بعد از «ska» مصدر می‌آید.',
      },
      {
        kind: 'guided',
        promptFa: 'به نظرت آیا مهم است که بچه‌ها زبان مادری‌شان را هم یاد بگیرند؟ نظرت را بنویس و دو دلیل بیاور.',
        minWords: 70,
        checklistFa: [
          'نظرت را روشن گفته‌ای',
          'دو دلیل آورده‌ای',
          'از کلمات ربط استفاده کرده‌ای: eftersom، dessutom، därför',
          'حداقل یک جمله با ترتیب معکوس (قید اول، فعل دوم) نوشته‌ای',
          'یک جملهٔ جمع‌بندی در پایان داری',
        ],
        modelSv: [
          'Jag tycker att det är mycket viktigt att barn lär sig sitt modersmål.',
          'För det första kan de då prata med sin familj i hemlandet. Mina barn ringer till sin mormor varje vecka, och utan persiska skulle de inte kunna det.',
          'Dessutom visar forskning att barn som kan sitt modersmål ofta lär sig svenska snabbare. Språken hjälper varandra.',
          'Därför tycker jag att skolan ska erbjuda modersmålsundervisning till alla barn som vill.',
        ],
        modelFa: [
          'به نظر من خیلی مهم است که بچه‌ها زبان مادری‌شان را یاد بگیرند.',
          'اول اینکه می‌توانند با خانواده‌شان در وطن حرف بزنند. بچه‌های من هر هفته به مادربزرگشان زنگ می‌زنند و بدون فارسی نمی‌توانستند.',
          'علاوه بر این، تحقیقات نشان می‌دهد بچه‌هایی که زبان مادری‌شان را بلدند اغلب سوئدی را سریع‌تر یاد می‌گیرند. زبان‌ها به هم کمک می‌کنند.',
          'به همین دلیل فکر می‌کنم مدرسه باید به همهٔ بچه‌هایی که بخواهند آموزش زبان مادری بدهد.',
        ],
        phrasesSv: [
          'Jag tycker att...',
          'För det första...',
          'Dessutom...',
          'Därför tycker jag att...',
        ],
      },
    ],
  },
];

export function findWritingExercise(id: string): WritingExercise | undefined {
  return WRITING_EXERCISES.find((e) => e.id === id);
}
