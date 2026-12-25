import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, ArrowUpRight, RotateCcw } from 'lucide-react';
import { useLang, L } from '../i18n/LanguageContext';
import { FILMS_CATALOG, DIRECTORS_ARCHIVE, FilmItem } from '../data/festivalData';
import { SectionHeading, FilmDetailModal } from '../components/SharedUI';
import { Reveal } from '../components/MotionUI';

export const ArchivePage: React.FC = () => {
  const { t } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();
  const [yearFilter, setYearFilter] = useState<string>(searchParams.get('edition') || 'all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [tagFilter, setTagFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [selectedFilm, setSelectedFilm] = useState<FilmItem | null>(null);
  const [filmViews, setFilmViews] = useState<Record<string, number>>({});

  // Sync URL ?edition= param bidirectionally
  useEffect(() => {
    const ed = searchParams.get('edition');
    if (ed === '2026' || ed === '2027') {
      setYearFilter(ed);
    } else {
      setYearFilter('all');
    }
  }, [searchParams]);

  const switchYear = (next: string) => {
    setYearFilter(next);
    if (next === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ edition: next });
    }
  };

  useEffect(() => {
    fetch('/api/cms')
      .then((r) => r.json())
      .then((d) => {
        if (d.filmViews) setFilmViews(d.filmViews);
      })
      .catch(() => {});
  }, []);

  const allTags = useMemo(() => {
    const s = new Set<string>();
    FILMS_CATALOG.forEach((f) => f.aiTags.forEach((tag) => s.add(tag)));
    return Array.from(s);
  }, []);

  const allRegions = useMemo(() => {
    const s = new Set<string>();
    FILMS_CATALOG.forEach((f) => s.add(f.countryCode));
    return Array.from(s);
  }, []);

  const hasFilters = typeFilter !== 'all' || regionFilter !== 'all' || tagFilter !== 'all' || query.trim() !== '';

  const filteredFilms = useMemo(() => {
    return FILMS_CATALOG.filter((f) => {
      if (yearFilter !== 'all' && String(f.year) !== yearFilter) return false;
      if (typeFilter !== 'all' && f.type !== typeFilter) return false;
      if (regionFilter !== 'all' && f.countryCode !== regionFilter) return false;
      if (tagFilter !== 'all' && !f.aiTags.includes(tagFilter)) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${f.title['zh-CN']} ${f.title.en} ${f.director['zh-CN']} ${f.director.en} ${f.aiTags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [yearFilter, typeFilter, regionFilter, tagFilter, query]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32 space-y-14">
      <SectionHeading
        title={L('永久影片典藏', '永久影片典藏', 'Permanent Film Archive')}
        action={
          <a href="https://lingya.qq.com" target="_blank" rel="noreferrer" className="editorial-link text-xs tracking-wider text-champagne">
            {t(L('腾讯灵芽线上展映', '騰訊靈芽線上展映', 'Stream on Lingya'))}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        }
      />

      {/* Year Tabs + Flat Inline Facet Bar (No Extra Click-to-Open Dropdown Box!) */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-8 border-b border-hairline">
          {[
            { k: 'all', l: L('全部典藏', '全部典藏', 'All Editions') },
            { k: '2026', l: L('2026 首届获奖', '2026 首屆獲獎', '2026 Laureates') },
            { k: '2027', l: L('2027 首批入围', '2027 首批入圍', '2027 Selection') },
          ].map((y) => (
            <button key={y.k} type="button" data-active={yearFilter === y.k} onClick={() => switchYear(y.k)} className="tab-editorial">
              {t(y.l)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          <div className="relative lg:col-span-4">
            <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(L('搜索片名、导演或标签…', '搜索片名、導演或標籤…', 'Search title, director, tag...'))}
              className="w-full pl-9 pr-3 py-2.5 surface-input text-xs"
            />
          </div>

          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="lg:col-span-2 px-3 py-2.5 surface-input text-xs">
            <option value="all">{t(L('全部类型', '全部類型', 'All Genres'))}</option>
            <option value="Feature">{t(L('长片', '長片', 'Feature'))}</option>
            <option value="Animation">{t(L('动画', '動畫', 'Animation'))}</option>
            <option value="Experimental Short">{t(L('实验短片', '實驗短片', 'Experimental Short'))}</option>
            <option value="VFX">{t(L('视效 VFX', '視效 VFX', 'VFX'))}</option>
          </select>

          <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)} className="lg:col-span-2 px-3 py-2.5 surface-input text-xs">
            <option value="all">{t(L('全部地区', '全部地區', 'All Regions'))}</option>
            {allRegions.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>

          <select value={tagFilter} onChange={(e) => setTagFilter(e.target.value)} className="lg:col-span-3 px-3 py-2.5 surface-input text-xs">
            <option value="all">{t(L('全部 AI 技术标签', '全部 AI 技術標籤', 'All AI Tags'))}</option>
            {allTags.map((tag) => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setTypeFilter('all');
                setRegionFilter('all');
                setTagFilter('all');
                setQuery('');
              }}
              className="lg:col-span-1 inline-flex items-center justify-center gap-1 py-2.5 text-xs text-champagne hover:opacity-80 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t(L('重置', '重置', 'Reset'))}</span>
            </button>
          )}
        </div>
      </div>

      {/* Film Exhibition Grid */}
      {filteredFilms.length === 0 ? (
        <div className="py-24 text-center text-xs text-ink-muted">
          {t(L('未找到匹配影片。', '未找到匹配影片。', 'No matching films found.'))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 pt-2">
          {filteredFilms.map((film, idx) => (
            <Reveal key={film.id} delayMs={(idx % 3) * 70}>
              <article onClick={() => setSelectedFilm(film)} className="group cursor-pointer space-y-4">
                <div className="aspect-[16/10] bg-[#0A0A0C] overflow-hidden">
                  <img
                    src={film.poster.endsWith('.svg') && idx < 4 ? film.poster : film.still}
                    alt={t(film.title)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono-cinema text-champagne">
                    <span>{film.year} · {t(film.typeLabel)}</span>
                    <span>AI {film.aiRatio}%</span>
                  </div>
                  <h3 className="font-serif-editorial text-2xl font-normal text-ink group-hover:text-champagne transition-colors">
                    {t(film.title)}
                  </h3>
                  <div className="text-xs text-ink-muted">
                    {t(film.director)} · {t(film.country)} · {film.runtime}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      {/* Flattened Directors & Creators Directory */}
      <section className="pt-20 border-t border-hairline space-y-10">
        <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-ink">
          {t(L('导演与创作者档案', '導演與創作者檔案', 'Directors & Creators'))}
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {DIRECTORS_ARCHIVE.map((dir) => (
            <div key={dir.id} className="space-y-2.5 pb-6 border-b border-hairline">
              <div className="text-[10px] font-mono-cinema tracking-wider text-champagne">{t(dir.location)}</div>
              <h4 className="font-serif-editorial text-2xl font-normal text-ink">{t(dir.name)}</h4>
              <div className="text-xs text-ink-secondary">{t(dir.role)}</div>
              <p className="text-xs text-ink-muted leading-relaxed pt-1">{t(dir.bio)}</p>
            </div>
          ))}
        </div>
      </section>

      <FilmDetailModal
        film={selectedFilm}
        views={selectedFilm ? filmViews[selectedFilm.id] : undefined}
        onClose={() => setSelectedFilm(null)}
      />
    </div>
  );
};
