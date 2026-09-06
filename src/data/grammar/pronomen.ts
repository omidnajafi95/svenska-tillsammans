import type { GrammarRule } from './types';

/**
 * Pronouns. Persian has no grammatical gender in the third person - "او" covers
 * han, hon, den and det - so the split is genuinely new information here.
 */
export const PRONOMEN_RULES: GrammarRule[] = [
  {
    id: 'pron-personliga',
    level: 'A',
    category: 'pronomen',
    icon: '👤',
    title: 'Personliga pronomen',
    titleFa: 'ضمیرهای فاعلی',
    summaryFa: 'jag, du, han, hon, den, det, vi, ni, de — کسی که کار را می‌کند.',
    explanationFa: [
      'در فارسی «او» هم برای مرد است و هم برای زن. سوئدی این دو را جدا می‌کند: «han» و «hon».',
      'برای اشیا هم دو ضمیر هست: «den» برای en-ord و «det» برای ett-ord.',
      'یعنی اول باید بدانی کلمه en است یا ett، بعد بدانی کدام ضمیر را بگذاری.',
      '«ni» شکل جمعِ «du» است. در سوئدی امروز «du» برای همه به کار می‌رود، حتی با آدم‌های مسن یا رئیس — این با ادب فارسی فرق دارد.',
    ],
    keyPointsFa: [
      'han = مرد · hon = زن',
      'den = اشاره به en-ord · det = اشاره به ett-ord',
      '«du» به همه گفته می‌شود، حتی به بزرگ‌ترها — بی‌ادبی نیست.',
    ],
    examples: [
      { sv: 'Han heter Erik.', fa: 'اسم او اریک است.', highlight: 'Han' },
      { sv: 'Hon är läkare.', fa: 'او دکتر است.', highlight: 'Hon' },
      { sv: 'Var är bilen? Den står här.', fa: 'ماشین کجاست؟ اینجاست.', highlight: 'Den' },
      { sv: 'Var är huset? Det ligger där.', fa: 'خانه کجاست؟ آنجاست.', highlight: 'Det' },
      { sv: 'Vi bor i Sverige.', fa: 'ما در سوئد زندگی می‌کنیم.', highlight: 'Vi' },
    ],
    table: {
      headers: ['Svenska', 'Persiska'],
      rows: [
        ['jag', 'من'],
        ['du', 'تو'],
        ['han', 'او (مرد)'],
        ['hon', 'او (زن)'],
        ['den', 'آن (en-ord)'],
        ['det', 'آن (ett-ord)'],
        ['vi', 'ما'],
        ['ni', 'شما'],
        ['de', 'آن‌ها'],
      ],
    },
    pitfallFa:
      '«de» نوشته می‌شود ولی «dom» تلفظ می‌شود. همین‌طور «det» را «de» می‌گویند. نوشتار و گفتار اینجا فرق دارند.',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Var är boken? ___ ligger på bordet.',
        options: ['Den', 'Det', 'Han'],
        answer: 'Den',
        explainFa: '«en bok» یک en-ord است، پس ضمیرش «den» می‌شود.',
      },
      {
        kind: 'choice',
        sentence: 'Var är huset? ___ är gammalt.',
        options: ['Det', 'Den', 'Hon'],
        answer: 'Det',
        explainFa: '«ett hus» یک ett-ord است، پس «det».',
      },
      {
        kind: 'choice',
        sentence: 'Min syster är sjuk. ___ stannar hemma.',
        options: ['Hon', 'Han', 'Den'],
        answer: 'Hon',
        explainFa: 'خواهر زن است، پس «hon».',
      },
    ],
  },

  {
    id: 'pron-objekt',
    level: 'B',
    category: 'pronomen',
    icon: '🎯',
    title: 'Objektsform',
    titleFa: 'ضمیرهای مفعولی',
    summaryFa: 'mig, dig, honom, henne, oss, er, dem — کسی که کار روی او انجام می‌شود.',
    explanationFa: [
      'وقتی ضمیر مفعول جمله است، شکلش عوض می‌شود.',
      '«Jag ser honom» یعنی «او را می‌بینم» — نه «han».',
      'در فارسی فقط «را» اضافه می‌کنیم و خودِ ضمیر ثابت می‌ماند. در سوئدی خودِ کلمه تغییر می‌کند.',
      'بعد از حرف اضافه هم همین شکل مفعولی می‌آید: «till mig»، «med henne».',
    ],
    keyPointsFa: [
      'jag → mig · du → dig · han → honom · hon → henne',
      'vi → oss · ni → er · de → dem',
      '«den» و «det» تغییر نمی‌کنند.',
    ],
    examples: [
      { sv: 'Kan du hjälpa mig?', fa: 'می‌توانی کمکم کنی؟', highlight: 'mig' },
      { sv: 'Jag ser honom varje dag.', fa: 'هر روز او را می‌بینم.', highlight: 'honom' },
      { sv: 'Vi träffade henne i går.', fa: 'دیروز او را دیدیم.', highlight: 'henne' },
      { sv: 'Ring oss i kväll!', fa: 'امشب به ما زنگ بزن!', highlight: 'oss' },
      { sv: 'Jag känner dem inte.', fa: 'آن‌ها را نمی‌شناسم.', highlight: 'dem' },
    ],
    table: {
      headers: ['Subjekt', 'Objekt'],
      rows: [
        ['jag', 'mig'],
        ['du', 'dig'],
        ['han', 'honom'],
        ['hon', 'henne'],
        ['den / det', 'den / det'],
        ['vi', 'oss'],
        ['ni', 'er'],
        ['de', 'dem'],
      ],
    },
    pitfallFa:
      '«de» فاعل است و «dem» مفعول. حتی سوئدی‌ها این را اشتباه می‌نویسند، ولی در آزمون امتیاز دارد.',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Jag väntar på ___.',
        options: ['dig', 'du', 'din'],
        answer: 'dig',
        explainFa: 'بعد از حرف اضافه، شکل مفعولی می‌آید.',
      },
      {
        kind: 'choice',
        sentence: 'Hon gav ___ en present.',
        options: ['mig', 'jag', 'min'],
        answer: 'mig',
        explainFa: '«من» اینجا مفعول است، پس «mig».',
      },
      {
        kind: 'choice',
        sentence: 'Vi såg ___ på bussen.',
        options: ['dem', 'de', 'deras'],
        answer: 'dem',
        explainFa: 'مفعول جمع «dem» است، نه «de».',
      },
    ],
  },

  {
    id: 'pron-possessiva',
    level: 'B',
    category: 'pronomen',
    icon: '🔐',
    title: 'Possessiva pronomen',
    titleFa: 'ضمیرهای ملکی',
    summaryFa: 'min, din, hans, hennes... — و «min» با en/ett تغییر می‌کند.',
    explanationFa: [
      'برای گفتن مالکیت از min، din، hans، hennes، vår، er، deras استفاده می‌شود.',
      'نکتهٔ سخت: «min»، «din» و «vår» با جنس و شمار اسم تغییر می‌کنند.',
      'min bil (en-ord) · mitt hus (ett-ord) · mina barn (جمع)',
      'ولی «hans»، «hennes» و «deras» هرگز تغییر نمی‌کنند — این‌ها ساده‌اند.',
    ],
    keyPointsFa: [
      'min / mitt / mina — بسته به en، ett یا جمع',
      'din / ditt / dina · vår / vårt / våra · er / ert / era',
      'hans، hennes، deras همیشه ثابت‌اند.',
    ],
    examples: [
      { sv: 'Det är min bil.', fa: 'این ماشین من است.', highlight: 'min' },
      { sv: 'Det är mitt hus.', fa: 'این خانهٔ من است.', highlight: 'mitt' },
      { sv: 'Mina barn går i skolan.', fa: 'بچه‌هایم مدرسه می‌روند.', highlight: 'Mina' },
      { sv: 'Hennes man heter Erik.', fa: 'اسم شوهرش اریک است.', highlight: 'Hennes' },
      { sv: 'Var är dina nycklar?', fa: 'کلیدهایت کجاست؟', highlight: 'dina' },
    ],
    table: {
      headers: ['en-ord', 'ett-ord', 'plural'],
      rows: [
        ['min', 'mitt', 'mina'],
        ['din', 'ditt', 'dina'],
        ['hans', 'hans', 'hans'],
        ['hennes', 'hennes', 'hennes'],
        ['vår', 'vårt', 'våra'],
        ['er', 'ert', 'era'],
        ['deras', 'deras', 'deras'],
      ],
    },
    pitfallFa:
      'ننویس «min hus». چون «ett hus» است، باید «mitt hus» باشد.',
    exercises: [
      {
        kind: 'choice',
        sentence: 'Det är ___ hus.',
        options: ['mitt', 'min', 'mina'],
        answer: 'mitt',
        explainFa: '«ett hus» است، پس «mitt».',
      },
      {
        kind: 'choice',
        sentence: 'Var är ___ väska?',
        options: ['din', 'ditt', 'dina'],
        answer: 'din',
        explainFa: '«en väska» است، پس «din».',
      },
      {
        kind: 'choice',
        sentence: '___ barn är fem år.',
        options: ['Mitt', 'Min', 'Mina'],
        answer: 'Mitt',
        explainFa: '«ett barn» است، پس «mitt».',
      },
      {
        kind: 'choice',
        sentence: 'Jag gillar ___ nya lägenhet.',
        options: ['hennes', 'henne', 'hon'],
        answer: 'hennes',
        explainFa: '«hennes» ضمیر ملکی است و هرگز تغییر نمی‌کند.',
      },
    ],
  },
];
