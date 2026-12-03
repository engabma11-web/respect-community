import { useLanguage } from '../../i18n/LanguageContext'
import './SettingsPage.css'

export default function SettingsPage() {
  const { language, setLanguage } = useLanguage()

  const isArabic = language === 'ar'

  return (
    <section className="settings-page">
      <div className="settings-header">
        <span className="settings-eyebrow">RESPECT PLATFORM</span>
        <h1>{isArabic ? 'الإعدادات' : 'Settings'}</h1>
        <p>
          {isArabic
            ? 'خصص تجربتك داخل مجتمع RESPECT.'
            : 'Customize your RESPECT Community experience.'}
        </p>
      </div>

      <div className="settings-section">
        <div className="settings-section-heading">
          <h2>{isArabic ? 'اللغة' : 'Language'}</h2>
          <p>
            {isArabic
              ? 'اختر اللغة التي تريد استخدامها في الموقع.'
              : 'Choose the language you want to use across the platform.'}
          </p>
        </div>

        <div className="language-options">
          <button
            type="button"
            className={`language-option${language === 'ar' ? ' selected' : ''}`}
            onClick={() => setLanguage('ar')}
            aria-pressed={language === 'ar'}
          >
            <span className="language-option-name">العربية</span>
            <span className="language-option-detail">Arabic</span>
            {language === 'ar' && (
              <span className="language-check">✓</span>
            )}
          </button>

          <button
            type="button"
            className={`language-option${language === 'en' ? ' selected' : ''}`}
            onClick={() => setLanguage('en')}
            aria-pressed={language === 'en'}
          >
            <span className="language-option-name">English</span>
            <span className="language-option-detail">English</span>
            {language === 'en' && (
              <span className="language-check">✓</span>
            )}
          </button>
        </div>
      </div>
    </section>
  )
}
