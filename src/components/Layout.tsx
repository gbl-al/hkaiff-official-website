import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Globe,
  Sun,
  Moon,
  ChevronDown,
  ChevronRight,
  Play,
  ExternalLink,
} from 'lucide-react';
import { useLang, L, Lang, LocalizedText } from '../i18n/LanguageContext';
import { useTheme } from '../i18n/ThemeContext';
import { SlideDrawer } from './MotionUI';
import { SubmissionForm } from './SharedUI';
import { asset } from '../utils/assets';

export const BrandEmblem: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
    <circle cx="24" cy="24" r="14.5" stroke="currentColor" strokeWidth="1.2" />
    <path d="M19.5 17.5L31.5 24L19.5 30.5V17.5Z" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

const VectorQR: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex flex-col items-center gap-1.5">
    <div className="p-2 bg-white border border-[#EAEAE8]">
      <svg viewBox="0 0 64 64" className="w-20 h-20 text-[#0C0C0E]" fill="currentColor" aria-label={label}>
        <rect x="4" y="4" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <rect x="9" y="9" width="6" height="6" />
        <rect x="44" y="4" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <rect x="49" y="9" width="6" height="6" />
        <rect x="4" y="44" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <rect x="9" y="49" width="6" height="6" />
        <rect x="26" y="6" width="4" height="4" />
        <rect x="34" y="6" width="4" height="8" />
        <rect x="26" y="14" width="8" height="4" />
        <rect x="6" y="26" width="8" height="4" />
        <rect x="18" y="26" width="10" height="4" />
        <rect x="32" y="24" width="6" height="6" />
        <rect x="44" y="26" width="6" height="4" />
        <rect x="54" y="26" width="6" height="8" />
        <rect x="10" y="34" width="6" height="4" />
        <rect x="24" y="34" width="12" height="4" />
        <rect x="40" y="34" width="8" height="6" />
        <rect x="26" y="44" width="4" height="10" />
        <rect x="34" y="44" width="10" height="4" />
        <rect x="48" y="44" width="12" height="4" />
        <rect x="34" y="52" width="6" height="8" />
        <rect x="44" y="52" width="6" height="4" />
        <rect x="54" y="52" width="6" height="8" />
      </svg>
    </div>
    <span className="text-[11px] text-ink-muted">{label}</span>
  </div>
);

interface NavItem {
  path: string;
  label: LocalizedText;
  children?: { to: string; label: LocalizedText }[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    path: '/about',
    label: L('概况', '概況', 'About'),
    children: [
      { to: '/about?tab=intro', label: L('影展理念与组委会', '影展理念與組委會', 'Festival Profile') },
      { to: '/about?tab=editions', label: L('2026–2027 历届档案', '2026–2027 歷屆檔案', 'Editions Archive') },
      { to: '/about?tab=jury', label: L('国际评审团', '國際評審團', 'International Jury') },
      { to: '/about?tab=whitepaper', label: L('AI 电影白皮书', 'AI 電影白皮書', 'AI Cinema Whitepaper') },
    ],
  },
  {
    path: '/program',
    label: L('年度活动', '年度活動', 'Program'),
    children: [
      { to: '/program?tab=goldgen', label: L('主竞赛 · 金帧奖', '主競賽 · 金幀獎', 'GoldGen Award') },
      { to: '/program?tab=smart-image', label: L('特别单元 · 智能影像', '特別單元 · 智能影像', 'Smart Image Unit') },
      { to: '/program?tab=summit', label: L('高峰论坛与大师班', '高峰論壇與大師班', 'Summit & Masterclasses') },
      { to: '/program?tab=side-events', label: L('展映与线下活动', '展映與線下活動', 'Side Events') },
    ],
  },
  {
    path: '/archive',
    label: L('影片库', '影片庫', 'Archive'),
    children: [
      { to: '/archive?edition=2026', label: L('2026 首届获奖典藏', '2026 首屆獲獎典藏', '2026 Laureates') },
      { to: '/archive', label: L('永久影片索引', '永久影片索引', 'Complete Film Index') },
      { to: '/ai-lab', label: L('AI 创作实验室与黑客松', 'AI 創作實驗室與黑客松', 'AI Lab & Hackathon') },
    ],
  },
  { path: '/market', label: L('产业市场', '產業市場', 'Market') },
  { path: '/press', label: L('媒体中心', '媒體中心', 'Press') },
  { path: '/partners', label: L('合作伙伴', '合作夥伴', 'Partners') },
  { path: '/visitor', label: L('访客服务', '訪客服務', 'Visitor') },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, setLang, t } = useLang();
  const { theme, setTheme } = useTheme();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [lingyaOpen, setLingyaOpen] = useState(false);
  const [submitDrawerOpen, setSubmitDrawerOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setLangMenuOpen(false);
    setMobileOpen(false);

    const routeTitles: Record<string, LocalizedText> = {
      '/': L('香港国际 AI 电影节 · HKAIFF 2027', '香港國際 AI 電影節 · HKAIFF 2027', 'HKAIFF 2027 · Hong Kong International AI Film Festival'),
      '/about': L('电影节概况 · HKAIFF', '電影節概況 · HKAIFF', 'About · HKAIFF'),
      '/program': L('竞赛与年度活动 · HKAIFF', '競賽與年度活動 · HKAIFF', 'Program · HKAIFF'),
      '/archive': L('永久影片典藏 · HKAIFF', '永久影片典藏 · HKAIFF', 'Film Archive · HKAIFF'),
      '/market': L('产业市场与创投 · HKAIFF', '產業市場與創投 · HKAIFF', 'Market · HKAIFF'),
      '/press': L('媒体中心 · HKAIFF', '媒體中心 · HKAIFF', 'Press Center · HKAIFF'),
      '/partners': L('合作伙伴 · HKAIFF', '合作夥伴 · HKAIFF', 'Partners · HKAIFF'),
      '/visitor': L('访客指南 · HKAIFF', '訪客指南 · HKAIFF', 'Visitor Guide · HKAIFF'),
      '/ai-lab': L('AI 创作实验室与黑客松 · HKAIFF', 'AI 創作實驗室與黑客松 · HKAIFF', 'AI Cinema Lab · HKAIFF'),
      '/admin': L('运营管理与评委端 · HKAIFF', '運營管理與評委端 · HKAIFF', 'Operations & Jury Portal · HKAIFF'),
    };
    const match = routeTitles[location.pathname] || routeTitles['/'];
    document.title = t(match);
  }, [location.pathname, location.search, lang]);

  const langOptions: { code: Lang; short: string; full: string }[] = [
    { code: 'zh-CN', short: '简', full: '简体中文' },
    { code: 'zh-HK', short: '繁', full: '繁體中文' },
    { code: 'en', short: 'EN', full: 'English' },
  ];
  const currentLang = langOptions.find((l) => l.code === lang) || langOptions[0];

  return (
    <div className="min-h-screen flex flex-col surface-page">
      {/* Pure Museum Header — Zero Admin Clutter, Sharp Architectural Rhythm */}
      <header ref={headerRef} className="sticky top-0 z-40 backdrop-blur-xl surface-header">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <BrandEmblem className="w-7 h-7 text-champagne transition-transform duration-700 group-hover:rotate-45" />
            <div className="leading-none">
              <div className="font-serif-editorial text-xl tracking-[0.2em] font-semibold text-ink">
                HKAIFF
              </div>
              <div className="text-[9px] tracking-[0.18em] text-ink-muted mt-1 hidden sm:block uppercase">
                {t(L('香港国际 AI 电影节', '香港國際 AI 電影節', 'Hong Kong AI Film Festival'))}
              </div>
            </div>
          </Link>

          {/* Pure 7 Top-Level Festival Menus */}
          <nav className="hidden xl:flex items-center gap-2" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.path;
              const isOpen = openDropdown === item.path;
              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.path)}
                  onMouseLeave={() => item.children && setOpenDropdown(null)}
                >
                  <Link
                    to={item.path}
                    data-active={active}
                    className={`nav-editorial inline-flex items-center gap-1 px-3 py-2 text-[13px] tracking-[0.06em] transition-colors ${
                      active ? 'text-champagne font-medium' : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    <span>{t(item.label)}</span>
                    {item.children && (
                      <ChevronDown className={`w-3 h-3 opacity-45 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    )}
                  </Link>

                  {item.children && isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-56 z-50 animate-dropdown">
                      <div className="surface-float py-2">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            className="block px-5 py-2.5 text-xs tracking-wide text-ink-secondary hover:text-ink hover:bg-champagne-soft hover:pl-6 transition-all duration-200"
                          >
                            {t(sub.label)}
                          </Link>
                        ))}
                        {item.path === '/archive' && (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdown(null);
                              setLingyaOpen(true);
                            }}
                            className="w-full text-left px-5 py-2.5 text-xs tracking-wide text-champagne hover:bg-champagne-soft hover:pl-6 transition-all duration-200 cursor-pointer"
                          >
                            {t(L('腾讯灵芽 · 线上展映厅 ↗', '騰訊靈芽 · 線上展映廳 ↗', 'Tencent Lingya Pavilion ↗'))}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Minimal Language Dropdown + Sharp Submission Drawer Trigger */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 py-2 text-xs tracking-wider text-ink-secondary hover:text-ink transition-colors cursor-pointer"
                aria-label="Language selector"
              >
                <Globe className="w-3.5 h-3.5 text-champagne" />
                <span>{currentLang.short}</span>
                <ChevronDown className={`w-3 h-3 opacity-45 transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-36 surface-float py-1.5 z-50 animate-dropdown">
                  {langOptions.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        setLang(opt.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2 text-xs transition-colors cursor-pointer ${
                        lang === opt.code ? 'text-champagne font-medium bg-champagne-soft' : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      <span>{opt.full}</span>
                      <span className="font-mono-cinema text-[10px] opacity-60">{opt.short}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSubmitDrawerOpen(true)}
              className="hidden sm:inline-flex items-center h-9 px-5 btn-luxury-primary text-[11px] tracking-[0.16em] uppercase cursor-pointer"
            >
              {t(L('2027 征片', '2027 徵片', 'Submit 2027'))}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden p-2 text-ink cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Quick Action Strip */}
        <div className="xl:hidden border-t border-hairline px-4 py-2 flex items-center gap-2 text-[11px]">
          <button type="button" onClick={() => setSubmitDrawerOpen(true)} className="flex-1 py-2 btn-luxury-primary tracking-wider uppercase cursor-pointer">
            {t(L('立即征片', '立即徵片', 'Submit'))}
          </button>
          <button type="button" onClick={() => setLingyaOpen(true)} className="flex-1 py-2 btn-luxury-outline cursor-pointer">
            {t(L('灵芽观影', '靈芽觀影', 'Watch'))}
          </button>
          <a href={asset('/downloads/HKAIFF-2027-Official-Media-Kit.txt')} download className="flex-1 text-center py-2 btn-luxury-outline">
            {t(L('媒体包', '媒體包', 'Press Kit'))}
          </a>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden surface-page border-t border-hairline px-6 py-6 space-y-1 max-h-[75vh] overflow-y-auto">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between py-3.5 border-b border-hairline text-sm ${
                    active ? 'text-champagne font-medium' : 'text-ink-secondary'
                  }`}
                >
                  <span>{t(item.label)}</span>
                  <ChevronRight className="w-4 h-4 opacity-40" />
                </Link>
              );
            })}
            <Link to="/ai-lab" className="flex items-center justify-between py-3.5 text-sm text-champagne">
              <span>{t(L('AI 创作实验室与黑客松', 'AI 創作實驗室與黑客松', 'AI Lab & Hackathon'))}</span>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Global Slide-Over Submission Drawer (Accessible From Any Page!) */}
      <SlideDrawer
        open={submitDrawerOpen}
        onClose={() => setSubmitDrawerOpen(false)}
        eyebrow={L('HKAIFF 2027 · CALL FOR ENTRIES', 'HKAIFF 2027 · CALL FOR ENTRIES', 'HKAIFF 2027 · CALL FOR ENTRIES')}
        title={L('官方竞赛单元在线投片', '官方競賽單元在線投片', 'Official Film Submission')}
      >
        <SubmissionForm defaultUnit="goldgen" />
      </SlideDrawer>

      {/* Tencent Lingya Modal */}
      {lingyaOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setLingyaOpen(false)}>
          <div className="w-full max-w-md surface-float p-8 space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[10px] font-mono-cinema uppercase tracking-[0.24em] text-champagne">
                  OFFICIAL ONLINE PAVILION
                </div>
                <h3 className="font-serif-editorial text-2xl font-medium text-ink mt-1">
                  {t(L('腾讯灵芽 · 线上展映厅', '騰訊靈芽 · 線上展映廳', 'Tencent Lingya Pavilion'))}
                </h3>
              </div>
              <button type="button" onClick={() => setLingyaOpen(false)} className="text-ink-muted hover:text-ink cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-ink-secondary leading-relaxed">
              {t(
                L('点播 2026 首届金帧奖全部获奖作品与 2027 入围展映片单。', '點播 2026 首屆金幀獎全部獲獎作品與 2027 入圍展映片單。', 'Stream 2026 GoldGen laureates and 2027 Official Selections on demand.')
              )}
            </p>
            <div className="flex items-center justify-end gap-4 pt-2">
              <Link to="/archive" onClick={() => setLingyaOpen(false)} className="editorial-link text-xs text-ink-secondary hover:text-ink">
                {t(L('站内影片库', '站內影片庫', 'Film Archive'))}
              </Link>
              <a href="https://lingya.qq.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-6 py-2.5 btn-luxury-primary text-xs tracking-wider">
                <Play className="w-3 h-3 fill-current" />
                {t(L('前往观影', '前往觀影', 'Watch Now'))}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Quiet Museum Footer (Theme Switcher + Flat QR Codes + Discreet Admin Link) */}
      <footer className="surface-footer border-t border-hairline">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-hairline">
            <div className="md:col-span-4 space-y-5">
              <div className="flex items-center gap-3">
                <BrandEmblem className="w-7 h-7 text-champagne" />
                <span className="font-serif-editorial text-xl tracking-[0.2em] font-semibold text-ink">
                  HKAIFF
                </span>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed max-w-xs">
                {t(
                  L('香港国际 AI 电影节 · 西九文化区，香港。', '香港國際 AI 電影節 · 西九文化區，香港。', 'Hong Kong International AI Film Festival · West Kowloon Cultural District.')
                )}
              </p>

              {/* White-Gold / Black-Gold Switcher Cleanly in Footer */}
              <div className="pt-2">
                <div className="text-[10px] font-mono-cinema uppercase tracking-[0.22em] text-ink-muted mb-2.5">
                  {t(L('画廊模式', '畫廊模式', 'APPEARANCE'))}
                </div>
                <div className="inline-flex items-center p-1 surface-subtle">
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs transition-all cursor-pointer ${
                      theme === 'light' ? 'btn-luxury-primary font-medium' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>{t(L('白金', '白金', 'Ivory'))}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs transition-all cursor-pointer ${
                      theme === 'dark' ? 'btn-luxury-primary font-medium' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>{t(L('黑金', '黑金', 'Noir'))}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3.5">
              <div className="text-[10px] font-mono-cinema uppercase tracking-[0.24em] text-champagne">
                {t(L('索引', '索引', 'INDEX'))}
              </div>
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs text-ink-secondary">
                {NAV_ITEMS.map((item) => (
                  <Link key={item.path} to={item.path} className="hover:text-champagne transition-colors">
                    {t(item.label)}
                  </Link>
                ))}
                <Link to="/ai-lab" className="hover:text-champagne transition-colors">
                  {t(L('AI 实验室', 'AI 實驗室', 'AI Lab'))}
                </Link>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col sm:flex-row sm:items-start justify-between gap-8">
              <div className="space-y-3.5">
                <div className="text-[10px] font-mono-cinema uppercase tracking-[0.24em] text-champagne">
                  {t(L('联络', '聯絡', 'CONTACT'))}
                </div>
                <div className="space-y-2 text-xs text-ink-secondary">
                  <div>submissions@hkaiff.org</div>
                  <div>partners@hkaiff.org</div>
                  <div>+852 3892 2027</div>
                </div>
              </div>
              <div className="flex items-start gap-5 shrink-0">
                <VectorQR label={t(L('官方公众号', '官方公眾號', 'WeChat Official'))} />
                <VectorQR label={t(L('征片对接', '徵片對接', 'Submission Desk'))} />
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-ink-muted">
            <div>© 2026–2027 Hong Kong International AI Film Festival.</div>
            <div className="flex items-center gap-6">
              <button type="button" onClick={() => setPrivacyOpen(true)} className="hover:text-champagne cursor-pointer">
                {t(L('版权与隐私', '版權與私隱', 'Legal & Privacy'))}
              </button>
              <Link to="/admin" className="opacity-60 hover:opacity-100 hover:text-champagne transition-opacity">
                {t(L('评审与后台', '評審與後台', 'Jury & Admin'))}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {privacyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4" onClick={() => setPrivacyOpen(false)}>
          <div className="max-w-lg w-full surface-float p-8 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="font-serif-editorial text-xl font-medium text-ink">
                {t(L('版权声明与隐私政策', '版權聲明與私隱政策', 'Copyright & Privacy'))}
              </h3>
              <button type="button" onClick={() => setPrivacyOpen(false)} className="text-ink-muted hover:text-ink cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-ink-secondary leading-relaxed">
              {t(
                L('所有参展影片知识产权归原创作团队所有，报名信息仅用于 HKAIFF 官方评审与展映联络。', '所有參展影片知識產權歸原創作團隊所有，報名信息僅用於 HKAIFF 官方評審與展映聯絡。', 'Filmmakers retain 100% copyright of submitted works; data is processed strictly for festival jury review and exhibition.')
              )}
            </p>
            <div className="flex justify-end">
              <button type="button" onClick={() => setPrivacyOpen(false)} className="px-5 py-2 btn-luxury-primary text-xs cursor-pointer">
                {t(L('关闭', '關閉', 'Close'))}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
