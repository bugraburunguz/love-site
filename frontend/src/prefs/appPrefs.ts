/**
 * Device-local app preferences (same pattern as styles/colorMode.ts): reduce-motion override, readable font and the
 * vibration switch. They live in localStorage of THIS device only, never in the account. Storage may be missing or
 * blocked (private mode, webview quirks), so every access is guarded and the defaults are always safe.
 */
export type MotionPref = 'system' | 'reduce' | 'full'

const MOTION_KEY = 'ui-motion'
const READABLE_KEY = 'ui-readable-font'
const HAPTICS_KEY = 'ui-haptics'

export interface StorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

interface RootLike {
  setAttribute(name: string, value: string): void
  removeAttribute(name: string): void
}

/** fired on window after any preference changed in this tab (the `storage` event covers other tabs) */
export const PREFS_EVENT = 'ui-prefs'

function defaultStorage(): StorageLike | undefined {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage
  } catch {
    return undefined
  }
}

function read(key: string, storage: StorageLike | undefined): string | null {
  try {
    return storage?.getItem(key) ?? null
  } catch {
    return null
  }
}

function write(key: string, value: string | null, storage: StorageLike | undefined): void {
  try {
    if (value === null) storage?.removeItem(key)
    else storage?.setItem(key, value)
  } catch {
    // a blocked storage only means the choice is not remembered
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(PREFS_EVENT))
}

export function readMotionPref(storage: StorageLike | undefined = defaultStorage()): MotionPref {
  const value = read(MOTION_KEY, storage)
  return value === 'reduce' || value === 'full' ? value : 'system'
}

export function writeMotionPref(pref: MotionPref, storage: StorageLike | undefined = defaultStorage()): void {
  write(MOTION_KEY, pref === 'system' ? null : pref, storage)
}

/** The one rule for "should motion be calm": the explicit choice wins, "system" follows prefers-reduced-motion. */
export function resolveReducedMotion(pref: MotionPref, systemReduce: boolean): boolean {
  if (pref === 'reduce') return true
  if (pref === 'full') return false
  return systemReduce
}

export function readReadableFont(storage: StorageLike | undefined = defaultStorage()): boolean {
  return read(READABLE_KEY, storage) === '1'
}

export function writeReadableFont(on: boolean, storage: StorageLike | undefined = defaultStorage()): void {
  write(READABLE_KEY, on ? '1' : null, storage)
}

export function applyReadableFont(on: boolean, root: RootLike = document.documentElement): void {
  if (on) root.setAttribute('data-readable-font', 'on')
  else root.removeAttribute('data-readable-font')
}

/** Phone vibration: on unless the user turned it off. */
export function readHaptics(storage: StorageLike | undefined = defaultStorage()): boolean {
  return read(HAPTICS_KEY, storage) !== '0'
}

export function writeHaptics(on: boolean, storage: StorageLike | undefined = defaultStorage()): void {
  write(HAPTICS_KEY, on ? null : '0', storage)
}

/** subscribe for useSyncExternalStore */
export function subscribePrefs(onChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener(PREFS_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(PREFS_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/** Applies what the page needs before the first paint: the readable-font and motion attributes on <html>. */
export function applyStoredPrefs(): void {
  applyReadableFont(readReadableFont())
  applyMotionAttr(readMotionPref())
}

/** CSS hook for the reduce override (see prefs.css): only "reduce" needs a rule. */
export function applyMotionAttr(pref: MotionPref, root: RootLike = document.documentElement): void {
  if (pref === 'reduce') root.setAttribute('data-motion', 'reduce')
  else root.removeAttribute('data-motion')
}
