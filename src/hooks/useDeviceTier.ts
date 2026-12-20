import { useCallback, useSyncExternalStore } from 'react';

export type MotionTier = 'high' | 'mid' | 'low';
export type MotionPref = 'auto' | 'reduced' | 'full';

export interface DeviceTierSnapshot {
  tier: MotionTier;
  preference: MotionPref;
  prefersReducedMotion: boolean;
  saveData: boolean;
  canHoverFine: boolean;
  allowPreloader: boolean;
  allowScrollParallax: boolean;
  allow3DTilt: boolean;
  allowMagnetic: boolean;
  allowAmbientCanvas: boolean;
  allowBackdropBlur: boolean;
}

export interface DeviceTierState extends DeviceTierSnapshot {
  setPreference: (pref: MotionPref) => void;
  markPreloaderSeen: () => void;
}

interface NetworkInformationLike extends EventTarget {
  readonly saveData?: boolean;
  readonly effectiveType?: 'slow-2g' | '2g' | '3g' | '4g';
}

interface NavigatorWithHints extends Navigator {
  readonly deviceMemory?: number;
  readonly connection?: NetworkInformationLike;
  readonly mozConnection?: NetworkInformationLike;
  readonly webkitConnection?: NetworkInformationLike;
}

const PREF_STORAGE_KEY = 'matina:v1:motion_pref';
const PRELOADER_SESSION_KEY = 'matina:v1:silk_revealed';

const SSR_SNAPSHOT: DeviceTierSnapshot = {
  tier: 'mid',
  preference: 'auto',
  prefersReducedMotion: false,
  saveData: false,
  canHoverFine: false,
  allowPreloader: false,
  allowScrollParallax: true,
  allow3DTilt: false,
  allowMagnetic: false,
  allowAmbientCanvas: false,
  allowBackdropBlur: true,
};

function getConnection(): NetworkInformationLike | undefined {
  if (typeof navigator === 'undefined') return undefined;
  const nav = navigator as NavigatorWithHints;
  return nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
}

function readPreference(): MotionPref {
  if (typeof window === 'undefined') return 'auto';
  try {
    const raw = window.localStorage.getItem(PREF_STORAGE_KEY);
    if (raw === 'auto' || raw === 'reduced' || raw === 'full') return raw;
  } catch {
    // Ignore storage access errors
  }
  return 'auto';
}

function hasSeenPreloader(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.location.search.includes('skipIntro');
  } catch {
    return false;
  }
}

function matchMediaSafe(query: string): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(query).matches;
}

function resolveTier(
  preference: MotionPref,
  prefersReducedMotion: boolean,
  saveData: boolean
): MotionTier {
  if (prefersReducedMotion) return 'low';
  if (preference === 'reduced') return 'low';
  if (preference === 'full') return 'high';

  const nav = navigator as NavigatorWithHints;
  const connection = getConnection();
  const effectiveType = connection?.effectiveType;
  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : undefined;
  const memory = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : undefined;
  const isCoarsePointer = matchMediaSafe('(pointer: coarse)');

  if (
    saveData ||
    effectiveType === 'slow-2g' ||
    effectiveType === '2g' ||
    (cores !== undefined && cores <= 2) ||
    (memory !== undefined && memory <= 2)
  ) {
    return 'low';
  }

  if (isCoarsePointer && ((cores !== undefined && cores <= 4) || (memory !== undefined && memory <= 4))) {
    return 'mid';
  }

  return 'high';
}

function computeSnapshot(): DeviceTierSnapshot {
  if (typeof window === 'undefined') return SSR_SNAPSHOT;

  const preference = readPreference();
  const prefersReducedMotion = matchMediaSafe('(prefers-reduced-motion: reduce)');
  const saveData = Boolean(getConnection()?.saveData);
  const canHoverFine = matchMediaSafe('(hover: hover) and (pointer: fine)');
  const tier = resolveTier(preference, prefersReducedMotion, saveData);

  if (document.documentElement.dataset.motionTier !== tier) {
    document.documentElement.dataset.motionTier = tier;
  }

  const isFirstVisit = !hasSeenPreloader();

  return {
    tier,
    preference,
    prefersReducedMotion,
    saveData,
    canHoverFine,
    allowPreloader: tier !== 'low' && isFirstVisit,
    allowScrollParallax: tier !== 'low',
    allow3DTilt: tier === 'high' && canHoverFine,
    allowMagnetic: tier !== 'low' && canHoverFine,
    allowAmbientCanvas: tier !== 'low' && !saveData,
    allowBackdropBlur: tier !== 'low',
  };
}

let cachedSnapshot: DeviceTierSnapshot | null = null;
const listeners = new Set<() => void>();
let cleanupEnvListeners: (() => void) | null = null;

function isSameSnapshot(a: DeviceTierSnapshot, b: DeviceTierSnapshot): boolean {
  return (
    a.tier === b.tier &&
    a.preference === b.preference &&
    a.prefersReducedMotion === b.prefersReducedMotion &&
    a.saveData === b.saveData &&
    a.canHoverFine === b.canHoverFine &&
    a.allowPreloader === b.allowPreloader
  );
}

function notifyIfChanged(): void {
  const next = computeSnapshot();
  if (!cachedSnapshot || !isSameSnapshot(cachedSnapshot, next)) {
    cachedSnapshot = next;
    for (const listener of listeners) listener();
  }
}

function bindEnvListeners(): void {
  if (cleanupEnvListeners || typeof window === 'undefined') return;

  const reducedMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const coarseMq = window.matchMedia?.('(pointer: coarse)');
  const hoverFineMq = window.matchMedia?.('(hover: hover) and (pointer: fine)');
  const connection = getConnection();

  const onStorage = (e: StorageEvent) => {
    if (e.key === PREF_STORAGE_KEY || e.key === null) notifyIfChanged();
  };

  reducedMq?.addEventListener?.('change', notifyIfChanged);
  coarseMq?.addEventListener?.('change', notifyIfChanged);
  hoverFineMq?.addEventListener?.('change', notifyIfChanged);
  connection?.addEventListener?.('change', notifyIfChanged);
  window.addEventListener('storage', onStorage);

  cleanupEnvListeners = () => {
    reducedMq?.removeEventListener?.('change', notifyIfChanged);
    coarseMq?.removeEventListener?.('change', notifyIfChanged);
    hoverFineMq?.removeEventListener?.('change', notifyIfChanged);
    connection?.removeEventListener?.('change', notifyIfChanged);
    window.removeEventListener('storage', onStorage);
    cleanupEnvListeners = null;
  };
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  bindEnvListeners();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && cleanupEnvListeners) {
      cleanupEnvListeners();
    }
  };
}

function getSnapshot(): DeviceTierSnapshot {
  if (!cachedSnapshot) {
    cachedSnapshot = computeSnapshot();
  }
  return cachedSnapshot;
}

function getServerSnapshot(): DeviceTierSnapshot {
  return SSR_SNAPSHOT;
}

export function setMotionPreference(pref: MotionPref): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREF_STORAGE_KEY, pref);
  } catch {
    // Ignore storage errors
  }
  notifyIfChanged();
}

export function markPreloaderSeen(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
  } catch {
    // Ignore storage errors
  }
  notifyIfChanged();
}

export function useDeviceTier(): DeviceTierState {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setPreference = useCallback((pref: MotionPref) => {
    setMotionPreference(pref);
  }, []);

  const markSeen = useCallback(() => {
    markPreloaderSeen();
  }, []);

  return {
    ...snapshot,
    setPreference,
    markPreloaderSeen: markSeen,
  };
}
