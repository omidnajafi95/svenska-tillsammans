import type { GrammarRule } from './types';

/**
 * Adjectives. Persian adjectives never change form, so agreement is entirely
 * new - and it is marked in every SFI writing task.
 */
export const ADJEKTIV_RULES: GrammarRule[] = [
  {
    id: 'adj-kongruens',
    level: 'B',
    category: 'adjektiv',
    icon: '🔗',
    title: 'Adjektivets former',
    titleFa: 'مطابقت صفت با اسم',
    summaryFa: 'صفت با en، ett و جمع تغییر می‌کند: en fin bil, ett fint hus, fina bilar.',
    explanationFa: [
      'در فارسی صفت هیچ‌وقت تغییر نمی‌کند: «ماشین قشنگ»، «خانهٔ قشنگ»، «ماشین‌های قشنگ».',
      'در سوئدی صفت باید با اسم هماهنگ شود، و سه شکل دارد.',
      'با en-ord: شکل پایه — en fin bil',
      'با ett-ord: «-t» اضافه می‌شود — ett fint hus',
      'در جمع: «-a» اضافه می‌شود — fina bilar',
      'همین قانون وقتی صفت بعد از فعل می‌آید هم صدق می‌کند: «Bilen är fin»، «Huset är fint».',
    ],
    keyPointsFa: [
      'en + صفت پایه: en stor bil',
      'ett + صفت با -t: ett stort hus',
      'جمع + صفت با -a: stora bilar',
    ],
    examples: [
      { sv: 'en fin bil', fa: 'یک ماشین قشنگ', highlight: 'fin' },
      { sv: 'ett fint hus', fa: 'یک خانهٔ قشنگ', highlight: 'fint' },
      { sv: 'fina bilar', fa: 'ماشین‌های قشنگ', highlight: 'fina' },
      { sv: 'Huset är gammalt.', fa: 'خانه قدیمی است.', highlight: 'gammalt' },
      { sv: 'Barnen är trötta.', fa: 'بچه‌ها خسته‌اند.', highlight: 'trötta' },
    ],
    table: {
      headers: ['en-ord', 'ett-ord', 'plural'],
      rows: [
        ['en stor bil', 'ett stort hus', 'stora bilar'],
        ['en ny bok', 'ett nytt bord', 'nya böcker'],
        ['en fin dag', 'ett fint rum', 'fina dagar'],
        ['en gammal man', 'ett gammalt hus', 'gamla hus'],
      ],
    },
    pitfallFa:
      'یادت نرود که صفت بعد از «är» هم تغییر می‌کند. «Huset är gammal» غلط است — درستش «Huset är gammalt».',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Vi bor i ett ___ hus.',
        options: ['stort', 'stor', 'stora'],
        answer: 'stort',
        explainFa: '«ett hus» است، پس صفت «-t» می‌گیرد.',
      },
      {
        kind: 'choice',
        sentence: 'Hon har en ___ bil.',
        options: ['röd', 'rött', 'röda'],
        answer: 'röd',
        explainFa: '«en bil» است، پس شکل پایهٔ صفت.',
      },
      {
        kind: 'choice',
        sentence: 'Barnen är ___.',
        options: ['glada', 'glad', 'glatt'],
        answer: 'glada',
        explainFa: 'جمع است، پس صفت «-a» می‌گیرد.',
      },
      {
        kind: 'transform',
        promptFa: 'با «ett rum» بنویس: «en fin lägenhet»',
        from: 'en fin lägenhet',
        answers: ['ett fint rum'],
        explainFa: 'با ett-ord صفت «-t» می‌گیرد.',
      },
    ],
  },

  {
    id: 'adj-komparation',
    level: 'C',
    category: 'adjektiv',
    icon: '📈',
    title: 'Komparation',
    titleFa: 'صفت تفضیلی و عالی',
    summaryFa: 'stor – större – störst: بزرگ، بزرگ‌تر، بزرگ‌ترین.',
    explanationFa: [
      'برای مقایسه، صفت «-are» می‌گیرد و برای عالی «-ast».',
      'در فارسی «-تر» و «-ترین» داریم، پس ساختار آشناست.',
      'بعضی صفت‌های پرکاربرد بی‌قاعده‌اند و باید حفظ شوند: bra – bättre – bäst.',
      'برای مقایسه از «än» استفاده می‌شود: «Han är längre än jag.»',
    ],
    keyPointsFa: [
      'قاعده‌مند: billig – billigare – billigast',
      'بی‌قاعده: bra – bättre – bäst · dålig – sämre – sämst',
      'مقایسه با «än»: «större än»',
    ],
    examples: [
      { sv: 'Den här bilen är billigare.', fa: 'این ماشین ارزان‌تر است.', highlight: 'billigare' },
      { sv: 'Han är längre än jag.', fa: 'او از من بلندتر است.', highlight: 'längre än' },
      { sv: 'Det är den bästa kursen.', fa: 'این بهترین دوره است.', highlight: 'bästa' },
      { sv: 'I dag är vädret sämre.', fa: 'امروز هوا بدتر است.', highlight: 'sämre' },
    ],
    table: {
      headers: ['Positiv', 'Komparativ', 'Superlativ'],
      rows: [
        ['billig', 'billigare', 'billigast'],
        ['stor', 'större', 'störst'],
        ['liten', 'mindre', 'minst'],
        ['bra', 'bättre', 'bäst'],
        ['dålig', 'sämre', 'sämst'],
        ['gammal', 'äldre', 'äldst'],
        ['ung', 'yngre', 'yngst'],
      ],
    },
    pitfallFa:
      'برای مقایسه «än» لازم است، نه «som». «större som» غلط است — بگو «större än».',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Min lägenhet är ___ än din.',
        options: ['mindre', 'minst', 'liten'],
        answer: 'mindre',
        explainFa: 'مقایسهٔ دو چیز، پس شکل تفضیلی «mindre».',
      },
      {
        kind: 'choice',
        sentence: 'Det här är den ___ butiken i stan.',
        options: ['billigaste', 'billigare', 'billig'],
        answer: 'billigaste',
        explainFa: 'یکی از همه، پس شکل عالی.',
      },
      {
        kind: 'transform',
        promptFa: 'شکل تفضیلی را بنویس: «bra»',
        from: 'bra',
        answers: ['bättre'],
        explainFa: '«bra» بی‌قاعده است: bra – bättre – bäst.',
      },
    ],
  },

  {
    id: 'adj-bestamd',
    level: 'D',
    category: 'adjektiv',
    icon: '🎩',
    title: 'Adjektiv i bestämd form',
    titleFa: 'صفت با اسم معرفه',
    summaryFa: 'den stora bilen — هم «den» می‌آید، هم صفت «-a» می‌گیرد، هم اسم پایانه.',
    explanationFa: [
      'وقتی اسم معرفه است و صفت هم دارد، سه چیز هم‌زمان اتفاق می‌افتد.',
      'اول «den»، «det» یا «de» جلوی عبارت می‌آید.',
      'بعد صفت همیشه «-a» می‌گیرد، فرقی نمی‌کند en باشد یا ett.',
      'و آخر، خودِ اسم هم پایانهٔ معرفه را نگه می‌دارد.',
      'سوئدی‌ها به این «dubbel bestämdhet» می‌گویند — دو بار معرفه شدن. در هیچ زبان دیگری چنین چیزی معمول نیست.',
    ],
    keyPointsFa: [
      'الگو: den/det/de + صفت با -a + اسم معرفه',
      'den stora bilen · det stora huset · de stora bilarna',
      'صفت در این حالت همیشه «-a» می‌گیرد.',
    ],
    examples: [
      { sv: 'den stora bilen', fa: 'آن ماشین بزرگ', highlight: 'den stora bilen' },
      { sv: 'det gamla huset', fa: 'آن خانهٔ قدیمی', highlight: 'det gamla huset' },
      { sv: 'de nya böckerna', fa: 'آن کتاب‌های جدید', highlight: 'de nya böckerna' },
      { sv: 'Jag tog den röda jackan.', fa: 'کاپشن قرمز را برداشتم.', highlight: 'den röda jackan' },
    ],
    table: {
      headers: ['Obestämd', 'Bestämd'],
      rows: [
        ['en stor bil', 'den stora bilen'],
        ['ett stort hus', 'det stora huset'],
        ['stora bilar', 'de stora bilarna'],
        ['en ny bok', 'den nya boken'],
      ],
    },
    pitfallFa:
      'هر سه بخش لازم است. «den stor bilen» یا «den stora bil» ناقص‌اند — باید «den stora bilen» باشد.',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Jag vill ha ___ tröjan.',
        options: ['den blå', 'den blått', 'det blå'],
        answer: 'den blå',
        explainFa: '«en tröja» است، پس «den» می‌آید. («blå» استثناست و «-a» نمی‌گیرد.)',
      },
      {
        kind: 'choice',
        sentence: 'Vi bor i ___ huset.',
        options: ['det gula', 'den gula', 'det gult'],
        answer: 'det gula',
        explainFa: '«ett hus» است، پس «det»، و صفت «-a» می‌گیرد.',
      },
      {
        kind: 'transform',
        promptFa: 'به شکل معرفه بنویس: «en gammal bil»',
        from: 'en gammal bil',
        answers: ['den gamla bilen'],
        explainFa: 'den + صفت با -a + اسم معرفه.',
      },
    ],
  },
];
