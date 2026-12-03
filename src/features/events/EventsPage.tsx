import {
  CalendarDays,
  Clock3,
  CalendarCheck,
  History,
  Radio,
  Sparkles,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import './EventsPage.css'

export default function EventsPage() {
  const { language } = useLanguage()
  const isArabic = language === 'ar'

  const sections = [
    {
      id: 'upcoming',
      icon: CalendarDays,
      title: isArabic ? 'الفعاليات القادمة' : 'Upcoming Events',
      description: isArabic
        ? 'الفعاليات التي سيتم تنظيمها مستقبلاً ستظهر هنا.'
        : 'Events scheduled for the future will appear here.',
      empty: isArabic ? 'لا توجد فعاليات قادمة حالياً' : 'No upcoming events',
    },
    {
      id: 'ongoing',
      icon: Radio,
      title: isArabic ? 'فعاليات جارية' : 'Ongoing Events',
      description: isArabic
        ? 'تابع الفعاليات النشطة والمستمرة في المجتمع.'
        : 'Follow active events happening in the community.',
      empty: isArabic ? 'لا توجد فعاليات جارية حالياً' : 'No ongoing events',
    },
    {
      id: 'past',
      icon: History,
      title: isArabic ? 'الفعاليات السابقة' : 'Past Events',
      description: isArabic
        ? 'ستجد هنا سجلاً للفعاليات التي انتهت.'
        : 'Find a history of events that have ended.',
      empty: isArabic ? 'لا توجد فعاليات سابقة' : 'No past events',
    },
  ]

  return (
    <main className="events-page" dir={isArabic ? 'rtl' : 'ltr'}>
      <header className="events-header">
        <div className="events-eyebrow">
          <span className="events-eyebrow-dot" />
          RESPECT NETWORK
        </div>

        <h1>{isArabic ? 'الفعاليات' : 'Events'}</h1>

        <p>
          {isArabic
            ? 'اكتشف فعاليات مجتمع RESPECT وشارك في اللحظات القادمة.'
            : 'Discover RESPECT Community events and take part in what is coming next.'}
        </p>
      </header>

      <section className="events-highlight">
        <div className="events-highlight-icon">
          <CalendarCheck size={27} />
        </div>

        <div className="events-highlight-content">
          <span className="events-highlight-label">
            {isArabic ? 'فعاليات المجتمع' : 'COMMUNITY EVENTS'}
          </span>

          <h2>
            {isArabic ? 'كل لحظة تجمعنا' : 'Every Moment Brings Us Together'}
          </h2>

          <p>
            {isArabic
              ? 'من المنافسات إلى اللقاءات المجتمعية، ستكون فعاليات RESPECT مكاناً يجمع الأعضاء.'
              : 'From competitions to community gatherings, RESPECT events bring members together.'}
          </p>
        </div>

        <div className="events-highlight-decoration" aria-hidden="true">
          <CalendarDays size={100} strokeWidth={0.8} />
        </div>
      </section>

      <section className="events-sections">
        <div className="events-section-heading">
          <div>
            <span className="events-section-eyebrow">
              {isArabic ? 'اكتشف الفعاليات' : 'DISCOVER EVENTS'}
            </span>
            <h2>{isArabic ? 'جدول الفعاليات' : 'Event Schedule'}</h2>
          </div>
        </div>

        <div className="events-section-grid">
          {sections.map((section) => {
            const Icon = section.icon

            return (
              <article className="events-section-card" key={section.id}>
                <div className="events-card-top">
                  <div className="events-card-icon">
                    <Icon size={21} />
                  </div>

                  <span className="events-card-status">
                    {isArabic ? 'قريباً' : 'COMING SOON'}
                  </span>
                </div>

                <h3>{section.title}</h3>

                <p className="events-card-description">
                  {section.description}
                </p>

                <div className="events-empty-state">
                  <div className="events-empty-icon">
                    <Clock3 size={18} />
                  </div>

                  <span>{section.empty}</span>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <footer className="events-footer">
        <Sparkles size={17} />
        <span>
          {isArabic
            ? 'سيتم الإعلان عن الفعاليات الرسمية هنا عند تنظيمها.'
            : 'Official events will be announced here when scheduled.'}
        </span>
      </footer>
    </main>
  )
}