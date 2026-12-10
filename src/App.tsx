import {parseNoticeLocation} from './lib/notificationPresentation'
import { lazy, Suspense, useEffect } from 'react'
import * as Sentry from '@sentry/react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useStore } from './store/useStore'
import { resolveThemeId } from './lib/themes'
import { ensureThemeFonts } from './lib/themeFonts'
import { useT } from './lib/i18n'
import { AuthProvider, useAuth } from './hooks/useAuth'

const LoginPage = lazy(() => import('./pages/LoginPage'))
const SignupPage = lazy(() => import('./pages/SignupPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const AuthCallbackPage = lazy(() => import('./pages/AuthCallbackPage'))
const PersonalLedgerPage = lazy(() => import('./pages/PersonalLedgerPage'))
const SpendingRecordsPage = lazy(() => import('./pages/SpendingRecordsPage'))
const InsightsPage = lazy(() => import('./pages/InsightsPage'))
const AccountsPage = lazy(() => import('./pages/AccountsPage'))
const CollectPayPage = lazy(() => import('./pages/CollectPayPage'))
const SharedPage = lazy(() => import('./pages/SharedPage'))
const LegacySpacesRedirect = lazy(() => import('./pages/LegacySpacesRedirect'))
const TripDatesPage = lazy(() => import('./pages/TripDatesPage'))
const SpaceMembersPage = lazy(() => import('./pages/SpaceMembersPage'))
const SpacePage = lazy(() => import('./pages/SpacePage'))
const SpaceInvitePage = lazy(() => import('./pages/SpaceInvitePage'))
const FriendsPage = lazy(() => import('./pages/FriendsPage'))
const PersonDetailPage = lazy(() => import('./pages/PersonDetailPage'))
const FriendInvitePage = lazy(() => import('./pages/FriendInvitePage'))
const SmartCapturePage = lazy(() => import('./pages/SmartCapturePage'))
const AppShell = lazy(() => import('./components/AppShell'))
const HomeVisualHarness = import.meta.env.VITE_HOME_VISUAL === '1'
  ? lazy(() => import('./pages/HomeVisualHarness'))
  : null

function AppErrorFallback({ resetError }: { resetError: () => void }) {
  const t = useT()
  return (
    <main className="ms-page flex min-h-dvh items-center justify-center">
      <section className="ms-card-hero w-full max-w-md text-center" role="alert">
        <p className="ms-label">{t('app.errorLabel')}</p>
        <h1 className="mt-2 text-2xl font-extrabold">{t('app.errorTitle')}</h1>
        <p className="mt-3 text-sm leading-6 text-[var(--ms-text-secondary)]">
          {t('app.errorHelp')}
        </p>
        <button className="ms-btn-primary mt-6 w-full" onClick={resetError}>
          {t('common.retry')}
        </button>
        <button className="ms-btn-ghost mt-2 w-full" onClick={() => window.location.reload()}>
          {t('app.reload')}
        </button>
      </section>
    </main>
  )
}

function PersonalLedgerRoute() {
  const { authUser } = useAuth()
  const location=useLocation()
  if(authUser?.isAnonymous&&parseNoticeLocation(location.pathname,location.search))return <Navigate to={`/profile?upgrade=preserve-session&redirect=${encodeURIComponent(location.pathname+location.search)}`} replace />
  return authUser?.isAnonymous ? <Navigate to="/profile" replace /> : <PersonalLedgerPage />
}

function AppRoutes() {
  const themeId = useStore((s) => s.themeId)
  const lang = useStore((s) => s.lang)
  const t = useT()

  useEffect(() => {
    // resolveThemeId keeps retired palette ids in old localStorage from
    // resolving to a `[data-theme]` block that no longer exists.
    const resolved = resolveThemeId(themeId)
    document.documentElement.setAttribute('data-theme', resolved)
    ensureThemeFonts(resolved)
  }, [themeId])

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  }, [lang])

  return (
    <BrowserRouter>
      <Suspense fallback={<main className="ms-page flex min-h-dvh items-center justify-center">{t('app.opening')}</main>}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<PersonalLedgerRoute />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights/records" element={<SpendingRecordsPage />} />
            <Route path="/accounts" element={<AccountsPage />} />
            <Route path="/accounts/verify" element={<AccountsPage verify />} />
            <Route path="/accounts/move/:moveKind" element={<AccountsPage />} />
            <Route path="/accounts/movements/:movementId" element={<AccountsPage />} />
            <Route path="/accounts/:accountId" element={<AccountsPage />} />
            <Route path="/accounts/:accountId/currencies" element={<AccountsPage manage />} />
            <Route path="/notifications/:noticeKind/:noticeId" element={<PersonalLedgerRoute />} />
            <Route path="/collect-pay/:direction" element={<CollectPayPage />} />
            <Route path="/shared" element={<SharedPage />} />
            <Route path="/quick-add" element={<PersonalLedgerRoute />} />
            <Route path="/travel/trip/:tripId/dates" element={<TripDatesPage />} />
            <Route path="/travel/trip/:tripId" element={<PersonalLedgerRoute />} />
            <Route path="/travel/manage" element={<LegacySpacesRedirect />} />
            <Route path="/spaces" element={<LegacySpacesRedirect />} />
            <Route path="/space/:spaceId/members" element={<SpaceMembersPage />} />
            <Route path="/space/:spaceId" element={<SpacePage />} />
            <Route path="/friends" element={<FriendsPage />} />
            <Route path="/person/:personId" element={<PersonDetailPage />} />
            <Route path="/capture" element={<SmartCapturePage />} />
            <Route path="/profile/*" element={<ProfilePage />} />
          </Route>
          <Route path="/space-invite/:token" element={<SpaceInvitePage />} />
          <Route path="/friend-invite/:token" element={<FriendInvitePage />} />
          <Route path="/legacy-spaces" element={<LegacySpacesRedirect />} />
          <Route path="/group/:groupId" element={<LegacySpacesRedirect />} />
          <Route path="/embed/:groupId" element={<Navigate to="/" replace />} />
          {HomeVisualHarness ? <Route path="/__home-visual" element={<HomeVisualHarness />} /> : null}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route path="/invite/:token" element={<LegacySpacesRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <Sentry.ErrorBoundary
      fallback={({ resetError }) => <AppErrorFallback resetError={resetError} />}
      beforeCapture={(scope) => scope.setTag('error.boundary', 'app')}
    >
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Sentry.ErrorBoundary>
  )
}
