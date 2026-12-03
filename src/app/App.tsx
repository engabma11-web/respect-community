
import { Navigate, Route, Routes } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

import AppLayout from '../components/layout/AppLayout'

import OverviewPage from '../features/overview/OverviewPage'
import CommunityPage from '../features/community/CommunityPage'
import NewsPage from '../features/news/NewsPage'
import UpdatesPage from '../features/updates/UpdatesPage'
import EventsPage from '../features/events/EventsPage'
import WarsPage from '../features/wars/WarsPage'
import GangsPage from '../features/gangs/GangsPage'
import StreamersPage from '../features/streamers/StreamersPage'
import LivePage from '../features/live/LivePage'
import SettingsPage from '../features/settings/SettingsPage'
import ProfilePage from '../features/profile/ProfilePage'

function PlaceholderPage({ page }: { page: 'profile' | 'admin' }) {
  const { language, t } = useLanguage()
  const isArabic = language === 'ar'

  return (
    <section
      className="app-placeholder-page"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <span className="app-placeholder-eyebrow">
        RESPECT COMMUNITY
      </span>

      <h1>{t(page)}</h1>

      <p>{t('comingSoon')}</p>
    </section>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          path="/"
          element={<Navigate to="/overview" replace />}
        />

        <Route path="/overview" element={<OverviewPage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/updates" element={<UpdatesPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/wars" element={<WarsPage />} />
        <Route path="/streamers" element={<StreamersPage />} />
        <Route path="/gangs" element={<GangsPage />} />
        <Route path="/live" element={<LivePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/admin" element={<PlaceholderPage page="admin" />} />

        <Route
          path="*"
          element={<Navigate to="/overview" replace />}
        />
      </Route>
    </Routes>
  )
}
