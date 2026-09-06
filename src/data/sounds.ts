import type { SoundDrill } from './types';

/**
 * The pronunciation lab.
 *
 * Seven drills, each built around one sound that Persian does not have (or has
 * in a different place), plus the length distinction that changes meaning.
 *
 * TO ADD A DRILL: append a SoundDrill and add its id to the SoundId union in
 * types.ts. Minimal pairs are the important part - they are what make the
 * difference audible, because both words are real and mean different things.
 *
 * All learner-facing text here is Persian. `tipsFa` are shown one at a time
 * after an imperfect attempt, so the same sentence is not repeated.
 */

export const SOUND_DRILLS: SoundDrill[] = [
  {
    id: 'a-ring',
    label: 'å',
    icon: '🅾️',
    fa: 'صدای «å» — چیزی شبیه «اُ» در «پُل»، ولی کشیده‌تر و با لب گردتر.',
    mistakeFa: 'اغلب با «o» یا «a» اشتباه گرفته می‌شود: «båt» را «bat» یا «but» می‌گویند.',
    howToFa: 'لب‌ها را گرد کن، انگار می‌خواهی سوت بزنی، بعد صدای «اُ» را کشیده بگو. زبان عقب می‌ماند.',
    words: [
      { sv: 'gå', fa: 'رفتن', fahint: 'گُ' },
      { sv: 'få', fa: 'گرفتن، دریافت کردن', fahint: 'فُ' },
      { sv: 'båt', fa: 'قایق', fahint: 'بُت' },
      { sv: 'håll', fa: 'نگه دار', fahint: 'هُل' },
      { sv: 'språk', fa: 'زبان', fahint: 'اسپرُک' },
      { sv: 'åtta', fa: 'هشت', fahint: 'اُتا' },
      { sv: 'går', fa: 'می‌رود', fahint: 'گُر' },
      { sv: 'många', fa: 'خیلی', fahint: 'مُنگا' },
    ],
    pairs: [
      {
        a: { sv: 'båt', fa: 'قایق', fahint: 'بُت' },
        b: { sv: 'bot', fa: 'درمان، جریمه', fahint: 'بوت' },
      },
      {
        a: { sv: 'håll', fa: 'نگه دار', fahint: 'هُل' },
        b: { sv: 'hall', fa: 'راهرو', fahint: 'هال' },
      },
      {
        a: { sv: 'gå', fa: 'رفتن', fahint: 'گُ' },
        b: { sv: 'go', fa: 'خوب (گویشی)', fahint: 'گو' },
      },
    ],
    tipsFa: [
      'لب‌هایت را گردتر کن — «å» بدون گرد کردن لب درنمی‌آید.',
      'صدا را کمی بکش. «å» در «båt» کشیده است، نه کوتاه.',
      'زبانت را عقب‌تر ببر، نزدیک همان جایی که «اُ» فارسی را می‌سازی.',
      'اول فقط خودِ صدا را بگو: اُووو… بعد کلمه را کامل کن.',
    ],
  },

  {
    id: 'a-umlaut',
    label: 'ä',
    icon: '🅰️',
    fa: 'صدای «ä» — نزدیک به فتحه در «دَر»، ولی دهان بازتر.',
    mistakeFa: 'معمولاً مثل «e» گفته می‌شود، پس «äta» شبیه «eta» می‌شود.',
    howToFa: 'دهانت را کمی بازتر از «اِ» کن و فک پایین را رها کن. صدا به «اَ» نزدیک می‌شود.',
    words: [
      { sv: 'äta', fa: 'خوردن', fahint: 'اَتا' },
      { sv: 'träd', fa: 'درخت', fahint: 'ترَد' },
      { sv: 'färg', fa: 'رنگ', fahint: 'فَری' },
      { sv: 'väg', fa: 'راه', fahint: 'وَگ' },
      { sv: 'här', fa: 'اینجا', fahint: 'هَر' },
      { sv: 'lätt', fa: 'آسان', fahint: 'لَت' },
      { sv: 'känna', fa: 'حس کردن', fahint: 'شَنا' },
      { sv: 'vänta', fa: 'صبر کردن', fahint: 'وَنتا' },
    ],
    pairs: [
      {
        a: { sv: 'säl', fa: 'فُک (حیوان)', fahint: 'سَل' },
        b: { sv: 'sel', fa: 'یراق اسب', fahint: 'سِل' },
      },
      {
        a: { sv: 'läsa', fa: 'خواندن', fahint: 'لَسا' },
        b: { sv: 'lesa', fa: 'خواندن (نروژی)', fahint: 'لِسا' },
      },
      {
        a: { sv: 'här', fa: 'اینجا', fahint: 'هَر' },
        b: { sv: 'her', fa: 'صدای «اِ» کوتاه', fahint: 'هِر' },
      },
    ],
    tipsFa: [
      'فکت را بیشتر پایین بیاور — «ä» دهان بازتری از «اِ» می‌خواهد.',
      'به «دَر» فارسی فکر کن، نه به «دِر».',
      'اگر «r» بعدش بیاید (مثل här)، صدا حتی بازتر می‌شود.',
      'اول «اَ» را تنها بگو، بعد کلمه را دور آن بساز.',
    ],
  },

  {
    id: 'o-umlaut',
    label: 'ö',
    icon: '🔵',
    fa: 'صدای «ö» — در فارسی وجود ندارد. چیزی بین «اِ» و «اُ» با لب گرد.',
    mistakeFa: 'معمولاً به «o» یا «e» تبدیل می‌شود، پس «öl» شبیه «ol» یا «el» می‌شود.',
    howToFa: 'صدای «اِ» را بگو و نگه دار، بعد بدون تغییر زبان فقط لب‌هایت را گرد کن. همان «ö» است.',
    words: [
      { sv: 'öl', fa: 'آبجو', fahint: 'ؤل' },
      { sv: 'kött', fa: 'گوشت', fahint: 'شؤت' },
      { sv: 'för', fa: 'برای', fahint: 'فؤر' },
      { sv: 'öga', fa: 'چشم', fahint: 'ؤگا' },
      { sv: 'höra', fa: 'شنیدن', fahint: 'هؤرا' },
      { sv: 'söka', fa: 'جستجو کردن', fahint: 'سؤکا' },
      { sv: 'först', fa: 'اول', fahint: 'فؤشت' },
      { sv: 'mörk', fa: 'تاریک', fahint: 'مؤرک' },
    ],
    pairs: [
      {
        a: { sv: 'öl', fa: 'آبجو', fahint: 'ؤل' },
        b: { sv: 'ål', fa: 'مارماهی', fahint: 'اُل' },
      },
      {
        a: { sv: 'kött', fa: 'گوشت', fahint: 'شؤت' },
        b: { sv: 'kott', fa: 'میوهٔ کاج', fahint: 'کُت' },
      },
      {
        a: { sv: 'höst', fa: 'پاییز', fahint: 'هؤست' },
        b: { sv: 'häst', fa: 'اسب', fahint: 'هَست' },
      },
    ],
    tipsFa: [
      'زبان سرِ جای «اِ» می‌ماند — فقط لب‌ها گرد می‌شود. زبان را عقب نبر.',
      'اگر شبیه «او» شد، یعنی زبانت خیلی عقب رفته است.',
      'جلوی آینه تمرین کن: باید ببینی لب‌ها گرد می‌شوند ولی دهان باز نمی‌شود.',
      'اول «اِ» بگو، بعد آرام‌آرام لب‌ها را جمع کن تا صدا عوض شود.',
    ],
  },

  {
    id: 'y',
    label: 'y',
    icon: '🟣',
    fa: 'صدای «y» — مثل «ای» ولی با لب‌های کاملاً گرد.',
    mistakeFa: 'اغلب «i» یا «u» گفته می‌شود، پس «ny» شبیه «ni» یا «nu» می‌شود.',
    howToFa: 'بگو «ای» و همان‌طور که صدا ادامه دارد، لب‌هایت را مثل سوت زدن گرد کن. زبان تکان نخورد.',
    words: [
      { sv: 'ny', fa: 'نو', fahint: 'نؤ' },
      { sv: 'by', fa: 'روستا', fahint: 'بؤ' },
      { sv: 'mycket', fa: 'خیلی', fahint: 'مؤکه' },
      { sv: 'bytt', fa: 'عوض‌شده', fahint: 'بؤت' },
      { sv: 'flyga', fa: 'پرواز کردن', fahint: 'فلؤگا' },
      { sv: 'syster', fa: 'خواهر', fahint: 'سؤستر' },
      { sv: 'nyckel', fa: 'کلید', fahint: 'نؤکل' },
      { sv: 'typ', fa: 'نوع', fahint: 'تؤپ' },
    ],
    pairs: [
      {
        a: { sv: 'ny', fa: 'نو', fahint: 'نؤ' },
        b: { sv: 'ni', fa: 'شما', fahint: 'نی' },
      },
      {
        a: { sv: 'bytt', fa: 'عوض‌شده', fahint: 'بؤت' },
        b: { sv: 'bitt', fa: 'گازگرفته', fahint: 'بیت' },
      },
      {
        a: { sv: 'ryta', fa: 'غریدن', fahint: 'رؤتا' },
        b: { sv: 'rita', fa: 'نقاشی کشیدن', fahint: 'ریتا' },
      },
    ],
    tipsFa: [
      'زبان باید همان‌جای «ای» بماند — فقط لب‌ها گرد می‌شود.',
      'اگر شبیه «او» شد، زبانت عقب رفته. دوباره از «ای» شروع کن.',
      'انگشتت را جلوی لب‌ها بگذار؛ باید حس کنی لب‌ها جلو می‌آیند.',
      'اول «ایییی» بگو، بعد بدون قطع کردن صدا لب‌ها را جمع کن.',
    ],
  },

  {
    id: 'sj',
    label: 'sj-ljudet',
    icon: '🌬️',
    fa: 'صدای «sj» — یک صدای بازدمی مثل «ش» که از عقب‌تر دهان می‌آید.',
    mistakeFa: 'معمولاً «س» یا «چ» گفته می‌شود. این صدا در فارسی معادل دقیق ندارد.',
    howToFa: 'مثل وقتی که فوت می‌کنی هوا را بیرون بده و هم‌زمان «ش» بگو. لب‌ها کمی گرد.',
    words: [
      { sv: 'sju', fa: 'هفت', fahint: 'شو' },
      { sv: 'sjuk', fa: 'مریض', fahint: 'شوک' },
      { sv: 'stjärna', fa: 'ستاره', fahint: 'شَرنا' },
      { sv: 'sked', fa: 'قاشق', fahint: 'شید' },
      { sv: 'skjorta', fa: 'پیراهن', fahint: 'شورتا' },
      { sv: 'station', fa: 'ایستگاه', fahint: 'ستاشون' },
      { sv: 'sjunga', fa: 'آواز خواندن', fahint: 'شونگا' },
      { sv: 'människa', fa: 'انسان', fahint: 'مَنیشا' },
    ],
    pairs: [
      {
        a: { sv: 'sju', fa: 'هفت', fahint: 'شو' },
        b: { sv: 'su', fa: 'مکیدن (گویشی)', fahint: 'سو' },
      },
      {
        a: { sv: 'sked', fa: 'قاشق', fahint: 'شید' },
        b: { sv: 'ked', fa: 'زنجیر (نادر)', fahint: 'شید کوتاه' },
      },
      {
        a: { sv: 'skjuta', fa: 'شلیک کردن', fahint: 'شوتا' },
        b: { sv: 'sluta', fa: 'تمام کردن', fahint: 'اسلوتا' },
      },
    ],
    tipsFa: [
      'این صدا بیشتر «هوا» است تا «س». بگذار نفس بیرون برود.',
      '«sk» قبل از e، i، y، ä، ö همین صدا را می‌دهد: sked، skön.',
      'لب‌ها را کمی گرد کن — صدا عمیق‌تر می‌شود.',
      'اگر «س» تیز شنیده شد، زبانت خیلی جلو است. کمی عقب ببر.',
    ],
  },

  {
    id: 'tj',
    label: 'tj-ljudet',
    icon: '🍃',
    fa: 'صدای «tj» — نرم و شبیه «ش»، ولی سبک‌تر و جلوتر از sj.',
    mistakeFa: 'خیلی رایج است که «چ» گفته شود. «tjugo» هرگز «چوگو» نیست.',
    howToFa: 'زبان را به سقف دهان نزدیک کن و بدون هیچ صدای «ت»، یک «ش» نرم بگو.',
    words: [
      { sv: 'tjugo', fa: 'بیست', fahint: 'شوگو' },
      { sv: 'kyrka', fa: 'کلیسا', fahint: 'شؤرکا' },
      { sv: 'tjena', fa: 'سلام (خودمانی)', fahint: 'شِنا' },
      { sv: 'kök', fa: 'آشپزخانه', fahint: 'شؤک' },
      { sv: 'köpa', fa: 'خریدن', fahint: 'شؤپا' },
      { sv: 'kilo', fa: 'کیلو', fahint: 'شیلو' },
      { sv: 'kär', fa: 'عاشق', fahint: 'شَر' },
      { sv: 'tjock', fa: 'کلفت، چاق', fahint: 'شُک' },
    ],
    pairs: [
      {
        a: { sv: 'kön', fa: 'جنسیت', fahint: 'شؤن' },
        b: { sv: 'skön', fa: 'دلپذیر', fahint: 'شؤن (با sj)' },
      },
      {
        a: { sv: 'kilo', fa: 'کیلو', fahint: 'شیلو' },
        b: { sv: 'kalla', fa: 'صدا زدن', fahint: 'کالا' },
      },
      {
        a: { sv: 'tjock', fa: 'چاق', fahint: 'شُک' },
        b: { sv: 'chock', fa: 'شوک', fahint: 'شُک (وام‌واژه)' },
      },
    ],
    tipsFa: [
      'هیچ صدای «ت» در ابتدا نیست. مستقیم با «ش» نرم شروع کن.',
      '«k» قبل از e، i، y، ä، ö همین صدا را می‌دهد: kök، kilo، kär.',
      'اگر «چ» شنیده شد، زبانت به سقف دهان چسبیده. کمی فاصله بده.',
      'این صدا از sj سبک‌تر و جلوتر است — کمتر هوا، بیشتر «ش».',
    ],
  },

  {
    id: 'length',
    label: 'kort / lång vokal',
    icon: '⏱️',
    fa: 'کوتاه یا کشیده بودن مصوت — در سوئدی معنی را عوض می‌کند.',
    mistakeFa: 'همهٔ مصوت‌ها یک‌اندازه گفته می‌شوند، پس «vit» و «vitt» یکی می‌شوند.',
    howToFa: 'قانون ساده: اگر بعد از مصوت دو حرف بی‌صدا باشد (tt، ck، ll)، مصوت کوتاه است. اگر یکی باشد، کشیده است.',
    words: [
      { sv: 'vit', fa: 'سفید (کشیده)', fahint: 'ویییت' },
      { sv: 'vitt', fa: 'سفید (خنثی، کوتاه)', fahint: 'ویت' },
      { sv: 'tak', fa: 'سقف (کشیده)', fahint: 'تااک' },
      { sv: 'tack', fa: 'ممنون (کوتاه)', fahint: 'تَک' },
      { sv: 'glas', fa: 'لیوان (کشیده)', fahint: 'گلااس' },
      { sv: 'glass', fa: 'بستنی (کوتاه)', fahint: 'گلاس' },
      { sv: 'väg', fa: 'راه (کشیده)', fahint: 'وَااگ' },
      { sv: 'vägg', fa: 'دیوار (کوتاه)', fahint: 'وَگ' },
    ],
    pairs: [
      {
        a: { sv: 'vit', fa: 'سفید', fahint: 'ویییت' },
        b: { sv: 'vitt', fa: 'سفید (خنثی)', fahint: 'ویت' },
      },
      {
        a: { sv: 'tak', fa: 'سقف', fahint: 'تااک' },
        b: { sv: 'tack', fa: 'ممنون', fahint: 'تَک' },
      },
      {
        a: { sv: 'glas', fa: 'لیوان', fahint: 'گلااس' },
        b: { sv: 'glass', fa: 'بستنی', fahint: 'گلاس' },
      },
      {
        a: { sv: 'väg', fa: 'راه', fahint: 'وَااگ' },
        b: { sv: 'vägg', fa: 'دیوار', fahint: 'وَگ' },
      },
    ],
    tipsFa: [
      'به تعداد حرف‌های بی‌صدا نگاه کن: دو تا یعنی مصوت کوتاه.',
      'مصوت کشیده را واقعاً بکش — دو برابر طولانی‌تر از کوتاه.',
      'با دستت روی میز ضرب بگیر: کشیده دو ضرب، کوتاه یک ضرب.',
      'اگر مطمئن نیستی، هر دو را پشت سر هم بگو تا فرق را بشنوی.',
    ],
  },
];

export function findSound(id: string): SoundDrill | undefined {
  return SOUND_DRILLS.find((s) => s.id === id);
}
