
import { useEffect, useRef, useState } from 'react'
import {
  Radio,
  Users,
  ExternalLink,
  Play,
  RefreshCw,
  Wifi,
  WifiOff,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import './LivePage.css'

type LiveStream = {
  slug: string
  isLive: true
  title: string
  viewers: number
  thumbnail: string | null
  startedAt: string | null
  category: string | null
}

type LiveResponse = {
  success: boolean
  count: number
  streams: LiveStream[]
}

const REFRESH_INTERVAL = 60_000

export default function LivePage() {
  const { language } = useLanguage()
  const isArabic = language === 'ar'

  const [streams, setStreams] = useState<LiveStream[]>([])
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const playerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    let mounted = true
    let activeController: AbortController | null = null

    async function loadStreams() {
      activeController?.abort()

      const controller = new AbortController()
      activeController = controller

      try {
        const response = await fetch('/api/live', {
          method: 'GET',
          headers: {
            Accept: 'application/json',
          },
          cache: 'no-store',
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Live API returned ${response.status}`)
        }

        const result = (await response.json()) as LiveResponse

        if (!result.success || !Array.isArray(result.streams)) {
          throw new Error('Invalid live API response')
        }

        if (!mounted) return

        const liveOnly = result.streams.filter(
          (stream) =>
            stream &&
            stream.isLive === true &&
            typeof stream.slug === 'string' &&
            stream.slug.trim().length > 0
        )

        setStreams(liveOnly)

        setSelectedSlug((current) => {
          if (
            current &&
            liveOnly.some((stream) => stream.slug === current)
          ) {
            return current
          }

          return null
        })

        setError(false)
      } catch (requestError) {
        if (
          requestError instanceof Error &&
          requestError.name === 'AbortError'
        ) {
          return
        }

        if (!mounted) return

        setStreams([])
        setSelectedSlug(null)
        setError(true)
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    void loadStreams()

    const intervalId = window.setInterval(() => {
      void loadStreams()
    }, REFRESH_INTERVAL)

    return () => {
      mounted = false
      window.clearInterval(intervalId)
      activeController?.abort()
    }
  }, [])

  const selectedStream =
    streams.find((stream) => stream.slug === selectedSlug) ?? null

  useEffect(() => {
    if (!selectedSlug || !selectedStream) return

    playerRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }, [selectedSlug, selectedStream])

  const handleSelectStream = (slug: string) => {
    setSelectedSlug(slug)
  }

  const formatViewers = (viewers: number) => {
    return new Intl.NumberFormat(isArabic ? 'ar' : 'en').format(viewers)
  }

  return (
    <main className="live-page" dir={isArabic ? 'rtl' : 'ltr'}>
      <header className="live-header">
        <div className="live-header-content">
          <div className="live-eyebrow">
            <span className="live-eyebrow-dot" />
            RESPECT NETWORK
          </div>

          <h1>{isArabic ? 'البث المباشر' : 'Live Streams'}</h1>

          <p>
            {isArabic
              ? 'شاهد البثوث المباشرة لصنّاع محتوى RESPECT من مكان واحد.'
              : 'Watch RESPECT creators streaming live, all in one place.'}
          </p>
        </div>

        <div className="live-header-icon">
          <Radio size={29} />
        </div>
      </header>

      <section className="live-status-bar">
        <div className="live-status-info">
          <span
            className={`live-status-indicator${error ? ' offline' : ''}`}
          />

          <div>
            <strong>
              {error
                ? isArabic
                  ? 'تعذّر الاتصال'
                  : 'Connection unavailable'
                : isArabic
                  ? 'حالة البث المباشر'
                  : 'Live status'}
            </strong>

            <span>
              {error
                ? isArabic
                  ? 'تحقق من تشغيل الخادم وحاول مجدداً لاحقاً.'
                  : 'Check that the backend is running and try again later.'
                : loading
                  ? isArabic
                    ? 'جارٍ جلب البثوث من Kick...'
                    : 'Checking Kick streams...'
                  : isArabic
                    ? `${formatViewers(streams.length)} بث مباشر حالياً`
                    : `${formatViewers(streams.length)} live streams currently`}
            </span>
          </div>
        </div>

        <div className="live-auto-refresh">
          <RefreshCw size={15} />
          <span>
            {isArabic ? 'تحديث تلقائي كل دقيقة' : 'Auto-refresh every minute'}
          </span>
        </div>
      </section>

      {loading && streams.length === 0 && !error && (
        <section className="live-message-card">
          <div className="live-message-icon">
            <RefreshCw size={25} className="live-loading-icon" />
          </div>

          <h2>
            {isArabic ? 'جارٍ البحث عن البثوث...' : 'Checking live streams...'}
          </h2>

          <p>
            {isArabic
              ? 'نتحقق الآن من حالة قنوات RESPECT على Kick.'
              : 'Checking RESPECT channels on Kick.'}
          </p>
        </section>
      )}

      {!loading && error && (
        <section className="live-message-card live-error-card">
          <div className="live-message-icon">
            <WifiOff size={26} />
          </div>

          <h2>
            {isArabic
              ? 'لم نتمكن من تحميل البثوث'
              : 'Unable to load live streams'}
          </h2>

          <p>
            {isArabic
              ? 'تأكد من أن Backend يعمل على المنفذ 5175 وأن الاتصال متاح.'
              : 'Make sure the backend is running on port 5175 and the connection is available.'}
          </p>
        </section>
      )}

      {!loading && !error && streams.length === 0 && (
        <section className="live-message-card">
          <div className="live-message-icon">
            <Wifi size={27} />
          </div>

          <h2>
            {isArabic
              ? 'لا يوجد أحد يبث حالياً'
              : 'No one is live right now'}
          </h2>

          <p>
            {isArabic
              ? 'عندما يبدأ أحد صنّاع المحتوى البث على Kick، سيظهر هنا تلقائياً.'
              : 'When a RESPECT creator goes live on Kick, their stream will appear here automatically.'}
          </p>
        </section>
      )}

      {streams.length > 0 && (
        <div className="live-content">
          <section className="live-streams-section">
            <div className="live-section-heading">
              <div>
                <span className="live-section-eyebrow">
                  {isArabic ? 'قنوات نشطة' : 'ACTIVE CHANNELS'}
                </span>

                <h2>
                  {isArabic ? 'البثوث المباشرة' : 'Live Channels'}
                </h2>
              </div>

              <span className="live-stream-count">
                {formatViewers(streams.length)}
              </span>
            </div>

            <div className="live-stream-grid">
              {streams.map((stream) => {
                const isSelected = stream.slug === selectedSlug

                return (
                  <button
                    type="button"
                    key={stream.slug}
                    className={`live-stream-card${isSelected ? ' selected' : ''}`}
                    onClick={() => handleSelectStream(stream.slug)}
                    aria-pressed={isSelected}
                  >
                    <div className="live-thumbnail">
                      {stream.thumbnail ? (
                        <img
                          src={stream.thumbnail}
                          alt={`${stream.slug} live thumbnail`}
                          loading="lazy"
                        />
                      ) : (
                        <div className="live-thumbnail-fallback">
                          <Radio size={30} />
                        </div>
                      )}

                      <span className="live-thumbnail-badge">
                        <span />
                        LIVE
                      </span>

                      <span className="live-thumbnail-viewers">
                        <Users size={13} />
                        {formatViewers(stream.viewers)}
                      </span>

                      <span className="live-thumbnail-play">
                        <Play size={19} fill="currentColor" />
                      </span>
                    </div>

                    <div className="live-card-info">
                      <div className="live-card-title-row">
                        <strong>{stream.slug}</strong>

                        {isSelected && (
                          <span className="live-selected-indicator" />
                        )}
                      </div>

                      <p>
                        {stream.title ||
                          (isArabic ? 'بث مباشر' : 'Live stream')}
                      </p>

                      {stream.category && (
                        <span className="live-card-category">
                          {stream.category}
                        </span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </section>

          {selectedStream && (
            <section
              className="live-player-section"
              ref={playerRef}
              aria-label={isArabic ? 'مشغّل البث' : 'Live stream player'}
            >
              <div className="live-section-heading">
                <div>
                  <span className="live-section-eyebrow">
                    {isArabic ? 'المشاهدة الآن' : 'NOW WATCHING'}
                  </span>

                  <h2>{selectedStream.slug}</h2>
                </div>

                <a
                  className="live-open-kick"
                  href={`https://kick.com/${encodeURIComponent(selectedStream.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{isArabic ? 'فتح على Kick' : 'Open on Kick'}</span>
                  <ExternalLink size={16} />
                </a>
              </div>

              <div className="live-player-frame">
                <iframe
                  key={selectedStream.slug}
                  src={`https://player.kick.com/${encodeURIComponent(selectedStream.slug)}`}
                  title={`${selectedStream.slug} Kick livestream`}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="live-current-info">
                <div className="live-current-title">
                  <span className="live-now-badge">
                    <span />
                    LIVE
                  </span>

                  <h3>
                    {selectedStream.title ||
                      (isArabic ? 'بث مباشر' : 'Live stream')}
                  </h3>
                </div>

                <div className="live-current-meta">
                  <span>
                    <Users size={16} />
                    {formatViewers(selectedStream.viewers)}{' '}
                    {isArabic ? 'مشاهد' : 'viewers'}
                  </span>

                  {selectedStream.category && (
                    <span>{selectedStream.category}</span>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  )
}
