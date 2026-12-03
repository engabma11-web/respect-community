import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  Newspaper,
  Bell,
  CalendarDays,
  Swords,
  Radio,
  UserRound,
  Settings,
  ShieldCheck,
  Menu,
  Search,
  X,
  Languages,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import './AppLayout.css'

const navigation = [
  {
    title: 'main',
    items: [
      { label: 'overview', path: '/overview', icon: LayoutDashboard },
      { label: 'community', path: '/community', icon: Users },
    ],
  },
  {
    title: 'content',
    items: [
      { label: 'news', path: '/news', icon: Newspaper },
      { label: 'updates', path: '/updates', icon: Bell },
      { label: 'events', path: '/events', icon: CalendarDays },
      { label: 'wars', path: '/wars', icon: Swords },
    ],
  },
  {
    title: 'communityNetwork',
    items: [
      { label: 'streamers', path: '/streamers', icon: Radio },
      { label: 'gangs', path: '/gangs', icon: ShieldCheck },
      { label: 'live', path: '/live', icon: Radio },
    ],
  },
  {
    title: 'personal',
    items: [
      { label: 'profile', path: '/profile', icon: UserRound },
      { label: 'settings', path: '/settings', icon: Settings },
    ],
  },
] as const

function Sidebar({ onNavigate }: { onNavigate: () => void }) {
  const { t } = useLanguage()

  return (
    <aside className="respect-sidebar">
      <div className="sidebar-brand">
        <img src="/images/respect-logo.png" alt="RESPECT logo" />
        <div>
          <strong>RESPECT</strong>
          <span>COMMUNITY</span>
        </div>
      </div>

      <nav className="sidebar-navigation">
        {navigation.map((group) => (
          <div className="nav-group" key={group.title}>
            <span className="nav-group-title">{t(group.title)}</span>

            {group.items.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' active' : ''}`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />
                  <span>{t(item.label)}</span>
                </NavLink>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-status">
          <span className="status-indicator" />
          <span>{t('communityOnline')}</span>
        </div>
        <span className="sidebar-version">RESPECT PLATFORM</span>
      </div>
    </aside>
  )
}

function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { t, language, setLanguage } = useLanguage()

  return (
    <header className="respect-topbar">
      <button
        className="mobile-menu-button"
        onClick={onMenuClick}
        aria-label={t('openNavigation')}
      >
        <Menu size={22} />
      </button>

      <div className="topbar-search">
        <Search size={18} />
        <input type="search" placeholder={t('searchPlaceholder')} />
        <kbd>CTRL K</kbd>
      </div>

      <div className="topbar-actions">
        <button
          type="button"
          className="topbar-language-button"
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
          aria-label={language === 'en' ? 'Switch to Arabic' : 'Switch to English'}
          title={language === 'en' ? 'Switch to Arabic' : 'Switch to English'}
        >
          <Languages size={17} />
          <span>{language === 'en' ? 'العربية' : 'English'}</span>
        </button>

        <button
          className="topbar-icon-button"
          aria-label={t('notifications')}
        >
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <div className="topbar-divider" />

        <button className="topbar-profile">
          <div className="profile-avatar">R</div>
          <div className="topbar-profile-info">
            <strong>Guest</strong>
            <span>{t('visitor')}</span>
          </div>
        </button>
      </div>
    </header>
  )
}

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="respect-layout">
      <Sidebar onNavigate={() => setMobileOpen(false)} />

      {mobileOpen && (
        <>
          <button
            className="mobile-sidebar-overlay"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
          />
          <div className="mobile-sidebar">
            <button
              className="mobile-sidebar-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation"
            >
              <X size={21} />
            </button>
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </>
      )}

      <div className="respect-main">
        <Topbar onMenuClick={() => setMobileOpen(true)} />
        <main className="respect-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
