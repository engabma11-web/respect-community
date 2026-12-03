import {
  Swords,
  Shield,
  History,
  Clock3,
  Users,
  Crosshair,
  Sparkles,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import './WarsPage.css'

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

export default function WarsPage() {
  const { language } = useLanguage()
  const isArabic = language === 'ar'

  const sections = [
    {
      id: 'active',
      icon: Swords,
      title: isArabic ? 'الحروب الجارية' : 'Active Wars',
      description: isArabic
        ? 'تابع المواجهات والتحديات التي تجري حالياً بين العصابات.'
        : 'Follow current battles and challenges between gangs.',
      empty: isArabic ? 'لا توجد حروب جارية حالياً' : 'No active wars',
    },
    {
      id: 'upcoming',
      icon: Clock3,
      title: isArabic ? 'الحروب القادمة' : 'Upcoming Wars',
      description: isArabic
        ? 'المواجهات التي سيتم الإعلان عنها مستقبلاً ستظهر هنا.'
        : 'Wars announced for the future will appear here.',
      empty: isArabic ? 'لا توجد حروب قادمة حالياً' : 'No upcoming wars',
    },
    {
      id: 'history',
      icon: History,
      title: isArabic ? 'سجل الحروب' : 'War History',
      description: isArabic
        ? 'استعرض سجل المواجهات السابقة ونتائجها عند توفرها.'
        : 'Explore previous battles and their results when available.',
      empty: isArabic ? 'لا يوجد سجل حروب حالياً' : 'No war history yet',
    },
  ]

  return (
    <main className="wars-page" dir={isArabic ? 'rtl' : 'ltr'}>
      <header className="wars-header">
        <div className="wars-eyebrow">
          <span className="wars-eyebrow-dot" />
          RESPECT NETWORK
        </div>

        <h1>{isArabic ? 'الحروب' : 'Wars'}</h1>

        <p>
          {isArabic
            ? 'المنافسة والمواجهات بين عصابات مجتمع RESPECT.'
            : 'Competition and battles between RESPECT Community gangs.'}
        </p>
      </header>

      <section className="wars-highlight">
        <div className="wars-highlight-icon">
          <Swords size={29} />
        </div>

        <div className="wars-highlight-content">
          <span className="wars-highlight-label">
            {isArabic ? 'ساحة المواجهات' : 'THE BATTLE ARENA'}
          </span>

          <h2>
            {isArabic ? 'من سيثبت قوته؟' : 'Who Will Stand Strong?'}
          </h2>

          <p>
            {isArabic
              ? 'مساحة مخصصة لمواجهات العصابات والتحديات والنتائج الرسمية.'
              : 'A dedicated space for gang battles, challenges, and official results.'}
          </p>
        </div>

        <div className="wars-highlight-decoration" aria-hidden="true">
          <Crosshair size={120} strokeWidth={0.8} />
        </div>
      </section>

      <section className="wars-sections">
        <div className="wars-section-heading">
          <div>
            <span className="wars-section-eyebrow">
              {isArabic ? 'المواجهات' : 'BATTLES'}
            </span>
            <h2>{isArabic ? 'حالة الحروب' : 'War Status'}</h2>
          </div>
        </div>

        <div className="wars-section-grid">
          {sections.map((section) => {
            const Icon = section.icon

            return (
              <article className="wars-section-card" key={section.id}>
                <div className="wars-card-top">
                  <div className="wars-card-icon">
                    <Icon size={21} />
                  </div>

                  <span className="wars-card-status">
                    {isArabic ? 'لا توجد بيانات' : 'NO DATA'}
                  </span>
                </div>

                <h3>{section.title}</h3>

                <p className="wars-card-description">
                  {section.description}
                </p>

                <div className="wars-empty-state">
                  <div className="wars-empty-icon">
                    <Shield size={18} />
                  </div>

                  <span>{section.empty}</span>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="gang-roster-section">
        <div className="wars-section-heading">
          <div>
            <span className="wars-section-eyebrow">
              {isArabic ? 'شبكة العصابات' : 'GANG NETWORK'}
            </span>
            <h2>{isArabic ? 'قائمة العصابات' : 'Gang Roster'}</h2>
            <p className="gang-roster-description">
              {isArabic
                ? 'العصابات المعتمدة ضمن قائمة RESPECT.'
                : 'Gangs included in the RESPECT roster.'}
            </p>
          </div>

          <div className="gang-roster-count">
            <Users size={15} />
            <span>12</span>
          </div>
        </div>

        <div className="gang-roster-grid">
          {gangs.map((gang, index) => (
            <div className="gang-roster-card" key={gang}>
              <div className="gang-roster-number">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="gang-roster-name">{gang}</div>

              <div className="gang-roster-symbol">
                <Shield size={17} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="wars-footer">
        <Sparkles size={17} />
        <span>
          {isArabic
            ? 'سيتم نشر تفاصيل الحروب ونتائجها الرسمية عند توفرها.'
            : 'Official war details and results will be published when available.'}
        </span>
      </footer>
    </main>
  )
}