import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  CalendarDays,
  Radio,
  Shield,
  Sparkles,
  Swords,
  Users,
  Video,
  Newspaper,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import { streamers } from '../streamers/StreamersPage'
import './OverviewPage.css'

type LiveResponse = {
  success: boolean
  count: number
  streams: Array<{ slug: string; isLive: boolean }>
}

export default function OverviewPage() {
  const { language, t } = useLanguage()
  const isArabic = language === 'ar'
  const [liveCount, setLiveCount] = useState<number | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadLiveCount() {
      try {
        const response = await fetch('/api/live', {
          cache: 'no-store',
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Live API unavailable')
        const result = (await response.json()) as LiveResponse
        if (!result.success || !Array.isArray(result.streams)) {
          throw new Error('Invalid live response')
        }
        setLiveCount(result.streams.filter((stream) => stream.isLive).length)
      } catch {
        if (!controller.signal.aborted) setLiveCount(null)
      }
    }

    void loadLiveCount()
    return () => controller.abort()
  }, [])

  const quickLinks = [
    {
      title: isArabic ? 'صنّاع المحتوى' : 'Streamers',
      description: isArabic ? 'تصفح ملفات وروابط صناع المحتوى.' : 'Browse creator profiles and social links.',
      icon: Video,
      path: '/streamers',
    },
    {
      title: isArabic ? 'العصابات' : 'Gangs',
      description: isArabic ? 'اكتشف العصابات المدرجة في الدليل.' : 'Explore the gangs listed in the directory.',
      icon: Shield,
      path: '/gangs',
    },
    {
      title: isArabic ? 'البث المباشر' : 'Live streams',
      description: isArabic ? 'تابع البثوث المتاحة على Kick.' : 'Find RESPECT creators live on Kick.',
      icon: Radio,
      path: '/live',
    },
    {
      title: isArabic ? 'فايتات العصابات' : 'Gang wars',
      description: isArabic ? 'تابع صفحة المنافسات والإعلانات الرسمية.' : 'Visit the official competitions page.',
      icon: Swords,
      path: '/wars',
    },
  ]

  const stats = [
    {
      label: isArabic ? 'صنّاع المحتوى' : 'Listed creators',
      value: String(streamers.length),
      note: isArabic ? 'ضمن دليل صناع المحتوى' : 'In the creator directory',
      icon: Users,
      path: '/streamers',
    },
    {
      label: isArabic ? 'العصابات' : 'Listed gangs',
      value: '12',
      note: isArabic ? 'ضمن دليل العصابات' : 'In the gang directory',
      icon: Shield,
      path: '/gangs',
    },
    {
      label: isArabic ? 'البثوث المباشرة الآن' : 'Live right now',
      value: liveCount === null ? (isArabic ? 'غير متاح' : 'Unavailable') : String(liveCount),
      note: isArabic ? 'حالة قنوات Kick' : 'Kick channel status',
      icon: Radio,
      path: '/live',
    },
    {
      label: isArabic ? 'الفعاليات القادمة' : 'Upcoming events',
      value: isArabic ? 'لا يوجد إعلان' : 'Not announced',
      note: isArabic ? 'لا توجد فعاليات رسمية منشورة حالياً' : 'No official events published yet',
      icon: CalendarDays,
      path: '/events',
    },
  ]

  return (
    <div className="overview-page">
      <section className="overview-welcome">
        <div className="welcome-content">
          <span className="welcome-label">
            <Sparkles size={14} />
            {isArabic ? 'منصة RESPECT' : 'RESPECT PLATFORM'}
          </span>

          <h1>
            {isArabic ? 'مرحباً بك في' : 'Welcome to'} <span>RESPECT</span>
          </h1>

          <p>
            {isArabic
              ? 'تابع صناع المحتوى والعصابات والبثوث المباشرة في مكان واحد.'
              : 'Your hub for creators, gangs and live broadcasts, all in one place.'}
          </p>

          <Link to="/streamers" className="welcome-button">
            {isArabic ? 'اكتشف صناع المحتوى' : 'Explore creators'}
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
            <span className="section-eyebrow">{isArabic ? 'أرقام المنصة' : 'PLATFORM AT A GLANCE'}</span>
            <h2>{isArabic ? 'نظرة عامة' : 'Overview'}</h2>
          </div>
        </div>

        <div className="overview-stats">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <Link to={stat.path} className="overview-stat-card" key={stat.label}>
                <div className="stat-icon">
                  <Icon size={20} />
                </div>
                <span className="stat-label">{stat.label}</span>
                <strong>{stat.value}</strong>
                <small className="stat-note">{stat.note}</small>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">{isArabic ? 'ابدأ الاستكشاف' : 'GET STARTED'}</span>
            <h2>{isArabic ? 'استكشف RESPECT' : 'Explore RESPECT'}</h2>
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
              <span className="section-eyebrow">{isArabic ? 'المحتوى الرسمي' : 'OFFICIAL CONTENT'}</span>
              <h2>{isArabic ? 'آخر الأخبار والتحديثات' : 'News & updates'}</h2>
            </div>
            <Newspaper size={20} />
          </div>
          <div className="empty-state">
            <div className="empty-state-icon"><Newspaper size={22} /></div>
            <h3>{isArabic ? 'لا توجد تحديثات منشورة حالياً' : 'No updates published yet'}</h3>
            <p>
              {isArabic
                ? 'ستظهر هنا الأخبار والتحديثات عند نشر معلومات رسمية مؤكدة.'
                : 'Verified news and updates will appear here when officially published.'}
            </p>
            <Link to="/news" className="panel-link">
              {isArabic ? 'عرض الأخبار' : 'View news'} <ArrowUpRight size={15} />
            </Link>
          </div>
        </article>

        <article className="overview-panel">
          <div className="panel-heading">
            <div>
              <span className="section-eyebrow">{isArabic ? 'إعلانات السيرفر' : 'SERVER ANNOUNCEMENTS'}</span>
              <h2>{isArabic ? 'الفعاليات القادمة' : 'Upcoming events'}</h2>
            </div>
            <CalendarDays size={20} />
          </div>
          <div className="empty-state">
            <div className="empty-state-icon"><CalendarDays size={22} /></div>
            <h3>{isArabic ? 'لا توجد فعاليات معلنة' : 'No events announced'}</h3>
            <p>
              {isArabic
                ? 'لن نعرض فعاليات غير مؤكدة. ستظهر المواعيد هنا بعد الإعلان الرسمي عنها.'
                : 'We only list confirmed events. Dates will appear here after an official announcement.'}
            </p>
            <Link to="/events" className="panel-link">
              {isArabic ? 'عرض الفعاليات' : 'View events'} <ArrowUpRight size={15} />
            </Link>
          </div>
        </article>
      </section>
    </div>
  )
}
