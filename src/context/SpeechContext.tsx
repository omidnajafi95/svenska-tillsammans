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
import {
  detectCapabilities,
  getStt,
  getTts,
  SttError,
  UNKNOWN_CAPABILITIES,
  type SpeakOptions,
  type SpeechCapabilities,
  type SttFailure,
  type SttResult,
} from '../lib/speech';

/** Playback rate for the "listen slowly" turtle button. */
export const SLOW_RATE = 0.6;

interface SpeechContextValue {
  capabilities: SpeechCapabilities;
  /** True once the capability probe has finished. */
  ready: boolean;
  /** Text currently being spoken, or null. Lets buttons show an active state. */
  speakingText: string | null;
  listening: boolean;
  speak: (text: string, opts?: SpeakOptions) => Promise<void>;
  speakSlowly: (text: string) => Promise<void>;
  stopSpeaking: () => void;
  /** Resolves with the transcript, or throws an SttError with a reason. */
  listen: () => Promise<SttResult>;
  cancelListening: () => void;
  /** Set after a refused microphone prompt so the UI can explain once. */
  lastSttFailure: SttFailure | null;
  clearSttFailure: () => void;
}

const SpeechContext = createContext<SpeechContextValue | null>(null);

export function SpeechProvider({ children }: { children: ReactNode }) {
  const [capabilities, setCapabilities] = useState<SpeechCapabilities>(UNKNOWN_CAPABILITIES);
  const [ready, setReady] = useState(false);
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [lastSttFailure, setLastSttFailure] = useState<SttFailure | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    let cancelled = false;

    detectCapabilities().then((caps) => {
      if (cancelled) return;
      setCapabilities(caps);
      setReady(true);
    });

    // Some Android builds populate the voice list only after a while; re-probe
    // when the browser tells us the list changed so a Swedish voice installed
    // mid-session is picked up without a reload.
    const onVoicesChanged = () => {
      detectCapabilities().then((caps) => {
        if (!cancelled) setCapabilities(caps);
      });
    };
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener('voiceschanged', onVoicesChanged);
    }

    return () => {
      cancelled = true;
      mounted.current = false;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged);
      }
      getTts().stop();
      getStt().abort();
    };
  }, []);

  // Stop any audio when the app is backgrounded - a phone that keeps talking
  // from a locked screen is alarming.
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === 'hidden') {
        getTts().stop();
        getStt().abort();
        setSpeakingText(null);
        setListening(false);
      }
    };
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, []);

  const speak = useCallback(async (text: string, opts?: SpeakOptions) => {
    if (!text.trim()) return;
    setSpeakingText(text);
    try {
      await getTts().speak(text, opts);
    } finally {
      if (mounted.current) setSpeakingText(null);
    }
  }, []);

  const speakSlowly = useCallback(
    (text: string) => speak(text, { rate: SLOW_RATE }),
    [speak],
  );

  const stopSpeaking = useCallback(() => {
    getTts().stop();
    setSpeakingText(null);
  }, []);

  const listen = useCallback(async (): Promise<SttResult> => {
    // Never listen while the phone is still talking - it hears itself.
    getTts().stop();
    setSpeakingText(null);
    setLastSttFailure(null);
    setListening(true);
    try {
      const result = await getStt().listen('sv-SE');
      return result;
    } catch (error) {
      const reason: SttFailure = error instanceof SttError ? error.reason : 'unknown';
      if (mounted.current) {
        setLastSttFailure(reason);
        if (reason === 'not-allowed') {
          setCapabilities((prev) => ({ ...prev, micDenied: true }));
        }
      }
      throw error;
    } finally {
      if (mounted.current) setListening(false);
    }
  }, []);

  const cancelListening = useCallback(() => {
    getStt().abort();
    setListening(false);
  }, []);

  const clearSttFailure = useCallback(() => setLastSttFailure(null), []);

  const value = useMemo<SpeechContextValue>(
    () => ({
      capabilities,
      ready,
      speakingText,
      listening,
      speak,
      speakSlowly,
      stopSpeaking,
      listen,
      cancelListening,
      lastSttFailure,
      clearSttFailure,
    }),
    [
      capabilities,
      ready,
      speakingText,
      listening,
      speak,
      speakSlowly,
      stopSpeaking,
      listen,
      cancelListening,
      lastSttFailure,
      clearSttFailure,
    ],
  );

  return <SpeechContext.Provider value={value}>{children}</SpeechContext.Provider>;
}

export function useSpeech(): SpeechContextValue {
  const context = useContext(SpeechContext);
  if (!context) throw new Error('useSpeech must be used inside <SpeechProvider>');
  return context;
}

/**
 * Convenience flag used all over the UI: can this phone actually score spoken
 * answers? When false, every module falls back to multiple choice.
 */
export function useCanListen(): boolean {
  const { capabilities } = useSpeech();
  return capabilities.sttSupported && !capabilities.micDenied;
}
