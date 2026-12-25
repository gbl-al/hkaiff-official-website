import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';
import { useLang, L } from '../i18n/LanguageContext';
import {
  FILMS_CATALOG,
  OFFICIAL_NEWS,
  INDUSTRY_EVENTS,
  FilmItem,
} from '../data/festivalData';
import { CountdownTimer, FilmDetailModal, SubmissionForm, RegistrationForm } from '../components/SharedUI';
import { asset } from '../utils/assets';
import {
  Reveal,
  SlideDrawer,
  InteractiveWhitepaperBook,
  HackathonTimecodeBand,
} from '../components/MotionUI';

const ART_HERO_SLIDES = [
  {
    id: 'art-01',
    eyebrow: L('2027.05.20 – 05.27 · 香港西九文化区', '2027.05.20 – 05.27 · 香港西九文化區', 'MAY 20–27, 2027 · WEST KOWLOON, HONG KONG'),
    title: L('光影无界', '光影無界', 'Cinema Beyond Boundaries'),
    subtitle: L('第二届香港国际 AI 电影节 · 全球征片现已启幕', '第二屆香港國際 AI 電影節 · 全球徵片現已啟幕', 'The 2nd Hong Kong International AI Film Festival — Call for Entries Open'),
    image: asset('/images/gala-venue.jpg'),
  },
  {
    id: 'art-02',
    eyebrow: L('主竞赛单元 · 金帧奖 GOLDGEN AWARD', '主競賽單元 · 金幀獎 GOLDGEN AWARD', 'MAIN COMPETITION · GOLDGEN AWARD'),
    title: L('以作者之眼，凝视算法银幕', '以作者之眼，凝視算法銀幕', 'Through the Auteur’s Lens'),
    subtitle: L('当人类电影美学与生成式视觉在维多利亚港交汇', '當人類電影美學與生成式視覺在維多利亞港交匯', 'Where human cinematic authorship converges with generative vision'),
    image: asset('/images/still-projectionist.jpg'),
  },
];

export const HomePage: React.FC = () => {
  const { t } = useLang();
  const [slideIdx, setSlideIdx] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [selectedFilm, setSelectedFilm] = useState<FilmItem | null>(null);
  const [hoveredFilm, setHoveredFilm] = useState<string | null>(null);
  const [cmsNews, setCmsNews] = useState<typeof OFFICIAL_NEWS>([]);
  const [filmViews, setFilmViews] = useState<Record<string, number>>({});
  const [journalTab, setJournalTab] = useState<'schedule' | 'press'>('schedule');
  const [submitOpen, setSubmitOpen] = useState(false);
  const [hackathonOpen, setHackathonOpen] = useState(false);
  const [heroVideoReady, setHeroVideoReady] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((p) => (p + 1) % ART_HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch('/api/cms')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.customNews)) setCmsNews(d.customNews);
        if (d.filmViews) setFilmViews(d.filmViews);
      })
      .catch(() => {});
  }, []);

  const currentSlide = ART_HERO_SLIDES[slideIdx];
  const allNews = [...cmsNews, ...OFFICIAL_NEWS];
  const winnerFilms = FILMS_CATALOG.filter((f) => f.featuredWinner);

  const handleHeroMouse = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setParallax({ x, y });
  };

  return (
    <div>
      {/* CHAPTER I · Full-Bleed Cinema Prologue with Ken Burns & Subtle Parallax */}
      <section
        onMouseMove={handleHeroMouse}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        className="relative min-h-[86vh] lg:min-h-[90vh] flex items-end overflow-hidden bg-[#080809]"
      >
        <div
          style={{
            transform: `translate3d(${-parallax.x}px, ${-parallax.y}px, 0) scale(1.04)`,
            transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="absolute inset-0"
        >
          <img
            key={currentSlide.id}
            src={currentSlide.image}
            alt={t(currentSlide.title)}
            className="w-full h-full object-cover opacity-80 animate-ken-burns"
          />
          {slideIdx === 0 && heroVideoReady && (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={currentSlide.image}
              onError={() => setHeroVideoReady(false)}
              className="absolute inset-0 w-full h-full object-cover opacity-85"
            >
              <source src={asset('/videos/hero.mp4')} type="video/mp4" />
            </video>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#080809] via-[#080809]/35 to-[#080809]/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080809]/75 via-[#080809]/25 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-28 pb-16 lg:pb-20">
          <div className="max-w-3xl space-y-6">
            <div className="text-[11px] font-mono-cinema tracking-[0.3em] uppercase text-[#DEC9A4]">
              {t(currentSlide.eyebrow)}
            </div>

            <h1 className="font-serif-editorial text-5xl sm:text-7xl lg:text-[84px] font-normal leading-[1.02] tracking-tight text-white">
              {t(currentSlide.title)}
            </h1>

            <p className="text-sm sm:text-base text-white/75 tracking-wide font-light max-w-xl">
              {t(currentSlide.subtitle)}
            </p>

            <div className="flex flex-wrap items-center gap-7 pt-4">
              <button
                type="button"
                onClick={() => setSubmitOpen(true)}
                className="px-8 py-3.5 bg-white text-[#080809] text-xs tracking-[0.18em] uppercase hover:bg-[#ECEAE5] transition-colors cursor-pointer"
              >
                {t(L('2027 征片报名', '2027 徵片報名', 'Submit Your Film'))}
              </button>
              <Link to="/archive" className="editorial-link text-xs tracking-[0.14em] uppercase text-white/85 hover:text-white">
                {t(L('探索影片典藏', '探索影片典藏', 'Explore Archive'))}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Minimal Editorial Footer Line Inside Hero: Live Countdown + Progress Hairlines */}
          <div className="mt-16 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <CountdownTimer inverse />

            <div className="flex items-center gap-3">
              {ART_HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className="group py-2 cursor-pointer flex items-center gap-2"
                >
                  <span className="font-mono-cinema text-[10px] text-white/60">0{idx + 1}</span>
                  <span className="w-16 h-[2px] bg-white/20 overflow-hidden block">
                    {idx === slideIdx && <span key={currentSlide.id} className="block h-full bg-[#DEC9A4] animate-hero-progress" />}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER II · Curatorial Manifesto & GoldGen Award Hall */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-28 lg:py-36 border-b border-hairline">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          <Reveal className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <div className="text-[11px] font-numeral tracking-[0.24em] uppercase text-champagne">
                GOLDGEN AWARD · 2027
              </div>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.08] text-ink">
                {t(L('金帧奖与智能影像竞赛', '金幀獎與智能影像競賽', 'GoldGen & Smart Image Competition'))}
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-ink-secondary leading-[1.9] font-light">
              {t(
                L(
                  '香港曾以胶片照亮亚洲银幕。今天，我们在维多利亚港畔邀约全球导演、动画师与视觉科学家，以人类作者的直觉与克制，探索人工智能时代的电影本体语言。',
                  '香港曾以膠片照亮亞洲銀幕。今天，我們在維多利亞港畔邀約全球導演、動畫師與視覺科學家，以人類作者的直覺與克制，探索人工智能時代的電影本體語言。',
                  'Hong Kong once lit Asia’s silver screens with celluloid. Today by Victoria Harbour, we invite directors and visual scientists to define the authorship of intelligent cinema.'
                )
              )}
            </p>

            <div className="grid grid-cols-2 gap-8 py-7 border-y border-hairline">
              <div>
                <div className="font-numeral text-3xl sm:text-[34px] font-medium text-ink flex items-baseline gap-1.5">
                  <span className="text-sm font-normal text-champagne tracking-wider">HK$</span>
                  <span>2,000,000</span>
                </div>
                <div className="text-xs text-ink-muted mt-1.5">{t(L('年度双单元奖金与扶植', '年度雙單元獎金與扶植', 'Annual Grants & Prizes'))}</div>
              </div>
              <div>
                <div className="font-numeral text-3xl sm:text-[34px] font-light text-ink">
                  2027.05.27
                </div>
                <div className="text-xs text-ink-muted mt-1.5">{t(L('香港文化中心颁奖盛典', '香港文化中心頒獎盛典', 'Hong Kong Awards Gala'))}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-8 pt-1">
              <Link to="/program?tab=goldgen" className="px-7 py-3.5 btn-luxury-primary text-xs tracking-[0.16em] uppercase inline-flex items-center gap-2">
                {t(L('查看竞赛与奖金设置', '查看競賽與獎金設置', 'Competition & Prizes'))}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link to="/about?tab=jury" className="editorial-link text-xs tracking-wider text-ink-secondary hover:text-ink">
                {t(L('国际评审团', '國際評審團', 'International Jury'))}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal variant="curtain" delayMs={120} className="lg:col-span-7 space-y-3">
            <div
              onClick={() => setSelectedFilm(winnerFilms[0])}
              className="group relative aspect-[16/10] bg-[#0A0A0C] overflow-hidden cursor-pointer"
            >
              <img
                src={asset('/images/still-projectionist.jpg')}
                alt="The Last Projectionist of Kowloon"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <span className="translate-y-2 group-hover:translate-y-0 transition-transform duration-500 text-xs tracking-[0.18em] uppercase text-white inline-flex items-center gap-2">
                  <Play className="w-3 h-3 fill-current text-[#DEC9A4]" />
                  {t(L('检视 2026 大奖作品', '檢視 2026 大獎作品', 'Inspect 2026 Grand Prix'))}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#DEC9A4]" />
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono-cinema text-ink-muted">
              <span>STILL · THE LAST PROJECTIONIST OF KOWLOON</span>
              <span>2026 GOLDGEN GRAND PRIX · HONG KONG</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CHAPTER III · 2026–2027 Official Selection Exhibition Gallery */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-28 lg:py-36">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-hairline">
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal text-ink">
            {t(L('历届获奖影片典藏', '歷屆獲獎影片典藏', 'Curated Laureates'))}
          </h2>
          <div className="flex items-center gap-7 text-xs tracking-wider">
            <a href="https://lingya.qq.com" target="_blank" rel="noreferrer" className="editorial-link text-champagne">
              {t(L('腾讯灵芽线上展映', '騰訊靈芽線上展映', 'Stream on Lingya'))}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link to="/archive" className="editorial-link text-ink-secondary hover:text-ink">
              {t(L('全部影片库', '全部影片庫', 'Full Archive'))}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-16 pt-14">
          {winnerFilms.map((film, idx) => {
            const dimmed = hoveredFilm !== null && hoveredFilm !== film.id;
            return (
              <Reveal key={film.id} delayMs={idx * 90}>
                <article
                  onClick={() => setSelectedFilm(film)}
                  onMouseEnter={() => setHoveredFilm(film.id)}
                  onMouseLeave={() => setHoveredFilm(null)}
                  className={`group cursor-pointer space-y-4 transition-opacity duration-500 ${
                    dimmed ? 'opacity-70' : 'opacity-100'
                  }`}
                >
                  <div className="relative aspect-[2/3] overflow-hidden bg-[#0A0A0C]">
                    <img
                      src={film.poster}
                      alt={t(film.title)}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-5">
                      <span className="translate-y-2 group-hover:translate-y-0 transition-transform duration-400 text-[11px] tracking-[0.16em] uppercase text-white inline-flex items-center gap-1.5">
                        {t(L('检视作品', '檢視作品', 'Inspect Film'))}
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#DEC9A4]" />
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {film.award && (
                      <div className="text-[11px] text-champagne truncate">
                        {t(film.award)}
                      </div>
                    )}
                    <h3 className="font-serif-editorial text-2xl font-normal text-ink group-hover:text-champagne transition-colors">
                      {t(film.title)}
                    </h3>
                    <div className="text-xs text-ink-muted font-numeral">
                      {t(film.director)} · {film.year}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CHAPTER IV · Interactive 3-Hour Global AI Hackathon Darkroom */}
      <HackathonTimecodeBand onRegister={() => setHackathonOpen(true)} />

      {/* CHAPTER V · Sculptural 3D-Tilt Hardcover Monograph: 《2027 全球 AI 电影白皮书》 */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-28 lg:py-36 border-b border-hairline">
        <Reveal>
          <InteractiveWhitepaperBook />
        </Reveal>
      </section>

      {/* CHAPTER VI · Museum Exhibition Calendar & Press Dispatches */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-28 lg:py-36 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline">
          <div className="pb-5">
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal text-ink">
              {t(L('日程与官方通稿', '日程與官方通稿', 'Calendar & Journal'))}
            </h2>
          </div>

          <div className="flex items-center gap-8">
            <button
              type="button"
              data-active={journalTab === 'schedule'}
              onClick={() => setJournalTab('schedule')}
              className="tab-editorial"
            >
              {t(L('2027 影展日程', '2027 影展日程', '2027 Schedule'))}
            </button>
            <button
              type="button"
              data-active={journalTab === 'press'}
              onClick={() => setJournalTab('press')}
              className="tab-editorial"
            >
              {t(L('官方新闻通稿', '官方新聞通稿', 'Press Dispatches'))}
            </button>
          </div>
        </div>

        {journalTab === 'schedule' && (
          <div className="space-y-6">
            <div className="divide-y divide-[var(--border-hairline)]">
              {INDUSTRY_EVENTS.slice(0, 4).map((ev) => {
                const eventRoutes: Record<string, string> = {
                  'evt-01': '/program?tab=side-events',
                  'evt-02': '/program?tab=summit',
                  'evt-03': '/program?tab=summit',
                  'evt-04': '/ai-lab?tab=hackathon',
                };
                return (
                  <Link
                    key={ev.id}
                    to={eventRoutes[ev.id] || '/program?tab=summit'}
                    className="editorial-row group py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                  >
                    <div className="md:col-span-2 font-numeral text-sm text-champagne">{ev.date}</div>
                    <div className="md:col-span-2 text-xs text-ink-muted tracking-wide">{t(ev.category)}</div>
                    <div className="md:col-span-5 font-serif-editorial text-2xl font-normal text-ink transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-champagne">
                      {t(ev.title)}
                    </div>
                    <div className="md:col-span-3 text-xs text-ink-muted md:text-right">{t(ev.venue)}</div>
                  </Link>
                );
              })}
            </div>
            <div className="pt-2">
              <Link to="/program?tab=side-events" className="editorial-link text-xs tracking-wider text-champagne">
                {t(L('查看 2027 完整日程', '查看 2027 完整日程', 'Full 2027 Calendar'))}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {journalTab === 'press' && (
          <div className="divide-y divide-[var(--border-hairline)]">
            {allNews.map((item) => (
              <Link
                key={item.id}
                to={`/press?tab=news&article=${item.id}`}
                className="editorial-row group py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-2 font-mono-cinema text-xs text-champagne">{item.date}</div>
                <div className="md:col-span-8 font-serif-editorial text-2xl font-normal text-ink transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-champagne">
                  {t(item.title)}
                </div>
                <div className="md:col-span-2 text-xs text-champagne md:text-right inline-flex items-center md:justify-end gap-1">
                  {t(L('阅读', '閱讀', 'Read'))} <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Modals & Slide-Over Drawers */}
      <FilmDetailModal
        film={selectedFilm}
        views={selectedFilm ? filmViews[selectedFilm.id] : undefined}
        onClose={() => setSelectedFilm(null)}
      />

      <SlideDrawer
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
        eyebrow={L('HKAIFF 2027 · OFFICIAL ENTRY', 'HKAIFF 2027 · OFFICIAL ENTRY', 'HKAIFF 2027 · OFFICIAL ENTRY')}
        title={L('2027 竞赛单元在线投片', '2027 競賽單元在線投片', '2027 Competition Submission')}
      >
        <SubmissionForm defaultUnit="goldgen" />
      </SlideDrawer>

      <SlideDrawer
        open={hackathonOpen}
        onClose={() => setHackathonOpen(false)}
        eyebrow={L('GLOBAL HACKATHON TOUR', 'GLOBAL HACKATHON TOUR', 'GLOBAL HACKATHON TOUR')}
        title={L('全球 3 小时 AI 黑客松战队报名', '全球 3 小時 AI 黑客松戰隊報名', 'Global 3-Hour Hackathon Squad Entry')}
      >
        <RegistrationForm
          type="hackathon"
          detailsPlaceholder={L('请填写战队名称、成员分工、意向赛区（香港 / 东京 / 伦敦 / 旧金山）…', '請填寫戰隊名稱、成員分工、意向賽區（香港 / 東京 / 倫敦 / 舊金山）…', 'Squad name, member roles, preferred city (HK / Tokyo / London / SF)...')}
        />
      </SlideDrawer>
    </div>
  );
};
