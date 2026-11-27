import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import { SpeechProvider } from './context/SpeechContext';
import { I18nProvider } from './i18n';
import { DailySession } from './pages/DailySession';
import { Exam } from './pages/Exam';
import { DialogueList, DialoguePlayer } from './pages/Dialogues';
import { Flashcards } from './pages/Flashcards';
import { GrammarIndex, GrammarLesson } from './pages/Grammar';
import { Home } from './pages/Home';
import { PhraseCategories, PhraseList } from './pages/Phrases';
import { PronunciationDrill, PronunciationSounds } from './pages/Pronunciation';
import { Settings } from './pages/Settings';
import { SocietyList, SocietyTopicPage } from './pages/Society';
import { Stats } from './pages/Stats';
import { TextExercise, TextList } from './pages/Texts';
import { WritingExercisePage, WritingList } from './pages/Writing';

/**
 * Routing uses HashRouter on purpose: the build is a plain static bundle, and
 * hash routes work on Netlify, Vercel, GitHub Pages and even from a file://
 * URL without any server-side rewrite rules.
 */
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pass" element={<DailySession />} />

      <Route path="/fraser" element={<PhraseCategories />} />
      <Route path="/fraser/:categoryId" element={<PhraseList />} />

      <Route path="/ordkort" element={<Flashcards />} />

      <Route path="/uttal" element={<PronunciationSounds />} />
      <Route path="/uttal/:soundId" element={<PronunciationDrill />} />

      <Route path="/grammatik" element={<GrammarIndex />} />
      <Route path="/grammatik/:ruleId" element={<GrammarLesson />} />

      <Route path="/texter" element={<TextList />} />
      <Route path="/texter/:textId" element={<TextExercise />} />

      <Route path="/samtal" element={<DialogueList />} />
      <Route path="/samtal/:dialogueId" element={<DialoguePlayer />} />

      <Route path="/skriva" element={<WritingList />} />
      <Route path="/skriva/:exerciseId" element={<WritingExercisePage />} />

      <Route path="/samhalle" element={<SocietyList />} />
      <Route path="/samhalle/:topicId" element={<SocietyTopicPage />} />

      <Route path="/prov" element={<Exam />} />

      <Route path="/framsteg" element={<Stats />} />
      <Route path="/installningar" element={<Settings />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

/** Bridges the stored language setting into the i18n provider. */
function LocalizedApp() {
  const { settings } = useSettings();
  return (
    <I18nProvider lang={settings.lang}>
      <SpeechProvider>
        <ProgressProvider>
          <HashRouter>
            <AppRoutes />
          </HashRouter>
        </ProgressProvider>
      </SpeechProvider>
    </I18nProvider>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <LocalizedApp />
    </SettingsProvider>
  );
}
