import { useEffect, useState } from 'react'
import {
  CalendarDays,
  Clock3,
  Sparkles,
  Rocket,
  Wrench,
  Bug,
  MonitorCog,
  Hourglass,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import './UpdatesPage.css'

type TimeLeft = {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const UPDATE_DATE = Date.UTC(2028, 0, 1, 9, 0, 0)

function calculateTimeLeft(): TimeLeft {
  const difference = Math.max(0, UPDATE_DATE - Date.now())

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  }
}

export default function UpdatesPage() {
  const { language } = useLanguage()
  const isArabic = language === 'ar'

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  const countdownItems = [
    {
      value: timeLeft.days,
      label: isArabic ? 'يوم' : 'Days',
    },
    {
      value: timeLeft.hours,
      label: isArabic ? 'ساعة' : 'Hours',
    },
    {
      value: timeLeft.minutes,
      label: isArabic ? 'دقيقة' : 'Minutes',
    },
    {
      value: timeLeft.seconds,
      label: isArabic ? 'ثانية' : 'Seconds',
    },
  ]

  const categories = [
    {
      icon: Sparkles,
      title: isArabic ? 'ميزات جديدة' : 'New Features',
      description: isArabic
        ? 'سيتم عرض الميزات الجديدة هنا عند الإعلان عنها.'
        : 'New features will appear here when announced.',
    },
    {
      icon: Wrench,
      title: isArabic ? 'تحسينات' : 'Improvements',
      description: isArabic
        ? 'سيتم عرض تحسينات المنصة هنا.'
        : 'Platform improvements will be listed here.',
    },
    {
      icon: Bug,
      title: isArabic ? 'إصلاحات الأخطاء' : 'Bug Fixes',
      description: isArabic
        ? 'سيتم عرض إصلاحات الأخطاء هنا.'
        : 'Bug fixes will be listed here.',
    },
    {
      icon: MonitorCog,
      title: isArabic ? 'تحديثات المنصة' : 'Platform Updates',
      description: isArabic
        ? 'سيتم عرض تحديثات المنصة العامة هنا.'
        : 'General platform updates will appear here.',
    },
  ]

  return (
    <main className="updates-page" dir={isArabic ? 'rtl' : 'ltr'}>
      <header className="updates-header">
        <div className="updates-eyebrow">
          <span className="updates-eyebrow-dot" />
          RESPECT NETWORK
        </div>

        <h1>{isArabic ? 'التحديثات' : 'Updates'}</h1>

        <p>
          {isArabic
            ? 'تابع آخر التحديثات والتغييرات القادمة إلى مجتمع RESPECT.'
            : 'Follow the latest updates and upcoming changes to RESPECT Community.'}
        </p>
      </header>

      <section className="upcoming-update">
        <div className="upcoming-glow" />

        <div className="upcoming-content">
          <div className="upcoming-label">
            <Rocket size={15} />
            <span>{isArabic ? 'تحديث قادم' : 'UPCOMING UPDATE'}</span>
          </div>

          <h2>
            {isArabic ? 'التحديث القادم في 2028' : 'The Next Update in 2028'}
          </h2>

          <p className="upcoming-description">
            {isArabic
              ? 'نستعد للمرحلة القادمة من RESPECT. سيتم الإعلان عن التفاصيل لاحقاً.'
              : 'We are preparing for the next chapter of RESPECT. More details will be announced later.'}
          </p>

          <div className="upcoming-date">
            <CalendarDays size={17} />
            <span>
              {isArabic
                ? '1 يناير 2028'
                : 'January 1, 2028'}
            </span>
            <span className="date-separator">•</span>
            <Clock3 size={16} />
            <span>{isArabic ? '12:00 ظهراً بتوقيت السعودية' : '12:00 PM KSA Time'}</span>
          </div>

          <div className="countdown-heading">
            <Hourglass size={17} />
            <span>{isArabic ? 'الوقت المتبقي' : 'TIME REMAINING'}</span>
          </div>

          {timeLeft.days === 0 &&
          timeLeft.hours === 0 &&
          timeLeft.minutes === 0 &&
          timeLeft.seconds === 0 &&
          Date.now() >= UPDATE_DATE ? (
            <div className="countdown-finished">
              {isArabic ? 'وصل موعد التحديث!' : 'The update date has arrived!'}
            </div>
          ) : (
            <div className="countdown-grid">
              {countdownItems.map((item) => (
                <div className="countdown-item" key={item.label}>
                  <span className="countdown-value">
                    {String(item.value).padStart(2, '0')}
                  </span>
                  <span className="countdown-unit">{item.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="countdown-timezone">
            {isArabic
              ? 'العد التنازلي حسب توقيت السعودية(UTC+3)'
              : 'Countdown based on Saudi Arabia time (UTC+3)'}
          </div>
        </div>

        <div className="upcoming-decoration" aria-hidden="true">
          <div className="decoration-ring decoration-ring-one" />
          <div className="decoration-ring decoration-ring-two" />
          <div className="decoration-core">
            <Rocket size={42} strokeWidth={1.4} />
          </div>
        </div>
      </section>

      <section className="updates-categories">
        <div className="updates-section-heading">
          <div>
            <span className="section-eyebrow">
              {isArabic ? 'سجل التغييرات' : 'CHANGELOG'}
            </span>
            <h2>{isArabic ? 'أقسام التحديثات' : 'Update Categories'}</h2>
          </div>
        </div>

        <div className="updates-category-grid">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <article className="updates-category-card" key={category.title}>
                <div className="category-icon">
                  <Icon size={21} />
                </div>

                <h3>{category.title}</h3>
                <p>{category.description}</p>

                <div className="category-empty">
                  <span className="category-empty-dot" />
                  {isArabic ? 'لا توجد تحديثات حالياً' : 'No updates yet'}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <footer className="updates-footer">
        <Sparkles size={17} />
        <span>
          {isArabic
            ? 'سيتم نشر التحديثات الرسمية هنا عند توفرها.'
            : 'Official updates will be published here when available.'}
        </span>
      </footer>
    </main>
  )
}