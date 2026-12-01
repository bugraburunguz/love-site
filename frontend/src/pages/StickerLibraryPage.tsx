import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import AppHeader from '../components/AppHeader'
import BottomTabs from '../components/BottomTabs'
import { Button, Card, Chip, EmptyState, TextField, uiButtonClass } from '../components/ui'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { buildCollections, entryUrl, filterEntries, findEntry, type Collection, type LibraryEntry } from '../library/stickerLibrary'
import { THEME_LIST } from '../themes/registry'
import './sticker-library.css'

const COLLECTIONS = buildCollections(THEME_LIST)
const KIND_LABEL = { sticker: 'Sticker', fastener: 'Bant ve tutturucu' } as const

/** The picture of one entry. A missing file or a failed load shows a calm placeholder, never a broken image. */
function Art({ entry, large = false }: { entry: LibraryEntry; large?: boolean }) {
  const url = entryUrl(entry)
  const [failed, setFailed] = useState(false)
  if (!url || failed) {
    return (
      <span className="lib-art lib-art--missing" role="img" aria-label={`${entry.name}: görsel yüklenemedi`}>
        <span aria-hidden="true">❦</span>
      </span>
    )
  }
  return (
    <img
      className={`lib-art${large ? ' lib-art--large' : ''}`}
      src={url}
      alt={`${entry.name}, ${entry.themeName} koleksiyonundan ${entry.kind === 'sticker' ? 'sticker' : 'bant'}`}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  )
}

function Tile({ entry, to }: { entry: LibraryEntry; to: string }) {
  return (
    <Link to={to} className="lib-tile">
      <span className="lib-tile__art"><Art entry={entry} /></span>
      <span className="lib-tile__name">{entry.name}</span>
    </Link>
  )
}

function Grid({ title, entries, link }: { title?: string; entries: LibraryEntry[]; link: (e: LibraryEntry) => string }) {
  if (entries.length === 0) return null
  return (
    <section className="lib-group">
      {title && <h3 className="lib-group__title">{title} <span className="ui-muted">({entries.length})</span></h3>}
      <div className="lib-grid">
        {entries.map((e) => <Tile key={e.key} entry={e} to={link(e)} />)}
      </div>
    </section>
  )
}

function CollectionCard({ collection, onOpen }: { collection: Collection; onOpen: () => void }) {
  const preview = [...collection.stickers, ...collection.fasteners].slice(0, 4)
  return (
    <Card as="article" className="lib-collection" aria-labelledby={`lib-c-${collection.themeId}`}>
      <div className="lib-collection__head">
        <h3 id={`lib-c-${collection.themeId}`}>{collection.name}</h3>
        <Chip static>{collection.count} parça</Chip>
      </div>
      <p className="ui-muted lib-collection__desc">{collection.description}</p>
      <div className="lib-collection__preview">
        {preview.map((e) => <span key={e.key} className="lib-tile__art lib-tile__art--sm"><Art entry={e} /></span>)}
      </div>
      <Button variant="secondary" size="sm" onClick={onOpen} aria-label={`${collection.name} koleksiyonunu aç`}>Koleksiyonu aç</Button>
    </Card>
  )
}

function Detail({ entry, back, collectionLink }: { entry: LibraryEntry; back: string; collectionLink: string }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [entry.key])
  return (
    <Card as="article" className="lib-detail" aria-labelledby="lib-detail-title">
      <Link to={back} className="lib-back">← Listeye dön</Link>
      <div className="lib-detail__art"><Art entry={entry} large /></div>
      <h2 id="lib-detail-title" ref={heading} tabIndex={-1}>{entry.name}</h2>
      <div className="lib-detail__chips">
        <Link to={collectionLink} className="ui-chip lib-chip-link">Koleksiyon: {entry.themeName}</Link>
        <Chip static>{KIND_LABEL[entry.kind]}</Chip>
        <Chip static>Vektör · SVG</Chip>
      </div>
      <dl className="lib-detail__facts">
        <dt>Dosya</dt>
        <dd>{entry.path.split('/').pop()}</dd>
        <dt>Otomatik süsleme</dt>
        <dd>{entry.auto ? 'Boş sayfa köşelerinde kendiliğinden kullanılabilir.' : 'Yalnız elle eklenir (üzerinde yazı olabilir).'}</dd>
      </dl>
      <p className="ui-muted">Defterde bu temayı seçtiğinizde editördeki tepsiden kullanılabilir.</p>
    </Card>
  )
}

export default function StickerLibraryPage() {
  const [params, setParams] = useSearchParams()
  const calm = useReducedMotion()
  const q = params.get('ara') ?? ''
  const theme = COLLECTIONS.some((c) => c.themeId === params.get('koleksiyon')) ? params.get('koleksiyon') : null
  const key = params.get('oge')
  const entry = useMemo(() => findEntry(COLLECTIONS, key), [key])

  const update = (patch: Record<string, string | null>, replace = true) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v)
      else next.delete(k)
    }
    setParams(next, { replace })
  }
  const listQuery = () => {
    const next = new URLSearchParams(params)
    next.delete('oge')
    const s = next.toString()
    return s ? `?${s}` : '?'
  }
  const entryLink = (e: LibraryEntry) => {
    const next = new URLSearchParams(params)
    next.set('oge', e.key)
    return `?${next.toString()}`
  }

  const results = useMemo(() => filterEntries(COLLECTIONS, q, theme), [q, theme])
  const browsing = !q.trim() && !theme
  const active = COLLECTIONS.find((c) => c.themeId === theme) ?? null
  const showDetail = !!key
  const total = COLLECTIONS.reduce((n, c) => n + c.count, 0)

  return (
    <div className={`ui lib${showDetail ? ' lib--detail' : ''}${calm ? ' lib--calm' : ''}`}>
      <AppHeader title="Sticker kütüphanesi" back={{ to: '/', label: 'Raf' }} />
      <main className="ui-container lib__main">
        <h1>Sticker ve süs kütüphanesi</h1>
        <p className="ui-muted lib__lead">Defter temalarındaki tüm sticker ve bantlar. Yalnız gözatma: kullanmak için defteri düzenleyin.</p>

        <div className="lib__layout">
          <section className="lib__browse" aria-label="Koleksiyonlar ve sticker listesi">
            <TextField
              label="Ara"
              type="search"
              placeholder="Sticker, mühür veya bant adı"
              value={q}
              onChange={(e) => update({ ara: e.target.value || null })}
              autoComplete="off"
            />
            <div className="lib__chips" role="group" aria-label="Koleksiyon süzgeci">
              <Chip className="lib-chip" active={!theme} onClick={() => update({ koleksiyon: null })}>Tümü ({total})</Chip>
              {COLLECTIONS.map((c) => (
                <Chip key={c.themeId} className="lib-chip" active={theme === c.themeId} onClick={() => update({ koleksiyon: c.themeId })}>{c.name}</Chip>
              ))}
            </div>

            <p className="sr-only" role="status" aria-live="polite">{browsing ? '' : `${results.length} sonuç`}</p>

            {browsing ? (
              <div className="lib__collections">
                {COLLECTIONS.map((c) => <CollectionCard key={c.themeId} collection={c} onOpen={() => update({ koleksiyon: c.themeId })} />)}
              </div>
            ) : results.length === 0 ? (
              <Card className="lib__empty">
                <EmptyState art="❦" title="Bulunamadı" action={<Button variant="secondary" onClick={() => update({ ara: null, koleksiyon: null })}>Süzgeçleri temizle</Button>}>
                  {q.trim() ? `“${q.trim()}” ile eşleşen sticker yok.` : 'Bu koleksiyonda gösterilecek parça yok.'}
                </EmptyState>
              </Card>
            ) : (
              <>
                {active && !q.trim() && <p className="ui-muted">{active.description}</p>}
                <Grid title={q.trim() || !active ? 'Sticker' : undefined} entries={results.filter((e) => e.kind === 'sticker')} link={entryLink} />
                <Grid title="Bant ve tutturucular" entries={results.filter((e) => e.kind === 'fastener')} link={entryLink} />
              </>
            )}
          </section>

          {showDetail && (
            <aside className="lib__side" aria-label="Parça detayı">
              {entry ? (
                <Detail entry={entry} back={listQuery()} collectionLink={`?koleksiyon=${entry.themeId}`} />
              ) : (
                <Card className="lib__empty" role="alert">
                  <EmptyState art="❦" title="Bu parça bulunamadı" action={<Link to={listQuery()} className={uiButtonClass('secondary')}>Listeye dön</Link>}>
                    Bağlantıdaki sticker artık kütüphanede yok.
                  </EmptyState>
                </Card>
              )}
            </aside>
          )}
        </div>
      </main>
      <BottomTabs />
    </div>
  )
}
