import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Clock } from 'lucide-react';
import { useLang, L } from '../i18n/LanguageContext';
import { JURY_MEMBERS, ORG_STRUCTURE } from '../data/festivalData';
import { SectionHeading } from '../components/SharedUI';
import { InteractiveWhitepaperBook, Reveal } from '../components/MotionUI';
import { asset } from '../utils/assets';

const DEFAULT_EDITIONS: ArchiveEdition[] = [
  {
    year: 2026,
    editionLabel: '1st Edition · Inaugural',
    themeZh: '光影奇点 · 人机共创纪元',
    themeHk: '光影奇點 · 人機共創紀元',
    themeEn: 'Singularity of Light · The Era of Human-AI Cinema',
    dates: '2026.05.18 – 2026.05.24',
    venue: 'West Kowloon Cultural District, Hong Kong',
    submissionsCount: 1420,
    countriesCount: 52,
    selectedFilms: 48,
  },
  {
    year: 2027,
    editionLabel: '2nd Edition · Upcoming',
    themeZh: '智影无界 · 全球新浪潮',
    themeHk: '智影無界 · 全球新浪潮',
    themeEn: 'Boundless Intelligence · Global New Wave',
    dates: '2027.05.20 – 2027.05.27',
    venue: 'West Kowloon Cultural District & HKCEC',
    submissionsCount: 2180,
    countriesCount: 64,
    selectedFilms: 60,
  },
];

interface ArchiveEdition {
  year: number;
  editionLabel: string;
  themeZh: string;
  themeHk: string;
  themeEn: string;
  dates: string;
  venue: string;
  submissionsCount: number;
  countriesCount: number;
  selectedFilms: number;
}

type AboutTab = 'intro' | 'editions' | 'jury' | 'whitepaper';
const VALID_TABS: AboutTab[] = ['intro', 'editions', 'jury', 'whitepaper'];

export const AboutPage: React.FC = () => {
  const { lang, t } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = searchParams.get('tab') as AboutTab | null;
  const [tab, setTab] = useState<AboutTab>(paramTab && VALID_TABS.includes(paramTab) ? paramTab : 'intro');
  const [juryFilter, setJuryFilter] = useState<'all' | 'final' | 'preliminary' | 'hackathon'>('all');
  const [editions, setEditions] = useState<ArchiveEdition[]>(DEFAULT_EDITIONS);
  const [activeYear, setActiveYear] = useState<number>(2026);

  useEffect(() => {
    const next = searchParams.get('tab') as AboutTab | null;
    if (next && VALID_TABS.includes(next)) {
      setTab(next);
    } else if (!next) {
      setTab('intro');
    }
  }, [searchParams]);

  useEffect(() => {
    fetch('/api/cms')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.archives) && d.archives.length > 0) setEditions(d.archives);
      })
      .catch(() => {});
  }, []);

  const switchTab = (next: AboutTab) => {
    setTab(next);
    setSearchParams({ tab: next });
  };

  const filteredJury = juryFilter === 'all' ? JURY_MEMBERS : JURY_MEMBERS.filter((j) => j.group === juryFilter);
  const selectedEdition = editions.find((e) => e.year === activeYear) || editions[0];

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32 space-y-14">
      <SectionHeading title={L('电影节概况', '電影節概況', 'About HKAIFF')} />

      {/* Single Crisp Editorial Underline Tab Bar */}
      <div className="flex flex-wrap gap-8 border-b border-hairline">
        {[
          { k: 'intro', l: L('影展理念与组委会', '影展理念與組委會', 'Profile & Governance') },
          { k: 'editions', l: L('2026–2027 历届档案', '2026–2027 歷屆檔案', 'Editions Archive') },
          { k: 'jury', l: L('国际评审团', '國際評審團', 'International Jury') },
          { k: 'whitepaper', l: L('白皮书与秘书处', '白皮書與秘書處', 'Whitepaper & Secretariat') },
        ].map((item) => (
          <button
            key={item.k}
            type="button"
            data-active={tab === item.k}
            onClick={() => switchTab(item.k as AboutTab)}
            className="tab-editorial"
          >
            {t(item.l)}
          </button>
        ))}
      </div>

      {/* TAB 1: Manifesto + Flattened Governance (Zero Stat Duplication!) */}
      {tab === 'intro' && (
        <div className="space-y-24 pt-4">
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-7">
              <h3 className="font-serif-editorial text-4xl font-normal text-ink leading-[1.16]">
                {t(L('以人类作者精神，凝视下一代银幕语言', '以人類作者精神，凝視下一代銀幕語言', 'Human Authorship at the Frontier of Intelligent Cinema'))}
              </h3>
              <p className="text-sm sm:text-[15px] text-ink-secondary leading-[1.95] font-light">
                {t(
                  L(
                    '香港国际 AI 电影节（HKAIFF）创办于 2026 年，立足香港西九文化区，面向全球汇聚先锋电影导演、生成式视觉艺术家与人工智能科学家。以简体、繁体、英文三语记录每一届作品与学术对话，沉淀全球人工智能电影的永久数字馆藏。',
                    '香港國際 AI 電影節（HKAIFF）創辦於 2026 年，立足香港西九文化區，面向全球匯聚先鋒電影導演、生成式視覺藝術家與人工智能科學家。以簡體、繁體、英文三語記錄每一屆作品與學術對話，沉澱全球人工智能電影的永久數字館藏。',
                    'Founded in 2026 at Hong Kong’s West Kowloon Cultural District, HKAIFF brings together visionary directors, generative visual artists, and AI scientists to build a permanent international archive of intelligent cinema.'
                  )
                )}
              </p>
              <div className="pt-4 border-t border-hairline flex flex-wrap gap-10 text-xs text-ink-muted">
                <div>
                  <span className="font-numeral text-sm text-ink block mb-1">2026</span>
                  {t(L('创展于香港', '創展於香港', 'Founded in Hong Kong'))}
                </div>
                <div>
                  <span className="font-numeral text-sm text-ink block mb-1">简 · 繁 · EN</span>
                  {t(L('国际三语体系', '國際三語體系', 'Trilingual Edition'))}
                </div>
                <div>
                  <span className="font-numeral text-sm text-ink block mb-1">West Kowloon</span>
                  {t(L('永久主会场', '永久主會場', 'Permanent Home'))}
                </div>
              </div>
            </Reveal>

            <Reveal variant="curtain" delayMs={100} className="lg:col-span-6 aspect-[16/10] bg-[#0A0A0C] overflow-hidden">
              <img src={asset('/images/gala-venue.jpg')} alt="HKAIFF Hong Kong" className="w-full h-full object-cover" />
            </Reveal>
          </div>

          {/* Flat Architectural Governance Directory */}
          <div className="pt-16 border-t border-hairline space-y-10">
            <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-ink">
              {t(L('组织架构与组委会', '組織架構與組委會', 'Organization & Committees'))}
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
              {ORG_STRUCTURE.map((group, idx) => (
                <div key={idx} className="space-y-4">
                  <div className="text-xs font-medium text-champagne pb-3 border-b border-hairline">
                    {t(group.tier)}
                  </div>
                  <ul className="space-y-3 text-xs text-ink-secondary leading-relaxed">
                    {group.items.map((org, i) => (
                      <li key={i}>{t(org)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Dual-Year Editions Archive (Crisp Lining Numerals!) */}
      {tab === 'editions' && (
        <div className="space-y-12 pt-2">
          <div className="flex items-center gap-8 border-b border-hairline">
            {(editions.length > 0 ? editions : [{ year: 2026 }, { year: 2027 }]).map((ed) => (
              <button
                key={ed.year}
                type="button"
                data-active={activeYear === ed.year}
                onClick={() => setActiveYear(ed.year)}
                className="tab-editorial font-numeral"
              >
                {ed.year} {t(L('届次', '屆次', 'Edition'))}
              </button>
            ))}
          </div>

          {selectedEdition && (
            <div className="p-10 surface-card grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8 space-y-5">
                <div className="text-xs font-numeral tracking-wider text-champagne">
                  {selectedEdition.editionLabel} · {selectedEdition.dates}
                </div>
                <h3 className="font-serif-editorial text-4xl font-normal text-ink">
                  {lang === 'en' ? selectedEdition.themeEn : lang === 'zh-HK' ? selectedEdition.themeHk : selectedEdition.themeZh}
                </h3>
                <p className="text-sm text-ink-secondary leading-[1.9]">
                  {selectedEdition.year === 2026
                    ? t(L('2026 首届影展于香港西九文化区落幕，完整典藏开幕盛典、高峰论坛、全球黑客松与首届金帧奖颁奖图文及影像档案。', '2026 首屆影展於香港西九文化區落幕，完整典藏開幕盛典、高峰論壇、全球黑客松與首屆金幀獎頒獎圖文及影像檔案。', 'The inaugural 2026 edition concluded at West Kowloon Cultural District, archiving its Opening Gala, Summit, Hackathon, and GoldGen Awards.'))
                    : t(L('2027 第二届全年排期：1–3 月全球征片与巡回黑客松预选，4 月公布官方入围片单，5 月 20–27 日于香港举行八日影展盛典。', '2027 第二屆全年排期：1–3 月全球徵片與巡迴黑客松預選，4 月公佈官方入圍片單，5 月 20–27 日於香港舉行八日影展盛典。', '2027 Calendar: Jan–Mar Global Entries & Hackathon Tour, April Official Selection Reveal, May 20–27 Festival Week in Hong Kong.'))}
                </p>
                <div className="text-xs text-ink-muted inline-flex items-center gap-1.5 pt-2">
                  <MapPin className="w-3.5 h-3.5 text-champagne" /> {selectedEdition.venue}
                </div>
              </div>
              <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-7 border-t lg:border-t-0 lg:border-l border-hairline pt-8 lg:pt-0 lg:pl-10">
                <div>
                  <div className="font-numeral text-3xl font-light text-ink">{selectedEdition.submissionsCount.toLocaleString()}</div>
                  <div className="text-xs text-ink-muted mt-1">{t(L('参赛作品', '參賽作品', 'Submissions'))}</div>
                </div>
                <div>
                  <div className="font-numeral text-3xl font-light text-ink">{selectedEdition.countriesCount}</div>
                  <div className="text-xs text-ink-muted mt-1">{t(L('国家与地区', '國家與地區', 'Countries'))}</div>
                </div>
                <div>
                  <div className="font-numeral text-3xl font-medium text-champagne">{selectedEdition.selectedFilms}</div>
                  <div className="text-xs text-ink-muted mt-1">{t(L('官方入围', '官方入圍', 'Official Selection'))}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: International Jury Portrait Gallery (3:4 Editorial Portraits!) */}
      {tab === 'jury' && (
        <div className="space-y-12 pt-2">
          <div className="flex flex-wrap gap-8 border-b border-hairline">
            {[
              { k: 'all', l: L('全部评委', '全部評委', 'All Jurors') },
              { k: 'final', l: L('终审评委', '終審評委', 'Final Jury') },
              { k: 'preliminary', l: L('初审评委', '初審評委', 'Preliminary') },
              { k: 'hackathon', l: L('黑客松评委', '黑客松評委', 'Hackathon') },
            ].map((f) => (
              <button
                key={f.k}
                type="button"
                data-active={juryFilter === f.k}
                onClick={() => setJuryFilter(f.k as typeof juryFilter)}
                className="tab-editorial"
              >
                {t(f.l)}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {filteredJury.map((m, i) => (
              <Reveal key={i} delayMs={(i % 3) * 80}>
                <article className="group space-y-5">
                  <div className="aspect-[3/4] bg-[#0B0B0D] overflow-hidden">
                    <img
                      src={m.portrait}
                      alt={t(m.name)}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs text-champagne">{t(m.role)}</div>
                    <h4 className="font-serif-editorial text-3xl font-normal text-ink group-hover:text-champagne transition-colors">
                      {t(m.name)}
                    </h4>
                    <p className="text-xs text-ink-muted leading-relaxed">{t(m.affiliation)}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: 3D Whitepaper Monograph & Hong Kong Secretariat Location (No Duplicate Footer Emails!) */}
      {tab === 'whitepaper' && (
        <div className="space-y-24 pt-4">
          <InteractiveWhitepaperBook />

          <div className="pt-14 border-t border-hairline grid md:grid-cols-2 gap-10">
            <div className="space-y-3">
              <div className="text-xs text-champagne flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                {t(L('香港组委会常设秘书处', '香港組委會常設秘書處', 'Hong Kong Permanent Secretariat'))}
              </div>
              <div className="font-serif-editorial text-2xl text-ink">
                {t(L('香港九龙西九文化区博物馆道 38 号', '香港九龍西九文化區博物館道 38 號', '38 Museum Drive, West Kowloon Cultural District, Hong Kong'))}
              </div>
              <p className="text-xs text-ink-muted">
                {t(L('港铁九龙站 E4 / E5 出口或柯士甸站 E 出口步行约 10 分钟', '港鐵九龍站 E4 / E5 出口或柯士甸站 E 出口步行約 10 分鐘', '10 min walk from MTR Kowloon Exit E4/E5 or Austin Exit E'))}
              </p>
            </div>
            <div className="space-y-3">
              <div className="text-xs text-champagne flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                {t(L('接待与咨询时间', '接待與諮詢時間', 'Office & Consultation Hours'))}
              </div>
              <div className="font-numeral text-xl font-light text-ink">
                Mon – Fri · 09:30 – 18:30 HKT
              </div>
              <p className="text-xs text-ink-muted">
                {t(L('节展期间（5 月 20–27 日）现场媒体及嘉宾服务台每日 09:00 – 22:00 开放', '節展期間（5 月 20–27 日）現場媒體及嘉賓服務台每日 09:00 – 22:00 開放', 'Festival Week (May 20–27): Concierge & Press Desk open daily 09:00 – 22:00'))}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
