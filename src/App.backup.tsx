
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Flame,
  Gamepad2,
  Globe2,
  Heart,
  Languages,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Newspaper,
  Play,
  Radio,
  Search,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  Users,
  Video,
  X,
} from "lucide-react";
import streamerData from "./features/streamers/streamers.json";
import "./App.css";

type Language = "ar" | "en";

type Page =
  | "overview"
  | "live"
  | "streamers"
  | "gangs"
  | "wars"
  | "events"
  | "news"
  | "updates"
  | "community"
  | "leaderboard"
  | "notifications"
  | "profile";

type Streamer = {
  id: string;
  name: string;
  image: string;
  platforms: {
    [platform: string]: string | undefined;
  };
};

const streamers = streamerData.streamers as Streamer[];

const gangs = [
  { id: "al-sharq", name: "الشرق" },
  { id: "99street", name: "99street" },
  { id: "yakuza", name: "الياكوزا" },
  { id: "al-balila", name: "البليلة" },
  { id: "brazilians", name: "البرازيليين" },
  { id: "italians", name: "الايطاليين" },
  { id: "russians", name: "الروسيين" },
  { id: "141", name: "141" },
];

const translations = {
  ar: {
    overview: "الرئيسية",
    live: "البث المباشر",
    streamers: "الستريمرز",
    gangs: "العصابات",
    wars: "فايتات العصابات",
    events: "الفعاليات",
    news: "الأخبار",
    updates: "التحديثات",
    community: "المجتمع",
    leaderboard: "لوحة المتصدرين",
    notifications: "الإشعارات",
    profile: "الملف الشخصي",
    dashboard: "لوحة RESPECT",
    search: "ابحث عن ستريمر أو صفحة...",
    welcome: "مرحباً بك في RESPECT",
    welcomeText: "كل ما يحدث في مجتمع RESPECT، في مكان واحد.",
    explore: "اكتشف المجتمع",
    liveNow: "البثوث المباشرة",
    upcomingWars: "الفايتات القادمة",
    nextEvents: "الفعاليات القادمة",
    latestNews: "آخر الأخبار",
    seeAll: "عرض الكل",
    featured: "مميز في RESPECT",
    featuredText: "تابع آخر أخبار السيرفر والفعاليات والستريمرز.",
    streamersTitle: "اكتشف الستريمرز",
    streamersText: "اكتشف صناع المحتوى وتابع حساباتهم.",
    searchStreamers: "ابحث عن ستريمر...",
    all: "الكل",
    twitch: "Twitch",
    kick: "Kick",
    youtube: "YouTube",
    tiktok: "TikTok",
    follow: "متابعة",
    following: "تتابعه",
    noStreamers: "لا توجد نتائج",
    noStreamersText: "جرّب البحث بكلمة مختلفة أو غيّر التصنيف.",
    demoLabel: "دليل صناع المحتوى",
    demoText: "حسابات وروابط صناع المحتوى التي جُمعت لدليل المجتمع.",
    liveTitle: "البث المباشر",
    liveText: "اكتشف البثوث المرتبطة بمجتمع RESPECT.",
    noLive: "لا توجد بثوث متاحة حالياً",
    noLiveText: "ستظهر البثوث هنا عند ربط مصادر البث.",
    noOfficial: "لا توجد بيانات رسمية متاحة حالياً",
    noOfficialText: "سيظهر المحتوى هنا بعد توفر البيانات المعتمدة من إدارة السيرفر.",
    officialOnly: "المحتوى الرسمي فقط",
    quickLinks: "روابط سريعة",
    store: "متجر RESPECT",
    language: "اللغة",
    menu: "القائمة",
    close: "إغلاق",
    notConnected: "غير متصل",
    preview: "نسخة تجريبية",
    footer: "RESPECT Community Platform",
    footerText: "منصة المجتمع غير الرسمية",
    calendar: "التقويم",
    officialWars: "الفايتات الرسمية",
    comingSoon: "قريباً",
    pageUnderDevelopmentText: "ستتوفر هذه الميزة ضمن مراحل تطوير المنصة.",
    clearSearch: "مسح البحث",
    noDescription: "صانع محتوى في مجتمع RESPECT.",
    discover: "استكشف",
    notificationsText: "ستظهر إشعارات البثوث والفايتات والفعاليات التي تتابعها هنا.",
    profileText: "ستتمكن من إدارة حسابك ومتابعاتك وتفضيلاتك من هنا.",
    communityText: "مساحة تجمع لاعبي ومتابعي مجتمع RESPECT.",
    adminNotice: "البيانات الرسمية ستُضاف بعد توفر مصدر معتمد أو تعاون مع الإدارة.",
    socialLinks: "القنوات والحسابات",
    streamerCount: "صانع محتوى",
    openChannel: "فتح الحساب",
    closeProfile: "إغلاق الملف",
    creatorProfile: "ملف صانع المحتوى",
    platformsCount: "منصات",

    gangsTitle: "اكتشف العصابات",
    gangsText: "تعرّف على العصابات الموجودة في مجتمع RESPECT.",
    gangsSearch: "ابحث عن عصابة...",
    gangCount: "عصابات",
    gangProfile: "ملف العصابة",
    gangInformation: "معلومات العصابة",
    gangComingSoon: "سيتم إضافة معلومات هذه العصابة مستقبلاً.",
    gangComingSoonText: "نعمل على تجهيز ملفات العصابات لتوفير معلوماتها وتفاصيلها في التحديثات القادمة.",
    gangDirectory: "دليل العصابات",
    noGangs: "لا توجد عصابات مطابقة",
    noGangsText: "جرّب البحث باسم مختلف.",
    warsTitle: "فايتات العصابات الرسمية",
    warsText: "تابع المواجهات الرسمية بين عصابات مجتمع RESPECT.",
    warsNoticeTitle: "مصدر المعلومات",
    warsNoticeText: "تعرض هذه الصفحة الفايتات المعتمدة رسمياً فقط. لن يتم نشر أي مواجهة أو موعد أو نتيجة دون مصدر موثوق.",
    warsUpcoming: "الفايتات القادمة",
    warsActive: "الفايتات الجارية",
    warsPrevious: "النتائج السابقة",
    warsEmpty: "لا توجد بيانات متاحة حالياً",
    warsEmptyText: "ستظهر المعلومات هنا عند الإعلان عن فايتات رسمية.",
    
    newsTitle: "أخبار RESPECT",
    newsText: "تابع آخر أخبار وإعلانات مجتمع RESPECT.",
    newsNoticeTitle: "مركز الأخبار الرسمي",
    newsNoticeText: "تُنشر هنا الأخبار والإعلانات المعتمدة فقط، مع توضيح مصدر المعلومات.",
    newsAll: "الكل",
    newsAnnouncements: "الإعلانات",
    newsServer: "أخبار السيرفر",
    newsCommunity: "أخبار المجتمع",
    newsEmpty: "لا توجد أخبار منشورة حالياً",
    newsEmptyText: "ستظهر الأخبار والإعلانات هنا عند توفر معلومات رسمية.",
    newsCategoryEmpty: "لا توجد أخبار ضمن هذا التصنيف حالياً.",
    
    updatesTitle: "تحديثات RESPECT",
    updatesText: "تابع مواعيد التحديثات وسجل التغييرات.",
    updateCountdown: "العد التنازلي للتحديث",
    updateTarget: "موعد التحديث التجريبي",
    updateFakeNotice: "هذا التاريخ وهمي وغير موثّق أو معلن من إدارة RESPECT. تم وضعه لأغراض العرض والتجربة فقط.",
    updateDays: "يوم",
    updateHours: "ساعة",
    updateMinutes: "دقيقة",
    updateSeconds: "ثانية",
    updateVersion: "رقم الإصدار",
    updateHistory: "سجل التحديثات",
    updateHistoryEmpty: "لا توجد تحديثات منشورة حالياً",
    updateHistoryText: "سيظهر سجل التغييرات هنا عند توفر معلومات موثوقة.",
    updateNotAnnounced: "موعد تجريبي غير رسمي",

   
  },

  en: {
    overview: "Overview",
    live: "Live Streams",
    streamers: "Streamers",
    gangs: "Gangs",
    wars: "Gang Wars",
    events: "Events",
    news: "News",
    updates: "Updates",
    community: "Community",
    leaderboard: "Leaderboard",
    notifications: "Notifications",
    profile: "Profile",
    dashboard: "RESPECT Dashboard",
    search: "Search streamers or pages...",
    welcome: "Welcome to RESPECT",
    welcomeText: "Everything happening in the RESPECT community, in one place.",
    explore: "Explore Community",
    liveNow: "Live Streams",
    upcomingWars: "Upcoming Wars",
    nextEvents: "Upcoming Events",
    latestNews: "Latest News",
    seeAll: "View all",
    featured: "Featured on RESPECT",
    featuredText: "Follow server news, events and streamers.",
    streamersTitle: "Discover Streamers",
    streamersText: "Discover creators and follow their accounts.",
    searchStreamers: "Search streamers...",
    all: "All",
    twitch: "Twitch",
    kick: "Kick",
    youtube: "YouTube",
    tiktok: "TikTok",
    follow: "Follow",
    following: "Following",
    noStreamers: "No results found",
    noStreamersText: "Try another search term or change the filter.",
    demoLabel: "Creator Directory",
    demoText: "Creator accounts and links collected for the community directory.",
    liveTitle: "Live Streams",
    liveText: "Discover streams connected to the RESPECT community.",
    noLive: "No streams available right now",
    noLiveText: "Streams will appear here when streaming sources are connected.",
    noOfficial: "No official data available yet",
    noOfficialText: "Approved content will appear here when official server data becomes available.",
    officialOnly: "Official content only",
    quickLinks: "Quick Links",
    store: "RESPECT Store",
    language: "Language",
    menu: "Menu",
    close: "Close",
    notConnected: "Not connected",
    preview: "Preview version",
    footer: "RESPECT Community Platform",
    footerText: "Unofficial community platform",
    calendar: "Calendar",
    officialWars: "Official Wars",
    comingSoon: "Coming Soon",
    pageUnderDevelopmentText: "This feature will be available in a future development phase.",
    clearSearch: "Clear search",
    noDescription: "Creator in the RESPECT community.",
    discover: "Discover",
    notificationsText: "Notifications about streams, wars and events you follow will appear here.",
    profileText: "Manage your account, follows and preferences here.",
    communityText: "A space for players and followers of the RESPECT community.",
    adminNotice: "Official data will be added when an approved source or management partnership becomes available.",
    socialLinks: "Channels & Accounts",
    streamerCount: "creators",
    openChannel: "Open account",
    closeProfile: "Close profile",
    creatorProfile: "Creator profile",
    platformsCount: "platforms",

    gangsTitle: "Discover Gangs",
    gangsText: "Explore the gangs in the RESPECT community.",
    gangsSearch: "Search gangs...",
    gangCount: "gangs",
    gangProfile: "Gang Profile",
    gangInformation: "Gang Information",
    gangComingSoon: "Information about this gang will be added in the future.",
    gangComingSoonText: "We are preparing gang profiles to provide their information and details in upcoming updates.",
    gangDirectory: "Gang Directory",
    noGangs: "No matching gangs found",
    noGangsText: "Try searching for a different name.",
        warsTitle: "Official Gang Wars",
    warsText: "Follow official battles between gangs in the RESPECT community.",
    warsNoticeTitle: "Information Source",
    warsNoticeText: "This page displays officially approved wars only. No match, date or result will be published without a trusted source.",
    warsUpcoming: "Upcoming Wars",
    warsActive: "Active Wars",
    warsPrevious: "Previous Results",
    warsEmpty: "No data available yet",
    warsEmptyText: "Information will appear here when official wars are announced.",
    
    newsTitle: "RESPECT News",
    newsText: "Follow the latest news and announcements from the RESPECT community.",
    newsNoticeTitle: "Official News Center",
    newsNoticeText: "Only verified news and approved announcements will be published here, with their information source clearly identified.",
    newsAll: "All",
    newsAnnouncements: "Announcements",
    newsServer: "Server News",
    newsCommunity: "Community News",
    newsEmpty: "No news published yet",
    newsEmptyText: "News and announcements will appear here when official information becomes available.",
    newsCategoryEmpty: "There are no news items in this category yet.",
   
    updatesTitle: "RESPECT Updates",
    updatesText: "Follow update schedules and the change history.",
    updateCountdown: "Update Countdown",
    updateTarget: "Demo Update Date",
    updateFakeNotice: "This date is fictional and has not been verified or announced by RESPECT management. It is displayed for demonstration purposes only.",
    updateDays: "Days",
    updateHours: "Hours",
    updateMinutes: "Minutes",
    updateSeconds: "Seconds",
    updateVersion: "Version",
    updateHistory: "Update History",
    updateHistoryEmpty: "No updates published yet",
    updateHistoryText: "The change history will appear here when reliable information becomes available.",
    updateNotAnnounced: "Unofficial demo date",

  },
};

type TranslationKey = keyof typeof translations.ar;

const navGroups = [
  {
    title: "main",
    items: [
      { id: "overview" as Page, icon: LayoutDashboard },
      { id: "live" as Page, icon: Radio },
      { id: "streamers" as Page, icon: Video },
    ],
  },
  {
    title: "server",
    items: [
      { id: "gangs" as Page, icon: Shield },
      { id: "wars" as Page, icon: Swords },
      { id: "events" as Page, icon: CalendarDays },
      { id: "news" as Page, icon: Newspaper },
      { id: "updates" as Page, icon: Sparkles },
    ],
  },
  {
    title: "community",
    items: [
      { id: "community" as Page, icon: MessageCircle },
      { id: "leaderboard" as Page, icon: Trophy },
    ],
  },
];

const platformNames = ["All", "Kick", "Twitch", "YouTube", "TikTok"];
// Fictional demo date. Not an official RESPECT announcement.
const UPDATE_TARGET_DATE = new Date(2028, 0, 1, 0, 0, 0).getTime();

const platformLabels: Record<string, string> = {
  kick: "Kick",
  twitch: "Twitch",
  youtube: "YouTube",
  tiktok: "TikTok",
  instagram: "Instagram",
  x: "X",
  whatsapp: "WhatsApp",
  discord: "Discord",
  linktree: "Linktree",
  solo: "Solo.to",
  club: "Club",
  snapchat: "Snapchat",
};

const platformIcons: Record<string, typeof Globe2> = {
  kick: Video,
  twitch: Video,
  youtube: Play,
  tiktok: Activity,
  instagram: Globe2,
  x: Globe2,
  whatsapp: MessageCircle,
  discord: MessageCircle,
  linktree: ExternalLink,
  solo: ExternalLink,
  club: Users,
  snapchat: Globe2,
};

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("respect-language");
    return saved === "en" ? "en" : "ar";
  });

  const [activePage, setActivePage] = useState<Page>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [gangSearchQuery, setGangSearchQuery] = useState("");
  const [platformFilter, setPlatformFilter] = useState("All");
  const [selectedStreamer, setSelectedStreamer] = useState<Streamer | null>(null);
  const [selectedGang, setSelectedGang] = useState<string | null>(null);
  
  const [updateCountdown, setUpdateCountdown] = useState(() => {
    const distance = Math.max(0, UPDATE_TARGET_DATE - Date.now());

    return {
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((distance / (1000 * 60)) % 60),
      seconds: Math.floor((distance / 1000) % 60),
    };
  });

  const [newsCategory, setNewsCategory] = useState<
    "all" | "announcements" | "server" | "community"
  >("all");
  const [followedStreamers, setFollowedStreamers] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("respect-followed-streamers") || "[]"
      );

      return Array.isArray(saved)
        ? saved.filter((item): item is string => typeof item === "string")
        : [];
    } catch {
      return [];
    }
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isArabic = language === "ar";
  const direction = isArabic ? "rtl" : "ltr";

  const t = (key: TranslationKey) => translations[language][key];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    localStorage.setItem("respect-language", language);
  }, [language, direction]);

  useEffect(() => {
    localStorage.setItem(
      "respect-followed-streamers",
      JSON.stringify(followedStreamers)
    );
  }, [followedStreamers]);

  useEffect(() => {
    if (!selectedStreamer && !selectedGang) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedStreamer(null);
        setSelectedGang(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedStreamer, selectedGang]);

  
  useEffect(() => {
    const updateTimer = () => {
      const distance = Math.max(0, UPDATE_TARGET_DATE - Date.now());

      setUpdateCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };

    updateTimer();

    const timer = window.setInterval(updateTimer, 1000);

    return () => window.clearInterval(timer);
  }, []);


  const filteredStreamers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return streamers.filter((streamer) => {
      const platformEntries = Object.entries(streamer.platforms).filter(
        ([, url]) => Boolean(url)
      );

      const matchesSearch =
        streamer.name.toLowerCase().includes(query) ||
        platformEntries.some(([platform, url]) =>
          platform.toLowerCase().includes(query) ||
          (url || "").toLowerCase().includes(query)
        );

      const matchesPlatform =
        platformFilter === "All" ||
        Boolean(streamer.platforms[platformFilter.toLowerCase()]);

      return matchesSearch && matchesPlatform;
    });
  }, [searchQuery, platformFilter]);

  const filteredGangs = useMemo(() => {
    const query = gangSearchQuery.trim().toLowerCase();

    return gangs.filter((gang) =>
      gang.name.toLowerCase().includes(query)
    );
  }, [gangSearchQuery]);

  const toggleFollow = (id: string) => {
    setFollowedStreamers((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const changePage = (page: Page) => {
    setActivePage(page);
    setSidebarOpen(false);
    setSearchQuery("");
    setGangSearchQuery("");
    setPlatformFilter("All");
    setSelectedStreamer(null);
    setSelectedGang(null);
  };

  const pageTitle = t(activePage);

  const renderNavItem = (id: Page, Icon: typeof LayoutDashboard) => (
    <button
      key={id}
      className={`nav-item ${activePage === id ? "active" : ""}`}
      onClick={() => changePage(id)}
    >
      <Icon size={19} />
      <span>{t(id)}</span>
      {activePage === id && <span className="active-indicator" />}
    </button>
  );

  const renderStreamerCard = (streamer: Streamer) => {
    const isFollowing = followedStreamers.includes(streamer.id);

    return (
      <article
        className="streamer-card streamer-card-clickable"
        key={streamer.id}
        role="button"
        tabIndex={0}
        aria-label={`${streamer.name} profile`}
        onClick={() => setSelectedStreamer(streamer)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setSelectedStreamer(streamer);
          }
        }}
      >
        <div className="streamer-card-top">
          <img
            className="streamer-avatar streamer-image"
            src={streamer.image}
            alt={`${streamer.name} profile`}
            loading="lazy"
          />
        </div>

        <div className="streamer-info">
          <h3>{streamer.name}</h3>
        </div>

        <button
          className={`follow-button ${isFollowing ? "is-following" : ""}`}
          onClick={(event) => {
            event.stopPropagation();
            toggleFollow(streamer.id);
          }}
          aria-pressed={isFollowing}
        >
          {isFollowing ? <Check size={16} /> : <Heart size={16} />}
          {isFollowing ? t("following") : t("follow")}
        </button>
      </article>
    );
  };

  const renderStreamerDrawer = () => {
    if (!selectedStreamer) return null;

    const isFollowing = followedStreamers.includes(selectedStreamer.id);

    const socialEntries = Object.entries(selectedStreamer.platforms).filter(
      ([, url]) => Boolean(url)
    );

    return (
      <div
        className="streamer-drawer-backdrop"
        onClick={() => setSelectedStreamer(null)}
      >
        <aside
          className={`streamer-drawer ${isArabic ? "drawer-rtl" : "drawer-ltr"}`}
          dir={direction}
          role="dialog"
          aria-modal="true"
          aria-label={t("creatorProfile")}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="streamer-drawer-header">
            <span>{t("creatorProfile")}</span>

            <button
              className="drawer-close-button"
              onClick={() => setSelectedStreamer(null)}
              aria-label={t("closeProfile")}
            >
              <X size={20} />
            </button>
          </div>

          <div className="streamer-drawer-profile">
            <img
              className="streamer-drawer-avatar"
              src={selectedStreamer.image}
              alt={selectedStreamer.name}
            />

            <h2>{selectedStreamer.name}</h2>

            <span className="streamer-drawer-subtitle">
              RESPECT CREATOR
            </span>

            <button
              className={`follow-button drawer-follow-button ${
                isFollowing ? "is-following" : ""
              }`}
              onClick={() => toggleFollow(selectedStreamer.id)}
              aria-pressed={isFollowing}
            >
              {isFollowing ? <Check size={16} /> : <Heart size={16} />}
              {isFollowing ? t("following") : t("follow")}
            </button>
          </div>

          <div className="streamer-drawer-section">
            <div className="streamer-drawer-section-title">
              <h3>{t("socialLinks")}</h3>
              <span>{socialEntries.length} {t("platformsCount")}</span>
            </div>

            {socialEntries.length > 0 ? (
              <div className="streamer-drawer-links">
                {socialEntries.map(([platform, url]) => {
                  const Icon = platformIcons[platform] || Globe2;
                  const label = platformLabels[platform] || platform;

                  return (
                    <a
                      className="streamer-drawer-link"
                      href={url}
                      key={platform}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className={`drawer-platform-icon ${platform}`}>
                        <Icon size={19} />
                      </span>

                      <span className="drawer-platform-name">
                        <strong>{label}</strong>
                        <small>{t("openChannel")}</small>
                      </span>

                      <ExternalLink
                        size={17}
                        className="drawer-external-icon"
                      />
                    </a>
                  );
                })}
              </div>
            ) : (
              <div className="drawer-no-links">
                {t("noOfficial")}
              </div>
            )}
          </div>

          <div className="streamer-drawer-footer">
            <span>RESPECT COMMUNITY</span>
          </div>
        </aside>
      </div>
    );
  };

  const renderGangCard = (gang: (typeof gangs)[number], index: number) => (
    <button
      className="gang-card"
      key={gang.id}
      onClick={() => setSelectedGang(gang.id)}
      aria-label={`${gang.name} - ${t("gangProfile")}`}
    >
      <div className="gang-card-top">
        <div className="gang-card-emblem">
          <Shield size={29} strokeWidth={1.7} />
        </div>

        <span className="gang-card-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="gang-card-info">
        <h3>{gang.name}</h3>
        <span>{t("gangInformation")}</span>
      </div>

      <div className="gang-card-bottom">
        <span>{t("comingSoon")}</span>
        <ChevronRight size={18} />
      </div>
    </button>
  );

  const renderGangDrawer = () => {
    const gang = gangs.find((item) => item.id === selectedGang);

    if (!gang) return null;

    return (
      <div
        className="gang-drawer-backdrop"
        onClick={() => setSelectedGang(null)}
      >
        <aside
          className={`gang-drawer ${isArabic ? "drawer-rtl" : "drawer-ltr"}`}
          dir={direction}
          role="dialog"
          aria-modal="true"
          aria-label={t("gangProfile")}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="gang-drawer-header">
            <span>{t("gangProfile")}</span>

            <button
              className="drawer-close-button"
              onClick={() => setSelectedGang(null)}
              aria-label={t("close")}
            >
              <X size={20} />
            </button>
          </div>

          <div className="gang-drawer-profile">
            <div className="gang-drawer-emblem">
              <Shield size={43} strokeWidth={1.5} />
            </div>

            <h2>{gang.name}</h2>

            <span className="gang-drawer-subtitle">
              RESPECT GANG
            </span>
          </div>

          <div className="gang-drawer-section">
            <div className="gang-drawer-section-title">
              <Shield size={19} />
              <h3>{t("gangInformation")}</h3>
            </div>

            <div className="gang-coming-soon">
              <div className="gang-coming-soon-icon">
                <Sparkles size={25} />
              </div>

              <h3>{t("comingSoon")}</h3>
              <p>{t("gangComingSoon")}</p>
              <span>{t("gangComingSoonText")}</span>
            </div>
          </div>

          <div className="gang-drawer-footer">
            <span>RESPECT COMMUNITY</span>
          </div>
        </aside>
      </div>
    );
  };

  const renderGangsPage = () => (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <Shield size={15} /> RESPECT GANGS
          </div>

          <h1>{t("gangsTitle")}</h1>
          <p>{t("gangsText")}</p>
        </div>

        <div className="heading-icon gang-heading-icon">
          <Shield size={25} />
        </div>
      </div>

      <div className="demo-notice">
        <div className="notice-icon">
          <Sparkles size={19} />
        </div>

        <div>
          <strong>{t("gangDirectory")}</strong>
          <p>{t("gangComingSoonText")}</p>
        </div>
      </div>

      <div className="gang-toolbar">
        <div className="gang-search">
          <Search size={18} />

          <input
            id="gang-search"
            name="gang-search"
            type="text"
            value={gangSearchQuery}
            onChange={(event) => setGangSearchQuery(event.target.value)}
            placeholder={t("gangsSearch")}
          />

          {gangSearchQuery && (
            <button
              onClick={() => setGangSearchQuery("")}
              aria-label={t("clearSearch")}
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="gang-count">
          <Shield size={17} />
          <strong>{filteredGangs.length}</strong>
          <span>{t("gangCount")}</span>
        </div>
      </div>

      {filteredGangs.length > 0 ? (
        <div className="gang-grid">
          {filteredGangs.map((gang, index) =>
            renderGangCard(gang, index)
          )}
        </div>
      ) : (
        <div className="empty-state">
          <Search size={30} />
          <h3>{t("noGangs")}</h3>
          <p>{t("noGangsText")}</p>

          <button
            className="secondary-button"
            onClick={() => setGangSearchQuery("")}
          >
            {t("clearSearch")}
          </button>
        </div>
      )}
    </div>
  );

  const renderStreamersPage = () => (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <Video size={15} /> RESPECT CREATORS
          </div>

          <h1>{t("streamersTitle")}</h1>
          <p>{t("streamersText")}</p>
        </div>

        <div className="heading-icon">
          <Users size={25} />
        </div>
      </div>

      <div className="demo-notice">
        <div className="notice-icon">
          <Sparkles size={19} />
        </div>

        <div>
          <strong>{t("demoLabel")}</strong>
          <p>{t("demoText")}</p>
        </div>
      </div>

      <div className="streamer-toolbar">
        <div className="streamer-search">
          <Search size={18} />

          <input
            id="streamer-search"
            name="streamer-search"
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={t("searchStreamers")}
          />

          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              aria-label={t("clearSearch")}
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="platform-filters">
          {platformNames.map((platform) => (
            <button
              key={platform}
              className={platformFilter === platform ? "selected" : ""}
              onClick={() => setPlatformFilter(platform)}
            >
              {platform === "All" ? t("all") : platform}
            </button>
          ))}
        </div>
      </div>

      <div className="results-line">
        <span>
          {filteredStreamers.length} {isArabic ? "نتائج" : "results"}
        </span>

        <span>
          <Users size={15} /> {t("streamers")}
        </span>
      </div>

      {filteredStreamers.length > 0 ? (
        <div className="streamer-grid">
          {filteredStreamers.map(renderStreamerCard)}
        </div>
      ) : (
        <div className="empty-state">
          <Search size={30} />
          <h3>{t("noStreamers")}</h3>
          <p>{t("noStreamersText")}</p>

          <button
            className="secondary-button"
            onClick={() => {
              setSearchQuery("");
              setPlatformFilter("All");
            }}
          >
            {t("clearSearch")}
          </button>
        </div>
      )}
    </div>
  );

  const renderLivePage = () => (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <Radio size={15} /> RESPECT LIVE
          </div>

          <h1>{t("liveTitle")}</h1>
          <p>{t("liveText")}</p>
        </div>

        <div className="heading-icon live-heading-icon">
          <Radio size={25} />
        </div>
      </div>

      <div className="demo-notice">
        <div className="notice-icon">
          <Activity size={19} />
        </div>

        <div>
          <strong>{t("notConnected")}</strong>
          <p>{t("noLiveText")}</p>
        </div>
      </div>

      <div className="empty-state large-empty">
        <div className="empty-icon">
          <Play size={29} />
        </div>

        <h3>{t("noLive")}</h3>
        <p>{t("noLiveText")}</p>

        <button
          className="secondary-button"
          onClick={() => changePage("streamers")}
        >
          {t("discover")} <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
  
  const renderWarsPage = () => {
    const sections = [
      {
        id: "upcoming",
        title: t("warsUpcoming"),
        icon: CalendarDays,
        description: t("warsEmptyText"),
      },
      {
        id: "active",
        title: t("warsActive"),
        icon: Swords,
        description: t("warsEmptyText"),
      },
      {
        id: "previous",
        title: t("warsPrevious"),
        icon: Trophy,
        description: t("warsEmptyText"),
      },
    ];

    return (
      <div className="page-content">
        <div className="page-heading">
          <div>
            <div className="eyebrow">
              <Swords size={15} /> RESPECT GANG WARS
            </div>

            <h1>{t("warsTitle")}</h1>
            <p>{t("warsText")}</p>
          </div>

          <div className="heading-icon">
            <Swords size={25} />
          </div>
        </div>

        <div className="demo-notice">
          <div className="notice-icon">
            <Shield size={19} />
          </div>

          <div>
            <strong>{t("warsNoticeTitle")}</strong>
            <p>{t("warsNoticeText")}</p>
          </div>
        </div>

        <div
          className="wars-sections-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "18px",
            marginTop: "28px",
          }}
        >
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                className="official-empty"
                key={section.id}
                style={{
                  minHeight: "250px",
                  padding: "28px 20px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                <div className="official-empty-icon">
                  <Icon size={27} />
                </div>

                <h2 style={{ fontSize: "18px", marginTop: "16px" }}>
                  {section.title}
                </h2>

                <p style={{ marginTop: "10px" }}>
                  {t("warsEmpty")}
                </p>

                <span
                  style={{
                    fontSize: "13px",
                    opacity: 0.65,
                    marginTop: "8px",
                  }}
                >
                  {section.description}
                </span>
              </section>
            );
          })}
        </div>

        <div className="official-empty" style={{ marginTop: "24px" }}>
          <div className="official-empty-icon">
            <Shield size={28} />
          </div>

          <h2>{t("noOfficial")}</h2>
          <p>{t("noOfficialText")}</p>

          <span className="official-tag">
            <Shield size={14} /> {t("officialOnly")}
          </span>
        </div>
      </div>
    );
  };
  
  const renderNewsPage = () => {
    const categories: {
      id: "all" | "announcements" | "server" | "community";
      label: TranslationKey;
    }[] = [
      { id: "all", label: "newsAll" },
      { id: "announcements", label: "newsAnnouncements" },
      { id: "server", label: "newsServer" },
      { id: "community", label: "newsCommunity" },
    ];

    return (
      <div className="page-content">
        <div className="page-heading">
          <div>
            <div className="eyebrow">
              <Newspaper size={15} /> RESPECT NEWS
            </div>

            <h1>{t("newsTitle")}</h1>
            <p>{t("newsText")}</p>
          </div>

          <div className="heading-icon">
            <Newspaper size={25} />
          </div>
        </div>

        <div className="demo-notice">
          <div className="notice-icon">
            <Shield size={19} />
          </div>

          <div>
            <strong>{t("newsNoticeTitle")}</strong>
            <p>{t("newsNoticeText")}</p>
          </div>
        </div>

        <div
          className="news-toolbar"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "14px",
            marginTop: "28px",
            marginBottom: "22px",
          }}
        >
          <div
            className="section-heading"
            style={{ margin: 0 }}
          >
            <div>
              <h2>{t("newsTitle")}</h2>
              <p>{t("newsNoticeTitle")}</p>
            </div>
          </div>

          <div
            className="news-category-filters"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setNewsCategory(category.id)}
                aria-pressed={newsCategory === category.id}
                style={{
                  padding: "9px 15px",
                  borderRadius: "9px",
                  border: newsCategory === category.id
                    ? "1px solid #8B5CF6"
                    : "1px solid rgba(255,255,255,0.1)",
                  background: newsCategory === category.id
                    ? "rgba(139,92,246,0.18)"
                    : "rgba(255,255,255,0.035)",
                  color: newsCategory === category.id
                    ? "#C4B5FD"
                    : "inherit",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: newsCategory === category.id ? 700 : 500,
                }}
              >
                {t(category.label)}
              </button>
            ))}
          </div>
        </div>

        <div className="official-empty">
          <div className="official-empty-icon">
            <Newspaper size={30} />
          </div>

          <h2>{t("newsEmpty")}</h2>

          <p>
            {newsCategory === "all"
              ? t("newsEmptyText")
              : t("newsCategoryEmpty")}
          </p>

          <span className="official-tag">
            <Shield size={14} /> {t("officialOnly")}
          </span>
        </div>
      </div>
    );
  };


  
  const renderUpdatesPage = () => {
    const countdownItems = [
      { label: t("updateDays"), value: updateCountdown.days },
      { label: t("updateHours"), value: updateCountdown.hours },
      { label: t("updateMinutes"), value: updateCountdown.minutes },
      { label: t("updateSeconds"), value: updateCountdown.seconds },
    ];

    const targetDate = new Intl.DateTimeFormat(
      language === "ar" ? "ar" : "en",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    ).format(new Date(UPDATE_TARGET_DATE));

    return (
      <div className="page-content">
        <div className="page-heading">
          <div>
            <div className="eyebrow">
              <Sparkles size={15} /> RESPECT UPDATE CENTER
            </div>

            <h1>{t("updatesTitle")}</h1>
            <p>{t("updatesText")}</p>
          </div>

          <div className="heading-icon">
            <Sparkles size={25} />
          </div>
        </div>

        <div
          className="demo-notice"
          style={{
            borderColor: "rgba(245, 158, 11, 0.35)",
          }}
        >
          <div
            className="notice-icon"
            style={{
              color: "#FBBF24",
              background: "rgba(245, 158, 11, 0.12)",
            }}
          >
            <Shield size={19} />
          </div>

          <div>
            <strong>{t("updateNotAnnounced")}</strong>
            <p>{t("updateFakeNotice")}</p>
          </div>
        </div>

        <section
          style={{
            marginTop: "26px",
            padding: "28px",
            borderRadius: "16px",
            border: "1px solid rgba(139, 92, 246, 0.3)",
            background:
              "linear-gradient(135deg, rgba(139,92,246,0.16), rgba(20,20,30,0.65))",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "12px",
            }}
          >
            <div className="notice-icon">
              <CalendarDays size={19} />
            </div>

            <div>
              <h2 style={{ fontSize: "20px", margin: 0 }}>
                {t("updateCountdown")}
              </h2>
              <p style={{ fontSize: "13px", opacity: 0.7, marginTop: "5px" }}>
                {t("updateTarget")}
              </p>
            </div>
          </div>

          <div
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#C4B5FD",
              margin: "22px 0",
            }}
          >
            {targetDate}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "10px",
            }}
          >
            {countdownItems.map((item) => (
              <div
                key={item.label}
                style={{
                  padding: "17px 8px",
                  textAlign: "center",
                  borderRadius: "12px",
                  background: "rgba(10,10,20,0.55)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  style={{
                    fontSize: "clamp(22px, 4vw, 34px)",
                    fontWeight: 800,
                    color: "#C4B5FD",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {String(item.value).padStart(2, "0")}
                </div>

                <div
                  style={{
                    fontSize: "12px",
                    opacity: 0.7,
                    marginTop: "7px",
                  }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "20px",
              padding: "12px",
              borderRadius: "9px",
              background: "rgba(245,158,11,0.09)",
              color: "#FCD34D",
              fontSize: "12px",
              lineHeight: 1.7,
            }}
          >
            <Shield size={14} style={{ display: "inline", marginInlineEnd: "7px" }} />
            {t("updateFakeNotice")}
          </div>
        </section>

        <div className="section-heading" style={{ marginTop: "32px" }}>
          <div>
            <h2>{t("updateHistory")}</h2>
            <p>{t("updatesText")}</p>
          </div>

          <span className="official-tag">
            <Sparkles size={14} /> {t("updateVersion")}
          </span>
        </div>

        <div className="official-empty">
          <div className="official-empty-icon">
            <Activity size={29} />
          </div>

          <h2>{t("updateHistoryEmpty")}</h2>
          <p>{t("updateHistoryText")}</p>
        </div>
      </div>
    );
  };



  const renderOverview = () => (
    <div className="page-content">
      <section className="welcome-banner">
        <div className="welcome-content">
          <div className="eyebrow">
            <Sparkles size={15} /> THE RESPECT COMMUNITY
          </div>

          <h1>{t("welcome")}</h1>
          <p>{t("welcomeText")}</p>

          <button
            className="primary-button"
            onClick={() => changePage("streamers")}
          >
            {t("explore")} <ChevronRight size={17} />
          </button>
        </div>

        <div className="welcome-art">
          <div className="art-ring ring-one" />
          <div className="art-ring ring-two" />

          <img
            className="art-logo-image"
            src="/images/respect-logo.png"
            alt="RESPECT"
          />

          <div className="art-spark spark-one">✦</div>
          <div className="art-spark spark-two">✧</div>
        </div>
      </section>

      <div className="stats-grid">
        <button className="stat-card" onClick={() => changePage("live")}>
          <div className="stat-icon purple">
            <Radio size={20} />
          </div>

          <div>
            <span>{t("liveNow")}</span>
            <strong>--</strong>
            <small>{t("notConnected")}</small>
          </div>
        </button>

        <button className="stat-card" onClick={() => changePage("wars")}>
          <div className="stat-icon orange">
            <Swords size={20} />
          </div>

          <div>
            <span>{t("upcomingWars")}</span>
            <strong>--</strong>
            <small>{t("officialOnly")}</small>
          </div>
        </button>

        <button className="stat-card" onClick={() => changePage("events")}>
          <div className="stat-icon blue">
            <CalendarDays size={20} />
          </div>

          <div>
            <span>{t("nextEvents")}</span>
            <strong>--</strong>
            <small>{t("comingSoon")}</small>
          </div>
        </button>

        <button className="stat-card" onClick={() => changePage("streamers")}>
          <div className="stat-icon pink">
            <Users size={20} />
          </div>

          <div>
            <span>{t("streamers")}</span>
            <strong>{streamers.length}</strong>
            <small>{t("streamerCount")}</small>
          </div>
        </button>
      </div>

      <div className="section-heading">
        <div>
          <h2>{t("featured")}</h2>
          <p>{t("featuredText")}</p>
        </div>

        <button
          className="text-button"
          onClick={() => changePage("streamers")}
        >
          {t("seeAll")} <ChevronRight size={16} />
        </button>
      </div>

      <div className="featured-grid">
        <button
          className="feature-card feature-streamers"
          onClick={() => changePage("streamers")}
        >
          <div className="feature-icon">
            <Video size={23} />
          </div>

          <div>
            <h3>{t("streamersTitle")}</h3>
            <p>{t("streamersText")}</p>
          </div>

          <ChevronRight className="feature-arrow" size={20} />
        </button>

        <button
          className="feature-card feature-wars"
          onClick={() => changePage("wars")}
        >
          <div className="feature-icon">
            <Swords size={23} />
          </div>

          <div>
            <h3>{t("officialWars")}</h3>
            <p>{t("noOfficialText")}</p>
          </div>

          <ChevronRight className="feature-arrow" size={20} />
        </button>

        <button
          className="feature-card feature-events"
          onClick={() => changePage("events")}
        >
          <div className="feature-icon">
            <CalendarDays size={23} />
          </div>

          <div>
            <h3>{t("calendar")}</h3>
            <p>{t("noOfficialText")}</p>
          </div>

          <ChevronRight className="feature-arrow" size={20} />
        </button>
      </div>

      <div className="section-heading news-heading">
        <div>
          <h2>{t("latestNews")}</h2>
          <p>{t("adminNotice")}</p>
        </div>

        <button
          className="text-button"
          onClick={() => changePage("news")}
        >
          {t("seeAll")} <ChevronRight size={16} />
        </button>
      </div>

      <div className="empty-inline">
        <Newspaper size={21} />
        <span>{t("noOfficial")}</span>
      </div>
    </div>
  );

  const renderPlaceholder = () => (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <Globe2 size={15} /> RESPECT COMMUNITY
          </div>

          <h1>{pageTitle}</h1>
          <p>{t("pageUnderDevelopmentText")}</p>
        </div>

        <div className="heading-icon">
          <Gamepad2 size={25} />
        </div>
      </div>

      <div className="official-empty">
        <div className="official-empty-icon">
          <Shield size={30} />
        </div>

        <h2>{t("noOfficial")}</h2>
        <p>{t("noOfficialText")}</p>

        <span className="official-tag">
          <Shield size={14} /> {t("officialOnly")}
        </span>
      </div>
    </div>
  );

  const renderSimplePage = () => {
    if (activePage === "notifications") {
      return (
        <div className="page-content">
          <div className="page-heading">
            <div>
              <h1>{t("notifications")}</h1>
              <p>{t("notificationsText")}</p>
            </div>

            <div className="heading-icon">
              <Bell size={25} />
            </div>
          </div>

          <div className="official-empty">
            <Bell size={30} />
            <h2>{t("comingSoon")}</h2>
            <p>{t("notificationsText")}</p>
          </div>
        </div>
      );
    }

    if (activePage === "profile") {
      return (
        <div className="page-content">
          <div className="page-heading">
            <div>
              <h1>{t("profile")}</h1>
              <p>{t("profileText")}</p>
            </div>

            <div className="heading-icon">
              <Users size={25} />
            </div>
          </div>

          <div className="official-empty">
            <Users size={30} />
            <h2>{t("comingSoon")}</h2>
            <p>{t("profileText")}</p>
          </div>
        </div>
      );
    }

    if (activePage === "community") {
      return (
        <div className="page-content">
          <div className="page-heading">
            <div>
              <h1>{t("community")}</h1>
              <p>{t("communityText")}</p>
            </div>

            <div className="heading-icon">
              <MessageCircle size={25} />
            </div>
          </div>

          <div className="official-empty">
            <MessageCircle size={30} />
            <h2>{t("comingSoon")}</h2>
            <p>{t("communityText")}</p>
          </div>
        </div>
      );
    }

    return renderPlaceholder();
  };

  return (
    <div
      className={`app-shell ${isArabic ? "app-rtl" : "app-ltr"}`}
      dir={direction}
    >
      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-label={t("close")}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <img
            className="brand-logo"
            src="/images/respect-logo.png"
            alt="RESPECT Logo"
          />

          <div className="brand-name">
            <strong>RESPECT</strong>
            <span>COMMUNITY</span>
          </div>

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-scroll">
          <div className="nav-label">{t("menu")}</div>

          {navGroups.map((group, index) => (
            <div className="nav-group" key={group.title}>
              {index > 0 && <div className="nav-divider" />}

              <div className="nav-group-label">
                {group.title === "main"
                  ? isArabic ? "الرئيسية" : "MAIN"
                  : group.title === "server"
                  ? isArabic ? "السيرفر" : "SERVER"
                  : isArabic ? "المجتمع" : "COMMUNITY"}
              </div>

              {group.items.map((item) =>
                renderNavItem(item.id, item.icon)
              )}
            </div>
          ))}

          <div className="nav-divider" />

          <div className="nav-group">
            {renderNavItem("notifications", Bell)}
            {renderNavItem("profile", Users)}
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <div className="promo-icon">
              <Flame size={18} />
            </div>

            <strong>{t("quickLinks")}</strong>

            <a
              href="https://respect-rp-store.tebex.io/"
              target="_blank"
              rel="noreferrer"
            >
              {t("store")} <ExternalLink size={13} />
            </a>
          </div>

          <div className="sidebar-footer">
            <span className="footer-dot" />
            <span>{t("footerText")}</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-start">
            <button
              className="mobile-menu-button"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={21} />
            </button>

            <div className="breadcrumb">
              <span>RESPECT</span>
              <ChevronRight size={14} />
              <strong>{pageTitle}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="global-search">
              <Search size={17} />

              <input
                id="global-search"
                name="global-search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);

                  if (activePage !== "streamers") {
                    setActivePage("streamers");
                  }
                }}
                placeholder={t("search")}
              />

              <kbd>⌘ K</kbd>
            </div>

            <button
              className="language-button"
              onClick={() => setLanguage(isArabic ? "en" : "ar")}
              title={t("language")}
            >
              <Languages size={17} />
              <span>{isArabic ? "EN" : "عربي"}</span>
            </button>

            <button
              className="icon-button notification-button"
              onClick={() => changePage("notifications")}
            >
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <button
              className="profile-button"
              onClick={() => changePage("profile")}
            >
              <div className="profile-avatar">R</div>

              <div className="profile-label">
                <strong>Guest</strong>
                <span>{t("preview")}</span>
              </div>

              <ChevronDown size={15} />
            </button>
          </div>
        </header>

        <div className="page-wrapper">
          {activePage === "overview" && renderOverview()}
          {activePage === "streamers" && renderStreamersPage()}
          {activePage === "live" && renderLivePage()}
          {activePage === "gangs" && renderGangsPage()}
          {activePage === "wars" && renderWarsPage()}
           {activePage === "news" && renderNewsPage()}
           {activePage === "updates" && renderUpdatesPage()}

          {activePage !== "overview" &&
            activePage !== "streamers" &&
            activePage !== "live" &&
            activePage !== "gangs" &&
            activePage !== "wars" &&
            activePage !== "events" &&
            activePage !== "news" &&
            activePage !== "updates" &&
            renderSimplePage()}
        </div>

        <footer className="main-footer">
          <span>{t("footer")} © 2026</span>
          <span>{t("preview")}</span>
        </footer>
      </main>

      {renderStreamerDrawer()}
      {renderGangDrawer()}
    </div>
  );
}

export default App;
