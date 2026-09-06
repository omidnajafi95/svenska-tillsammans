/**
 * Thin localStorage layer.
 *
 * Everything the app remembers goes through here, for three reasons:
 *  1. localStorage throws in private mode / when site data is blocked, so every
 *     access is wrapped and falls back to an in-memory map.
 *  2. It gives one place to version the schema.
 *  3. It makes export/import a one-liner (the brief requires it - localStorage
 *     can be cleared and years of progress must not vanish with it).
 */

const PREFIX = 'svtill:';
export const STORAGE_VERSION = 1;

/** Used when localStorage is unavailable, so the app still works this session. */
const memoryFallback = new Map<string, string>();
let storageWorks: boolean | null = null;

function canUseStorage(): boolean {
  if (storageWorks !== null) return storageWorks;
  try {
    const probe = `${PREFIX}__probe__`;
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    storageWorks = true;
  } catch {
    storageWorks = false;
  }
  return storageWorks;
}

export function readRaw(key: string): string | null {
  if (!canUseStorage()) return memoryFallback.get(PREFIX + key) ?? null;
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

export function writeRaw(key: string, value: string): void {
  if (!canUseStorage()) {
    memoryFallback.set(PREFIX + key, value);
    return;
  }
  try {
    window.localStorage.setItem(PREFIX + key, value);
  } catch {
    // Quota exceeded or storage blocked mid-session - degrade quietly rather
    // than crashing a lesson the learner is in the middle of.
    memoryFallback.set(PREFIX + key, value);
  }
}

export function removeRaw(key: string): void {
  memoryFallback.delete(PREFIX + key);
  if (!canUseStorage()) return;
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch {
    /* ignore */
  }
}

/** Read + JSON.parse with a fallback value if anything is missing or corrupt. */
export function load<T>(key: string, fallback: T): T {
  const raw = readRaw(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function save<T>(key: string, value: T): void {
  writeRaw(key, JSON.stringify(value));
}

/** Every key the app owns, so export/import and reset stay exhaustive. */
export const KEYS = {
  settings: 'settings',
  progress: 'progress',
  srs: 'srs',
  phraseStats: 'phraseStats',
  pronunciation: 'pronunciation',
  dialogues: 'dialogues',
} as const;

export type StorageKey = (typeof KEYS)[keyof typeof KEYS];

export interface ExportBundle {
  app: 'svenska-tillsammans';
  version: number;
  exportedAt: string;
  data: Record<string, unknown>;
}

/** Collect every stored value into one JSON bundle for download. */
export function exportAll(): ExportBundle {
  const data: Record<string, unknown> = {};
  for (const key of Object.values(KEYS)) {
    const raw = readRaw(key);
    if (raw !== null) {
      try {
        data[key] = JSON.parse(raw);
      } catch {
        /* skip corrupt entries rather than aborting the whole export */
      }
    }
  }
  return {
    app: 'svenska-tillsammans',
    version: STORAGE_VERSION,
    exportedAt: new Date().toISOString(),
    data,
  };
}

/**
 * Restore a previously exported bundle.
 * Returns false when the file is not one of ours, so the UI can say so
 * instead of silently wiping good progress.
 */
export function importAll(bundle: unknown): boolean {
  if (typeof bundle !== 'object' || bundle === null) return false;
  const candidate = bundle as Partial<ExportBundle>;
  if (candidate.app !== 'svenska-tillsammans') return false;
  if (typeof candidate.data !== 'object' || candidate.data === null) return false;

  for (const key of Object.values(KEYS)) {
    const value = (candidate.data as Record<string, unknown>)[key];
    if (value !== undefined) {
      writeRaw(key, JSON.stringify(value));
    }
  }
  return true;
}

/** Wipe everything the app stored. Used by the "start over" button. */
export function clearAll(): void {
  for (const key of Object.values(KEYS)) removeRaw(key);
}

/** True when progress is only kept for this session (private mode etc.). */
export function isEphemeral(): boolean {
  return !canUseStorage();
}
