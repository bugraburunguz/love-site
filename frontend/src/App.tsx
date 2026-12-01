import { lazy, Suspense, type ComponentType } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { landingFor } from './auth/accountForm'
import { useAuth } from './auth/AuthContext'
import { useNativeNavTransitions } from './native/navTransition'
import { isNativeApp } from './native/platform'
import ErrorBoundary from './components/ErrorBoundary'
import ErrorScreen from './components/ErrorScreen'
import InvitePage from './pages/InvitePage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import { AccountDeletionPage, PrivacyPage } from './pages/LegalPages'

/**
 * A code-split page that renders straight away once its code is loaded. The store app preloads all of them (they are
 * local files), so a screen change never shows the "Defter açılıyor…" fallback in the middle of its animation.
 */
function lazyPage(load: () => Promise<{ default: ComponentType }>) {
  let loaded: ComponentType | null = null
  const preload = () => load().then((m) => {
    loaded = m.default
    return m
  })
  const Lazy = lazy(preload)
  function Page() {
    const Loaded = loaded
    return Loaded ? <Loaded /> : <Lazy />
  }
  Page.preload = preload
  return Page
}

const AdminPage = lazyPage(() => import('./pages/AdminPage'))
const HomePage = lazyPage(() => import('./pages/HomePage'))
const AlbumsPage = lazyPage(() => import('./pages/AlbumsPage'))
const AlbumPage = lazyPage(() => import('./pages/AlbumPage'))
const CalendarPage = lazyPage(() => import('./pages/CalendarPage'))
const CalendarDayPage = lazyPage(() => import('./pages/CalendarDayPage'))
const ProfilePage = lazyPage(() => import('./pages/ProfilePage'))
const TrashPage = lazyPage(() => import('./pages/TrashPage'))
const StickerLibraryPage = lazyPage(() => import('./pages/StickerLibraryPage'))

if (isNativeApp) {
  for (const page of [HomePage, AlbumsPage, AlbumPage, CalendarPage, CalendarDayPage, ProfilePage, TrashPage, AdminPage]) {
    void page.preload().catch(() => undefined) // a failed preload is retried by the page's own lazy load
  }
}
const StyleGuidePage = lazy(() => import('./pages/StyleGuidePage'))
const LandingPage = lazy(() => import('./pages/LandingPage'))

/** Everything behind the login; a signed-out visitor of "/" on the website gets the page that explains the app. */
function AppShell() {
  const { user, loading, notice } = useAuth()
  const { pathname } = useLocation()
  if (loading) return <p className="boot">Defter açılıyor…</p>
  const view = landingFor({ signedIn: !!user, native: isNativeApp, path: pathname, notice })
  if (view === 'landing') {
    return (
      <Suspense fallback={<p className="boot">Defter açılıyor…</p>}>
        <LandingPage />
      </Suspense>
    )
  }
  if (view === 'login') return <Navigate to="/login" replace />
  return (
    <Suspense fallback={<p className="boot">Defter açılıyor…</p>}>
      <Outlet />
    </Suspense>
  )
}

export default function App() {
  useNativeNavTransitions()
  return (
    <ErrorBoundary>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/invite/:token" element={<InvitePage />} />
      <Route path="/kayit" element={<SignupPage />} />
      {/* public: the store listings link here */}
      <Route path="/gizlilik" element={<PrivacyPage />} />
      <Route path="/hesap-silme" element={<AccountDeletionPage />} />
      {/* design system reference: development, or the admin in production (the page checks) */}
      <Route path="/tasarim" element={<Suspense fallback={null}><StyleGuidePage /></Suspense>} />
      <Route element={<AppShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/defterler" element={<AlbumsPage />} />
        <Route path="/albums/:id" element={<AlbumPage />} />
        <Route path="/takvim" element={<CalendarPage />} />
        <Route path="/takvim/gun/:date" element={<CalendarDayPage />} />
        <Route path="/profil" element={<ProfilePage />} />
        <Route path="/cop" element={<TrashPage />} />
        <Route path="/stickerlar" element={<StickerLibraryPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Route>
      <Route path="*" element={<ErrorScreen kind="notfound" />} />
    </Routes>
    </ErrorBoundary>
  )
}
