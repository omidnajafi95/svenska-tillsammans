import type { Dict } from './fa';
import type { LangMeta } from './types';

/**
 * Swedish interface strings.
 *
 * Persian is the app's default; Swedish is here so that a Swedish-speaking
 * partner can sit next to her and follow along, and so the app can be shown to
 * a teacher. The `Dict` annotation makes TypeScript fail the build if a key
 * exists in fa.ts but is missing here.
 */

/** Swedish uses ordinary Latin digits - the identity function keeps the shape. */
function svDigits(value: number | string): string {
  return String(value);
}

const meta: LangMeta = {
  code: 'sv',
  name: 'Svenska',
  dir: 'ltr',
  htmlLang: 'sv',
  num: svDigits,
};

const sv: Dict = {
  meta,

  common: {
    appName: 'Svenska tillsammans',
    back: 'Tillbaka',
    next: 'Nästa',
    previous: 'Föregående',
    done: 'Klart',
    cancel: 'Avbryt',
    close: 'Stäng',
    continueLabel: 'Fortsätt',
    start: 'Börja',
    tryAgain: 'En gång till',
    listen: 'Lyssna',
    listenSlow: 'Långsamt',
    sayIt: 'Säg efter mig',
    stopSpeaking: 'Stoppa ljudet',
    stopListening: 'Stoppa inspelningen',
    showAnswer: 'Visa svaret',
    loading: 'Ett ögonblick…',
    skip: 'Inte nu',
    home: 'Hem',
    settings: 'Inställningar',
    stats: 'Framsteg',
    save: 'Spara',
    yes: 'Ja',
    no: 'Nej',
    listening: 'Jag lyssnar…',
    counter: (current: number, total: number) => `${current} av ${total}`,
    percent: (value: number) => `${value} %`,
    days: (n: number) => (n === 1 ? '1 dag' : `${n} dagar`),
    words: (n: number) => (n === 1 ? '1 ord' : `${n} ord`),
    phrasesCount: (n: number) => (n === 1 ? '1 fras' : `${n} fraser`),
  },

  home: {
    greetingMorning: 'God morgon!',
    greetingDay: 'Hej och välkommen!',
    greetingEvening: 'God kväll!',
    subtitle: 'Vi tar några små steg tillsammans i dag',
    phraseOfDay: 'Dagens fras',
    startSession: 'Börja dagens pass',
    sessionHint: 'Fem minuter · 3 nya ord, 5 repetitioner, 1 uttalsövning',
    continueSession: 'Fortsätt dagens pass',
    doneToday: 'Dagens pass är klart 🌿',
    doneTodayAgain: 'Öva lite till',
    streakLabel: 'Dagar i rad',
    streakZero: 'Låt i dag bli dag ett',
    streakNudge: 'Lite varje dag – det räcker',
    streakBack: 'Välkommen tillbaka! Vi fortsätter härifrån',
    modules: 'Delar',
  },

  modules: {
    phrases: { title: 'Vardagsfraser', subtitle: 'Sådant som behövs varje dag' },
    flashcards: { title: 'Ordkort', subtitle: 'Lär in orden lite i taget' },
    pronunciation: { title: 'Uttalslabbet', subtitle: 'Svenskans svåra ljud' },
    dialogues: { title: 'Samtal', subtitle: 'Öva riktiga samtal' },
  },

  session: {
    title: 'Dagens pass',
    stepNewWords: 'Nya ord',
    stepReview: 'Repetition',
    stepPronunciation: 'Uttal',
    stepOf: (current: number, total: number) => `Steg ${current} av ${total}`,
    finishTitle: 'Bra jobbat! Dagens pass är klart',
    finishSubtitle: 'Det är de små stegen som bygger ett språk',
    finishStreak: (n: number) => `${n} dagar i rad – fantastiskt`,
    backHome: 'Tillbaka hem',
    keepGoing: 'Öva lite till',
    nothingDue: 'Inget att repetera i dag. Vill du titta på nya ord i stället?',
  },

  phrases: {
    title: 'Vardagsfraser',
    subtitle: 'Välj en kategori',
    pronunciationHelp: 'Uttal',
    meaning: 'Betydelse',
    searchPlaceholder: 'Sök bland fraserna…',
    noResults: 'Inget hittades. Prova ett annat ord.',
    practiceThis: 'Öva den här frasen',
    categoryCount: (n: number) => (n === 1 ? '1 fras' : `${n} fraser`),
    backToCategories: 'Alla kategorier',
  },

  flashcards: {
    title: 'Ordkort',
    subtitle: 'Tryck på kortet för att vända det',
    tapToFlip: 'Tryck på kortet för att se betydelsen',
    hard: 'Svårt',
    ok: 'Okej',
    easy: 'Lätt',
    dueToday: 'Att repetera',
    newWords: 'Nya ord',
    introduced: 'Påbörjade',
    mastered: 'Sitter',
    remaining: (n: number) => (n === 1 ? '1 kort kvar' : `${n} kort kvar`),
    emptyTitle: 'Allt är i ordning',
    emptyBody: 'Du har inget att repetera i dag. Kom tillbaka i morgon, eller börja med nya ord.',
    startNew: 'Börja med nya ord',
    finishTitle: 'Dagens kort är klara',
    finishBody: (n: number) => `Du repeterade ${n} kort`,
    example: 'Exempel',
    chooseTheme: 'Tema',
    allThemes: 'Alla teman',
    partOfSpeech: 'Ordklass',
  },

  pronunciation: {
    title: 'Uttalslabbet',
    subtitle: 'Ljud som är svåra för persisktalande',
    commonMistake: 'Vanligt fel',
    howToSay: 'Så här gör du',
    minimalPairs: 'Minimala par',
    minimalPairsHint: 'De här orden skiljer sig på ett enda ljud – men betyder helt olika saker',
    exampleWords: 'Övningsord',
    listenFirst: 'Lyssna först',
    nowYouSay: 'Nu säger du',
    iHeard: 'Jag hörde',
    resultGood: 'Väldigt bra! ✅',
    resultAlmost: 'Nästan! Lyssna en gång till 🎧',
    resultAgain: 'Försök igen – du klarar det 💪',
    tipLabel: 'Ett litet tips',
    nextWord: 'Nästa ord',
    finishTitle: 'Du har övat det här ljudet',
    finishBody: (score: number) => `Ditt snitt: ${score} %`,
    chooseSound: 'Välj ett ljud',
    listenChoicePrompt: 'Vilket ord hörde du?',
    listenChoiceHint: 'Telefonen kan inte spela in, så vi övar med örat i stället',
    correctChoice: 'Du hörde rätt! ✅',
    tryChoiceAgain: 'Lyssna en gång till 🎧',
    attempts: (n: number) => (n === 1 ? 'Övad 1 gång' : `Övad ${n} gånger`),
  },

  dialogues: {
    title: 'Samtal',
    subtitle: 'Välj en situation och prata',
    partnerSays: 'Hen säger',
    youSay: 'Du säger',
    chooseReply: 'Välj ett svar',
    orSpeak: 'eller säg det själv',
    speakInstead: 'Jag vill säga det själv',
    chooseInstead: 'Jag väljer bland alternativen',
    summaryTitle: 'Samtalet är slut',
    summarySubtitle: 'De här fraserna använde du i dag',
    replay: 'En gång till',
    startDialogue: 'Börja samtalet',
    finish: 'Avsluta',
    difficultyEasy: 'Enkel',
    difficultyMedium: 'Medel',
    turnsLabel: (n: number) => (n === 1 ? '1 replik' : `${n} repliker`),
    completedBadge: 'Klar',
    goodEnough: 'Bra! ✅',
    closeEnough: 'Nästan – det godkänner vi 🙂',
    letsTryChoice: 'Det gör inget. Välj bland de här i stället.',
  },

  stats: {
    title: 'Dina framsteg',
    subtitle: 'Bara för uppmuntran – ingen annan ser det här',
    currentStreak: 'Dagar i rad',
    longestStreak: 'Bästa raden',
    daysStudied: 'Övningsdagar',
    wordsIntroduced: 'Påbörjade ord',
    wordsMastered: 'Ord som sitter',
    totalReviews: 'Repetitioner totalt',
    phrasesPracticed: 'Övade fraser',
    pronunciationAttempts: 'Uttalsövningar',
    averageScore: 'Uttalssnitt',
    dialoguesDone: 'Genomförda samtal',
    lastSevenDays: 'Senaste sju dagarna',
    emptyBody: 'Det finns inget att visa än. Börja med ditt första pass!',
  },

  settings: {
    title: 'Inställningar',
    language: 'Appens språk',
    languageFa: 'Persiska',
    languageSv: 'Svenska',
    theme: 'Utseende',
    themeAuto: 'Som telefonen',
    themeLight: 'Ljust',
    themeDark: 'Mörkt',
    animations: 'Animationer',
    animationsHint: 'Stäng av om rörelser på skärmen stör dig',
    on: 'På',
    off: 'Av',
    speechRate: 'Normal uppläsningshastighet',
    speechRateHint: 'Sköldpaddsknappen är alltid långsammare',
    dataTitle: 'Säkerhetskopia',
    dataHint: 'Om webbläsarens data rensas försvinner dina framsteg. Spara en kopia då och då.',
    exportButton: 'Spara framsteg till en fil',
    importButton: 'Återställ från fil',
    importSuccess: 'Dina framsteg är tillbaka ✅',
    importFail: 'Den här filen hör inte till appen.',
    resetTitle: 'Börja om',
    resetButton: 'Radera alla framsteg',
    resetConfirm: 'Är du säker? Alla kort och dagar i rad försvinner.',
    resetDone: 'Allt är raderat.',
    deviceTitle: 'Telefonens status',
    testSound: 'Testa ljudet',
    testSoundHint: 'Hör du inget: höj volymen, stäng av ljudlöst läge, och kontrollera att en svensk röst är installerad.',
    testSoundText: 'Hej! Det här är svenska.',
    voiceOk: (name: string) => `Svensk röst hittad: ${name}`,
    voiceMissing: 'Ingen svensk röst är installerad på telefonen',
    ttsMissing: 'Den här webbläsaren kan inte läsa upp text',
    sttOk: 'Mikrofonen fungerar',
    sttMissing: 'Den här webbläsaren kan inte spela in tal',
    storageEphemeral: 'Webbläsaren tillåter inte lagring – framstegen finns bara tills appen stängs.',
    aboutTitle: 'Om appen',
    aboutBody:
      'Den här appen är byggd med kärlek, för att göra svenskan lite varmare och mindre stressig. Allt stannar på den här telefonen och skickas ingenstans.',
    installTitle: 'Lägg till på hemskärmen',
    installBody:
      'Välj "Lägg till på hemskärmen" i webbläsarens meny, så öppnas appen som en riktig app.',
  },

  speech: {
    noVoiceTitle: 'Ingen svensk röst installerad',
    noVoiceBody:
      'Appen kan läsa upp svenskan för dig, men först behöver telefonen en svensk röst. Tills dess kan du läsa texten och uttalshjälpen.',
    noVoiceAndroid:
      'Android: Inställningar → Allmän hantering → Språk → Text till tal → Installera röstdata → Svenska',
    noVoiceIos: 'iPhone: Inställningar → Hjälpmedel → Uppläst innehåll → Röster → Svenska',
    noVoiceDismiss: 'Okej, jag förstår',
    micTitle: 'Tillstånd för mikrofonen',
    micBody:
      'För att jag ska höra ditt uttal frågar webbläsaren en gång om lov. Om du svarade nej kan du ge tillstånd igen i webbläsarens inställningar.',
    micDeniedShort: 'Mikrofonen är inte tillgänglig – vi övar med alternativ i stället',
    httpTitle: 'Mikrofonen kräver en säker länk',
    httpBody:
      'Sidan är öppnad över "http", och då tillåter webbläsaren ingen mikrofon. Har du en länk som börjar med "https" - öppna den i stället, så aktiveras taluppgifterna. Tills dess fungerar allt med flervalsalternativ.',
    sttUnsupportedTitle: 'Den här webbläsaren kan inte spela in',
    sttUnsupportedBody:
      'Safari på iPhone kan inte spela in tal. Ingen fara – alla övningar fungerar även med flervalsalternativ. Vill du få ditt uttal bedömt kan du öppna samma länk i Chrome.',
    noSpeechHeard: 'Jag hörde inget. Prata lite närmare och försök igen.',
    networkError: 'Det behövs internet för att höra din röst.',
    genericError: 'Något litet gick fel. Försök igen.',
    tapToSpeak: 'Tryck på knappen för att prata',
  },

  a11y: {
    listenTo: (text: string) => `Lyssna på ${text}`,
    listenSlowlyTo: (text: string) => `Lyssna långsamt på ${text}`,
    recordYourVoice: 'Spela in din röst',
    flipCard: 'Vänd kortet',
    goBack: 'Tillbaka till föregående sida',
    openModule: (name: string) => `Öppna ${name}`,
    progressBar: 'Förloppsindikator',
  },

  offline: {
    ready: 'Appen är klar och fungerar även utan internet 🌿',
    updateAvailable: 'En ny version är redo',
    updateAction: 'Uppdatera',
  },
};

export default sv;
