
import {
  ArrowUpRight,
  CalendarDays,
  MessageCircle,
  Radio,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import './OverviewPage.css'

export default function OverviewPage() {
  const { t } = useLanguage()

  const quickLinks = [
    {
      title: t('community'),
      description: t('joinConversation'),
      icon: MessageCircle,
      path: '/community',
    },
    {
      title: t('streamers'),
      description: t('discoverCreators'),
      icon: Radio,
      path: '/streamers',
    },
    {
      title: t('wars'),
      description: t('exploreCompetitions'),
      icon: Swords,
      path: '/wars',
    },
    {
      title: t('events'),
      description: t('seeComingEvents'),
      icon: CalendarDays,
      path: '/events',
    },
  ]

  const stats = [
    { label: t('totalMembers'), value: t('comingSoon'), icon: Users },
    { label: t('onlineMembers'), value: t('comingSoon'), icon: Radio },
    { label: t('activeStreamers'), value: t('comingSoon'), icon: Sparkles },
    { label: t('upcomingEvents'), value: t('comingSoon'), icon: CalendarDays },
  ]

  return (
    <div className="overview-page">
      <section className="overview-welcome">
        <div className="welcome-content">
          <span className="welcome-label">
            <Sparkles size={14} />
            {t('welcomeLabel')}
          </span>

          <h1>
            {t('welcomeTitle')} <span>RESPECT</span>
          </h1>

          <p>{t('welcomeDescription')}</p>

          <Link to="/community" className="welcome-button">
            {t('exploreCommunity')}
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="welcome-decoration" aria-hidden="true">
          <img src="/images/respect-logo.png" alt="" />
        </div>
      </section>

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">{t('communityAtGlance')}</span>
            <h2>{t('overview')}</h2>
          </div>
          <span className="preview-label">{t('liveDataComingSoon')}</span>
        </div>

        <div className="overview-stats">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <article className="overview-stat-card" key={stat.label}>
                <div className="stat-icon">
                  <Icon size={20} />
                </div>
                <span className="stat-label">{stat.label}</span>
                <strong>{stat.value}</strong>
              </article>
            )
          })}
        </div>
      </section>

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">{t('getStarted')}</span>
            <h2>{t('exploreRespect')}</h2>
          </div>
        </div>

        <div className="quick-links-grid">
          {quickLinks.map((item) => {
            const Icon = item.icon

            return (
              <Link to={item.path} className="quick-link-card" key={item.path}>
                <div className="quick-link-icon">
                  <Icon size={21} />
                </div>

                <div className="quick-link-info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <ArrowUpRight className="quick-link-arrow" size={18} />
              </Link>
            )
          })}
        </div>
      </section>

      <section className="overview-bottom-grid">
        <article className="overview-panel">
          <div className="panel-heading">
            <div>
              <span className="section-eyebrow">{t('stayConnected')}</span>
              <h2>{t('recentActivity')}</h2>
            </div>
            <MessageCircle size={20} />
          </div>

          <div className="empty-state">
            <div className="empty-state-icon">
              <MessageCircle size={22} />
            </div>
            <h3>{t('activityWillAppear')}</h3>
            <p>{t('activityDescription')}</p>
          </div>
        </article>

        <article className="overview-panel">
          <div className="panel-heading">
            <div>
              <span className="section-eyebrow">{t('dontMissOut')}</span>
              <h2>{t('upcomingEvents')}</h2>
            </div>
            <CalendarDays size={20} />
          </div>

          <div className="empty-state">
            <div className="empty-state-icon">
              <CalendarDays size={22} />
            </div>
            <h3>{t('noEventsYet')}</h3>
            <p>{t('eventsDescription')}</p>
            <Link to="/events" className="panel-link">
              {t('exploreEvents')}
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </article>
      </section>
    </div>
  )
}
