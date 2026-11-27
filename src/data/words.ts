import type { ThemeInfo, Word, WordTheme } from './types';
import { ARBETE_WORDS } from './vocab/arbete';
import { HALSA_WORDS } from './vocab/halsa';
import { MER_WORDS } from './vocab/mer';
import { SAMHALLE_WORDS } from './vocab/samhalle';
import { SPRAK_WORDS } from './vocab/sprak';
import { VARDAG_WORDS } from './vocab/vardag';

/**
 * The starter vocabulary: 260 high-frequency words across twelve themes.
 *
 * TO ADD A WORD: append to the right theme array below. Ids must be unique and
 * stable (`<theme>-<number>`) - the SRS scheduler stores progress under them.
 * Every word needs all eight fields; `exampleSv` should be a short, natural
 * sentence a beginner could actually say.
 *
 * `fahint` follows the Persian transliteration scheme documented in types.ts.
 */

/* -------------------------------------------------------------------------- */
/* Mat - food                                                                  */
/* -------------------------------------------------------------------------- */
const mat: Word[] = [
  { id: 'mat-01', sv: 'bröd', fa: 'نان', fahint: 'برؤد', pos: 'substantiv', theme: 'mat', exampleSv: 'Jag köper bröd varje dag.', exampleFa: 'هر روز نان می‌خرم.' },
  { id: 'mat-02', sv: 'mjölk', fa: 'شیر', fahint: 'میؤلک', pos: 'substantiv', theme: 'mat', exampleSv: 'Mjölken står i kylskåpet.', exampleFa: 'شیر در یخچال است.' },
  { id: 'mat-03', sv: 'ost', fa: 'پنیر', fahint: 'اوست', pos: 'substantiv', theme: 'mat', exampleSv: 'Vill du ha ost på smörgåsen?', exampleFa: 'روی نانت پنیر می‌خواهی؟' },
  { id: 'mat-04', sv: 'smör', fa: 'کره', fahint: 'اسمؤر', pos: 'substantiv', theme: 'mat', exampleSv: 'Det finns smör i kylen.', exampleFa: 'در یخچال کره هست.' },
  { id: 'mat-05', sv: 'ägg', fa: 'تخم‌مرغ', fahint: 'اِگ', pos: 'substantiv', theme: 'mat', exampleSv: 'Jag äter ett ägg till frukost.', exampleFa: 'برای صبحانه یک تخم‌مرغ می‌خورم.' },
  { id: 'mat-06', sv: 'kött', fa: 'گوشت', fahint: 'شؤت', pos: 'substantiv', theme: 'mat', exampleSv: 'Vi äter inte kött på fredagar.', exampleFa: 'جمعه‌ها گوشت نمی‌خوریم.' },
  { id: 'mat-07', sv: 'kyckling', fa: 'مرغ', fahint: 'شؤکلینگ', pos: 'substantiv', theme: 'mat', exampleSv: 'Kycklingen är i ugnen.', exampleFa: 'مرغ در فر است.' },
  { id: 'mat-08', sv: 'fisk', fa: 'ماهی', fahint: 'فیسک', pos: 'substantiv', theme: 'mat', exampleSv: 'Fisken smakar gott.', exampleFa: 'ماهی خوشمزه است.' },
  { id: 'mat-09', sv: 'ris', fa: 'برنج', fahint: 'ریس', pos: 'substantiv', theme: 'mat', exampleSv: 'Jag lagar ris till middag.', exampleFa: 'برای شام برنج درست می‌کنم.' },
  { id: 'mat-10', sv: 'potatis', fa: 'سیب‌زمینی', fahint: 'پوتاتیس', pos: 'substantiv', theme: 'mat', exampleSv: 'Potatisen är billig nu.', exampleFa: 'الان سیب‌زمینی ارزان است.' },
  { id: 'mat-11', sv: 'äpple', fa: 'سیب', fahint: 'اَپله', pos: 'substantiv', theme: 'mat', exampleSv: 'Ett äpple om dagen är bra.', exampleFa: 'روزی یک سیب خوب است.' },
  { id: 'mat-12', sv: 'banan', fa: 'موز', fahint: 'بانان', pos: 'substantiv', theme: 'mat', exampleSv: 'Barnen älskar banan.', exampleFa: 'بچه‌ها موز خیلی دوست دارند.' },
  { id: 'mat-13', sv: 'tomat', fa: 'گوجه‌فرنگی', fahint: 'تومات', pos: 'substantiv', theme: 'mat', exampleSv: 'Jag vill ha två tomater.', exampleFa: 'دو تا گوجه می‌خواهم.' },
  { id: 'mat-14', sv: 'lök', fa: 'پیاز', fahint: 'لؤک', pos: 'substantiv', theme: 'mat', exampleSv: 'Lök gör maten godare.', exampleFa: 'پیاز غذا را خوشمزه‌تر می‌کند.' },
  { id: 'mat-15', sv: 'sallad', fa: 'سالاد', fahint: 'سالاد', pos: 'substantiv', theme: 'mat', exampleSv: 'Vi äter sallad till maten.', exampleFa: 'با غذا سالاد می‌خوریم.' },
  { id: 'mat-16', sv: 'socker', fa: 'شکر', fahint: 'سُکر', pos: 'substantiv', theme: 'mat', exampleSv: 'Vill du ha socker i teet?', exampleFa: 'در چایت شکر می‌خواهی؟' },
  { id: 'mat-17', sv: 'salt', fa: 'نمک', fahint: 'سالت', pos: 'substantiv', theme: 'mat', exampleSv: 'Kan du skicka saltet?', exampleFa: 'می‌شود نمک را بدهی؟' },
  { id: 'mat-18', sv: 'vatten', fa: 'آب', fahint: 'واتن', pos: 'substantiv', theme: 'mat', exampleSv: 'Jag dricker mycket vatten.', exampleFa: 'زیاد آب می‌نوشم.' },
  { id: 'mat-19', sv: 'kaffe', fa: 'قهوه', fahint: 'کافه', pos: 'substantiv', theme: 'mat', exampleSv: 'En kopp kaffe, tack.', exampleFa: 'یک فنجان قهوه، لطفاً.' },
  { id: 'mat-20', sv: 'te', fa: 'چای', fahint: 'تی', pos: 'substantiv', theme: 'mat', exampleSv: 'Jag dricker te på kvällen.', exampleFa: 'عصرها چای می‌نوشم.' },
  { id: 'mat-21', sv: 'juice', fa: 'آبمیوه', fahint: 'یوس', pos: 'substantiv', theme: 'mat', exampleSv: 'Juicen är kall och god.', exampleFa: 'آبمیوه سرد و خوشمزه است.' },
  { id: 'mat-22', sv: 'soppa', fa: 'سوپ', fahint: 'سُپا', pos: 'substantiv', theme: 'mat', exampleSv: 'Soppan är varm.', exampleFa: 'سوپ گرم است.' },
  { id: 'mat-23', sv: 'frukost', fa: 'صبحانه', fahint: 'فروکُست', pos: 'substantiv', theme: 'mat', exampleSv: 'Frukost klockan åtta.', exampleFa: 'صبحانه ساعت هشت.' },
  { id: 'mat-24', sv: 'lunch', fa: 'ناهار', fahint: 'لونش', pos: 'substantiv', theme: 'mat', exampleSv: 'Vi äter lunch tillsammans.', exampleFa: 'با هم ناهار می‌خوریم.' },
  { id: 'mat-25', sv: 'middag', fa: 'شام', fahint: 'میداگ', pos: 'substantiv', theme: 'mat', exampleSv: 'Middagen är klar!', exampleFa: 'شام حاضر است!' },
  { id: 'mat-26', sv: 'mat', fa: 'غذا', fahint: 'مات', pos: 'substantiv', theme: 'mat', exampleSv: 'Maten smakar jättegott.', exampleFa: 'غذا خیلی خوشمزه است.' },
  { id: 'mat-27', sv: 'gurka', fa: 'خیار', fahint: 'گورکا', pos: 'substantiv', theme: 'mat', exampleSv: 'Jag skär en gurka.', exampleFa: 'یک خیار خرد می‌کنم.' },
  { id: 'mat-28', sv: 'morot', fa: 'هویج', fahint: 'مورُت', pos: 'substantiv', theme: 'mat', exampleSv: 'Morötter är nyttiga.', exampleFa: 'هویج مفید است.' },
  { id: 'mat-29', sv: 'olja', fa: 'روغن', fahint: 'اولیا', pos: 'substantiv', theme: 'mat', exampleSv: 'Lite olja i pannan.', exampleFa: 'کمی روغن در ماهیتابه.' },
  { id: 'mat-30', sv: 'mjöl', fa: 'آرد', fahint: 'میؤل', pos: 'substantiv', theme: 'mat', exampleSv: 'Vi behöver mer mjöl.', exampleFa: 'آرد بیشتری لازم داریم.' },
];

/* -------------------------------------------------------------------------- */
/* Kropp - body                                                                */
/* -------------------------------------------------------------------------- */
const kropp: Word[] = [
  { id: 'kro-01', sv: 'huvud', fa: 'سر', fahint: 'هوووِد', pos: 'substantiv', theme: 'kropp', exampleSv: 'Jag har ont i huvudet.', exampleFa: 'سرم درد می‌کند.' },
  { id: 'kro-02', sv: 'hår', fa: 'مو', fahint: 'هُر', pos: 'substantiv', theme: 'kropp', exampleSv: 'Hon har långt hår.', exampleFa: 'او موهای بلندی دارد.' },
  { id: 'kro-03', sv: 'öga', fa: 'چشم', fahint: 'ؤگا', pos: 'substantiv', theme: 'kropp', exampleSv: 'Mitt öga gör ont.', exampleFa: 'چشمم درد می‌کند.' },
  { id: 'kro-04', sv: 'öra', fa: 'گوش', fahint: 'ؤرا', pos: 'substantiv', theme: 'kropp', exampleSv: 'Jag hör dåligt på ett öra.', exampleFa: 'با یک گوش خوب نمی‌شنوم.' },
  { id: 'kro-05', sv: 'näsa', fa: 'بینی', fahint: 'نَسا', pos: 'substantiv', theme: 'kropp', exampleSv: 'Min näsa är täppt.', exampleFa: 'بینی‌ام گرفته است.' },
  { id: 'kro-06', sv: 'mun', fa: 'دهان', fahint: 'مون', pos: 'substantiv', theme: 'kropp', exampleSv: 'Öppna munnen, tack.', exampleFa: 'لطفاً دهانت را باز کن.' },
  { id: 'kro-07', sv: 'tand', fa: 'دندان', fahint: 'تاند', pos: 'substantiv', theme: 'kropp', exampleSv: 'Jag har ont i en tand.', exampleFa: 'یکی از دندان‌هایم درد می‌کند.' },
  { id: 'kro-08', sv: 'hals', fa: 'گلو', fahint: 'هالس', pos: 'substantiv', theme: 'kropp', exampleSv: 'Jag har ont i halsen.', exampleFa: 'گلویم درد می‌کند.' },
  { id: 'kro-09', sv: 'axel', fa: 'شانه', fahint: 'آکسل', pos: 'substantiv', theme: 'kropp', exampleSv: 'Axeln värker.', exampleFa: 'شانه‌ام درد می‌کند.' },
  { id: 'kro-10', sv: 'arm', fa: 'بازو', fahint: 'آرم', pos: 'substantiv', theme: 'kropp', exampleSv: 'Han bröt armen.', exampleFa: 'دستش شکست.' },
  { id: 'kro-11', sv: 'hand', fa: 'دست', fahint: 'هاند', pos: 'substantiv', theme: 'kropp', exampleSv: 'Tvätta händerna, tack.', exampleFa: 'لطفاً دست‌هایت را بشور.' },
  { id: 'kro-12', sv: 'finger', fa: 'انگشت', fahint: 'فینگر', pos: 'substantiv', theme: 'kropp', exampleSv: 'Jag skar mig i fingret.', exampleFa: 'انگشتم را بریدم.' },
  { id: 'kro-13', sv: 'rygg', fa: 'کمر، پشت', fahint: 'رؤگ', pos: 'substantiv', theme: 'kropp', exampleSv: 'Min rygg gör ont.', exampleFa: 'کمرم درد می‌کند.' },
  { id: 'kro-14', sv: 'mage', fa: 'شکم', fahint: 'ماگه', pos: 'substantiv', theme: 'kropp', exampleSv: 'Jag har ont i magen.', exampleFa: 'دلم درد می‌کند.' },
  { id: 'kro-15', sv: 'ben', fa: 'پا', fahint: 'بین', pos: 'substantiv', theme: 'kropp', exampleSv: 'Benen är trötta i dag.', exampleFa: 'امروز پاهایم خسته است.' },
  { id: 'kro-16', sv: 'fot', fa: 'کف پا', fahint: 'فوت', pos: 'substantiv', theme: 'kropp', exampleSv: 'Foten är svullen.', exampleFa: 'پایم ورم کرده است.' },
  { id: 'kro-17', sv: 'knä', fa: 'زانو', fahint: 'کنَ', pos: 'substantiv', theme: 'kropp', exampleSv: 'Jag har ont i knät.', exampleFa: 'زانویم درد می‌کند.' },
  { id: 'kro-18', sv: 'hjärta', fa: 'قلب', fahint: 'یَرتا', pos: 'substantiv', theme: 'kropp', exampleSv: 'Hjärtat slår fort.', exampleFa: 'قلبم تند می‌زند.' },
  { id: 'kro-19', sv: 'hud', fa: 'پوست', fahint: 'هود', pos: 'substantiv', theme: 'kropp', exampleSv: 'Huden är torr på vintern.', exampleFa: 'زمستان پوست خشک می‌شود.' },
  { id: 'kro-20', sv: 'blod', fa: 'خون', fahint: 'بلود', pos: 'substantiv', theme: 'kropp', exampleSv: 'De tog ett blodprov.', exampleFa: 'از من آزمایش خون گرفتند.' },
];

/* -------------------------------------------------------------------------- */
/* Hem - home                                                                  */
/* -------------------------------------------------------------------------- */
const hem: Word[] = [
  { id: 'hem-01', sv: 'hus', fa: 'خانه', fahint: 'هوس', pos: 'substantiv', theme: 'hem', exampleSv: 'Vi bor i ett litet hus.', exampleFa: 'در یک خانهٔ کوچک زندگی می‌کنیم.' },
  { id: 'hem-02', sv: 'lägenhet', fa: 'آپارتمان', fahint: 'لَگن‌هیت', pos: 'substantiv', theme: 'hem', exampleSv: 'Lägenheten har tre rum.', exampleFa: 'آپارتمان سه اتاق دارد.' },
  { id: 'hem-03', sv: 'rum', fa: 'اتاق', fahint: 'روم', pos: 'substantiv', theme: 'hem', exampleSv: 'Rummet är ljust.', exampleFa: 'اتاق روشن است.' },
  { id: 'hem-04', sv: 'kök', fa: 'آشپزخانه', fahint: 'شؤک', pos: 'substantiv', theme: 'hem', exampleSv: 'Hon är i köket.', exampleFa: 'او در آشپزخانه است.' },
  { id: 'hem-05', sv: 'badrum', fa: 'حمام، دستشویی', fahint: 'باد‌روم', pos: 'substantiv', theme: 'hem', exampleSv: 'Var är badrummet?', exampleFa: 'دستشویی کجاست؟' },
  { id: 'hem-06', sv: 'sovrum', fa: 'اتاق خواب', fahint: 'سُو‌روم', pos: 'substantiv', theme: 'hem', exampleSv: 'Sovrummet är litet.', exampleFa: 'اتاق خواب کوچک است.' },
  { id: 'hem-07', sv: 'dörr', fa: 'در', fahint: 'دؤر', pos: 'substantiv', theme: 'hem', exampleSv: 'Stäng dörren, tack.', exampleFa: 'لطفاً در را ببند.' },
  { id: 'hem-08', sv: 'fönster', fa: 'پنجره', fahint: 'فؤنستر', pos: 'substantiv', theme: 'hem', exampleSv: 'Öppna fönstret!', exampleFa: 'پنجره را باز کن!' },
  { id: 'hem-09', sv: 'bord', fa: 'میز', fahint: 'بورد', pos: 'substantiv', theme: 'hem', exampleSv: 'Maten står på bordet.', exampleFa: 'غذا روی میز است.' },
  { id: 'hem-10', sv: 'stol', fa: 'صندلی', fahint: 'ستول', pos: 'substantiv', theme: 'hem', exampleSv: 'Ta en stol och sätt dig.', exampleFa: 'یک صندلی بردار و بنشین.' },
  { id: 'hem-11', sv: 'säng', fa: 'تخت', fahint: 'سَنگ', pos: 'substantiv', theme: 'hem', exampleSv: 'Sängen är mjuk.', exampleFa: 'تخت نرم است.' },
  { id: 'hem-12', sv: 'soffa', fa: 'مبل', fahint: 'سُفا', pos: 'substantiv', theme: 'hem', exampleSv: 'Vi sitter i soffan.', exampleFa: 'روی مبل نشسته‌ایم.' },
  { id: 'hem-13', sv: 'lampa', fa: 'چراغ', fahint: 'لامپا', pos: 'substantiv', theme: 'hem', exampleSv: 'Tänd lampan, tack.', exampleFa: 'لطفاً چراغ را روشن کن.' },
  { id: 'hem-14', sv: 'nyckel', fa: 'کلید', fahint: 'نؤکل', pos: 'substantiv', theme: 'hem', exampleSv: 'Var är mina nycklar?', exampleFa: 'کلیدهایم کجاست؟' },
  { id: 'hem-15', sv: 'golv', fa: 'کف', fahint: 'گُلو', pos: 'substantiv', theme: 'hem', exampleSv: 'Golvet är rent.', exampleFa: 'کف تمیز است.' },
  { id: 'hem-16', sv: 'vägg', fa: 'دیوار', fahint: 'وَگ', pos: 'substantiv', theme: 'hem', exampleSv: 'Tavlan hänger på väggen.', exampleFa: 'تابلو روی دیوار است.' },
  { id: 'hem-17', sv: 'tak', fa: 'سقف', fahint: 'تاک', pos: 'substantiv', theme: 'hem', exampleSv: 'Taket är högt.', exampleFa: 'سقف بلند است.' },
  { id: 'hem-18', sv: 'trappa', fa: 'پله', fahint: 'تراپا', pos: 'substantiv', theme: 'hem', exampleSv: 'Vi tar trappan.', exampleFa: 'از پله‌ها می‌رویم.' },
  { id: 'hem-19', sv: 'hiss', fa: 'آسانسور', fahint: 'هیس', pos: 'substantiv', theme: 'hem', exampleSv: 'Hissen är trasig.', exampleFa: 'آسانسور خراب است.' },
  { id: 'hem-20', sv: 'kylskåp', fa: 'یخچال', fahint: 'شؤل‌اسکُپ', pos: 'substantiv', theme: 'hem', exampleSv: 'Mjölken står i kylskåpet.', exampleFa: 'شیر در یخچال است.' },
  { id: 'hem-21', sv: 'spis', fa: 'اجاق', fahint: 'اسپیس', pos: 'substantiv', theme: 'hem', exampleSv: 'Glöm inte att stänga av spisen.', exampleFa: 'یادت نرود اجاق را خاموش کنی.' },
  { id: 'hem-22', sv: 'tvättmaskin', fa: 'ماشین لباسشویی', fahint: 'توَت‌ماشین', pos: 'substantiv', theme: 'hem', exampleSv: 'Tvättmaskinen är i källaren.', exampleFa: 'ماشین لباسشویی در زیرزمین است.' },
  { id: 'hem-23', sv: 'balkong', fa: 'بالکن', fahint: 'بالکُنگ', pos: 'substantiv', theme: 'hem', exampleSv: 'Vi sitter på balkongen.', exampleFa: 'روی بالکن نشسته‌ایم.' },
  { id: 'hem-24', sv: 'trädgård', fa: 'باغچه', fahint: 'ترَ‌گُرد', pos: 'substantiv', theme: 'hem', exampleSv: 'Trädgården är fin på sommaren.', exampleFa: 'تابستان باغچه قشنگ است.' },
  { id: 'hem-25', sv: 'städa', fa: 'تمیز کردن', fahint: 'ستَدا', pos: 'verb', theme: 'hem', exampleSv: 'Jag städar på lördagar.', exampleFa: 'شنبه‌ها تمیزکاری می‌کنم.' },
];

/* -------------------------------------------------------------------------- */
/* Familj - family                                                             */
/* -------------------------------------------------------------------------- */
const familj: Word[] = [
  { id: 'fam-01', sv: 'familj', fa: 'خانواده', fahint: 'فامیلی', pos: 'substantiv', theme: 'familj', exampleSv: 'Min familj bor i Sverige.', exampleFa: 'خانواده‌ام در سوئد زندگی می‌کند.' },
  { id: 'fam-02', sv: 'man', fa: 'مرد، شوهر', fahint: 'مان', pos: 'substantiv', theme: 'familj', exampleSv: 'Min man är på jobbet.', exampleFa: 'شوهرم سر کار است.' },
  { id: 'fam-03', sv: 'kvinna', fa: 'زن', fahint: 'کوینا', pos: 'substantiv', theme: 'familj', exampleSv: 'Kvinnan i affären var snäll.', exampleFa: 'زنِ توی مغازه مهربان بود.' },
  { id: 'fam-04', sv: 'barn', fa: 'بچه', fahint: 'بارن', pos: 'substantiv', theme: 'familj', exampleSv: 'Vi har två barn.', exampleFa: 'دو بچه داریم.' },
  { id: 'fam-05', sv: 'son', fa: 'پسر (فرزند)', fahint: 'سُن', pos: 'substantiv', theme: 'familj', exampleSv: 'Min son går i skolan.', exampleFa: 'پسرم مدرسه می‌رود.' },
  { id: 'fam-06', sv: 'dotter', fa: 'دختر (فرزند)', fahint: 'دُتر', pos: 'substantiv', theme: 'familj', exampleSv: 'Min dotter är fem år.', exampleFa: 'دخترم پنج ساله است.' },
  { id: 'fam-07', sv: 'mamma', fa: 'مادر', fahint: 'ماما', pos: 'substantiv', theme: 'familj', exampleSv: 'Jag ringer mamma varje dag.', exampleFa: 'هر روز به مادرم زنگ می‌زنم.' },
  { id: 'fam-08', sv: 'pappa', fa: 'پدر', fahint: 'پاپا', pos: 'substantiv', theme: 'familj', exampleSv: 'Pappa lagar mat i dag.', exampleFa: 'امروز پدر غذا می‌پزد.' },
  { id: 'fam-09', sv: 'syster', fa: 'خواهر', fahint: 'سؤستر', pos: 'substantiv', theme: 'familj', exampleSv: 'Min syster bor i Iran.', exampleFa: 'خواهرم در ایران زندگی می‌کند.' },
  { id: 'fam-10', sv: 'bror', fa: 'برادر', fahint: 'برور', pos: 'substantiv', theme: 'familj', exampleSv: 'Jag har en storebror.', exampleFa: 'یک برادر بزرگ‌تر دارم.' },
  { id: 'fam-11', sv: 'mormor', fa: 'مادربزرگِ مادری', fahint: 'مورمور', pos: 'substantiv', theme: 'familj', exampleSv: 'Mormor bakar goda kakor.', exampleFa: 'مادربزرگ شیرینی خوشمزه می‌پزد.' },
  { id: 'fam-12', sv: 'farfar', fa: 'پدربزرگِ پدری', fahint: 'فارفار', pos: 'substantiv', theme: 'familj', exampleSv: 'Farfar är åttio år.', exampleFa: 'پدربزرگ هشتاد ساله است.' },
  { id: 'fam-13', sv: 'make', fa: 'همسر', fahint: 'ماکه', pos: 'substantiv', theme: 'familj', exampleSv: 'Min make hjälper mig.', exampleFa: 'همسرم کمکم می‌کند.' },
  { id: 'fam-14', sv: 'vän', fa: 'دوست', fahint: 'وَن', pos: 'substantiv', theme: 'familj', exampleSv: 'Hon är min bästa vän.', exampleFa: 'او بهترین دوستم است.' },
  { id: 'fam-15', sv: 'granne', fa: 'همسایه', fahint: 'گرانه', pos: 'substantiv', theme: 'familj', exampleSv: 'Vår granne är trevlig.', exampleFa: 'همسایهٔ ما خوش‌برخورد است.' },
];

/* -------------------------------------------------------------------------- */
/* Tid - time                                                                  */
/* -------------------------------------------------------------------------- */
const tid: Word[] = [
  { id: 'tid-01', sv: 'tid', fa: 'زمان، وقت', fahint: 'تید', pos: 'substantiv', theme: 'tid', exampleSv: 'Har du tid en stund?', exampleFa: 'یک لحظه وقت داری؟' },
  { id: 'tid-02', sv: 'dag', fa: 'روز', fahint: 'داگ', pos: 'substantiv', theme: 'tid', exampleSv: 'Ha en fin dag!', exampleFa: 'روز خوبی داشته باشی!' },
  { id: 'tid-03', sv: 'natt', fa: 'شب', fahint: 'نات', pos: 'substantiv', theme: 'tid', exampleSv: 'God natt!', exampleFa: 'شب بخیر!' },
  { id: 'tid-04', sv: 'vecka', fa: 'هفته', fahint: 'وِکا', pos: 'substantiv', theme: 'tid', exampleSv: 'Vi ses nästa vecka.', exampleFa: 'هفتهٔ بعد می‌بینمت.' },
  { id: 'tid-05', sv: 'månad', fa: 'ماه', fahint: 'مُناد', pos: 'substantiv', theme: 'tid', exampleSv: 'Vi flyttade förra månaden.', exampleFa: 'ماه پیش اسباب‌کشی کردیم.' },
  { id: 'tid-06', sv: 'år', fa: 'سال', fahint: 'اُر', pos: 'substantiv', theme: 'tid', exampleSv: 'Jag har bott här i ett år.', exampleFa: 'یک سال است اینجا زندگی می‌کنم.' },
  { id: 'tid-07', sv: 'timme', fa: 'ساعت (مدت)', fahint: 'تیمه', pos: 'substantiv', theme: 'tid', exampleSv: 'Det tar en timme.', exampleFa: 'یک ساعت طول می‌کشد.' },
  { id: 'tid-08', sv: 'minut', fa: 'دقیقه', fahint: 'مینوت', pos: 'substantiv', theme: 'tid', exampleSv: 'Vänta fem minuter.', exampleFa: 'پنج دقیقه صبر کن.' },
  { id: 'tid-09', sv: 'i dag', fa: 'امروز', fahint: 'ای داگ', pos: 'uttryck', theme: 'tid', exampleSv: 'I dag är det måndag.', exampleFa: 'امروز دوشنبه است.' },
  { id: 'tid-10', sv: 'i morgon', fa: 'فردا', fahint: 'ای مُرُن', pos: 'uttryck', theme: 'tid', exampleSv: 'Vi ses i morgon.', exampleFa: 'فردا می‌بینمت.' },
  { id: 'tid-11', sv: 'i går', fa: 'دیروز', fahint: 'ای گُر', pos: 'uttryck', theme: 'tid', exampleSv: 'I går regnade det.', exampleFa: 'دیروز باران آمد.' },
  { id: 'tid-12', sv: 'nu', fa: 'حالا', fahint: 'نو', pos: 'adverb', theme: 'tid', exampleSv: 'Jag kommer nu.', exampleFa: 'الان می‌آیم.' },
  { id: 'tid-13', sv: 'sent', fa: 'دیر', fahint: 'سینت', pos: 'adverb', theme: 'tid', exampleSv: 'Det är sent, jag går hem.', exampleFa: 'دیر است، می‌روم خانه.' },
  { id: 'tid-14', sv: 'tidig', fa: 'زود، زودهنگام', fahint: 'تیدی', pos: 'adjektiv', theme: 'tid', exampleSv: 'Jag är alltid tidig.', exampleFa: 'همیشه زود می‌رسم.' },
  { id: 'tid-15', sv: 'morgon', fa: 'صبح', fahint: 'مُرُن', pos: 'substantiv', theme: 'tid', exampleSv: 'På morgonen dricker jag te.', exampleFa: 'صبح‌ها چای می‌نوشم.' },
  { id: 'tid-16', sv: 'kväll', fa: 'عصر، شب', fahint: 'کوِل', pos: 'substantiv', theme: 'tid', exampleSv: 'I kväll lagar jag mat.', exampleFa: 'امشب غذا می‌پزم.' },
  { id: 'tid-17', sv: 'måndag', fa: 'دوشنبه', fahint: 'مُنداگ', pos: 'substantiv', theme: 'tid', exampleSv: 'På måndag börjar kursen.', exampleFa: 'دوشنبه کلاس شروع می‌شود.' },
  { id: 'tid-18', sv: 'fredag', fa: 'جمعه', fahint: 'فرِداگ', pos: 'substantiv', theme: 'tid', exampleSv: 'Fredag är min favoritdag.', exampleFa: 'جمعه روز محبوب من است.' },
  { id: 'tid-19', sv: 'lördag', fa: 'شنبه', fahint: 'لؤرداگ', pos: 'substantiv', theme: 'tid', exampleSv: 'På lördag handlar vi.', exampleFa: 'شنبه خرید می‌کنیم.' },
  { id: 'tid-20', sv: 'söndag', fa: 'یکشنبه', fahint: 'سؤنداگ', pos: 'substantiv', theme: 'tid', exampleSv: 'Söndag är en lugn dag.', exampleFa: 'یکشنبه روز آرامی است.' },
];

/* -------------------------------------------------------------------------- */
/* Siffror - numbers                                                           */
/* -------------------------------------------------------------------------- */
const siffror: Word[] = [
  { id: 'sif-01', sv: 'noll', fa: 'صفر', fahint: 'نُل', pos: 'räkneord', theme: 'siffror', exampleSv: 'Det är noll grader ute.', exampleFa: 'بیرون صفر درجه است.' },
  { id: 'sif-02', sv: 'ett', fa: 'یک', fahint: 'اِت', pos: 'räkneord', theme: 'siffror', exampleSv: 'Jag vill ha ett äpple.', exampleFa: 'یک سیب می‌خواهم.' },
  { id: 'sif-03', sv: 'två', fa: 'دو', fahint: 'توُ', pos: 'räkneord', theme: 'siffror', exampleSv: 'Vi är två personer.', exampleFa: 'ما دو نفر هستیم.' },
  { id: 'sif-04', sv: 'tre', fa: 'سه', fahint: 'ترِه', pos: 'räkneord', theme: 'siffror', exampleSv: 'Klockan är tre.', exampleFa: 'ساعت سه است.' },
  { id: 'sif-05', sv: 'fyra', fa: 'چهار', fahint: 'فؤرا', pos: 'räkneord', theme: 'siffror', exampleSv: 'Fyra kilo potatis, tack.', exampleFa: 'چهار کیلو سیب‌زمینی، لطفاً.' },
  { id: 'sif-06', sv: 'fem', fa: 'پنج', fahint: 'فِم', pos: 'räkneord', theme: 'siffror', exampleSv: 'Om fem minuter.', exampleFa: 'پنج دقیقهٔ دیگر.' },
  { id: 'sif-07', sv: 'sex', fa: 'شش', fahint: 'سِکس', pos: 'räkneord', theme: 'siffror', exampleSv: 'Bussen går klockan sex.', exampleFa: 'اتوبوس ساعت شش می‌رود.' },
  { id: 'sif-08', sv: 'sju', fa: 'هفت', fahint: 'شو', pos: 'räkneord', theme: 'siffror', exampleSv: 'Sju dagar i veckan.', exampleFa: 'هفت روز در هفته.' },
  { id: 'sif-09', sv: 'åtta', fa: 'هشت', fahint: 'اُتا', pos: 'räkneord', theme: 'siffror', exampleSv: 'Vi äter klockan åtta.', exampleFa: 'ساعت هشت غذا می‌خوریم.' },
  { id: 'sif-10', sv: 'nio', fa: 'نه', fahint: 'نیه', pos: 'räkneord', theme: 'siffror', exampleSv: 'Affären öppnar klockan nio.', exampleFa: 'مغازه ساعت نه باز می‌شود.' },
  { id: 'sif-11', sv: 'tio', fa: 'ده', fahint: 'تیو', pos: 'räkneord', theme: 'siffror', exampleSv: 'Tio kronor, tack.', exampleFa: 'ده کرون، لطفاً.' },
  { id: 'sif-12', sv: 'elva', fa: 'یازده', fahint: 'اِلوا', pos: 'räkneord', theme: 'siffror', exampleSv: 'Tåget går elva.', exampleFa: 'قطار ساعت یازده می‌رود.' },
  { id: 'sif-13', sv: 'tolv', fa: 'دوازده', fahint: 'تُلو', pos: 'räkneord', theme: 'siffror', exampleSv: 'Lunch klockan tolv.', exampleFa: 'ناهار ساعت دوازده.' },
  { id: 'sif-14', sv: 'tjugo', fa: 'بیست', fahint: 'شوگو', pos: 'räkneord', theme: 'siffror', exampleSv: 'Det kostar tjugo kronor.', exampleFa: 'بیست کرون است.' },
  { id: 'sif-15', sv: 'trettio', fa: 'سی', fahint: 'ترِتیو', pos: 'räkneord', theme: 'siffror', exampleSv: 'Trettio dagar i månaden.', exampleFa: 'ماه سی روز دارد.' },
  { id: 'sif-16', sv: 'fyrtio', fa: 'چهل', fahint: 'فؤرتیو', pos: 'räkneord', theme: 'siffror', exampleSv: 'Hon är fyrtio år.', exampleFa: 'او چهل ساله است.' },
  { id: 'sif-17', sv: 'femtio', fa: 'پنجاه', fahint: 'فِمتیو', pos: 'räkneord', theme: 'siffror', exampleSv: 'Femtio kronor är för dyrt.', exampleFa: 'پنجاه کرون خیلی گران است.' },
  { id: 'sif-18', sv: 'hundra', fa: 'صد', fahint: 'هوندرا', pos: 'räkneord', theme: 'siffror', exampleSv: 'Hundra kronor, tack.', exampleFa: 'صد کرون، لطفاً.' },
  { id: 'sif-19', sv: 'tusen', fa: 'هزار', fahint: 'توسن', pos: 'räkneord', theme: 'siffror', exampleSv: 'Tusen tack!', exampleFa: 'هزار بار ممنون!' },
  { id: 'sif-20', sv: 'hälften', fa: 'نصف', fahint: 'هَلفتن', pos: 'substantiv', theme: 'siffror', exampleSv: 'Jag tar hälften.', exampleFa: 'نصفش را برمی‌دارم.' },
];

/* -------------------------------------------------------------------------- */
/* Färger - colours                                                            */
/* -------------------------------------------------------------------------- */
const farger: Word[] = [
  { id: 'far-01', sv: 'röd', fa: 'قرمز', fahint: 'رؤد', pos: 'adjektiv', theme: 'farger', exampleSv: 'Jag har en röd jacka.', exampleFa: 'یک کاپشن قرمز دارم.' },
  { id: 'far-02', sv: 'blå', fa: 'آبی', fahint: 'بلُ', pos: 'adjektiv', theme: 'farger', exampleSv: 'Himlen är blå i dag.', exampleFa: 'امروز آسمان آبی است.' },
  { id: 'far-03', sv: 'grön', fa: 'سبز', fahint: 'گرؤن', pos: 'adjektiv', theme: 'farger', exampleSv: 'Gräset är grönt.', exampleFa: 'چمن سبز است.' },
  { id: 'far-04', sv: 'gul', fa: 'زرد', fahint: 'گول', pos: 'adjektiv', theme: 'farger', exampleSv: 'Bananen är gul.', exampleFa: 'موز زرد است.' },
  { id: 'far-05', sv: 'svart', fa: 'سیاه', fahint: 'سوارت', pos: 'adjektiv', theme: 'farger', exampleSv: 'Hon har svart hår.', exampleFa: 'او موی سیاه دارد.' },
  { id: 'far-06', sv: 'vit', fa: 'سفید', fahint: 'ویت', pos: 'adjektiv', theme: 'farger', exampleSv: 'Snön är vit.', exampleFa: 'برف سفید است.' },
  { id: 'far-07', sv: 'brun', fa: 'قهوه‌ای', fahint: 'برون', pos: 'adjektiv', theme: 'farger', exampleSv: 'Brödet är brunt.', exampleFa: 'نان قهوه‌ای است.' },
  { id: 'far-08', sv: 'grå', fa: 'خاکستری', fahint: 'گرُ', pos: 'adjektiv', theme: 'farger', exampleSv: 'Det är grått ute.', exampleFa: 'بیرون هوا خاکستری است.' },
  { id: 'far-09', sv: 'rosa', fa: 'صورتی', fahint: 'روسا', pos: 'adjektiv', theme: 'farger', exampleSv: 'Blommorna är rosa.', exampleFa: 'گل‌ها صورتی هستند.' },
  { id: 'far-10', sv: 'lila', fa: 'بنفش', fahint: 'لیلا', pos: 'adjektiv', theme: 'farger', exampleSv: 'Jag gillar lila.', exampleFa: 'بنفش را دوست دارم.' },
  { id: 'far-11', sv: 'orange', fa: 'نارنجی', fahint: 'اُرانژ', pos: 'adjektiv', theme: 'farger', exampleSv: 'Moroten är orange.', exampleFa: 'هویج نارنجی است.' },
  { id: 'far-12', sv: 'färg', fa: 'رنگ', fahint: 'فَری', pos: 'substantiv', theme: 'farger', exampleSv: 'Vilken färg tycker du om?', exampleFa: 'چه رنگی دوست داری؟' },
];

/* -------------------------------------------------------------------------- */
/* Väder - weather                                                             */
/* -------------------------------------------------------------------------- */
const vader: Word[] = [
  { id: 'vad-01', sv: 'väder', fa: 'هوا', fahint: 'وَدر', pos: 'substantiv', theme: 'vader', exampleSv: 'Vilket fint väder!', exampleFa: 'چه هوای خوبی!' },
  { id: 'vad-02', sv: 'sol', fa: 'آفتاب', fahint: 'سول', pos: 'substantiv', theme: 'vader', exampleSv: 'Solen skiner i dag.', exampleFa: 'امروز آفتاب می‌تابد.' },
  { id: 'vad-03', sv: 'regn', fa: 'باران', fahint: 'رِنگن', pos: 'substantiv', theme: 'vader', exampleSv: 'Ta med paraply, det blir regn.', exampleFa: 'چتر بردار، باران می‌آید.' },
  { id: 'vad-04', sv: 'snö', fa: 'برف', fahint: 'سنؤ', pos: 'substantiv', theme: 'vader', exampleSv: 'Det ligger snö på marken.', exampleFa: 'روی زمین برف نشسته است.' },
  { id: 'vad-05', sv: 'vind', fa: 'باد', fahint: 'وینْد', pos: 'substantiv', theme: 'vader', exampleSv: 'Det blåser mycket vind.', exampleFa: 'باد شدیدی می‌وزد.' },
  { id: 'vad-06', sv: 'moln', fa: 'ابر', fahint: 'مولن', pos: 'substantiv', theme: 'vader', exampleSv: 'Himlen är full av moln.', exampleFa: 'آسمان پر از ابر است.' },
  { id: 'vad-07', sv: 'varm', fa: 'گرم', fahint: 'وارم', pos: 'adjektiv', theme: 'vader', exampleSv: 'I dag är det varmt.', exampleFa: 'امروز هوا گرم است.' },
  { id: 'vad-08', sv: 'kall', fa: 'سرد', fahint: 'کال', pos: 'adjektiv', theme: 'vader', exampleSv: 'Vintern är kall i Sverige.', exampleFa: 'زمستان سوئد سرد است.' },
  { id: 'vad-09', sv: 'is', fa: 'یخ', fahint: 'ایس', pos: 'substantiv', theme: 'vader', exampleSv: 'Var försiktig, det är is.', exampleFa: 'مواظب باش، یخ زده.' },
  { id: 'vad-10', sv: 'dimma', fa: 'مه', fahint: 'دیما', pos: 'substantiv', theme: 'vader', exampleSv: 'Det är dimma i morgon.', exampleFa: 'صبح مه است.' },
  { id: 'vad-11', sv: 'storm', fa: 'طوفان', fahint: 'ستُرم', pos: 'substantiv', theme: 'vader', exampleSv: 'Det kommer en storm.', exampleFa: 'طوفان در راه است.' },
  { id: 'vad-12', sv: 'himmel', fa: 'آسمان', fahint: 'هیمل', pos: 'substantiv', theme: 'vader', exampleSv: 'Himlen är klar.', exampleFa: 'آسمان صاف است.' },
  { id: 'vad-13', sv: 'grader', fa: 'درجه', fahint: 'گرادر', pos: 'substantiv', theme: 'vader', exampleSv: 'Det är tio grader ute.', exampleFa: 'بیرون ده درجه است.' },
  { id: 'vad-14', sv: 'blöt', fa: 'خیس', fahint: 'بلؤت', pos: 'adjektiv', theme: 'vader', exampleSv: 'Mina skor är blöta.', exampleFa: 'کفش‌هایم خیس است.' },
  { id: 'vad-15', sv: 'torr', fa: 'خشک', fahint: 'تُر', pos: 'adjektiv', theme: 'vader', exampleSv: 'Luften är torr på vintern.', exampleFa: 'زمستان هوا خشک است.' },
];

/* -------------------------------------------------------------------------- */
/* Kläder - clothes                                                            */
/* -------------------------------------------------------------------------- */
const klader: Word[] = [
  { id: 'kla-01', sv: 'kläder', fa: 'لباس', fahint: 'کلَدر', pos: 'substantiv', theme: 'klader', exampleSv: 'Jag tvättar kläderna i dag.', exampleFa: 'امروز لباس‌ها را می‌شویم.' },
  { id: 'kla-02', sv: 'jacka', fa: 'کاپشن', fahint: 'یاکا', pos: 'substantiv', theme: 'klader', exampleSv: 'Ta på dig jackan, det är kallt.', exampleFa: 'کاپشنت را بپوش، سرد است.' },
  { id: 'kla-03', sv: 'tröja', fa: 'بلوز', fahint: 'ترؤیا', pos: 'substantiv', theme: 'klader', exampleSv: 'Tröjan är för liten.', exampleFa: 'بلوز کوچک است.' },
  { id: 'kla-04', sv: 'byxor', fa: 'شلوار', fahint: 'بؤکسور', pos: 'substantiv', theme: 'klader', exampleSv: 'Jag behöver nya byxor.', exampleFa: 'شلوار نو لازم دارم.' },
  { id: 'kla-05', sv: 'kjol', fa: 'دامن', fahint: 'شول', pos: 'substantiv', theme: 'klader', exampleSv: 'Kjolen är blå.', exampleFa: 'دامن آبی است.' },
  { id: 'kla-06', sv: 'klänning', fa: 'پیراهن زنانه', fahint: 'کلَنینگ', pos: 'substantiv', theme: 'klader', exampleSv: 'Vilken fin klänning!', exampleFa: 'چه پیراهن قشنگی!' },
  { id: 'kla-07', sv: 'skjorta', fa: 'پیراهن', fahint: 'شورتا', pos: 'substantiv', theme: 'klader', exampleSv: 'Skjortan är vit.', exampleFa: 'پیراهن سفید است.' },
  { id: 'kla-08', sv: 'skor', fa: 'کفش', fahint: 'اسکور', pos: 'substantiv', theme: 'klader', exampleSv: 'Ta av dig skorna, tack.', exampleFa: 'لطفاً کفش‌هایت را دربیاور.' },
  { id: 'kla-09', sv: 'strumpor', fa: 'جوراب', fahint: 'ستروم‌پور', pos: 'substantiv', theme: 'klader', exampleSv: 'Var är mina strumpor?', exampleFa: 'جوراب‌هایم کجاست؟' },
  { id: 'kla-10', sv: 'mössa', fa: 'کلاه', fahint: 'مؤسا', pos: 'substantiv', theme: 'klader', exampleSv: 'Glöm inte mössan!', exampleFa: 'کلاهت را فراموش نکن!' },
  { id: 'kla-11', sv: 'halsduk', fa: 'شال گردن', fahint: 'هالس‌دوک', pos: 'substantiv', theme: 'klader', exampleSv: 'Halsduken är varm.', exampleFa: 'شال گردن گرم است.' },
  { id: 'kla-12', sv: 'vantar', fa: 'دستکش', fahint: 'وانتار', pos: 'substantiv', theme: 'klader', exampleSv: 'Jag tappade en vante.', exampleFa: 'یک لنگه دستکشم را گم کردم.' },
  { id: 'kla-13', sv: 'bälte', fa: 'کمربند', fahint: 'بَلته', pos: 'substantiv', theme: 'klader', exampleSv: 'Bältet är för långt.', exampleFa: 'کمربند بلند است.' },
  { id: 'kla-14', sv: 'väska', fa: 'کیف', fahint: 'وَسکا', pos: 'substantiv', theme: 'klader', exampleSv: 'Väskan står på stolen.', exampleFa: 'کیف روی صندلی است.' },
  { id: 'kla-15', sv: 'paraply', fa: 'چتر', fahint: 'پارا‌پلؤ', pos: 'substantiv', theme: 'klader', exampleSv: 'Har du ett paraply?', exampleFa: 'چتر داری؟' },
  { id: 'kla-16', sv: 'glasögon', fa: 'عینک', fahint: 'گلاس‌ؤگُن', pos: 'substantiv', theme: 'klader', exampleSv: 'Jag behöver mina glasögon.', exampleFa: 'عینکم را لازم دارم.' },
  { id: 'kla-17', sv: 'storlek', fa: 'سایز', fahint: 'ستور‌لیک', pos: 'substantiv', theme: 'klader', exampleSv: 'Vilken storlek har du?', exampleFa: 'چه سایزی می‌پوشی؟' },
  { id: 'kla-18', sv: 'prova', fa: 'پرو کردن', fahint: 'پروا', pos: 'verb', theme: 'klader', exampleSv: 'Får jag prova den här?', exampleFa: 'می‌توانم این را پرو کنم؟' },
];

/* -------------------------------------------------------------------------- */
/* Känslor - feelings                                                          */
/* -------------------------------------------------------------------------- */
const kanslor: Word[] = [
  { id: 'kan-01', sv: 'glad', fa: 'خوشحال', fahint: 'گلاد', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Jag är glad i dag.', exampleFa: 'امروز خوشحالم.' },
  { id: 'kan-02', sv: 'ledsen', fa: 'غمگین', fahint: 'لیسن', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Hon ser ledsen ut.', exampleFa: 'غمگین به نظر می‌رسد.' },
  { id: 'kan-03', sv: 'trött', fa: 'خسته', fahint: 'ترؤت', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Jag är trött i kväll.', exampleFa: 'امشب خسته‌ام.' },
  { id: 'kan-04', sv: 'arg', fa: 'عصبانی', fahint: 'آری', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Bli inte arg på mig.', exampleFa: 'از دستم عصبانی نشو.' },
  { id: 'kan-05', sv: 'rädd', fa: 'ترسیده', fahint: 'رَد', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Var inte rädd.', exampleFa: 'نترس.' },
  { id: 'kan-06', sv: 'nervös', fa: 'مضطرب', fahint: 'نَروؤس', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Jag är lite nervös.', exampleFa: 'کمی مضطربم.' },
  { id: 'kan-07', sv: 'lugn', fa: 'آرام', fahint: 'لونگن', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Ta det lugnt.', exampleFa: 'آرام باش.' },
  { id: 'kan-08', sv: 'stolt', fa: 'سربلند', fahint: 'ستُلت', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Jag är stolt över dig.', exampleFa: 'به تو افتخار می‌کنم.' },
  { id: 'kan-09', sv: 'ensam', fa: 'تنها', fahint: 'اِنسام', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Ibland känner jag mig ensam.', exampleFa: 'گاهی احساس تنهایی می‌کنم.' },
  { id: 'kan-10', sv: 'nöjd', fa: 'راضی', fahint: 'نؤید', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Jag är nöjd med resultatet.', exampleFa: 'از نتیجه راضی‌ام.' },
  { id: 'kan-11', sv: 'orolig', fa: 'نگران', fahint: 'اورولی', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Var inte orolig.', exampleFa: 'نگران نباش.' },
  { id: 'kan-12', sv: 'förvånad', fa: 'متعجب', fahint: 'فؤروُناد', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Jag blev förvånad.', exampleFa: 'تعجب کردم.' },
  { id: 'kan-13', sv: 'kär', fa: 'عاشق', fahint: 'شَر', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'De är kära i varandra.', exampleFa: 'عاشق هم هستند.' },
  { id: 'kan-14', sv: 'hungrig', fa: 'گرسنه', fahint: 'هونگری', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Är du hungrig?', exampleFa: 'گرسنه‌ای؟' },
  { id: 'kan-15', sv: 'törstig', fa: 'تشنه', fahint: 'تؤشتی', pos: 'adjektiv', theme: 'kanslor', exampleSv: 'Jag är törstig.', exampleFa: 'تشنه‌ام.' },
];

/* -------------------------------------------------------------------------- */
/* Verb                                                                        */
/* -------------------------------------------------------------------------- */
const verb: Word[] = [
  { id: 'ver-01', sv: 'vara', fa: 'بودن', fahint: 'وارا', pos: 'verb', theme: 'verb', exampleSv: 'Jag vill vara hemma.', exampleFa: 'می‌خواهم خانه باشم.' },
  { id: 'ver-02', sv: 'ha', fa: 'داشتن', fahint: 'ها', pos: 'verb', theme: 'verb', exampleSv: 'Jag har en fråga.', exampleFa: 'یک سؤال دارم.' },
  { id: 'ver-03', sv: 'göra', fa: 'انجام دادن', fahint: 'یؤرا', pos: 'verb', theme: 'verb', exampleSv: 'Vad gör du nu?', exampleFa: 'الان چه کار می‌کنی؟' },
  { id: 'ver-04', sv: 'gå', fa: 'رفتن، راه رفتن', fahint: 'گُ', pos: 'verb', theme: 'verb', exampleSv: 'Jag går till affären.', exampleFa: 'به مغازه می‌روم.' },
  { id: 'ver-05', sv: 'komma', fa: 'آمدن', fahint: 'کُما', pos: 'verb', theme: 'verb', exampleSv: 'Kan du komma hit?', exampleFa: 'می‌توانی بیایی اینجا؟' },
  { id: 'ver-06', sv: 'äta', fa: 'خوردن', fahint: 'اَتا', pos: 'verb', theme: 'verb', exampleSv: 'Vi äter klockan sex.', exampleFa: 'ساعت شش غذا می‌خوریم.' },
  { id: 'ver-07', sv: 'dricka', fa: 'نوشیدن', fahint: 'دریکا', pos: 'verb', theme: 'verb', exampleSv: 'Vill du dricka något?', exampleFa: 'چیزی می‌نوشی؟' },
  { id: 'ver-08', sv: 'sova', fa: 'خوابیدن', fahint: 'سُوا', pos: 'verb', theme: 'verb', exampleSv: 'Barnen sover redan.', exampleFa: 'بچه‌ها خوابیده‌اند.' },
  { id: 'ver-09', sv: 'prata', fa: 'حرف زدن', fahint: 'پراتا', pos: 'verb', theme: 'verb', exampleSv: 'Vi pratar svenska hemma.', exampleFa: 'خانه سوئدی حرف می‌زنیم.' },
  { id: 'ver-10', sv: 'säga', fa: 'گفتن', fahint: 'سَیا', pos: 'verb', theme: 'verb', exampleSv: 'Vad sa du?', exampleFa: 'چه گفتی؟' },
  { id: 'ver-11', sv: 'förstå', fa: 'فهمیدن', fahint: 'فؤرستُ', pos: 'verb', theme: 'verb', exampleSv: 'Jag förstår inte riktigt.', exampleFa: 'درست متوجه نمی‌شوم.' },
  { id: 'ver-12', sv: 'lyssna', fa: 'گوش دادن', fahint: 'لؤسنا', pos: 'verb', theme: 'verb', exampleSv: 'Lyssna på mig.', exampleFa: 'به من گوش کن.' },
  { id: 'ver-13', sv: 'läsa', fa: 'خواندن', fahint: 'لَسا', pos: 'verb', theme: 'verb', exampleSv: 'Jag läser en bok.', exampleFa: 'یک کتاب می‌خوانم.' },
  { id: 'ver-14', sv: 'skriva', fa: 'نوشتن', fahint: 'اسکریوا', pos: 'verb', theme: 'verb', exampleSv: 'Kan du skriva det här?', exampleFa: 'می‌توانی این را بنویسی؟' },
  { id: 'ver-15', sv: 'arbeta', fa: 'کار کردن', fahint: 'آربیتا', pos: 'verb', theme: 'verb', exampleSv: 'Han arbetar på sjukhuset.', exampleFa: 'او در بیمارستان کار می‌کند.' },
  { id: 'ver-16', sv: 'köpa', fa: 'خریدن', fahint: 'شؤپا', pos: 'verb', theme: 'verb', exampleSv: 'Jag ska köpa bröd.', exampleFa: 'می‌خواهم نان بخرم.' },
  { id: 'ver-17', sv: 'betala', fa: 'پرداختن', fahint: 'بتالا', pos: 'verb', theme: 'verb', exampleSv: 'Jag betalar med kort.', exampleFa: 'با کارت پرداخت می‌کنم.' },
  { id: 'ver-18', sv: 'hjälpa', fa: 'کمک کردن', fahint: 'یِلپا', pos: 'verb', theme: 'verb', exampleSv: 'Kan du hjälpa mig?', exampleFa: 'می‌توانی کمکم کنی؟' },
  { id: 'ver-19', sv: 'vänta', fa: 'صبر کردن', fahint: 'وَنتا', pos: 'verb', theme: 'verb', exampleSv: 'Vänta lite, tack.', exampleFa: 'کمی صبر کن، لطفاً.' },
  { id: 'ver-20', sv: 'träffa', fa: 'ملاقات کردن', fahint: 'ترَفا', pos: 'verb', theme: 'verb', exampleSv: 'Vi träffas på fredag.', exampleFa: 'جمعه همدیگر را می‌بینیم.' },
  { id: 'ver-21', sv: 'bo', fa: 'زندگی کردن', fahint: 'بو', pos: 'verb', theme: 'verb', exampleSv: 'Var bor du?', exampleFa: 'کجا زندگی می‌کنی؟' },
  { id: 'ver-22', sv: 'resa', fa: 'سفر کردن', fahint: 'رِسا', pos: 'verb', theme: 'verb', exampleSv: 'Vi reser i sommar.', exampleFa: 'تابستان سفر می‌کنیم.' },
  { id: 'ver-23', sv: 'köra', fa: 'رانندگی کردن', fahint: 'شؤرا', pos: 'verb', theme: 'verb', exampleSv: 'Han kör bil till jobbet.', exampleFa: 'با ماشین سر کار می‌رود.' },
  { id: 'ver-24', sv: 'springa', fa: 'دویدن', fahint: 'اسپرینگا', pos: 'verb', theme: 'verb', exampleSv: 'Barnen springer i parken.', exampleFa: 'بچه‌ها در پارک می‌دوند.' },
  { id: 'ver-25', sv: 'sitta', fa: 'نشستن', fahint: 'سیتا', pos: 'verb', theme: 'verb', exampleSv: 'Sitt ner, tack.', exampleFa: 'بفرما بنشین.' },
  { id: 'ver-26', sv: 'stå', fa: 'ایستادن', fahint: 'ستُ', pos: 'verb', theme: 'verb', exampleSv: 'Jag står vid dörren.', exampleFa: 'کنار در ایستاده‌ام.' },
  { id: 'ver-27', sv: 'öppna', fa: 'باز کردن', fahint: 'ؤپنا', pos: 'verb', theme: 'verb', exampleSv: 'Öppna fönstret, tack.', exampleFa: 'لطفاً پنجره را باز کن.' },
  { id: 'ver-28', sv: 'stänga', fa: 'بستن', fahint: 'ستَنگا', pos: 'verb', theme: 'verb', exampleSv: 'Affären stänger klockan sju.', exampleFa: 'مغازه ساعت هفت می‌بندد.' },
  { id: 'ver-29', sv: 'ge', fa: 'دادن', fahint: 'یی', pos: 'verb', theme: 'verb', exampleSv: 'Kan du ge mig saltet?', exampleFa: 'می‌شود نمک را بدهی؟' },
  { id: 'ver-30', sv: 'ta', fa: 'گرفتن، برداشتن', fahint: 'تا', pos: 'verb', theme: 'verb', exampleSv: 'Ta en kaka!', exampleFa: 'یک شیرینی بردار!' },
  { id: 'ver-31', sv: 'veta', fa: 'دانستن', fahint: 'ویتا', pos: 'verb', theme: 'verb', exampleSv: 'Jag vet inte.', exampleFa: 'نمی‌دانم.' },
  { id: 'ver-32', sv: 'tro', fa: 'فکر کردن، باور داشتن', fahint: 'ترو', pos: 'verb', theme: 'verb', exampleSv: 'Jag tror det.', exampleFa: 'فکر می‌کنم همین‌طور باشد.' },
  { id: 'ver-33', sv: 'tycka', fa: 'نظر داشتن', fahint: 'تؤکا', pos: 'verb', theme: 'verb', exampleSv: 'Vad tycker du?', exampleFa: 'نظرت چیست؟' },
  { id: 'ver-34', sv: 'vilja', fa: 'خواستن', fahint: 'ویلیا', pos: 'verb', theme: 'verb', exampleSv: 'Jag vill lära mig svenska.', exampleFa: 'می‌خواهم سوئدی یاد بگیرم.' },
  { id: 'ver-35', sv: 'kunna', fa: 'توانستن', fahint: 'کونا', pos: 'verb', theme: 'verb', exampleSv: 'Jag kan lite svenska.', exampleFa: 'کمی سوئدی بلدم.' },
  { id: 'ver-36', sv: 'behöva', fa: 'نیاز داشتن', fahint: 'به‌هؤوا', pos: 'verb', theme: 'verb', exampleSv: 'Jag behöver hjälp.', exampleFa: 'کمک لازم دارم.' },
  { id: 'ver-37', sv: 'glömma', fa: 'فراموش کردن', fahint: 'گلؤما', pos: 'verb', theme: 'verb', exampleSv: 'Jag glömde nyckeln.', exampleFa: 'کلید را فراموش کردم.' },
  { id: 'ver-38', sv: 'minnas', fa: 'به یاد آوردن', fahint: 'میناس', pos: 'verb', theme: 'verb', exampleSv: 'Minns du mig?', exampleFa: 'مرا به یاد داری؟' },
  { id: 'ver-39', sv: 'fråga', fa: 'پرسیدن', fahint: 'فرُگا', pos: 'verb', theme: 'verb', exampleSv: 'Får jag fråga en sak?', exampleFa: 'می‌توانم یک چیزی بپرسم؟' },
  { id: 'ver-40', sv: 'svara', fa: 'جواب دادن', fahint: 'سوارا', pos: 'verb', theme: 'verb', exampleSv: 'Hon svarade snabbt.', exampleFa: 'زود جواب داد.' },
];

/* -------------------------------------------------------------------------- */
/* Adjektiv - common adjectives                                                */
/* -------------------------------------------------------------------------- */
const adjektiv: Word[] = [
  { id: 'adj-01', sv: 'bra', fa: 'خوب', fahint: 'برا', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Det var en bra idé.', exampleFa: 'فکر خوبی بود.' },
  { id: 'adj-02', sv: 'dålig', fa: 'بد', fahint: 'دُلی', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Vädret är dåligt i dag.', exampleFa: 'امروز هوا بد است.' },
  { id: 'adj-03', sv: 'stor', fa: 'بزرگ', fahint: 'ستور', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Vilket stort hus!', exampleFa: 'چه خانهٔ بزرگی!' },
  { id: 'adj-04', sv: 'liten', fa: 'کوچک', fahint: 'لیتن', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Vi har en liten bil.', exampleFa: 'یک ماشین کوچک داریم.' },
  { id: 'adj-05', sv: 'ny', fa: 'نو', fahint: 'نؤ', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Jag är ny här.', exampleFa: 'اینجا تازه‌وارد هستم.' },
  { id: 'adj-06', sv: 'gammal', fa: 'قدیمی، پیر', fahint: 'گامال', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Huset är gammalt.', exampleFa: 'خانه قدیمی است.' },
  { id: 'adj-07', sv: 'lång', fa: 'بلند، دراز', fahint: 'لُنگ', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Det var en lång dag.', exampleFa: 'روز طولانی‌ای بود.' },
  { id: 'adj-08', sv: 'kort', fa: 'کوتاه', fahint: 'کُرت', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Ta en kort paus.', exampleFa: 'یک استراحت کوتاه بکن.' },
  { id: 'adj-09', sv: 'dyr', fa: 'گران', fahint: 'دؤر', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Det är för dyrt.', exampleFa: 'خیلی گران است.' },
  { id: 'adj-10', sv: 'billig', fa: 'ارزان', fahint: 'بیلی', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Finns det något billigare?', exampleFa: 'ارزان‌تر هم هست؟' },
  { id: 'adj-11', sv: 'lätt', fa: 'آسان، سبک', fahint: 'لَت', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Det här är lätt!', exampleFa: 'این آسان است!' },
  { id: 'adj-12', sv: 'svår', fa: 'سخت، دشوار', fahint: 'سوُر', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Svenska är lite svårt.', exampleFa: 'سوئدی کمی سخت است.' },
  { id: 'adj-13', sv: 'snabb', fa: 'سریع', fahint: 'سناب', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Tåget är snabbt.', exampleFa: 'قطار سریع است.' },
  { id: 'adj-14', sv: 'långsam', fa: 'آهسته، کند', fahint: 'لُنگ‌سام', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Prata långsamt, tack.', exampleFa: 'لطفاً آهسته حرف بزن.' },
  { id: 'adj-15', sv: 'fin', fa: 'قشنگ', fahint: 'فین', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Vilken fin dag!', exampleFa: 'چه روز قشنگی!' },
  { id: 'adj-16', sv: 'ful', fa: 'زشت', fahint: 'فول', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Det är ett fult ord.', exampleFa: 'کلمهٔ زشتی است.' },
  { id: 'adj-17', sv: 'ren', fa: 'تمیز', fahint: 'رین', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Nu är köket rent.', exampleFa: 'حالا آشپزخانه تمیز است.' },
  { id: 'adj-18', sv: 'smutsig', fa: 'کثیف', fahint: 'سموتسی', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Skorna är smutsiga.', exampleFa: 'کفش‌ها کثیف است.' },
  { id: 'adj-19', sv: 'full', fa: 'پر', fahint: 'فول', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Bussen är full.', exampleFa: 'اتوبوس پر است.' },
  { id: 'adj-20', sv: 'tom', fa: 'خالی', fahint: 'توم', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Kylskåpet är tomt.', exampleFa: 'یخچال خالی است.' },
  { id: 'adj-21', sv: 'öppen', fa: 'باز', fahint: 'ؤپن', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Är affären öppen nu?', exampleFa: 'الان مغازه باز است؟' },
  { id: 'adj-22', sv: 'stängd', fa: 'بسته', fahint: 'ستَنگد', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Banken är stängd i dag.', exampleFa: 'امروز بانک بسته است.' },
  { id: 'adj-23', sv: 'viktig', fa: 'مهم', fahint: 'ویکتی', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Det här är viktigt.', exampleFa: 'این مهم است.' },
  { id: 'adj-24', sv: 'rolig', fa: 'بامزه، سرگرم‌کننده', fahint: 'رولی', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Det var roligt!', exampleFa: 'خیلی بامزه بود!' },
  { id: 'adj-25', sv: 'tråkig', fa: 'خسته‌کننده', fahint: 'ترُکی', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Filmen var tråkig.', exampleFa: 'فیلم خسته‌کننده بود.' },
  { id: 'adj-26', sv: 'nära', fa: 'نزدیک', fahint: 'نَرا', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Affären ligger nära.', exampleFa: 'مغازه نزدیک است.' },
  { id: 'adj-27', sv: 'långt', fa: 'دور', fahint: 'لُنگت', pos: 'adverb', theme: 'adjektiv', exampleSv: 'Är det långt härifrån?', exampleFa: 'از اینجا دور است؟' },
  { id: 'adj-28', sv: 'mjuk', fa: 'نرم', fahint: 'میوک', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Sängen är mjuk.', exampleFa: 'تخت نرم است.' },
  { id: 'adj-29', sv: 'hård', fa: 'سفت', fahint: 'هُرد', pos: 'adjektiv', theme: 'adjektiv', exampleSv: 'Brödet är hårt.', exampleFa: 'نان سفت است.' },
  { id: 'adj-30', sv: 'mycket', fa: 'زیاد', fahint: 'مؤکه', pos: 'adverb', theme: 'adjektiv', exampleSv: 'Tack så mycket!', exampleFa: 'خیلی ممنون!' },
];

/* -------------------------------------------------------------------------- */
/* Exports                                                                     */
/* -------------------------------------------------------------------------- */

export const WORD_THEMES: ThemeInfo[] = [
  { id: 'mat', icon: '🍞', fa: 'خوراکی', sv: 'Mat' },
  { id: 'kropp', icon: '🖐️', fa: 'بدن', sv: 'Kropp' },
  { id: 'hem', icon: '🏠', fa: 'خانه', sv: 'Hem' },
  { id: 'familj', icon: '👨‍👩‍👧', fa: 'خانواده', sv: 'Familj' },
  { id: 'tid', icon: '🕐', fa: 'زمان', sv: 'Tid' },
  { id: 'siffror', icon: '🔢', fa: 'اعداد', sv: 'Siffror' },
  { id: 'farger', icon: '🎨', fa: 'رنگ‌ها', sv: 'Färger' },
  { id: 'vader', icon: '🌤️', fa: 'هوا', sv: 'Väder' },
  { id: 'klader', icon: '🧥', fa: 'لباس', sv: 'Kläder' },
  { id: 'kanslor', icon: '💛', fa: 'احساسات', sv: 'Känslor' },
  { id: 'verb', icon: '🏃', fa: 'فعل‌ها', sv: 'Verb' },
  { id: 'adjektiv', icon: '✨', fa: 'صفت‌ها', sv: 'Adjektiv' },
  // SFI themes, added on top of the starter set.
  { id: 'arbete', icon: '💼', fa: 'کار', sv: 'Arbete' },
  { id: 'ekonomi', icon: '💰', fa: 'پول و اقتصاد', sv: 'Ekonomi' },
  { id: 'samhalle', icon: '🏛️', fa: 'جامعه و ادارات', sv: 'Samhälle' },
  { id: 'utbildning', icon: '🎓', fa: 'تحصیل', sv: 'Utbildning' },
  { id: 'halsa', icon: '🩺', fa: 'سلامتی', sv: 'Hälsa' },
  { id: 'stad', icon: '🏙️', fa: 'شهر', sv: 'Stad' },
  { id: 'resa', icon: '🚆', fa: 'سفر و رفت‌وآمد', sv: 'Resa' },
  { id: 'hushall', icon: '🧺', fa: 'خانه‌داری', sv: 'Hushåll' },
  { id: 'natur', icon: '🌳', fa: 'طبیعت', sv: 'Natur' },
  { id: 'fritid', icon: '⚽', fa: 'اوقات فراغت', sv: 'Fritid' },
  { id: 'teknik', icon: '📱', fa: 'فناوری', sv: 'Teknik' },
  { id: 'egenskaper', icon: '🙂', fa: 'ویژگی‌های شخصی', sv: 'Egenskaper' },
  { id: 'smaord', icon: '🔗', fa: 'کلمات ربط و قید', sv: 'Småord' },
];

/** The whole deck, in teaching order (concrete nouns first, verbs later). */
export const ALL_WORDS: Word[] = [
  ...mat,
  ...kropp,
  ...hem,
  ...familj,
  ...tid,
  ...siffror,
  ...farger,
  ...vader,
  ...klader,
  ...kanslor,
  ...verb,
  ...adjektiv,
  // Added for the SFI syllabus - see src/data/vocab/.
  ...ARBETE_WORDS,
  ...SAMHALLE_WORDS,
  ...HALSA_WORDS,
  ...VARDAG_WORDS,
  ...SPRAK_WORDS,
  ...MER_WORDS,
];

/** Guard against a copy-paste id collision, which would corrupt the scheduler. */
const duplicateIds = ALL_WORDS.map((w) => w.id).filter((id, i, all) => all.indexOf(id) !== i);
if (duplicateIds.length > 0) {
  throw new Error(`Duplicate word ids in the vocabulary: ${duplicateIds.join(', ')}`);
}

export function wordsByTheme(theme: WordTheme): Word[] {
  return ALL_WORDS.filter((w) => w.theme === theme);
}

export function findWord(id: string): Word | undefined {
  return ALL_WORDS.find((w) => w.id === id);
}
