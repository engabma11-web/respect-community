
import { useState } from 'react'
import {
  Hash,
  MessageCircle,
  ShieldCheck,
  Users,
  Send,
  Lock,
} from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import './CommunityPage.css'

type Channel = 'general' | 'rules'

export default function CommunityPage() {
  const [activeChannel, setActiveChannel] = useState<Channel>('general')
  const { t, language } = useLanguage()

  const isArabic = language === 'ar'

  return (
    <div className="community-page">

      <header className="community-header">
        <div>
          <span className="community-eyebrow">
            RESPECT NETWORK
          </span>

          <h1>{t('community')}</h1>

          <p>{t('communityPageDescription')}</p>
        </div>

        <div className="community-status">
          <span className="status-dot" />
          {t('communityStatus')}
        </div>
      </header>

      <div className="community-workspace">

        {/* Official Channels */}

        <aside className="channels-panel">

          <div className="channels-heading">
            <span>{t('channelsTitle')}</span>
            <Users size={16} />
          </div>

          <button
            type="button"
            className={`channel-button ${
              activeChannel === 'general' ? 'active' : ''
            }`}
            onClick={() => setActiveChannel('general')}
          >
            <Hash size={17} />
            <span>general</span>
          </button>

          <button
            type="button"
            className={`channel-button ${
              activeChannel === 'rules' ? 'active' : ''
            }`}
            onClick={() => setActiveChannel('rules')}
          >
            <ShieldCheck size={17} />
            <span>rules</span>
          </button>

          <div className="channels-footer">
            <Lock size={14} />
            {t('officialChannels')}
          </div>

        </aside>

        {/* Channel Content */}

        <main className="channel-content">

          <div className="channel-topbar">

            <div className="channel-title">

              {activeChannel === 'general' ? (
                <Hash size={20} />
              ) : (
                <ShieldCheck size={20} />
              )}

              <div>
                <h2>{activeChannel}</h2>

                <span>
                  {activeChannel === 'general'
                    ? t('generalDescription')
                    : t('rulesDescription')}
                </span>
              </div>

            </div>

            <MessageCircle
              size={19}
              className="channel-topbar-icon"
            />

          </div>

          {activeChannel === 'general' ? (

            <div className="messages-area">

              <div className="messages-welcome">

                <div className="channel-empty-icon">
                  <Hash size={27} />
                </div>

                <h3>{t('welcomeToGeneral')}</h3>

                <p>{t('generalEmptyDescription')}</p>

              </div>

              <div className="messages-empty">
                <MessageCircle size={25} />

                <p>
                  {isArabic
                    ? 'لا توجد رسائل لعرضها حالياً.'
                    : 'There are no messages to display yet.'}
                </p>
              </div>

            </div>

          ) : (

            <div className="rules-content">

              <div className="rules-intro">

                <div className="channel-empty-icon">
                  <ShieldCheck size={27} />
                </div>

                <h3>{t('rulesTitle')}</h3>

                <p>{t('rulesEmptyDescription')}</p>

              </div>

              <div className="rules-empty">
                <Lock size={24} />

                <p>
                  {isArabic
                    ? 'لم تنشر الإدارة القوانين بعد.'
                    : 'The administration has not published any rules yet.'}
                </p>

                <span>
                  {isArabic
                    ? 'النشر والتعديل متاحان للـ Admin وOwner فقط.'
                    : 'Only Admins and Owners can publish and edit rules.'}
                </span>
              </div>

            </div>

          )}

          {/* Message Composer */}

          <div className="community-composer">

            <div className="composer-lock">
              <Lock size={16} />
            </div>

            <input
              type="text"
              disabled
              placeholder={t('signInToParticipate')}
            />

            <button
              type="button"
              disabled
              aria-label={t('sendMessage')}
            >
              <Send size={17} />
            </button>

          </div>

          <p className="composer-note">
            {t('authenticationRequired')}
          </p>

        </main>

        {/* Online Members */}

        <aside className="members-panel">

          <div className="members-heading">
            <Users size={16} />

            <span>
              {isArabic
                ? 'الأعضاء المتصلون'
                : 'ONLINE MEMBERS'}
            </span>
          </div>

          <div className="members-empty">
            <Users size={25} />

            <p>
              {isArabic
                ? 'ستظهر قائمة الأعضاء المتصلين عند تفعيل النظام.'
                : 'Online members will appear when the system is connected.'}
            </p>
          </div>

        </aside>

      </div>
    </div>
  )
}
