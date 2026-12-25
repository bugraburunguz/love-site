import { describe, expect, it } from 'vitest'
import {
  applyReadableFont,
  readHaptics,
  readMotionPref,
  readReadableFont,
  resolveReducedMotion,
  writeHaptics,
  writeMotionPref,
  writeReadableFont,
} from './appPrefs'

function memory(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial))
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
    data,
  }
}

const broken = {
  getItem: () => {
    throw new Error('blocked')
  },
  setItem: () => {
    throw new Error('blocked')
  },
  removeItem: () => {
    throw new Error('blocked')
  },
}

describe('motion preference store', () => {
  it('defaults to following the system', () => {
    expect(readMotionPref(memory())).toBe('system')
    expect(readMotionPref(undefined)).toBe('system')
  })

  it('remembers reduce and full', () => {
    const s = memory()
    writeMotionPref('reduce', s)
    expect(readMotionPref(s)).toBe('reduce')
    writeMotionPref('full', s)
    expect(readMotionPref(s)).toBe('full')
  })

  it('going back to system forgets the choice', () => {
    const s = memory()
    writeMotionPref('reduce', s)
    writeMotionPref('system', s)
    expect(s.data.size).toBe(0)
    expect(readMotionPref(s)).toBe('system')
  })

  it('falls back to system for junk and for blocked storage', () => {
    expect(readMotionPref(memory({ 'ui-motion': 'banana' }))).toBe('system')
    expect(readMotionPref(broken)).toBe('system')
    expect(() => writeMotionPref('reduce', broken)).not.toThrow()
  })
})

describe('resolveReducedMotion (preference + system)', () => {
  it.each([
    ['system', false, false],
    ['system', true, true],
    ['reduce', false, true],
    ['reduce', true, true],
    ['full', false, false],
    ['full', true, false],
  ] as const)('pref %s, system reduce %s -> %s', (pref, system, expected) => {
    expect(resolveReducedMotion(pref, system)).toBe(expected)
  })
})

describe('readable font preference', () => {
  it('is off by default and on bad values', () => {
    expect(readReadableFont(memory())).toBe(false)
    expect(readReadableFont(memory({ 'ui-readable-font': 'yes' }))).toBe(false)
    expect(readReadableFont(broken)).toBe(false)
  })

  it('persists on and off', () => {
    const s = memory()
    writeReadableFont(true, s)
    expect(readReadableFont(s)).toBe(true)
    writeReadableFont(false, s)
    expect(readReadableFont(s)).toBe(false)
    expect(s.data.size).toBe(0)
  })

  it('sets and removes the root attribute', () => {
    const attrs = new Map<string, string>()
    const root = { setAttribute: (n: string, v: string) => void attrs.set(n, v), removeAttribute: (n: string) => void attrs.delete(n) }
    applyReadableFont(true, root)
    expect(attrs.get('data-readable-font')).toBe('on')
    applyReadableFont(false, root)
    expect(attrs.has('data-readable-font')).toBe(false)
  })
})

describe('haptics preference', () => {
  it('is on by default, off only when explicitly turned off', () => {
    expect(readHaptics(memory())).toBe(true)
    expect(readHaptics(memory({ 'ui-haptics': 'junk' }))).toBe(true)
    expect(readHaptics(broken)).toBe(true)
    const s = memory()
    writeHaptics(false, s)
    expect(readHaptics(s)).toBe(false)
    writeHaptics(true, s)
    expect(readHaptics(s)).toBe(true)
  })
})
