import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Download, Play, X, ArrowUpRight } from 'lucide-react';
import { useLang, L } from '../i18n/LanguageContext';
import { OFFICIAL_NEWS } from '../data/festivalData';
import { SectionHeading, RegistrationForm } from '../components/SharedUI';
import { SlideDrawer } from '../components/MotionUI';
import { asset } from '../utils/assets';

type PressTab = 'news' | 'assets' | 'videos';
const VALID_TABS: PressTab[] = ['news', 'assets', 'videos'];

export const PressPage: React.FC = () => {
  const { t } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = searchParams.get('tab') as PressTab | null;
  const [tab, setTab] = useState<PressTab>(paramTab && VALID_TABS.includes(paramTab) ? paramTab : 'news');
  const [cmsNews, setCmsNews] = useState<typeof OFFICIAL_NEWS>([]);
  const [activeArticle, setActiveArticle] = useState<(typeof OFFICIAL_NEWS)[number] | null>(null);
  const [pressDrawer, setPressDrawer] = useState(false);

  useEffect(() => {
    const next = searchParams.get('tab') as PressTab | null;
    setTab(next && VALID_TABS.includes(next) ? next : 'news');
  }, [searchParams]);

  useEffect(() => {
    fetch('/api/cms')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.customNews)) setCmsNews(d.customNews);
      })
      .catch(() => {});
  }, []);

  const allNews = [...cmsNews, ...OFFICIAL_NEWS];

  useEffect(() => {
    const artId = searchParams.get('article');
    if (artId) {
      const found = allNews.find((n) => n.id === artId);
      if (found) setActiveArticle(found);
    }
  }, [searchParams, cmsNews.length]);

  useEffect(() => {
    if (!activeArticle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeArticle();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeArticle]);

  const closeArticle = () => {
    setActiveArticle(null);
    if (searchParams.get('article')) {
      setSearchParams({ tab });
    }
  };

  const switchTab = (next: PressTab) => {
    setTab(next);
    setSearchParams({ tab: next });
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32 space-y-14">
      <SectionHeading
        title={L('媒体中心', '媒體中心', 'Press Center')}
        action={
          <div className="flex items-center gap-5">
            <a href={asset('/downloads/HKAIFF-2027-Official-Media-Kit.txt')} download className="editorial-link text-xs text-ink-secondary hover:text-ink">
              <Download className="w-3.5 h-3.5 text-champagne" />
              {t(L('媒体素材包', '媒體素材包', 'Press Kit'))}
            </a>
            <button type="button" onClick={() => setPressDrawer(true)} className="px-6 py-3 btn-luxury-primary text-xs tracking-[0.14em] uppercase cursor-pointer">
              {t(L('记者证注册', '記者證註冊', 'Press Accreditation'))}
            </button>
          </div>
        }
      />

      <div className="flex flex-wrap gap-8 border-b border-hairline">
        {[
          { k: 'news', l: L('官方通稿', '官方通稿', 'Dispatches') },
          { k: 'assets', l: L('高清素材库', '高清素材庫', 'Media Kit') },
          { k: 'videos', l: L('官方影像与媒体联盟', '官方影像與媒體聯盟', 'Reels & Alliance') },
        ].map((item) => (
          <button key={item.k} type="button" data-active={tab === item.k} onClick={() => switchTab(item.k as PressTab)} className="tab-editorial">
            {t(item.l)}
          </button>
        ))}
      </div>

      {tab === 'news' && (
        <div className="divide-y divide-[var(--border-hairline)]">
          {allNews.map((item) => (
            <article key={item.id} onClick={() => setActiveArticle(item)} className="editorial-row group py-7 grid md:grid-cols-12 gap-4 items-center cursor-pointer">
              <div className="md:col-span-2 font-mono-cinema text-xs text-champagne">{item.date}</div>
              <div className="md:col-span-8 space-y-1.5">
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-ink transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-champagne">
                  {t(item.title)}
                </h3>
                <p className="text-xs text-ink-muted line-clamp-1">{t(item.summary)}</p>
              </div>
              <div className="md:col-span-2 md:text-right text-xs text-champagne inline-flex items-center gap-1 md:justify-end">
                {t(L('阅读', '閱讀', 'Read'))} <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </article>
          ))}
        </div>
      )}

      {tab === 'assets' && (
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: L('2027 主视觉海报 8K', '2027 主視覺海報 8K', '2027 Key Visual 8K'), meta: 'JPG · Press Cleared', href: asset('/images/gala-venue.jpg') },
            { title: L('官方展映高清剧照', '官方展映高清劇照', 'Official Cinema Stills'), meta: '300 DPI · Royalty-Free', href: asset('/images/still-projectionist.jpg') },
            { title: L('金帧奖海报与矢量标识', '金幀獎海報與矢量標識', 'GoldGen & Vector Mark'), meta: 'SVG · Editorial Use', href: asset('/images/poster-kowloon.svg') },
          ].map((a, i) => (
            <div key={i} className="group space-y-4">
              <div className="aspect-video bg-[#0A0A0C] overflow-hidden">
                <img src={a.href} alt={t(a.title)} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-serif-editorial text-xl text-ink">{t(a.title)}</div>
                  <div className="text-[11px] font-mono-cinema text-ink-muted">{a.meta}</div>
                </div>
                <a href={a.href} download className="editorial-link text-xs text-champagne">
                  <Download className="w-3.5 h-3.5" /> {t(L('下载', '下載', 'Download'))}
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'videos' && (
        <div className="space-y-12">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { t: L('2026 开幕盛典回顾', '2026 開幕盛典回顧', '2026 Opening Gala'), d: '04:32', img: asset('/images/gala-venue.jpg') },
              { t: L('高峰论坛演讲集锦', '高峰論壇演講集錦', 'Summit Keynotes'), d: '12:18', img: asset('/images/still-projectionist.jpg') },
              { t: L('金帧奖颁奖盛典直击', '金幀獎頒獎盛典直擊', 'GoldGen Gala Reel'), d: '08:45', img: asset('/images/gala-venue.jpg') },
            ].map((v, i) => (
              <a key={i} href="https://lingya.qq.com" target="_blank" rel="noreferrer" className="group space-y-3">
                <div className="relative aspect-video bg-[#0A0A0C] overflow-hidden">
                  <img src={v.img} alt={t(v.t)} className="w-full h-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 bg-white/90 text-[#0A0A0C] flex items-center justify-center">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </span>
                  <span className="absolute bottom-3 right-3 text-[10px] font-mono-cinema px-2 py-0.5 bg-black/75 text-white">{v.d}</span>
                </div>
                <div className="font-serif-editorial text-xl text-ink group-hover:text-champagne transition-colors">{t(v.t)}</div>
              </a>
            ))}
          </div>

          <div className="pt-8 border-t border-hairline space-y-5">
            <div className="text-[11px] font-mono-cinema tracking-[0.24em] uppercase text-champagne">GLOBAL MEDIA ALLIANCE</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-6 text-sm font-serif-editorial text-ink-secondary">
              {['凤凰网 Phoenix Net', '腾讯视频 · 腾讯灵芽', 'Asia Cinema Review', 'Screen Global AI', 'Cahiers du Numérique', 'Tokyo Film & Tech', 'Hong Kong Film Press', 'Nordic Neural Arts'].map((m) => (
                <div key={m}>{m}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      <SlideDrawer
        open={pressDrawer}
        onClose={() => setPressDrawer(false)}
        eyebrow={L('PRESS ACCREDITATION', 'PRESS ACCREDITATION', 'PRESS ACCREDITATION')}
        title={L('媒体记者证与专访预约', '媒體記者證與專訪預約', 'Press Pass & Interview Booking')}
      >
        <RegistrationForm
          type="press"
          detailsPlaceholder={L('请注明媒体机构类型、拟预约专访对象及报道计划…', '請註明媒體機構類型、擬預約專訪對象及報道計劃…', 'Media type, requested interviewees, and coverage plan...')}
        />
      </SlideDrawer>

      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4" onClick={closeArticle}>
          <div
            style={{ backgroundColor: 'var(--bg-page)' }}
            className="max-w-2xl w-full shadow-2xl border border-hairline overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/7] bg-[#0A0A0C]">
              <img src={activeArticle.image} alt={t(activeArticle.title)} className="w-full h-full object-cover opacity-90" />
              <button type="button" onClick={closeArticle} className="absolute top-4 right-4 p-2 bg-black/70 text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-8 space-y-4">
              <div className="text-[11px] font-mono-cinema text-champagne">{activeArticle.date} · PRESS RELEASE</div>
              <h3 className="font-serif-editorial text-3xl font-normal text-ink">{t(activeArticle.title)}</h3>
              <p className="text-sm text-ink-secondary leading-[1.85]">{t(activeArticle.content)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
