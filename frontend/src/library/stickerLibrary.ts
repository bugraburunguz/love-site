import { assetUrl } from '../themes/assets'
import type { ThemeDef } from '../themes/types'
import { makeVariant, parseVariant } from '../themes/variant'

export type EntryKind = 'sticker' | 'fastener'

export interface LibraryEntry {
  /** "themeId:id", the same shape as a stored sticker variant */
  key: string
  id: string
  kind: EntryKind
  name: string
  themeId: string
  themeName: string
  /** path under themes/<themeId>/assets/ */
  path: string
  /** the theme lets the automatic decoration use it */
  auto: boolean
}

export interface Collection {
  themeId: string
  name: string
  description: string
  stickers: LibraryEntry[]
  fasteners: LibraryEntry[]
  /** stickers + fasteners */
  count: number
}

/** The registry gives stickers a name but fasteners only a file; these are their display names. */
const FASTENER_NAMES: Record<string, string> = {
  ribbon: 'Kurdele',
  clip: 'Klips',
  tape: 'Bant',
  paper: 'Kâğıt şerit',
  seal: 'Mühürlü şerit',
  masking: 'Kâğıt bant',
  tag: 'Etiket şeridi',
  stripes: 'Çizgili bant',
  bat: 'Yarasalı bant',
  web: 'Örümcek ağı bandı',
  'washi-stripes': 'Çizgili washi bant',
  'washi-dots': 'Puantiyeli washi bant',
  'washi-check': 'Kareli washi bant',
}

function fastenerEntry(theme: ThemeDef, file: string): LibraryEntry {
  const id = file.replace(/\.svg$/, '')
  const stem = id.replace(/^fastener-/, '')
  return {
    key: makeVariant(theme.id, id),
    id,
    kind: 'fastener',
    name: FASTENER_NAMES[stem] ?? stem,
    themeId: theme.id,
    themeName: theme.name,
    path: file,
    auto: true,
  }
}

/** Collections come straight from the theme packs: whatever a theme declares is what the library shows. */
export function buildCollections(themes: ReadonlyArray<ThemeDef>): Collection[] {
  return themes.map((theme) => {
    const stickers = theme.stickers.map<LibraryEntry>((s) => ({
      key: makeVariant(theme.id, s.id),
      id: s.id,
      kind: 'sticker',
      name: s.name,
      themeId: theme.id,
      themeName: theme.name,
      path: `stickers/${s.file}`,
      auto: theme.autoStickers.includes(s.id),
    }))
    const fasteners = theme.fasteners.map((f) => fastenerEntry(theme, f))
    return { themeId: theme.id, name: theme.name, description: theme.description, stickers, fasteners, count: stickers.length + fasteners.length }
  })
}

/** Lower case, no diacritics, so "mühür", "MÜHÜR" and "muhur" are the same word. */
export function normalizeText(text: string): string {
  return text
    .replace(/İ/g, 'i')
    .replace(/ı/g, 'i')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}

/** Entries of one collection (or all), whose name, file name or theme name contains every word of the query. */
export function filterEntries(collections: ReadonlyArray<Collection>, query: string, themeId: string | null): LibraryEntry[] {
  const words = normalizeText(query).split(/\s+/).filter(Boolean)
  const out: LibraryEntry[] = []
  for (const c of collections) {
    if (themeId && c.themeId !== themeId) continue
    for (const e of [...c.stickers, ...c.fasteners]) {
      const hay = normalizeText(`${e.name} ${e.id} ${e.themeName}`)
      if (words.every((w) => hay.includes(w))) out.push(e)
    }
  }
  return out
}

export function findEntry(collections: ReadonlyArray<Collection>, key: string | null | undefined): LibraryEntry | null {
  const parsed = parseVariant(key)
  if (!parsed) return null
  const c = collections.find((x) => x.themeId === parsed.themeId)
  return [...(c?.stickers ?? []), ...(c?.fasteners ?? [])].find((e) => e.id === parsed.stickerId) ?? null
}

/** Asset URL, or undefined when the file is missing (the UI then shows a placeholder, never a broken image). */
export function entryUrl(entry: Pick<LibraryEntry, 'themeId' | 'path'>): string | undefined {
  return assetUrl(entry.themeId, entry.path)
}
