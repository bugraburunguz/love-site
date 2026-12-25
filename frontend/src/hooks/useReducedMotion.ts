import { useEffect, useState, useSyncExternalStore } from 'react'
import { readMotionPref, resolveReducedMotion, subscribePrefs } from '../prefs/appPrefs'

function query(q: string): MediaQueryList | null {
  return typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(q) : null
}

function useMediaQuery(q: string): boolean {
  const [matches, setMatches] = useState(() => query(q)?.matches ?? false)
  useEffect(() => {
    const mql = query(q)
    if (!mql) return
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [q])
  return matches
}

/**
 * Calm motion for the whole app: the device's own setting combined with the user's "Hareketi azalt" choice on /profil
 * (system / reduce / full). Page turns, ambient effects, living photos and video loops all read it from here.
 */
export function useReducedMotion(): boolean {
  const system = useMediaQuery('(prefers-reduced-motion: reduce)')
  const pref = useSyncExternalStore(subscribePrefs, readMotionPref, () => 'system' as const)
  return resolveReducedMotion(pref, system)
}

/** True on devices with a real hover pointer (not touch). */
export const useHoverCapable = () => useMediaQuery('(hover: hover) and (pointer: fine)')
