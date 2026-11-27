import type { Word } from '../types';

/**
 * A second pass over the everyday themes: the words that turn up constantly
 * once you leave the beginner phrasebook behind.
 */
export const MER_WORDS: Word[] = [
  /* ------------------------------------------------------- Tid, forts ---- */
  { id: 'tid-21', sv: 'tisdag', fa: 'سه‌شنبه', fahint: 'تیس‌داگ', pos: 'substantiv', theme: 'tid', level: 'A', exampleSv: 'Vi ses på tisdag.', exampleFa: 'سه‌شنبه می‌بینمت.' },
  { id: 'tid-22', sv: 'onsdag', fa: 'چهارشنبه', fahint: 'اونس‌داگ', pos: 'substantiv', theme: 'tid', level: 'A', exampleSv: 'Onsdag passar bra.', exampleFa: 'چهارشنبه خوب است.' },
  { id: 'tid-23', sv: 'torsdag', fa: 'پنجشنبه', fahint: 'تُش‌داگ', pos: 'substantiv', theme: 'tid', level: 'A', exampleSv: 'Kursen är på torsdag.', exampleFa: 'کلاس پنجشنبه است.' },
  { id: 'tid-24', sv: 'helg', fa: 'آخر هفته', fahint: 'هِلی', pos: 'substantiv', theme: 'tid', level: 'B', exampleSv: 'Trevlig helg!', exampleFa: 'آخر هفتهٔ خوبی داشته باشی!' },
  { id: 'tid-25', sv: 'eftermiddag', fa: 'بعدازظهر', fahint: 'اِفتر‌میداگ', pos: 'substantiv', theme: 'tid', level: 'B', exampleSv: 'Vi ses på eftermiddagen.', exampleFa: 'بعدازظهر می‌بینمت.' },
  { id: 'tid-26', sv: 'förmiddag', fa: 'قبل از ظهر', fahint: 'فؤر‌میداگ', pos: 'substantiv', theme: 'tid', level: 'B', exampleSv: 'Jag har tid på förmiddagen.', exampleFa: 'قبل از ظهر وقت دارم.' },
  { id: 'tid-27', sv: 'i övermorgon', fa: 'پس‌فردا', fahint: 'ای ؤور‌مُرُن', pos: 'uttryck', theme: 'tid', level: 'B', exampleSv: 'Provet är i övermorgon.', exampleFa: 'آزمون پس‌فرداست.' },
  { id: 'tid-28', sv: 'i förrgår', fa: 'پریروز', fahint: 'ای فؤر‌گُر', pos: 'uttryck', theme: 'tid', level: 'C', exampleSv: 'Jag träffade henne i förrgår.', exampleFa: 'پریروز او را دیدم.' },
  { id: 'tid-29', sv: 'varje', fa: 'هر', fahint: 'واریه', pos: 'adjektiv', theme: 'tid', level: 'A', exampleSv: 'Jag går dit varje vecka.', exampleFa: 'هر هفته آنجا می‌روم.' },
  { id: 'tid-30', sv: 'nästa', fa: 'بعدی', fahint: 'نَستا', pos: 'adjektiv', theme: 'tid', level: 'A', exampleSv: 'Nästa gång blir det bättre.', exampleFa: 'دفعهٔ بعد بهتر می‌شود.' },
  { id: 'tid-31', sv: 'förra', fa: 'گذشته، قبلی', fahint: 'فؤرا', pos: 'adjektiv', theme: 'tid', level: 'B', exampleSv: 'Förra veckan var jag sjuk.', exampleFa: 'هفتهٔ پیش مریض بودم.' },
  { id: 'tid-32', sv: 'gång', fa: 'بار، دفعه', fahint: 'گُنگ', pos: 'substantiv', theme: 'tid', level: 'B', exampleSv: 'Två gånger i veckan.', exampleFa: 'هفته‌ای دو بار.' },
  { id: 'tid-33', sv: 'datum', fa: 'تاریخ', fahint: 'داتوم', pos: 'substantiv', theme: 'tid', level: 'B', exampleSv: 'Vilket datum är det i dag?', exampleFa: 'امروز چندم است؟' },
  { id: 'tid-34', sv: 'klocka', fa: 'ساعت (دستگاه)', fahint: 'کلُکا', pos: 'substantiv', theme: 'tid', level: 'A', exampleSv: 'Klockan på väggen står still.', exampleFa: 'ساعت روی دیوار ایستاده.' },
  { id: 'tid-35', sv: 'sekund', fa: 'ثانیه', fahint: 'سِکوند', pos: 'substantiv', theme: 'tid', level: 'C', exampleSv: 'Vänta en sekund!', exampleFa: 'یک ثانیه صبر کن!' },

  /* ------------------------------------------------------ Siffror II ----- */
  { id: 'sif-21', sv: 'trettonde', fa: 'سیزدهم', fahint: 'ترِتونده', pos: 'räkneord', theme: 'siffror', level: 'C', exampleSv: 'Mötet är den trettonde.', exampleFa: 'جلسه سیزدهم است.' },
  { id: 'sif-22', sv: 'första', fa: 'اول', fahint: 'فؤشتا', pos: 'räkneord', theme: 'siffror', level: 'B', exampleSv: 'Hyran betalas den första.', exampleFa: 'اجاره اول ماه پرداخت می‌شود.' },
  { id: 'sif-23', sv: 'andra', fa: 'دوم، دیگر', fahint: 'آندرا', pos: 'räkneord', theme: 'siffror', level: 'B', exampleSv: 'Ta den andra dörren.', exampleFa: 'در دوم را بگیر.' },
  { id: 'sif-24', sv: 'tredje', fa: 'سوم', fahint: 'ترِدیه', pos: 'räkneord', theme: 'siffror', level: 'B', exampleSv: 'Vi bor på tredje våningen.', exampleFa: 'طبقهٔ سوم زندگی می‌کنیم.' },
  { id: 'sif-25', sv: 'sista', fa: 'آخرین', fahint: 'سیستا', pos: 'räkneord', theme: 'siffror', level: 'B', exampleSv: 'Det är sista dagen i dag.', exampleFa: 'امروز آخرین روز است.' },
  { id: 'sif-26', sv: 'procent', fa: 'درصد', fahint: 'پروسِنت', pos: 'substantiv', theme: 'siffror', level: 'C', exampleSv: 'Det är tjugo procent rabatt.', exampleFa: 'بیست درصد تخفیف است.' },
  { id: 'sif-27', sv: 'dubbelt', fa: 'دو برابر', fahint: 'دوبلت', pos: 'adverb', theme: 'siffror', level: 'C', exampleSv: 'Det kostar dubbelt så mycket.', exampleFa: 'دو برابر قیمت دارد.' },
  { id: 'sif-28', sv: 'antal', fa: 'تعداد', fahint: 'آن‌تال', pos: 'substantiv', theme: 'siffror', level: 'C', exampleSv: 'Skriv antalet personer.', exampleFa: 'تعداد نفرات را بنویس.' },
  { id: 'sif-29', sv: 'kilo', fa: 'کیلو', fahint: 'شیلو', pos: 'substantiv', theme: 'siffror', level: 'A', exampleSv: 'Ett kilo potatis, tack.', exampleFa: 'یک کیلو سیب‌زمینی، لطفاً.' },
  { id: 'sif-30', sv: 'liter', fa: 'لیتر', fahint: 'لیتر', pos: 'substantiv', theme: 'siffror', level: 'B', exampleSv: 'Två liter mjölk.', exampleFa: 'دو لیتر شیر.' },
  { id: 'sif-31', sv: 'meter', fa: 'متر', fahint: 'میتر', pos: 'substantiv', theme: 'siffror', level: 'B', exampleSv: 'Rummet är fyra meter långt.', exampleFa: 'اتاق چهار متر است.' },
  { id: 'sif-32', sv: 'halv', fa: 'نصف', fahint: 'هالو', pos: 'adjektiv', theme: 'siffror', level: 'B', exampleSv: 'En halv liter räcker.', exampleFa: 'نیم لیتر کافی است.' },

  /* ------------------------------------------------------ Familj II ------ */
  { id: 'fam-16', sv: 'föräldrar', fa: 'والدین', fahint: 'فؤر‌اَلدرار', pos: 'substantiv', theme: 'familj', level: 'B', exampleSv: 'Mina föräldrar bor i Iran.', exampleFa: 'والدینم در ایران‌اند.' },
  { id: 'fam-17', sv: 'släkt', fa: 'فامیل', fahint: 'اسلَکت', pos: 'substantiv', theme: 'familj', level: 'C', exampleSv: 'Hela släkten kommer.', exampleFa: 'همهٔ فامیل می‌آیند.' },
  { id: 'fam-18', sv: 'kusin', fa: 'پسرعمو، دخترعمو', fahint: 'کوسین', pos: 'substantiv', theme: 'familj', level: 'B', exampleSv: 'Min kusin bor i Göteborg.', exampleFa: 'پسرعمویم در یوتبوری است.' },
  { id: 'fam-19', sv: 'moster', fa: 'خاله', fahint: 'مُستر', pos: 'substantiv', theme: 'familj', level: 'B', exampleSv: 'Moster hälsar på i helgen.', exampleFa: 'خاله آخر هفته به دیدنمان می‌آید.' },
  { id: 'fam-20', sv: 'farbror', fa: 'عمو', fahint: 'فار‌برور', pos: 'substantiv', theme: 'familj', level: 'B', exampleSv: 'Min farbror är läkare.', exampleFa: 'عمویم پزشک است.' },
  { id: 'fam-21', sv: 'gift', fa: 'متأهل', fahint: 'ییفت', pos: 'adjektiv', theme: 'familj', level: 'B', exampleSv: 'Vi är gifta sedan tio år.', exampleFa: 'ده سال است ازدواج کرده‌ایم.' },
  { id: 'fam-22', sv: 'skild', fa: 'طلاق‌گرفته', fahint: 'شیلد', pos: 'adjektiv', theme: 'familj', level: 'C', exampleSv: 'Hon är skild.', exampleFa: 'او طلاق گرفته است.' },
  { id: 'fam-23', sv: 'sambo', fa: 'هم‌خانه (شریک زندگی)', fahint: 'سام‌بو', pos: 'substantiv', theme: 'familj', level: 'C', exampleSv: 'Han bor med sin sambo.', exampleFa: 'با شریک زندگی‌اش زندگی می‌کند.' },
  { id: 'fam-24', sv: 'ensamstående', fa: 'تنها (سرپرست)', fahint: 'اِنسام‌ستُاِنده', pos: 'adjektiv', theme: 'familj', level: 'D', exampleSv: 'Hon är ensamstående mamma.', exampleFa: 'او مادری تنهاست.' },
  { id: 'fam-25', sv: 'barnbarn', fa: 'نوه', fahint: 'بارن‌بارن', pos: 'substantiv', theme: 'familj', level: 'C', exampleSv: 'De har fyra barnbarn.', exampleFa: 'چهار نوه دارند.' },

  /* -------------------------------------------------------- Kläder II ---- */
  { id: 'kla-19', sv: 'stövlar', fa: 'چکمه', fahint: 'ستؤولار', pos: 'substantiv', theme: 'klader', level: 'B', exampleSv: 'Ta på dig stövlarna, det regnar.', exampleFa: 'چکمه‌هایت را بپوش، باران می‌آید.' },
  { id: 'kla-20', sv: 'ficka', fa: 'جیب', fahint: 'فیکا', pos: 'substantiv', theme: 'klader', level: 'B', exampleSv: 'Nyckeln ligger i fickan.', exampleFa: 'کلید در جیب است.' },
  { id: 'kla-21', sv: 'knapp', fa: 'دکمه', fahint: 'کناپ', pos: 'substantiv', theme: 'klader', level: 'C', exampleSv: 'En knapp har lossnat.', exampleFa: 'یک دکمه کنده شده.' },
  { id: 'kla-22', sv: 'randig', fa: 'راه‌راه', fahint: 'راندی', pos: 'adjektiv', theme: 'klader', level: 'C', exampleSv: 'Hon har en randig tröja.', exampleFa: 'بلوز راه‌راه پوشیده.' },
  { id: 'kla-23', sv: 'passa', fa: 'اندازه بودن', fahint: 'پاسا', pos: 'verb', theme: 'klader', level: 'B', exampleSv: 'Byxorna passar bra.', exampleFa: 'شلوار خوب اندازه است.' },
  { id: 'kla-24', sv: 'byta', fa: 'عوض کردن', fahint: 'بؤتا', pos: 'verb', theme: 'klader', level: 'B', exampleSv: 'Kan jag byta storlek?', exampleFa: 'می‌توانم سایز را عوض کنم؟' },

  /* --------------------------------------------------------- Hem II ------ */
  { id: 'hem-26', sv: 'vardagsrum', fa: 'اتاق نشیمن', fahint: 'واداگس‌روم', pos: 'substantiv', theme: 'hem', level: 'B', exampleSv: 'Vi sitter i vardagsrummet.', exampleFa: 'در اتاق نشیمن نشسته‌ایم.' },
  { id: 'hem-27', sv: 'hall', fa: 'راهرو ورودی', fahint: 'هال', pos: 'substantiv', theme: 'hem', level: 'B', exampleSv: 'Skorna står i hallen.', exampleFa: 'کفش‌ها در راهرو است.' },
  { id: 'hem-28', sv: 'källare', fa: 'زیرزمین', fahint: 'شَلارِه', pos: 'substantiv', theme: 'hem', level: 'B', exampleSv: 'Förrådet är i källaren.', exampleFa: 'انباری در زیرزمین است.' },
  { id: 'hem-29', sv: 'förråd', fa: 'انباری', fahint: 'فؤرُد', pos: 'substantiv', theme: 'hem', level: 'C', exampleSv: 'Vi har ett litet förråd.', exampleFa: 'یک انباری کوچک داریم.' },
  { id: 'hem-30', sv: 'gård', fa: 'حیاط', fahint: 'گُرد', pos: 'substantiv', theme: 'hem', level: 'B', exampleSv: 'Barnen leker på gården.', exampleFa: 'بچه‌ها در حیاط بازی می‌کنند.' },
  { id: 'hem-32', sv: 'möbler', fa: 'مبلمان', fahint: 'مؤبلر', pos: 'substantiv', theme: 'hem', level: 'C', exampleSv: 'Vi köpte nya möbler.', exampleFa: 'مبلمان جدید خریدیم.' },
  { id: 'hem-33', sv: 'gardin', fa: 'پرده', fahint: 'گاردین', pos: 'substantiv', theme: 'hem', level: 'C', exampleSv: 'Dra för gardinerna.', exampleFa: 'پرده‌ها را بکش.' },
  { id: 'hem-34', sv: 'matta', fa: 'فرش', fahint: 'ماتا', pos: 'substantiv', theme: 'hem', level: 'B', exampleSv: 'Mattan är från Iran.', exampleFa: 'فرش از ایران است.' },
  { id: 'hem-35', sv: 'kudde', fa: 'بالش', fahint: 'کوده', pos: 'substantiv', theme: 'hem', level: 'B', exampleSv: 'Kudden är mjuk.', exampleFa: 'بالش نرم است.' },

  /* ------------------------------------------------------- Väder II ------ */
  { id: 'vad-16', sv: 'halka', fa: 'لغزندگی یخ', fahint: 'هالکا', pos: 'substantiv', theme: 'vader', level: 'C', exampleSv: 'Var försiktig, det är halka.', exampleFa: 'مواظب باش، زمین لغزنده است.' },
  { id: 'vad-17', sv: 'åska', fa: 'رعدوبرق', fahint: 'اُسکا', pos: 'substantiv', theme: 'vader', level: 'C', exampleSv: 'Det åskar i kväll.', exampleFa: 'امشب رعدوبرق است.' },
  { id: 'vad-18', sv: 'solig', fa: 'آفتابی', fahint: 'سولی', pos: 'adjektiv', theme: 'vader', level: 'B', exampleSv: 'I dag är det soligt.', exampleFa: 'امروز آفتابی است.' },
  { id: 'vad-19', sv: 'regnig', fa: 'بارانی', fahint: 'رِنگنی', pos: 'adjektiv', theme: 'vader', level: 'B', exampleSv: 'Hösten är regnig.', exampleFa: 'پاییز بارانی است.' },
  { id: 'vad-20', sv: 'mörk', fa: 'تاریک', fahint: 'مؤرک', pos: 'adjektiv', theme: 'vader', level: 'B', exampleSv: 'Det blir mörkt tidigt.', exampleFa: 'زود تاریک می‌شود.' },
  { id: 'vad-21', sv: 'ljus', fa: 'روشن', fahint: 'یوس', pos: 'adjektiv', theme: 'vader', level: 'B', exampleSv: 'På sommaren är det ljust länge.', exampleFa: 'تابستان تا دیر وقت روشن است.' },

  /* ------------------------------------------------------ Känslor II ----- */
  { id: 'kan-16', sv: 'besviken', fa: 'ناامید', fahint: 'بِ‌سویکن', pos: 'adjektiv', theme: 'kanslor', level: 'C', exampleSv: 'Jag blev besviken.', exampleFa: 'ناامید شدم.' },
  { id: 'kan-17', sv: 'tacksam', fa: 'سپاسگزار', fahint: 'تاک‌سام', pos: 'adjektiv', theme: 'kanslor', level: 'C', exampleSv: 'Jag är väldigt tacksam.', exampleFa: 'خیلی سپاسگزارم.' },
  { id: 'kan-18', sv: 'irriterad', fa: 'کلافه', fahint: 'ایری‌تِراد', pos: 'adjektiv', theme: 'kanslor', level: 'D', exampleSv: 'Han blev irriterad.', exampleFa: 'کلافه شد.' },
  { id: 'kan-19', sv: 'hoppfull', fa: 'امیدوار', fahint: 'هُپ‌فول', pos: 'adjektiv', theme: 'kanslor', level: 'D', exampleSv: 'Jag är hoppfull inför provet.', exampleFa: 'برای آزمون امیدوارم.' },
  { id: 'kan-20', sv: 'sakna', fa: 'دلتنگ بودن', fahint: 'ساکنا', pos: 'verb', theme: 'kanslor', level: 'B', exampleSv: 'Jag saknar min familj.', exampleFa: 'دلم برای خانواده‌ام تنگ شده.' },
  { id: 'kan-21', sv: 'skratta', fa: 'خندیدن', fahint: 'اسکراتا', pos: 'verb', theme: 'kanslor', level: 'B', exampleSv: 'Vi skrattade mycket.', exampleFa: 'خیلی خندیدیم.' },
  { id: 'kan-22', sv: 'gråta', fa: 'گریه کردن', fahint: 'گرُتا', pos: 'verb', theme: 'kanslor', level: 'B', exampleSv: 'Barnet gråter.', exampleFa: 'بچه گریه می‌کند.' },

  /* --------------------------------------------------- Adjektiv III ------ */
  { id: 'adj-46', sv: 'tung', fa: 'سنگین', fahint: 'تونگ', pos: 'adjektiv', theme: 'adjektiv', level: 'B', exampleSv: 'Väskan är för tung.', exampleFa: 'کیف خیلی سنگین است.' },
  { id: 'adj-47', sv: 'lätt', fa: 'سبک', fahint: 'لَت', pos: 'adjektiv', theme: 'adjektiv', level: 'B', exampleSv: 'Jackan är lätt.', exampleFa: 'کاپشن سبک است.' },
  { id: 'adj-48', sv: 'bred', fa: 'پهن', fahint: 'برِد', pos: 'adjektiv', theme: 'adjektiv', level: 'C', exampleSv: 'Gatan är bred.', exampleFa: 'خیابان پهن است.' },
  { id: 'adj-49', sv: 'smal', fa: 'باریک، لاغر', fahint: 'اسمال', pos: 'adjektiv', theme: 'adjektiv', level: 'C', exampleSv: 'Det är en smal väg.', exampleFa: 'راه باریکی است.' },
  { id: 'adj-50', sv: 'djup', fa: 'عمیق', fahint: 'یوپ', pos: 'adjektiv', theme: 'adjektiv', level: 'C', exampleSv: 'Sjön är djup.', exampleFa: 'دریاچه عمیق است.' },
  { id: 'adj-51', sv: 'tjock', fa: 'کلفت، چاق', fahint: 'شُک', pos: 'adjektiv', theme: 'adjektiv', level: 'B', exampleSv: 'Ta en tjock jacka.', exampleFa: 'یک کاپشن کلفت بردار.' },
  { id: 'adj-52', sv: 'stark', fa: 'قوی', fahint: 'استارک', pos: 'adjektiv', theme: 'adjektiv', level: 'B', exampleSv: 'Kaffet är starkt.', exampleFa: 'قهوه قوی است.' },
  { id: 'adj-53', sv: 'svag', fa: 'ضعیف', fahint: 'سواگ', pos: 'adjektiv', theme: 'adjektiv', level: 'C', exampleSv: 'Jag känner mig svag.', exampleFa: 'احساس ضعف می‌کنم.' },
  { id: 'adj-54', sv: 'rätt', fa: 'درست', fahint: 'رَت', pos: 'adjektiv', theme: 'adjektiv', level: 'B', exampleSv: 'Det är rätt svar.', exampleFa: 'پاسخ درست است.' },
  { id: 'adj-55', sv: 'fel', fa: 'نادرست', fahint: 'فِل', pos: 'adjektiv', theme: 'adjektiv', level: 'B', exampleSv: 'Jag tog fel buss.', exampleFa: 'اتوبوس اشتباه سوار شدم.' },
  { id: 'adj-56', sv: 'klar', fa: 'آماده، روشن', fahint: 'کلار', pos: 'adjektiv', theme: 'adjektiv', level: 'B', exampleSv: 'Maten är klar!', exampleFa: 'غذا آماده است!' },
  { id: 'adj-57', sv: 'tyst', fa: 'ساکت', fahint: 'تؤست', pos: 'adjektiv', theme: 'adjektiv', level: 'B', exampleSv: 'Var tyst, tack.', exampleFa: 'لطفاً ساکت باش.' },
  { id: 'adj-58', sv: 'högt', fa: 'بلند (صدا)', fahint: 'هؤگت', pos: 'adverb', theme: 'adjektiv', level: 'B', exampleSv: 'Prata inte så högt.', exampleFa: 'این‌قدر بلند حرف نزن.' },
  { id: 'adj-59', sv: 'trång', fa: 'تنگ', fahint: 'ترُنگ', pos: 'adjektiv', theme: 'adjektiv', level: 'C', exampleSv: 'Skorna är för trånga.', exampleFa: 'کفش‌ها تنگ‌اند.' },
  { id: 'adj-60', sv: 'nödvändig', fa: 'ضروری', fahint: 'نؤد‌وَندی', pos: 'adjektiv', theme: 'adjektiv', level: 'D', exampleSv: 'Det är inte nödvändigt.', exampleFa: 'ضروری نیست.' },
];
