import { describe, expect, it } from 'vitest'
import { assetUrl } from '../themes/assets'
import { THEME_LIST } from '../themes/registry'
import { buildCollections, entryUrl, filterEntries, findEntry, normalizeText } from './stickerLibrary'

const collections = buildCollections(THEME_LIST)

describe('sticker library collections', () => {
  it('has one collection per theme pack, in registry order', () => {
    expect(collections.map((c) => c.themeId)).toEqual(THEME_LIST.map((t) => t.id))
    expect(collections.map((c) => c.name)).toEqual(THEME_LIST.map((t) => t.name))
  })

  it('lists every registry sticker and every fastener of a theme, nothing invented', () => {
    for (const theme of THEME_LIST) {
      const c = collections.find((x) => x.themeId === theme.id)!
      expect(c.stickers.map((e) => e.id)).toEqual(theme.stickers.map((s) => s.id))
      expect(c.fasteners).toHaveLength(theme.fasteners.length)
      expect(c.count).toBe(theme.stickers.length + theme.fasteners.length)
    }
  })

  it('every entry has a name, a theme name and a file that really exists', () => {
    for (const c of collections) {
      for (const e of [...c.stickers, ...c.fasteners]) {
        expect(e.name.length).toBeGreaterThan(0)
        expect(e.themeName).toBe(c.name)
        expect(entryUrl(e)).toBeTruthy()
      }
    }
  })

  it('entry keys are unique across the whole library', () => {
    const keys = collections.flatMap((c) => [...c.stickers, ...c.fasteners]).map((e) => e.key)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('builds from any theme list (derived, not hard-coded)', () => {
    const one = buildCollections([THEME_LIST[1]])
    expect(one).toHaveLength(1)
    expect(one[0].themeId).toBe(THEME_LIST[1].id)
    expect(buildCollections([])).toEqual([])
  })
})

describe('search filter', () => {
  it('returns everything for an empty query', () => {
    const total = collections.reduce((n, c) => n + c.count, 0)
    expect(filterEntries(collections, '', null)).toHaveLength(total)
    expect(filterEntries(collections, '   ', null)).toHaveLength(total)
  })

  it('matches names ignoring case and Turkish diacritics', () => {
    const a = filterEntries(collections, 'MÜHÜR', null).map((e) => e.key)
    const b = filterEntries(collections, 'muhur', null).map((e) => e.key)
    expect(a.length).toBeGreaterThan(0)
    expect(b).toEqual(a)
    expect(a).toContain('romantik:wax-seal')
  })

  it('narrows to one collection', () => {
    const r = filterEntries(collections, '', 'seyahat')
    expect(r.length).toBeGreaterThan(0)
    expect(r.every((e) => e.themeId === 'seyahat')).toBe(true)
  })

  it('combines the query with the collection and returns [] when nothing matches', () => {
    expect(filterEntries(collections, 'zzzyok', null)).toEqual([])
    expect(filterEntries(collections, 'mühür', 'yilbasi').every((e) => e.themeId === 'yilbasi')).toBe(true)
  })

  it('normalizes Turkish text', () => {
    expect(normalizeText('İĞNE Şeker ÇİÇEK Işık')).toBe('igne seker cicek isik')
  })
})

describe('findEntry', () => {
  it('finds a sticker and a fastener by key', () => {
    expect(findEntry(collections, 'romantik:wax-seal')?.kind).toBe('sticker')
    const f = collections[0].fasteners[0]
    expect(findEntry(collections, f.key)?.kind).toBe('fastener')
  })

  it('is null for unknown, malformed or missing keys', () => {
    expect(findEntry(collections, 'romantik:nope')).toBeNull()
    expect(findEntry(collections, 'nope:wax-seal')).toBeNull()
    expect(findEntry(collections, '???')).toBeNull()
    expect(findEntry(collections, null)).toBeNull()
  })
})

describe('missing asset fallback', () => {
  it('entryUrl is undefined instead of throwing when the file is gone', () => {
    expect(entryUrl({ themeId: 'romantik', path: 'stickers/gone.svg' })).toBeUndefined()
    expect(assetUrl('romantik', 'stickers/gone.svg')).toBeUndefined()
  })
})
