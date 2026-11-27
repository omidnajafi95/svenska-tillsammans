# Svenska tillsammans · سوئدی با هم

En varm, mobil-först webbapp för en vuxen nybörjare med **persiska som modersmål** som lär sig svenska från noll. Fokus ligger på **uttal** och på att **våga prata**.

Allt körs i webbläsaren. Ingen server, ingen inloggning, ingen kostnad, ingen data som lämnar telefonen.

---

## Innehåll

| Modul | Vad den innehåller |
|---|---|
| 🏠 **Dagens pass** | 3 nya ord + 5 repetitioner + 1 uttalsövning, ca 5 minuter |
| 💬 **Vardagsfraser** | 128 fraser i 8 kategorier, alla med persisk uttalshjälp |
| 🗂️ **Ordkort** | 671 ord i 25 teman (kurs A–D), schemalagda med förenklad SM-2 |
| 🎤 **Uttalslabb** | 7 ljud (å, ä, ö, y, sj, tj, lång/kort vokal) med minimala par |
| 🗣️ **Samtal** | 6 förgrenade dialogträd med talat eller valt svar |
| 📐 **Grammatik** | 29 lektioner (kurs A–D) med 106 självrättande övningar |
| 📖 **Läsa och lyssna** | 8 texter med 31 frågor, hörförståelse via uppläsning |
| ✍️ **Skriva** | 6 skrivuppgifter: lucktext, ordföljd och fri text med checklista |
| 🇸🇪 **Samhället** | 8 avsnitt om vård, skola, arbete, rättigheter och vardagskultur |
| 📝 **Provsimulering** | Alla fyra provdelar på tid, med resultat per del |
| 📈 **Framsteg** | Streak, statistik och export/import av all data |

---

## Kom igång

```bash
npm install
npm run dev
```

Öppna adressen som skrivs ut (standard `http://localhost:5173`). För att testa i mobilen på samma wifi:

```bash
npm run dev -- --host
```

Produktionsbygge:

```bash
npm run build
npm run preview
```

`npm run build` kör TypeScript-kontroll först och ska gå igenom helt utan varningar.

### Ikoner

PWA-ikonerna genereras av ett litet skript utan externa beroenden:

```bash
npm run icons
```

Ändra `COLORS` eller `draw()` i `scripts/generate-icons.mjs` och kör om för att byta ikon.

---

## Deploy

Bygget är helt statiskt och använder `HashRouter`, så det fungerar överallt utan omskrivningsregler på servern.

**Netlify** — dra och släpp `dist/`-mappen på netlify.com, eller:

```bash
npm run build
npx netlify deploy --prod --dir=dist
```

**Vercel**

```bash
npm run build
npx vercel --prod
```

**GitHub Pages** — `vite.config.ts` har redan `base: './'`, så en undersökväg (`https://namn.github.io/svenska-tillsammans/`) fungerar:

```bash
npm run build
npx gh-pages -d dist
```

### Lägg till på hemskärmen

Öppna länken i telefonens webbläsare → menyn → **Lägg till på hemskärmen**. Appen startar då i helskärm och fungerar utan internet efter första besöket.

> **Obs:** service workern registreras bara i produktionsbygget, aldrig under `npm run dev`.

---

## Så lägger du till innehåll

Allt innehåll ligger i separata datafiler under `src/data/`. Du behöver aldrig röra en `.tsx`-fil för att utöka appen.

### Nya fraser — `src/data/phrases.ts`

Lägg till ett objekt i rätt kategoris array:

```ts
{
  id: 'gr-17',                       // unikt, återanvänd aldrig ett gammalt id
  sv: 'Vi hörs!',
  fa: 'در تماس باشیم!',
  fahint: 'وی هؤش',                  // uttalet skrivet med persiska bokstäver
  note: 'خودمانی است.',              // valfri extra förklaring på persiska
}
```

### Nya ord — `src/data/words.ts`

```ts
{
  id: 'mat-31',
  sv: 'sylt',
  fa: 'مربا',
  fahint: 'سؤلت',
  pos: 'substantiv',                 // substantiv | verb | adjektiv | räkneord | adverb | uttryck
  theme: 'mat',
  exampleSv: 'Jag äter sylt på brödet.',
  exampleFa: 'روی نان مربا می‌خورم.',
}
```

Vill du ha ett nytt tema: lägg till det i `WordTheme` i `src/data/types.ts` och i `WORD_THEMES` i `words.ts`.

### Nya dialoger — `src/data/dialogues/*.json`

Skapa en ny `.json`-fil enligt formen i `src/data/types.ts`, importera den i `src/data/dialogues/index.ts` och lägg till den i `DIALOGUES`-arrayen. Regler som håller ett träd spelbart:

- varje nod behöver **2–3 alternativ**, så flervalsläget fungerar på telefoner utan mikrofon
- `"next": null` avslutar samtalet
- `keywords` är de betydelsebärande orden — de används för den generösa matchningen av talade svar

### Nya grammatiklektioner — `src/data/grammar/*.ts`

Lägg till en `GrammarRule` i filen för sin kategori; den dyker upp automatiskt i listan. Varje lektion behöver förklaring på persiska, nyckelpunkter, exempel och minst tre övningar. Övningsformaten är `choice` (välj rätt form), `wordorder` (drillar V2 och BIFF) och `transform` (producera formen, inte känna igen den).

### Nya texter — `src/data/texts.ts`

En `ComprehensionText` med `kind: 'listening'` är samma data som en läsförståelsetext — appen döljer bara orden och läser upp dem i stället. Skriv därför texten så att den fungerar båda vägarna.

### Nya skrivuppgifter — `src/data/writing.ts`

Tre uppgiftstyper. `gapfill` och `order` rättas automatiskt; `guided` är fri text som **inte** rättas — hon får uppgiften, checklistan en rättare använder, och ett exempelsvar som låses upp först när hennes egen text är lång nog. Det är avsiktligt: fri text går inte att bedöma offline, och att låtsas annars vore oärligt.

### Nya samhällsavsnitt — `src/data/society.ts`

Varje `SocietyTopic` har förklaring på persiska, de svenska termerna hon faktiskt möter på brev och skyltar, konkreta saker att göra, och några kontrollfrågor.

### Nya uttalsövningar — `src/data/sounds.ts`

Lägg till en `SoundDrill` och lägg till dess id i `SoundId` i `types.ts`. Minimala par är det viktiga: två riktiga ord som skiljer sig på ett enda ljud.

---

## Den persiska uttalshjälpen (`fahint`)

Fältet `fahint` skriver ett svenskt ord med persiska bokstäver. Det är en approximation, inte IPA, och den är **konsekvent i alla datafiler**:

| Svenskt ljud | Skrivs | Kommentar |
|---|---|---|
| a (lång) | آ | |
| a (kort), ä | َ / اَ | ä ligger nära persiskans fatha |
| e | ِ / اِ | |
| i | ی / ای | |
| o, u | و / او | |
| y | ی | med runda läppar — labbet lär ut skillnaden |
| å | ُ / اُ | |
| **ö** | **ؤ** | den enda påhittade symbolen |
| sj-ljud (sj, stj, skj, sk+e/i/y/ä/ö) | ش | |
| tj-ljud (tj, kj, k+e/i/y/ä/ö) | ش | **aldrig چ** — det är det klassiska felet |
| g + e/i/y/ä/ö | ی | |
| rs | ش | |
| dubbelkonsonant | — | signalerar kort vokal före |

`ؤ` används för **ö** eftersom persiskan saknar ljudet helt. Att återanvända `اُ` skulle göra å och ö identiska på pappret — precis den förväxling som uttalslabbet finns för att rätta till.

`jag` skrivs `یا`, inte `یاگ`, eftersom det är så det faktiskt uttalas.

---

## Arkitektur

```
src/
├─ i18n/            sv.ts + fa.ts — ALL gränssnittstext, inget hårdkodat i komponenterna
├─ lib/
│  ├─ speech/       TtsEngine / SttEngine + BrowserTts / BrowserStt
│  ├─ srs.ts        förenklad SM-2 (1 → 3 → 7 → 16 → 35 dagar)
│  ├─ levenshtein.ts + scoring.ts   uttalspoäng 0–100 och de tre banden
│  ├─ storage.ts    localStorage bakom ett tunt lager, med export/import
│  └─ date.ts       lokala dagnycklar (YYYY-MM-DD) för streak och repetition
├─ context/         Settings, Progress, Speech
├─ components/      SwedishText, SpeakButtons, MicButton, Flashcard, …
├─ data/            allt innehåll
│  ├─ vocab/        ordförrådet, uppdelat per temagrupp
│  ├─ grammar/      en fil per ordklass/kategori
│  ├─ dialogues/    ett träd per .json-fil
│  └─ texts, writing, society, sounds, phrases
└─ pages/           en fil per modul
```

### Talabstraktionen

Hela appen pratar bara med två gränssnitt (`src/lib/speech/types.ts`):

```ts
interface TtsEngine { speak(text, opts?): Promise<void>; stop(): void; isAvailable(): boolean }
interface SttEngine { listen(lang): Promise<{transcript, confidence}>; abort(): void; isAvailable(): boolean }
```

`BrowserTts` och `BrowserStt` använder gratis Web Speech API. Vill du senare byta till betalt moln-tal skriver du `OpenAiTts` / `WhisperStt` mot samma gränssnitt och byter **två rader** i `src/lib/speech/index.ts`. Ingen komponent importerar `speechSynthesis` eller `SpeechRecognition` direkt.

### Typsnitt

Vazirmatn och Source Sans 3 följer med i bygget via `@fontsource` och importeras i `src/index.css` — **inget anrop går till Google Fonts**. Det är medvetet: appen ska fungera helt utan nät efter första besöket, och `fonts.googleapis.com` går inte att lita på överallt där appen används. En blockerad stylesheet hade tyst tagit bort det persiska typsnittet.

### Höger-till-vänster

Gränssnittet är persiskt och RTL. **Svensk text renderas alltid via `<SwedishText>`**, som sätter `dir="ltr"` och `unicode-bidi: isolate` — annars hamnar skiljetecken och siffror fel när ett svenskt ord står mitt i en persisk mening. Det finns ingen svensk sträng i appen som inte går genom den komponenten.

### Uttalsbedömning

Transkriptionen från taligenkänningen jämförs med målordet med **Levenshtein-avstånd**, normaliserat till 0–100 %:

| Poäng | Färg | Text |
|---|---|---|
| ≥ 80 % | grön | «خیلی خوب بود! ✅» |
| 50–79 % | gul | «نزدیک بود! یک بار دیگر گوش کن 🎧» |
| < 50 % | blå | «دوباره امتحان کن — تو می‌توانی 💪» |

Aldrig rött, och ordet "fel" finns inte någonstans i språkfilerna. Under 80 % visas alltid ett konkret tips på persiska om vad hon kan justera.

I samtalsmodulen är matchningen ännu generösare: bästa värdet av Levenshtein och nyckelordstäckning, med 50 % som gräns för att gå vidare.

---

## Hanterade fallgropar

| Problem | Lösning |
|---|---|
| **iOS/Safari saknar `SpeechRecognition`** | Upptäcks vid start. Alla mikrofonknappar döljs helt och ersätts av flerval — i uttalslabbet av en lyssna-och-välj-övning på minimala par. Appen visar aldrig en knapp som inte fungerar. |
| **`getVoices()` är tom vid första anropet** | `BrowserTts` väntar på `voiceschanged` (med timeout). Appen lyssnar också efteråt, så en röst som installeras mitt i en session plockas upp utan omladdning. |
| **Ingen svensk röst installerad** | Uppläsningsknapparna döljs och en vänlig ruta på persiska visar exakt sökväg i telefonens inställningar (Android respektive iPhone). |
| **Mikrofonen kräver säker kontext** | Över vanlig `http` (t.ex. `http://192.168.0.22:5173` när man testar mot telefonen) finns `SpeechRecognition` kvar men `start()` svarar direkt `not-allowed`. `isAvailable()` kräver därför också `window.isSecureContext`, så knapparna döljs och rutan säger "öppna https-länken" i stället för "din webbläsare kan inte spela in". `localhost` räknas som säkert, så utveckling påverkas inte. |
| **Taligenkänningen behöver nätet** | Chrome skickar ljudet till Googles servrar. Nås de inte svarar motorn `network`, och mikrofonknappen visar en förklaring på persiska i stället för att se ut som att den inte gjorde något. Flervalsalternativen fungerar alltid. |
| **Mikrofontillstånd** | Begärs bara inifrån ett tryck, aldrig vid sidladdning. Ett nej hanteras utan krasch — knapparna försvinner och flerval tar över. |
| **iOS spelar inget ljud** | `speechSynthesis.speak()` får bara anropas medan Safari fortfarande är kvar i det tryck som utlöste det. Ett enda `await` innan anropet avslutar den gesten och yttrandet slängs tyst — ingen ljud, inget felmeddelande. Därför är `BrowserTts.speak()` medvetet **inte** `async`, och rösten läses från cache i stället för att inväntas. |
| **`speechSynthesis` fastnar** | `cancel()` före varje `speak()`, en `pause()/resume()`-puls var tionde sekund mot Chromes 15-sekunderstopp, och en tidsgräns som frigör gränssnittet om `onend` aldrig kommer. |
| **Blandad RTL/LTR** | `<SwedishText>` med `dir="ltr"` + `unicode-bidi: isolate` överallt. |
| **localStorage kan rensas** | Export och import av hela framsteget som en JSON-fil under Inställningar. Om lagring är helt blockerad varnar appen och fortsätter i minnet. |

---

## Testa på riktig telefon

1. `npm run build && npm run preview -- --host`
2. Öppna adressen i telefonens webbläsare.
3. Kontrollera:
   - **Android/Chrome:** 🔊 och 🐢 spelar svenska, 🎤 syns och ger poäng.
   - **iPhone/Safari:** inga 🎤-knappar någonstans, flervalsalternativ i stället, och en förklarande ruta på startsidan.
   - Utan svensk röst: inga 🔊-knappar, och rutan med installationsvägen syns.
4. Hörs inget ljud? Gå till **Inställningar → وضعیت گوشی** och tryck på **🔊 تست صدا**. Den visar direkt om telefonen hittar en svensk röst och kan spela upp den.

---

## Tillgänglighet

- Minst 44 × 44 px på allt klickbart (verifierat på alla vyer)
- `aria-label` på varje ikonknapp — `IconButton` kräver en `label`-prop, så det går inte att glömma
- Semantisk HTML, fungerar med tangentbord, synlig fokusram
- Kontrast ≥ 4.5:1 i både ljust och mörkt läge
- Animationer kan stängas av i Inställningar, och respekterar även systemets `prefers-reduced-motion`

---

## Licens och innehåll

Privat projekt. Allt innehåll är skrivet för hand — översättningarna och uttalshjälpen är approximationer gjorda för nybörjare, inte lexikografi. Rätta gärna direkt i datafilerna.
