
import {
  Shield,
  Users,
  Swords,
  ArrowUpRight,
  Info,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import './GangsPage.css'

const gangs = [
  '99street',
  'البليلة',
  'البرازيليين',
  'الايطاليين',
  'الروسيين',
  '141',
  'الكارتيل (Cartel)',
  'البلس (The Plus)',
  'الزولدك (Zoldyck)',
  'ال تشابو (El Chapo)',
  'الريبرز (The Reapers)',
  'نايت مير (Nightmare)',
]

const content = {
  en: {
    eyebrow: 'RESPECT NETWORK',
    title: 'Gangs',
    subtitle: 'The crews that make up the RESPECT network.',
    heroLabel: 'THE GANG NETWORK',
    heroTitle: 'United by Respect.',
    heroDescription:
      'Discover the official gangs included in the RESPECT Community roster.',
    rosterLabel: 'OFFICIAL ROSTER',
    rosterTitle: 'Meet the Gangs',
    rosterDescription:
      'The twelve gangs currently listed in the RESPECT network.',
    members: 'GANGS',
    profileTitle: 'Gang Information',
    profileDescription:
      'Official information and profiles will appear here when available.',
    footer:
      'Official gang information will be published when available.',
  },
  ar: {
    eyebrow: 'شبكة RESPECT',
    title: 'العصابات',
    subtitle: 'العصابات التي تشكّل شبكة RESPECT.',
    heroLabel: 'شبكة العصابات',
    heroTitle: 'يجمعنا الاحترام.',
    heroDescription:
      'تعرّف على العصابات الرسمية المدرجة ضمن مجتمع RESPECT.',
    rosterLabel: 'القائمة الرسمية',
    rosterTitle: 'تعرّف على العصابات',
    rosterDescription:
      'العصابات الاثنتا عشرة المدرجة حالياً في شبكة RESPECT.',
    members: 'عصابة',
    profileTitle: 'معلومات العصابة',
    profileDescription:
      'ستظهر المعلومات والملفات الرسمية هنا عند توفرها.',
    footer: 'سيتم نشر المعلومات الرسمية للعصابات عند توفرها.',
  },
}

export default function GangsPage() {
  const { language } = useLanguage()
  const isArabic = language === 'ar'
  const t = content[language]

  return (
    <main className={`gangs-page ${isArabic ? 'gangs-ar' : 'gangs-en'}`}>
      <header className="gangs-page-header">
        <div className="gangs-breadcrumb">
          <span>{t.eyebrow}</span>
          <span className="gangs-breadcrumb-divider">/</span>
          <span>{t.title}</span>
        </div>

        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </header>

      <section className="gangs-hero">
        <div className="gangs-hero-content">
          <div className="gangs-hero-label">
            <Shield size={15} />
            <span>{t.heroLabel}</span>
          </div>

          <h2>{t.heroTitle}</h2>
          <p>{t.heroDescription}</p>

          <div className="gangs-hero-count">
            <div className="gangs-hero-count-icon">
              <Users size={19} />
            </div>
            <div>
              <strong>12</strong>
              <span>{t.members}</span>
            </div>
          </div>
        </div>

        <div className="gangs-hero-art" aria-hidden="true">
          <div className="gangs-art-ring gangs-art-ring-one" />
          <div className="gangs-art-ring gangs-art-ring-two" />
          <div className="gangs-art-center">
            <Swords size={76} strokeWidth={1.1} />
          </div>
          <div className="gangs-art-glow" />
        </div>
      </section>

      <section className="gangs-roster-section">
        <div className="gangs-section-heading">
          <div>
            <span className="gangs-section-label">{t.rosterLabel}</span>
            <h2>{t.rosterTitle}</h2>
            <p>{t.rosterDescription}</p>
          </div>

          <div className="gangs-total-count">
            <strong>12</strong>
            <span>{t.members}</span>
          </div>
        </div>

        <div className="gangs-grid">
          {gangs.map((gang, index) => (
            <article className="gang-card" key={gang}>
              <div className="gang-card-top">
                <span className="gang-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="gang-card-icon">
                  <Shield size={21} />
                </div>
              </div>

              <h3>{gang}</h3>

              <div className="gang-card-bottom">
                <div className="gang-card-info">
                  <Info size={14} />
                  <span>{t.profileTitle}</span>
                </div>
                <ArrowUpRight size={17} className="gang-card-arrow" />
              </div>

              <p className="gang-card-description">
                {t.profileDescription}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="gangs-footer">
        <Shield size={17} />
        <p>{t.footer}</p>
      </footer>
    </main>
  )
}
