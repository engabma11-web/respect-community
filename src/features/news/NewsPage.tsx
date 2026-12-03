
import { useState } from 'react'
import {
  Newspaper,
  Search,
  Megaphone,
  CalendarDays,
  Clock3,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import './NewsPage.css'

export default function NewsPage() {
  const { language } = useLanguage()
  const isArabic = language === 'ar'
  const [search, setSearch] = useState('')

  return (
    <div className="news-page">

      <header className="news-header">
        <div className="news-heading">
          <span className="news-eyebrow">
            RESPECT NETWORK
          </span>

          <h1>{isArabic ? 'الأخبار' : 'News'}</h1>

          <p>
            {isArabic
              ? 'تابع آخر الأخبار والإعلانات الرسمية من مجتمع RESPECT.'
              : 'Stay up to date with the latest news and official announcements from RESPECT.'}
          </p>
        </div>

        <div className="news-header-icon">
          <Newspaper size={28} />
        </div>
      </header>

      <section className="news-featured-section">

        <div className="news-section-heading">
          <div>
            <span className="news-section-label">
              {isArabic ? 'المميز' : 'HIGHLIGHTS'}
            </span>

            <h2>
              {isArabic ? 'أبرز الأخبار' : 'Featured News'}
            </h2>
          </div>

          <Sparkles size={20} />
        </div>

        <div className="news-featured-empty">

          <div className="news-featured-decoration">
            <Megaphone size={35} />
          </div>

          <div className="news-featured-text">
            <span className="news-featured-tag">
              {isArabic ? 'الأخبار الرسمية' : 'OFFICIAL NEWS'}
            </span>

            <h3>
              {isArabic
                ? 'مساحة الأخبار الرئيسية'
                : 'Your featured news starts here'}
            </h3>

            <p>
              {isArabic
                ? 'ستظهر هنا أهم الأخبار والإعلانات التي تنشرها إدارة RESPECT.'
                : 'Important news and announcements published by the RESPECT staff will appear here.'}
            </p>
          </div>

          <ArrowUpRight
            size={22}
            className="news-featured-arrow"
          />

        </div>

      </section>

      <section className="news-feed-section">

        <div className="news-feed-heading">

          <div>
            <span className="news-section-label">
              {isArabic ? 'آخر المستجدات' : 'LATEST UPDATES'}
            </span>

            <h2>
              {isArabic ? 'جميع الأخبار' : 'All News'}
            </h2>
          </div>

          <div className="news-results-label">
            <Newspaper size={15} />
            <span>
              {isArabic ? 'الأخبار المنشورة' : 'Published News'}
            </span>
          </div>

        </div>

        <div className="news-toolbar">

          <div className="news-search-box">
            <Search size={17} />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={
                isArabic
                  ? 'ابحث في الأخبار...'
                  : 'Search news...'
              }
            />
          </div>

        </div>

        <div className="news-empty-state">

          <div className="news-empty-icon">
            {search ? (
              <Search size={27} />
            ) : (
              <Newspaper size={27} />
            )}
          </div>

          <h3>
            {search
              ? isArabic
                ? 'لا توجد نتائج'
                : 'No results found'
              : isArabic
                ? 'لا توجد أخبار حتى الآن'
                : 'No news published yet'}
          </h3>

          <p>
            {search
              ? isArabic
                ? 'لم يتم العثور على أخبار تطابق بحثك.'
                : 'No news matches your search.'
              : isArabic
                ? 'عندما تنشر الإدارة أخباراً جديدة، ستظهر هنا.'
                : 'New announcements and news will appear here when published.'}
          </p>

        </div>

      </section>

      <footer className="news-footer">

        <div className="news-footer-item">
          <CalendarDays size={15} />

          <span>
            {isArabic
              ? 'تحديثات المجتمع الرسمية'
              : 'Official community updates'}
          </span>
        </div>

        <div className="news-footer-item">
          <Clock3 size={15} />

          <span>
            {isArabic
              ? 'ابقَ على اطلاع'
              : 'Stay informed'}
          </span>
        </div>

      </footer>

    </div>
  )
}
