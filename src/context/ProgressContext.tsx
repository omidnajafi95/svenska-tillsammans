import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { addDays, toDayKey, type DayKey } from '../lib/date';
import { KEYS, load, save } from '../lib/storage';
import { newCardState, reviewCard, type CardState, type Grade } from '../lib/srs';

/**
 * Everything the app remembers about the learner, in one place.
 *
 * Split into two stored blobs so a big SRS map never has to be rewritten just
 * because a streak ticked over:
 *   KEYS.srs      -> per-card scheduling state
 *   KEYS.progress -> streak, per-day activity, counters
 */

export interface DayActivity {
  reviews: number;
  phrases: number;
  pronunciationAttempts: number;
  pronunciationScoreSum: number;
  dialogues: number;
  /** Grammar exercises answered that day. */
  grammar: number;
  /** Reading/listening questions answered that day. */
  texts: number;
  /** True once the guided "dagens pass" was completed that day. */
  sessionDone: boolean;
}

export interface Progress {
  currentStreak: number;
  longestStreak: number;
  lastActiveDay: DayKey | null;
  days: Record<DayKey, DayActivity>;
  /** Phrase ids the learner has listened to or practised at least once. */
  phrasesSeen: string[];
  /** Dialogue ids completed at least once. */
  dialoguesCompleted: string[];
  /** Per-sound attempt counts for the pronunciation lab. */
  soundAttempts: Record<string, number>;
  /** Grammar rule id -> best score (0-100) on its exercises. */
  grammarScores: Record<string, number>;
  /** Reading/listening text ids answered at least once. */
  textsCompleted: string[];
}

const EMPTY_DAY: DayActivity = {
  reviews: 0,
  phrases: 0,
  pronunciationAttempts: 0,
  pronunciationScoreSum: 0,
  dialogues: 0,
  grammar: 0,
  texts: 0,
  sessionDone: false,
};

const DEFAULT_PROGRESS: Progress = {
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDay: null,
  days: {},
  phrasesSeen: [],
  dialoguesCompleted: [],
  soundAttempts: {},
  grammarScores: {},
  textsCompleted: [],
};

interface ProgressContextValue {
  progress: Progress;
  srs: Record<string, CardState>;
  today: DayKey;
  /** Today's activity row, always defined. */
  todayActivity: DayActivity;
  gradeCard: (cardId: string, grade: Grade) => void;
  /** Introduce a card that has never been seen (creates its SRS state). */
  introduceCard: (cardId: string) => void;
  markPhrasePractised: (phraseId: string) => void;
  recordPronunciation: (soundId: string, score: number) => void;
  markDialogueCompleted: (dialogueId: string) => void;
  /** Record the result of a grammar drill; keeps the best score. */
  recordGrammar: (ruleId: string, score: number, answered: number) => void;
  markTextCompleted: (textId: string) => void;
  markSessionDone: () => void;
  /** Re-read from storage - used after importing a backup file. */
  reload: () => void;
  resetAll: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadProgress(): Progress {
  return { ...DEFAULT_PROGRESS, ...load<Partial<Progress>>(KEYS.progress, {}) };
}

function loadSrs(): Record<string, CardState> {
  return load<Record<string, CardState>>(KEYS.srs, {});
}

/**
 * Advance the streak for "the learner did something today".
 * Yesterday -> +1. Today -> unchanged. Any older gap -> restart at 1.
 * There is no punishment anywhere: a broken streak simply starts again.
 */
function touchStreak(progress: Progress, today: DayKey): Progress {
  if (progress.lastActiveDay === today) return progress;

  const yesterday = addDays(today, -1);
  const currentStreak = progress.lastActiveDay === yesterday ? progress.currentStreak + 1 : 1;

  return {
    ...progress,
    currentStreak,
    longestStreak: Math.max(progress.longestStreak, currentStreak),
    lastActiveDay: today,
  };
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [srs, setSrs] = useState<Record<string, CardState>>(loadSrs);
  const [today, setToday] = useState<DayKey>(() => toDayKey());
  const saveTimer = useRef<number | null>(null);

  // The app can sit open across midnight; re-evaluate "today" when it comes
  // back to the foreground so due cards appear without a reload.
  useEffect(() => {
    const refresh = () => setToday(toDayKey());
    document.addEventListener('visibilitychange', refresh);
    const interval = window.setInterval(refresh, 60_000);
    return () => {
      document.removeEventListener('visibilitychange', refresh);
      window.clearInterval(interval);
    };
  }, []);

  // Debounce writes: a flashcard session can grade a card every second or two.
  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      save(KEYS.progress, progress);
      save(KEYS.srs, srs);
    }, 250);
    return () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
    };
  }, [progress, srs]);

  // Flush immediately when the app is backgrounded - a phone may kill the tab.
  useEffect(() => {
    const flush = () => {
      save(KEYS.progress, progress);
      save(KEYS.srs, srs);
    };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', flush);
    return () => {
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', flush);
    };
  }, [progress, srs]);

  const updateDay = useCallback(
    (patch: (day: DayActivity) => DayActivity) => {
      setProgress((prev) => {
        const day = prev.days[today] ?? EMPTY_DAY;
        const withStreak = touchStreak(prev, today);
        return {
          ...withStreak,
          days: { ...withStreak.days, [today]: patch(day) },
        };
      });
    },
    [today],
  );

  const introduceCard = useCallback(
    (cardId: string) => {
      setSrs((prev) => (prev[cardId] ? prev : { ...prev, [cardId]: newCardState(today) }));
    },
    [today],
  );

  const gradeCard = useCallback(
    (cardId: string, grade: Grade) => {
      setSrs((prev) => {
        const state = prev[cardId] ?? newCardState(today);
        return { ...prev, [cardId]: reviewCard(state, grade, today) };
      });
      updateDay((day) => ({ ...day, reviews: day.reviews + 1 }));
    },
    [today, updateDay],
  );

  const markPhrasePractised = useCallback(
    (phraseId: string) => {
      setProgress((prev) => {
        if (prev.phrasesSeen.includes(phraseId)) return prev;
        return { ...prev, phrasesSeen: [...prev.phrasesSeen, phraseId] };
      });
      updateDay((day) => ({ ...day, phrases: day.phrases + 1 }));
    },
    [updateDay],
  );

  const recordPronunciation = useCallback(
    (soundId: string, score: number) => {
      setProgress((prev) => ({
        ...prev,
        soundAttempts: {
          ...prev.soundAttempts,
          [soundId]: (prev.soundAttempts[soundId] ?? 0) + 1,
        },
      }));
      updateDay((day) => ({
        ...day,
        pronunciationAttempts: day.pronunciationAttempts + 1,
        pronunciationScoreSum: day.pronunciationScoreSum + score,
      }));
    },
    [updateDay],
  );

  const markDialogueCompleted = useCallback(
    (dialogueId: string) => {
      setProgress((prev) =>
        prev.dialoguesCompleted.includes(dialogueId)
          ? prev
          : { ...prev, dialoguesCompleted: [...prev.dialoguesCompleted, dialogueId] },
      );
      updateDay((day) => ({ ...day, dialogues: day.dialogues + 1 }));
    },
    [updateDay],
  );

  const recordGrammar = useCallback(
    (ruleId: string, score: number, answered: number) => {
      setProgress((prev) => ({
        ...prev,
        grammarScores: {
          ...prev.grammarScores,
          // Keep her best result - a drill retaken and half-finished should
          // never look like she got worse.
          [ruleId]: Math.max(prev.grammarScores[ruleId] ?? 0, score),
        },
      }));
      updateDay((day) => ({ ...day, grammar: day.grammar + answered }));
    },
    [updateDay],
  );

  const markTextCompleted = useCallback(
    (textId: string) => {
      setProgress((prev) =>
        prev.textsCompleted.includes(textId)
          ? prev
          : { ...prev, textsCompleted: [...prev.textsCompleted, textId] },
      );
      updateDay((day) => ({ ...day, texts: day.texts + 1 }));
    },
    [updateDay],
  );

  const markSessionDone = useCallback(() => {
    updateDay((day) => ({ ...day, sessionDone: true }));
  }, [updateDay]);

  const reload = useCallback(() => {
    setProgress(loadProgress());
    setSrs(loadSrs());
  }, []);

  const resetAll = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    setSrs({});
    save(KEYS.progress, DEFAULT_PROGRESS);
    save(KEYS.srs, {});
  }, []);

  const todayActivity = progress.days[today] ?? EMPTY_DAY;

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      srs,
      today,
      todayActivity,
      gradeCard,
      introduceCard,
      markPhrasePractised,
      recordPronunciation,
      markDialogueCompleted,
      recordGrammar,
      markTextCompleted,
      markSessionDone,
      reload,
      resetAll,
    }),
    [
      progress,
      srs,
      today,
      todayActivity,
      gradeCard,
      introduceCard,
      markPhrasePractised,
      recordPronunciation,
      markDialogueCompleted,
      recordGrammar,
      markTextCompleted,
      markSessionDone,
      reload,
      resetAll,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress must be used inside <ProgressProvider>');
  return context;
}

export { EMPTY_DAY };
