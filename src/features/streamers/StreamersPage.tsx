
import { useMemo, useState } from 'react'
import {
  Search,
  Users,
  Radio,
  ExternalLink,
  X,
  Filter,
  UserPlus,
  UserCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import streamersData from './streamers.json'
import './StreamersPage.css'

type Streamer = {
  id: string
  name: string
  image: string
  platforms: Partial<Record<string, string>>
}

export const streamers = streamersData.streamers as Streamer[]

const platformOrder = [
  'kick',
  'youtube',
  'twitch',
  'tiktok',
  'instagram',
  'x',
  'discord',
  'whatsapp',
  'linktree',
  'solo',
  'club',
  'snapchat',
]

const platformLabels: Record<string, string> = {
  kick: 'Kick',
  youtube: 'YouTube',
  twitch: 'Twitch',
  tiktok: 'TikTok',
  instagram: 'Instagram',
  x: 'X',
  discord: 'Discord',
  whatsapp: 'WhatsApp',
  linktree: 'Linktree',
  solo: 'Solo.to',
  club: 'Club',
  snapchat: 'Snapchat',
}

const translations = {
  en: {
    eyebrow: 'RESPECT NETWORK',
    title: 'Streamers',
    subtitle: 'Discover the creators and streamers of RESPECT Community.',
    heroLabel: 'THE CREATOR NETWORK',
    heroTitle: 'Meet the Streamers.',
    heroDescription:
      'Explore streamer profiles and find their official platforms and social channels.',
    total: 'STREAMERS',
    rosterLabel: 'OFFICIAL NETWORK',
    rosterTitle: 'Our Streamers',
    rosterDescription:
      'Browse the streamer directory and connect with your favorite creators.',
    search: 'Search streamers...',
    all: 'All Platforms',
    results: 'streamers found',
    noResults: 'No streamers found',
    noResultsDescription:
      'Try another name or choose a different platform.',
    clear: 'Clear filters',
    visit: 'Visit platform',
    platforms: 'PLATFORMS',
    showPlatforms: 'Show Platforms',
    hidePlatforms: 'Hide Platforms',
    follow: 'Follow',
    following: 'Following',
    footer:
      'Social links are displayed as provided by the RESPECT project owner.',
  },
  ar: {
    eyebrow: 'شبكة RESPECT',
    title: 'الاستريمرز',
    subtitle: 'اكتشف صناع المحتوى والاستريمرز في مجتمع RESPECT.',
    heroLabel: 'شبكة صناع المحتوى',
    heroTitle: 'تعرّف على الاستريمرز.',
    heroDescription:
      'تصفح ملفات الاستريمرز واكتشف منصاتهم وحساباتهم.',
    total: 'استريمر',
    rosterLabel: 'الشبكة الرسمية',
    rosterTitle: 'الاستريمرز',
    rosterDescription:
      'تصفح قائمة الاستريمرز وتواصل مع صناع المحتوى المفضلين لديك.',
    search: 'ابحث عن استريمر...',
    all: 'كل المنصات',
    results: 'استريمر',
    noResults: 'لم يتم العثور على استريمرز',
    noResultsDescription:
      'جرّب اسماً آخر أو اختر منصة مختلفة.',
    clear: 'مسح الفلاتر',
    visit: 'زيارة المنصة',
    platforms: 'المنصات',
    showPlatforms: 'عرض المنصات',
    hidePlatforms: 'إخفاء المنصات',
    follow: 'متابعة',
    following: 'تتابعه',
    footer:
      'روابط الحسابات معروضة وفق البيانات المقدمة من مالك مشروع RESPECT.',
  },
}

export default function StreamersPage() {
  const { language } = useLanguage()
  const isArabic = language === 'ar'
  const t = translations[language]

  const [search, setSearch] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('all')
  const [expandedStreamers, setExpandedStreamers] = useState<Set<string>>(
    () => new Set(),
  )
  const [followedStreamers, setFollowedStreamers] = useState<Set<string>>(
    () => new Set(),
  )

  const availablePlatforms = useMemo(() => {
    const found = new Set(
      streamers.flatMap((streamer) => Object.keys(streamer.platforms)),
    )

    return platformOrder.filter((platform) => found.has(platform))
  }, [])

  const filteredStreamers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return streamers.filter((streamer) => {
      const matchesName = streamer.name
        .toLowerCase()
        .includes(normalizedSearch)

      const matchesPlatform =
        selectedPlatform === 'all' ||
        Boolean(streamer.platforms[selectedPlatform])

      return matchesName && matchesPlatform
    })
  }, [search, selectedPlatform])

  const togglePlatforms = (streamerId: string) => {
    setExpandedStreamers((previous) => {
      const next = new Set(previous)

      if (next.has(streamerId)) {
        next.delete(streamerId)
      } else {
        next.add(streamerId)
      }

      return next
    })
  }

  const toggleFollow = (streamerId: string) => {
    setFollowedStreamers((previous) => {
      const next = new Set(previous)

      if (next.has(streamerId)) {
        next.delete(streamerId)
      } else {
        next.add(streamerId)
      }

      return next
    })
  }

  const clearFilters = () => {
    setSearch('')
    setSelectedPlatform('all')
  }

  return (
    <main className={`streamers-page ${isArabic ? 'streamers-ar' : 'streamers-en'}`}>
      <header className="streamers-page-header">
        <div className="streamers-breadcrumb">
          <span>{t.eyebrow}</span>
          <span className="streamers-breadcrumb-divider">/</span>
          <span>{t.title}</span>
        </div>

        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </header>

      <section className="streamers-hero">
        <div className="streamers-hero-content">
          <div className="streamers-hero-label">
            <Radio size={15} />
            <span>{t.heroLabel}</span>
          </div>

          <h2>{t.heroTitle}</h2>
          <p>{t.heroDescription}</p>

          <div className="streamers-hero-count">
            <div className="streamers-hero-count-icon">
              <Users size={19} />
            </div>
            <div>
              <strong>{streamers.length}</strong>
              <span>{t.total}</span>
            </div>
          </div>
        </div>

        <div className="streamers-hero-art" aria-hidden="true">
          <div className="streamers-art-ring streamers-art-ring-one" />
          <div className="streamers-art-ring streamers-art-ring-two" />
          <div className="streamers-art-center">
            <Radio size={75} strokeWidth={1.1} />
          </div>
          <div className="streamers-art-glow" />
        </div>
      </section>

      <section className="streamers-directory">
        <div className="streamers-section-heading">
          <div>
            <span className="streamers-section-label">{t.rosterLabel}</span>
            <h2>{t.rosterTitle}</h2>
            <p>{t.rosterDescription}</p>
          </div>

          <div className="streamers-total-count">
            <strong>{streamers.length}</strong>
            <span>{t.total}</span>
          </div>
        </div>

        <div className="streamers-toolbar">
          <div className="streamers-search">
            <Search size={18} />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t.search}
              aria-label={t.search}
            />
            {search && (
              <button
                type="button"
                className="streamers-clear-search"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="streamers-filter-label">
            <Filter size={16} />
            <span>
              {isArabic ? 'تصفية حسب المنصة' : 'Filter by platform'}
            </span>
          </div>
        </div>

        <div className="streamers-platform-filters">
          <button
            type="button"
            className={`streamers-filter-chip ${selectedPlatform === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedPlatform('all')}
          >
            {t.all}
          </button>

          {availablePlatforms.map((platform) => (
            <button
              type="button"
              key={platform}
              className={`streamers-filter-chip ${selectedPlatform === platform ? 'active' : ''}`}
              onClick={() => setSelectedPlatform(platform)}
            >
              {platformLabels[platform] ?? platform}
            </button>
          ))}
        </div>

        <div className="streamers-results-line">
          <span>
            <strong>{filteredStreamers.length}</strong> {t.results}
          </span>
        </div>

        {filteredStreamers.length > 0 ? (
          <div className="streamers-grid">
            {filteredStreamers.map((streamer) => {
              const links = platformOrder.filter(
                (platform) => streamer.platforms[platform],
              )

              const isExpanded = expandedStreamers.has(streamer.id)
              const isFollowing = followedStreamers.has(streamer.id)

              return (
                <article className="streamer-card" key={streamer.id}>
                  <div className="streamer-card-top">
                    <div className="streamer-avatar">
                      <img
                        src={streamer.image}
                        alt={streamer.name}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.visibility = 'hidden'
                        }}
                      />
                      <span className="streamer-avatar-fallback">
                        {streamer.name.charAt(0).toUpperCase()}
                      </span>
                    </div>

                    <div className="streamer-card-identity">
                      <h3>{streamer.name}</h3>
                      <span>
                        {links.length} {isArabic ? 'منصات' : 'platforms'}
                      </span>
                    </div>

                    <div className="streamer-card-badge">
                      <Radio size={15} />
                    </div>
                  </div>

                  <div className="streamer-card-actions">
                    <button
                      type="button"
                      className={`streamer-follow-button ${isFollowing ? 'following' : ''}`}
                      onClick={() => toggleFollow(streamer.id)}
                      aria-pressed={isFollowing}
                    >
                      {isFollowing ? (
                        <UserCheck size={15} />
                      ) : (
                        <UserPlus size={15} />
                      )}
                      <span>{isFollowing ? t.following : t.follow}</span>
                    </button>

                    <button
                      type="button"
                      className="streamer-platform-toggle"
                      onClick={() => togglePlatforms(streamer.id)}
                      aria-expanded={isExpanded}
                    >
                      <span>
                        {isExpanded ? t.hidePlatforms : t.showPlatforms}
                      </span>
                      {isExpanded ? (
                        <ChevronUp size={15} />
                      ) : (
                        <ChevronDown size={15} />
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="streamer-platform-panel">
                      <div className="streamer-platform-heading">
                        <span>{t.platforms}</span>
                        <span>{String(links.length).padStart(2, '0')}</span>
                      </div>

                      <div className="streamer-platform-links">
                        {links.map((platform) => (
                          <a
                            href={streamer.platforms[platform]}
                            key={platform}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`streamer-platform-link platform-${platform}`}
                            aria-label={`${streamer.name} on ${platformLabels[platform]}`}
                            title={`${streamer.name} on ${platformLabels[platform]}`}
                          >
                            <span>{platformLabels[platform] ?? platform}</span>
                            <ExternalLink size={12} />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        ) : (
          <div className="streamers-empty-state">
            <div className="streamers-empty-icon">
              <Search size={28} />
            </div>
            <h3>{t.noResults}</h3>
            <p>{t.noResultsDescription}</p>
            <button type="button" onClick={clearFilters}>
              {t.clear}
            </button>
          </div>
        )}
      </section>

      <footer className="streamers-footer">
        <Radio size={17} />
        <p>{t.footer}</p>
      </footer>
    </main>
  )
}
