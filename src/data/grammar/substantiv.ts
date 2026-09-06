import type { GrammarRule } from './types';

/**
 * Nouns. The hardest part for a Persian speaker is that Swedish has two
 * genders (en/ett) and marks definiteness with an ending rather than a word:
 * Persian says "کتاب" for both "en bok" and "boken".
 */
export const SUBSTANTIV_RULES: GrammarRule[] = [
  {
    id: 'subst-en-ett',
    level: 'A',
    category: 'substantiv',
    icon: '🔤',
    title: 'En eller ett',
    titleFa: 'اسم‌های en و ett',
    summaryFa: 'هر اسم سوئدی یکی از این دو را می‌گیرد — و باید با خودِ کلمه حفظ شود.',
    explanationFa: [
      'در سوئدی هر اسم به یکی از دو گروه تعلق دارد: en-ord یا ett-ord.',
      'در فارسی چنین چیزی نداریم، پس نمی‌شود آن را حدس زد. راه‌حل: هر کلمهٔ تازه را با «en» یا «ett» جلویش حفظ کن.',
      'حدود سه‌چهارم اسم‌ها en-ord هستند، پس اگر مجبور به حدس شدی، «en» شانس بیشتری دارد.',
      'این انتخاب بعداً روی شکل معرفه و روی صفت هم اثر می‌گذارد — برای همین از اول مهم است.',
    ],
    keyPointsFa: [
      'همیشه «en bok»، «ett hus» را با هم حفظ کن، نه «bok» تنها.',
      'حدود ۷۵٪ اسم‌ها en-ord هستند.',
      'انسان‌ها تقریباً همیشه en-ord‌اند: en man، en kvinna، en läkare.',
    ],
    examples: [
      { sv: 'en bok', fa: 'یک کتاب', highlight: 'en' },
      { sv: 'en stol', fa: 'یک صندلی', highlight: 'en' },
      { sv: 'ett hus', fa: 'یک خانه', highlight: 'ett' },
      { sv: 'ett bord', fa: 'یک میز', highlight: 'ett' },
      { sv: 'Jag har en fråga.', fa: 'یک سؤال دارم.', highlight: 'en' },
    ],
    table: {
      captionFa: 'نمونه‌هایی برای حفظ کردن:',
      headers: ['en-ord', 'ett-ord'],
      rows: [
        ['en bil', 'ett hus'],
        ['en stol', 'ett bord'],
        ['en bok', 'ett rum'],
        ['en dag', 'ett år'],
        ['en väska', 'ett barn'],
        ['en kvinna', 'ett äpple'],
      ],
    },
    pitfallFa:
      'کلمهٔ «barn» با اینکه دربارهٔ انسان است، ett-ord است: «ett barn». استثناهایی هست و باید حفظ شوند.',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Jag läser ___ bok.',
        options: ['en', 'ett'],
        answer: 'en',
        explainFa: '«bok» یک en-ord است.',
      },
      {
        kind: 'choice',
        sentence: 'Vi bor i ___ hus.',
        options: ['ett', 'en'],
        answer: 'ett',
        explainFa: '«hus» یک ett-ord است.',
      },
      {
        kind: 'choice',
        sentence: 'De har ___ barn.',
        options: ['ett', 'en'],
        answer: 'ett',
        explainFa: '«barn» استثناست: با اینکه انسان است، ett-ord است.',
      },
      {
        kind: 'choice',
        sentence: 'Kan jag få ___ kopp kaffe?',
        options: ['en', 'ett'],
        answer: 'en',
        explainFa: '«kopp» یک en-ord است.',
      },
    ],
  },

  {
    id: 'subst-bestamd',
    level: 'A',
    category: 'substantiv',
    icon: '📌',
    title: 'Bestämd form',
    titleFa: 'شکل معرفه',
    summaryFa: 'وقتی از چیزِ مشخصی حرف می‌زنی، پایانه به آخر کلمه می‌چسبد.',
    explanationFa: [
      'در فارسی برای معرفه کردن معمولاً چیزی اضافه نمی‌کنیم یا «همان» می‌گوییم. در سوئدی یک پایانه به آخر خودِ کلمه می‌چسبد.',
      'en-ord پایانهٔ «-en» می‌گیرد و ett-ord پایانهٔ «-et».',
      'اگر کلمه به مصوت ختم شود، فقط «-n» یا «-t» اضافه می‌شود: en flicka → flickan.',
      'این نکته در نوشتن به‌شدت مهم است و در آزمون SFI امتیاز دارد.',
    ],
    keyPointsFa: [
      'en bok → boken (کتابْ آن کتاب)',
      'ett hus → huset',
      'به مصوت ختم می‌شود؟ فقط -n یا -t: en flicka → flickan',
    ],
    examples: [
      { sv: 'Boken ligger på bordet.', fa: 'کتاب روی میز است.', highlight: 'Boken' },
      { sv: 'Huset är gammalt.', fa: 'خانه قدیمی است.', highlight: 'Huset' },
      { sv: 'Stäng dörren, tack.', fa: 'لطفاً در را ببند.', highlight: 'dörren' },
      { sv: 'Barnet sover.', fa: 'بچه خوابیده است.', highlight: 'Barnet' },
    ],
    table: {
      headers: ['Obestämd', 'Bestämd', 'Regel'],
      rows: [
        ['en bok', 'boken', '+ en'],
        ['en stol', 'stolen', '+ en'],
        ['en flicka', 'flickan', '+ n (slutar på vokal)'],
        ['ett hus', 'huset', '+ et'],
        ['ett bord', 'bordet', '+ et'],
        ['ett äpple', 'äpplet', '+ t (slutar på vokal)'],
      ],
    },
    pitfallFa:
      'در سوئدی «the» جداگانه‌ای وجود ندارد. ننویس «den bok» — بنویس «boken».',
    exercises: [
      {
        kind: 'transform',
        promptFa: 'به شکل معرفه بنویس: «en stol»',
        from: 'en stol',
        answers: ['stolen'],
        explainFa: 'en-ord پایانهٔ «-en» می‌گیرد.',
      },
      {
        kind: 'transform',
        promptFa: 'به شکل معرفه بنویس: «ett bord»',
        from: 'ett bord',
        answers: ['bordet'],
        explainFa: 'ett-ord پایانهٔ «-et» می‌گیرد.',
      },
      {
        kind: 'transform',
        promptFa: 'به شکل معرفه بنویس: «en väska»',
        from: 'en väska',
        answers: ['väskan'],
        explainFa: 'چون به مصوت ختم می‌شود، فقط «-n» اضافه می‌شود.',
      },
      {
        kind: 'choice',
        sentence: 'Var är ___? Jag hittar den inte.',
        options: ['nyckeln', 'en nyckel', 'nyckel'],
        answer: 'nyckeln',
        explainFa: 'از کلید مشخصی حرف می‌زنیم، پس شکل معرفه لازم است.',
      },
    ],
  },

  {
    id: 'subst-plural',
    level: 'B',
    category: 'substantiv',
    icon: '👥',
    title: 'Plural - flera',
    titleFa: 'جمع بستن',
    summaryFa: 'پنج الگوی جمع — کدام یکی، به en/ett و پایان کلمه بستگی دارد.',
    explanationFa: [
      'فارسی برای جمع «-ها» دارد و تمام. سوئدی پنج الگو دارد.',
      'خبر خوب: الگو تا حد زیادی از شکل کلمه قابل حدس است.',
      'اسم‌های ett که به حرف بی‌صدا ختم می‌شوند اصلاً تغییر نمی‌کنند: ett hus → två hus.',
      'ارزش دارد که جدول را حفظ کنی — در آزمون نوشتاری مدام لازم می‌شود.',
    ],
    keyPointsFa: [
      '-or: en flicka → flickor (en-ord با -a)',
      '-ar: en bil → bilar (بیشتر en-ord)',
      '-er: en rätt → rätter (وام‌واژه‌ها و بعضی en-ord)',
      '-n: ett äpple → äpplen (ett-ord با مصوت)',
      'بدون پایانه: ett hus → hus (ett-ord با حرف بی‌صدا)',
    ],
    examples: [
      { sv: 'Jag har två barn.', fa: 'دو بچه دارم.', highlight: 'barn' },
      { sv: 'Det finns många bilar här.', fa: 'اینجا ماشین‌های زیادی هست.', highlight: 'bilar' },
      { sv: 'Vi köpte tre äpplen.', fa: 'سه سیب خریدیم.', highlight: 'äpplen' },
      { sv: 'Flickorna leker ute.', fa: 'دخترها بیرون بازی می‌کنند.', highlight: 'Flickorna' },
    ],
    table: {
      captionFa: 'پنج گروه:',
      headers: ['Grupp', 'Singular', 'Plural'],
      rows: [
        ['1 (-or)', 'en flicka', 'flickor'],
        ['2 (-ar)', 'en bil', 'bilar'],
        ['3 (-er)', 'en rätt', 'rätter'],
        ['4 (-n)', 'ett äpple', 'äpplen'],
        ['5 (-)', 'ett hus', 'hus'],
      ],
    },
    pitfallFa:
      'گروه ۵ عجیب به نظر می‌رسد ولی خیلی رایج است: «ett rum → två rum»، «ett barn → två barn». هیچ چیزی اضافه نمی‌شود.',
    exercises: [
      {
        kind: 'transform',
        promptFa: 'جمع ببند: «en bil»',
        from: 'en bil',
        answers: ['bilar'],
        explainFa: 'گروه ۲: بیشتر en-ord‌ها «-ar» می‌گیرند.',
      },
      {
        kind: 'transform',
        promptFa: 'جمع ببند: «en flicka»',
        from: 'en flicka',
        answers: ['flickor'],
        explainFa: 'گروه ۱: en-ord که به «-a» ختم می‌شود، «-or» می‌گیرد.',
      },
      {
        kind: 'transform',
        promptFa: 'جمع ببند: «ett hus»',
        from: 'ett hus',
        answers: ['hus'],
        explainFa: 'گروه ۵: ett-ord با پایان بی‌صدا تغییر نمی‌کند.',
      },
      {
        kind: 'choice',
        sentence: 'Vi har tre ___ hemma.',
        options: ['barn', 'barnar', 'barner'],
        answer: 'barn',
        explainFa: '«ett barn» گروه ۵ است و در جمع تغییر نمی‌کند.',
      },
      {
        kind: 'choice',
        sentence: 'Det finns många ___ i staden.',
        options: ['affärer', 'affärar', 'affäror'],
        answer: 'affärer',
        explainFa: '«en affär» گروه ۳ است و «-er» می‌گیرد.',
      },
    ],
  },

  {
    id: 'subst-bestamd-plural',
    level: 'C',
    category: 'substantiv',
    icon: '📚',
    title: 'Bestämd form plural',
    titleFa: 'جمعِ معرفه',
    summaryFa: 'به جمع، پایانهٔ «-na»، «-a» یا «-en» اضافه می‌شود.',
    explanationFa: [
      'وقتی از چند چیزِ مشخص حرف می‌زنی، جمعِ معرفه لازم است: «bilarna» یعنی «آن ماشین‌ها».',
      'پایانه به گروه جمع بستگی دارد، ولی الگو ساده است: بیشتر وقت‌ها «-na» به جمع اضافه می‌شود.',
      'در گروه ۵ (که در جمع تغییر نمی‌کند) پایانهٔ «-en» می‌آید: hus → husen.',
    ],
    keyPointsFa: [
      'flickor → flickorna',
      'bilar → bilarna',
      'rätter → rätterna',
      'äpplen → äpplena',
      'hus → husen',
    ],
    examples: [
      { sv: 'Bilarna står på gatan.', fa: 'ماشین‌ها در خیابان‌اند.', highlight: 'Bilarna' },
      { sv: 'Barnen sover redan.', fa: 'بچه‌ها خوابیده‌اند.', highlight: 'Barnen' },
      { sv: 'Flickorna går i skolan.', fa: 'دخترها مدرسه می‌روند.', highlight: 'Flickorna' },
      { sv: 'Husen är gamla.', fa: 'خانه‌ها قدیمی‌اند.', highlight: 'Husen' },
    ],
    table: {
      headers: ['Obestämd plural', 'Bestämd plural'],
      rows: [
        ['flickor', 'flickorna'],
        ['bilar', 'bilarna'],
        ['rätter', 'rätterna'],
        ['äpplen', 'äpplena'],
        ['hus', 'husen'],
        ['barn', 'barnen'],
      ],
    },
    pitfallFa:
      '«barnen» هم می‌تواند «بچه‌ها» (جمع معرفه) باشد و هم شکل معرفهٔ مفرد نیست — مفردش «barnet» است. به «-et» و «-en» دقت کن.',
    exercises: [
      {
        kind: 'transform',
        promptFa: 'به جمعِ معرفه بنویس: «bilar»',
        from: 'bilar',
        answers: ['bilarna'],
        explainFa: 'به جمعِ «-ar» پایانهٔ «-na» اضافه می‌شود.',
      },
      {
        kind: 'transform',
        promptFa: 'به جمعِ معرفه بنویس: «hus»',
        from: 'hus',
        answers: ['husen'],
        explainFa: 'گروه ۵ پایانهٔ «-en» می‌گیرد.',
      },
      {
        kind: 'choice',
        sentence: '___ i klassen är trevliga.',
        options: ['Eleverna', 'Elever', 'Eleverne'],
        answer: 'Eleverna',
        explainFa: 'از دانش‌آموزانِ مشخصی حرف می‌زنیم، پس جمعِ معرفه.',
      },
    ],
  },
];
