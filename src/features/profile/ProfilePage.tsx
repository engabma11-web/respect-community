import {
  UserRound,
  ShieldCheck,
  Users,
  MessageCircle,
  Heart,
  Hash,
  Award,
  CalendarDays,
  Sparkles,
  LockKeyhole,
} from 'lucide-react'

import { useLanguage } from '../../i18n/LanguageContext'
import './ProfilePage.css'

type ProfileGang = {
     name: string
  logo?: string | null
}

type ProfilePageProps = {
  profile?: {
    username?: string
    displayName?: string
    avatar?: string | null
    bio?: string
    joinedAt?: string
    isVerified?: boolean
    gang?: ProfileGang | null
  } | null
}

export default function ProfilePage({ profile = null }: ProfilePageProps) {
  const { language } = useLanguage()
  const isArabic = language === 'ar'

  const text = {
    title: isArabic ? 'الملف الشخصي' : 'Profile',
    subtitle: isArabic
      ? 'مساحتك الشخصية داخل مجتمع RESPECT.'
      : 'Your personal space in the RESPECT Community.',
    account: isArabic ? 'الحساب' : 'Account',
    member: isArabic ? 'عضو في RESPECT' : 'RESPECT Member',
    offline: isArabic ? 'غير متصل' : 'Offline',
    online: isArabic ? 'متصل' : 'Online',
    waiting: isArabic
      ? 'ستظهر معلومات حسابك هنا بعد ربط نظام الحسابات.'
      : 'Your account information will appear here once the account system is connected.',
    statistics: isArabic ? 'الإحصائيات' : 'Statistics',
    messages: isArabic ? 'الرسائل' : 'Messages',
    followers: isArabic ? 'المتابعون' : 'Followers',
    following: isArabic ? 'يتابع' : 'Following',
    details: isArabic ? 'معلومات الحساب' : 'Account Details',
    joined: isArabic ? 'تاريخ الانضمام' : 'Joined',
    verification: isArabic ? 'حالة التوثيق' : 'Verification',
    verified: isArabic ? 'حساب موثق' : 'Verified Account',
    notVerified: isArabic ? 'غير موثق' : 'Not Verified',
    membership: isArabic ? 'العضوية' : 'Membership',
    membershipValue: isArabic ? 'بانتظار ربط الحساب' : 'Waiting for account connection',
    badges: isArabic ? 'الشارات' : 'Badges',
    noBadges: isArabic
      ? 'لا توجد شارات لعرضها حالياً.'
      : 'There are no badges to display yet.',
    channels: isArabic ? 'القنوات النشطة' : 'Active Channels',
    noChannels: isArabic
      ? 'ستظهر القنوات التي تشارك فيها هنا.'
      : 'The channels you participate in will appear here.',
    gang: isArabic ? 'العصابة' : 'Gang',
    accountPrivacy: isArabic ? 'خصوصية الحساب' : 'Account Privacy',
    privacyDescription: isArabic
      ? 'تظهر معلومات الملف الشخصي وفقاً لصلاحيات وعضوية الحساب.'
      : 'Profile information is displayed according to account permissions and membership.',
  }

  const stats = [
    { label: text.messages, value: '—', icon: MessageCircle },
    { label: text.followers, value: '—', icon: Users },
    { label: text.following, value: '—', icon: Heart },
  ]

  return (
    <div className="profile-page">
      <header className="profile-page-header">
        <div>
          <span className="profile-eyebrow">{text.account}</span>
          <h1>{text.title}</h1>
          <p>{text.subtitle}</p>
        </div>
      </header>

      <section className="profile-cover">
        <div className="profile-cover-glow" />
        <div className="profile-main-card">
          <div className="profile-page-avatar">
            {profile?.avatar ? (
              <img src={profile.avatar} alt="Profile avatar" />
            ) : (
              <UserRound size={42} />
            )}
          </div>

          <div className="profile-identity">
            <div className="profile-name-row">
              <h2>
                {profile?.displayName ||
                  profile?.username ||
                  (isArabic ? 'مستخدم RESPECT' : 'RESPECT User')}
              </h2>

              {profile?.isVerified && (
                <span className="profile-verified-icon" title={text.verified}>
                  <ShieldCheck size={18} />
                </span>
              )}
            </div>

            <span className="profile-username">
              {profile?.username ? `@${profile.username}` : '@username'}
            </span>

            <div className="profile-status">
              <span className="profile-status-dot" />
              {text.offline}
            </div>

            {profile?.bio && (
              <p className="profile-bio">{profile.bio}</p>
            )}
          </div>
        </div>
      </section>

      <div className="profile-waiting-note">
        <LockKeyhole size={18} />
        <span>{text.waiting}</span>
      </div>

      <section className="profile-section">
        <div className="profile-section-heading">
          <h2>{text.statistics}</h2>
        </div>

        <div className="profile-stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <article className="profile-stat-card" key={stat.label}>
                <div className="profile-stat-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="profile-section">
        <div className="profile-section-heading">
          <h2>{text.details}</h2>
        </div>

        <div className="profile-details-card">
          <div className="profile-detail-row">
            <div className="profile-detail-label">
              <CalendarDays size={18} />
              <span>{text.joined}</span>
            </div>
            <span className="profile-detail-value">
              {profile?.joinedAt || '—'}
            </span>
          </div>

          <div className="profile-detail-row">
            <div className="profile-detail-label">
              <ShieldCheck size={18} />
              <span>{text.verification}</span>
            </div>
            <span className="profile-detail-value">
              {profile?.isVerified ? text.verified : text.notVerified}
            </span>
          </div>

          <div className="profile-detail-row">
            <div className="profile-detail-label">
              <Users size={18} />
              <span>{text.membership}</span>
            </div>
            <span className="profile-detail-value">
              {text.membershipValue}
            </span>
          </div>

          {profile?.gang && (
            <div className="profile-detail-row profile-gang-row">
              <div className="profile-detail-label">
                <Hash size={18} />
                <span>{text.gang}</span>
              </div>

              <div className="profile-gang-value">
                {profile.gang.logo && (
                  <img src={profile.gang.logo} alt="" />
                )}
                <span>{profile.gang.name}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="profile-section">
        <div className="profile-section-heading">
          <h2>{text.badges}</h2>
          <Award size={19} />
        </div>

        <div className="profile-empty-card">
          <Sparkles size={24} />
          <p>{text.noBadges}</p>
        </div>
      </section>

      <section className="profile-section">
        <div className="profile-section-heading">
          <h2>{text.channels}</h2>
          <Hash size={19} />
        </div>

        <div className="profile-empty-card">
          <MessageCircle size={24} />
          <p>{text.noChannels}</p>
        </div>
      </section>

      <section className="profile-privacy-card">
        <LockKeyhole size={20} />
        <div>
          <h3>{text.accountPrivacy}</h3>
          <p>{text.privacyDescription}</p>
        </div>
      </section>
    </div>
  )
}