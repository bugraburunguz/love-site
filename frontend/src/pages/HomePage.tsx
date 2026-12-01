import { useCallback, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { albumsQuery, createAlbum, spaceQuery, type Album } from '../api/albums'
import { onThisDayQuery } from '../api/calendar'
import { useAuth } from '../auth/AuthContext'
import { yearsAgoLabel } from '../calendar/calendarMath'
import AppHeader from '../components/AppHeader'
import BottomTabs from '../components/BottomTabs'
import NewAlbumDialog from '../components/NewAlbumDialog'
import { Button, Card, Chip, EmptyState, Polaroid, uiButtonClass } from '../components/ui'
import { useCachedQuery } from '../hooks/useCachedQuery'
import { hourInIstanbul, recentAlbums, summaryLine, welcomeTitle } from '../home/homeModel'
import SpecialDayCard from '../home/SpecialDayCard'
import { coverSource } from '../media/display'
import { haptic } from '../native/haptics'
import { albumSpan, memoryCount } from '../shelf/shelfText'
import { assetUrl } from '../themes/assets'
import { getTheme } from '../themes/registry'
import '../home/memoryHome.css'

const RECENT_COUNT = 4

/** A shortcut to one album: its cover (or the theme's ornament), title, months and number of memories. */
function AlbumShortcut({ album }: { album: Album }) {
  const theme = getTheme(album.themeId)
  const ornament = assetUrl(theme.id, theme.cover.ornament)
  const style = { '--album-color': theme.cover.color } as CSSProperties
  return (
    <li className="memhome__album" style={style}>
      <Link to={`/albums/${album.id}`} className="memhome__album-link">
        <span className="memhome__album-cover">
          {album.coverUrl ? (
            <img src={album.coverUrl} alt="" loading="lazy" decoding="async" />
          ) : ornament ? (
            <img className="memhome__album-ornament" src={ornament} alt="" draggable={false} />
          ) : null}
          <span className="memhome__album-ribbon" aria-hidden="true" />
        </span>
        <span className="memhome__album-title">{album.title}</span>
        <span className="memhome__album-meta">{albumSpan(album.firstShownAt, album.lastShownAt, album.createdAt)}</span>
        <span className="memhome__album-meta">{memoryCount(album.mediaCount)}</span>
        <span className="sr-only">defterini aç</span>
      </Link>
    </li>
  )
}

/** "Bugün, 2 yıl önce…": one photo taken on this calendar day in an earlier year. Not shown when there is none. */
function PastToday() {
  const { data } = useCachedQuery(onThisDayQuery())
  const day = data?.past.find((p) => p.media.some((m) => coverSource(m.media)))
  const item = day?.media.find((m) => coverSource(m.media))
  const src = item && coverSource(item.media)
  if (!day || !item || !src) return null
  return (
    <section className="memhome__past memhome__rise" aria-labelledby="memhome-past">
      <div className="memhome__head">
        <h2 id="memhome-past">{yearsAgoLabel(day.yearsAgo)}</h2>
        {/* a plain YYYY-MM-DD is parsed as UTC: format it in UTC too, or a phone abroad shows the day before */}
        <Chip static>{new Date(day.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</Chip>
      </div>
      <Link to={`/takvim/gun/${day.date}`} className="memhome__past-link" aria-label={`${day.count} hatıra: o günü aç`}>
        <Polaroid
          src={src.src}
          alt={item.media.caption ?? ''}
          caption={<span className="memhome__hand">{item.media.caption ?? item.albumTitle ?? ''}</span>}
          seed={item.media.id}
          tape="kraft"
          width="100%"
        />
      </Link>
    </section>
  )
}

export default function HomePage() {
  const { user } = useAuth()
  const { data: albumList, error, reload } = useCachedQuery(albumsQuery)
  const { data: space } = useCachedQuery(spaceQuery)
  const [creating, setCreating] = useState(false)
  const close = useCallback(() => setCreating(false), [])

  const now = new Date()
  const title = welcomeTitle(hourInIstanbul(now), user?.displayName, space?.members.map((m) => m.displayName) ?? [])
  const today = now.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' })
  const recent = albumList ? recentAlbums(albumList, RECENT_COUNT) : []

  return (
    <div className="ui memhome">
      <AppHeader title="Ana sayfa" />
      <main className="ui-container memhome__main" aria-busy={!albumList && !error}>
        <header className="memhome__welcome memhome__rise">
          <p className="memhome__eyebrow">{today}</p>
          <h1>{title}</h1>
          {albumList && summaryLine(albumList) && <p className="memhome__summary">{summaryLine(albumList)}</p>}
          <div className="memhome__actions">
            <Button onClick={() => setCreating(true)} icon={<span aria-hidden="true">+</span>}>Yeni albüm</Button>
            <Link to="/defterler" className={uiButtonClass('ghost')}>Tüm defterler</Link>
          </div>
        </header>

        <SpecialDayCard />

        {error && !albumList ? (
          <Card className="memhome__state" role="alert">
            <p>Defterlerin şu an açılamadı: {error.message}</p>
            <Button variant="secondary" onClick={reload}>Tekrar dene</Button>
          </Card>
        ) : !albumList ? (
          <p className="ui-muted memhome__state" role="status">Defterlerin hazırlanıyor…</p>
        ) : albumList.length === 0 ? (
          <Card className="memhome__state">
            <EmptyState art="❦" title="Defterin henüz boş" action={<Button onClick={() => setCreating(true)}>İlk albümü oluştur</Button>}>
              Bir albüm aç; boş sayfaları fotoğraflar, videolar ve notlarla doldur.
            </EmptyState>
          </Card>
        ) : (
          <div className="memhome__grid">
            <PastToday />
            <section className="memhome__recent memhome__rise" aria-labelledby="memhome-recent">
              <div className="memhome__head">
                <h2 id="memhome-recent">Defterlerin</h2>
                <Link to="/defterler" className="memhome__more">Tümü</Link>
              </div>
              <ul className="memhome__albums">
                {recent.map((album) => <AlbumShortcut key={album.id} album={album} />)}
              </ul>
            </section>
          </div>
        )}
      </main>

      {creating && (
        <NewAlbumDialog
          onClose={close}
          onSubmit={async (name, themeId) => {
            await createAlbum(name, themeId)
            haptic('success')
          }}
        />
      )}
      <BottomTabs />
    </div>
  )
}
