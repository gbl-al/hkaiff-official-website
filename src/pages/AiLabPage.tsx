import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLang, L } from '../i18n/LanguageContext';
import { AI_TECH_CASES, HACKATHON_SQUADS, ACADEMIA_PROJECTS } from '../data/festivalData';
import { SectionHeading, RegistrationForm } from '../components/SharedUI';
import { SlideDrawer, HackathonTimecodeBand, BeforeAfterCinemaSlider } from '../components/MotionUI';

type AiTab = 'tech' | 'hackathon' | 'academia' | 'community';

interface CommunityPost {
  id: string;
  name: string;
  organization: string;
  details: string;
  createdAt: string;
}

export const AiLabPage: React.FC = () => {
  const { t } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as AiTab) || 'tech';
  const [tab, setTab] = useState<AiTab>(['tech', 'hackathon', 'academia', 'community'].includes(initialTab) ? initialTab : 'tech');
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [drawerType, setDrawerType] = useState<'hackathon' | 'partner' | 'community' | null>(null);

  useEffect(() => {
    const next = searchParams.get('tab') as AiTab | null;
    if (next && ['tech', 'hackathon', 'academia', 'community'].includes(next)) {
      setTab(next);
    } else if (!next) {
      setTab('tech');
    }
  }, [searchParams]);

  useEffect(() => {
    fetch('/api/registrations?type=community')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d)) setPosts(d);
      })
      .catch(() => {});
  }, [tab, drawerType]);

  const switchTab = (next: AiTab) => {
    setTab(next);
    setSearchParams({ tab: next });
  };

  return (
    <div className="pb-32 space-y-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 space-y-14">
        <SectionHeading
          title={L('AI 创作实验室与数字展厅', 'AI 創作實驗室與數字展廳', 'AI Lab & Digital Hall')}
          action={
            <a href="https://lingya.qq.com" target="_blank" rel="noreferrer" className="editorial-link text-xs tracking-wider text-champagne">
              {t(L('腾讯灵芽线上展映', '騰訊靈芽線上展映', 'Stream on Lingya'))}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          }
        />

        <div className="flex flex-wrap gap-8 border-b border-hairline">
          {[
            { k: 'tech', l: L('AI 创作技术库', 'AI 創作技術庫', 'AI Tech Library') },
            { k: 'hackathon', l: L('3 小时黑客松展厅', '3 小時黑客松展廳', '3-Hour Hackathon') },
            { k: 'academia', l: L('港科大产教融合', '港科大產教融合', 'HKUST Academia') },
            { k: 'community', l: L('全球创作者社区', '全球創作者社區', 'Creator Community') },
          ].map((item) => (
            <button key={item.k} type="button" data-active={tab === item.k} onClick={() => switchTab(item.k as AiTab)} className="tab-editorial">
              {t(item.l)}
            </button>
          ))}
        </div>
      </div>

      {tab === 'tech' && (
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-8 space-y-20">
          <BeforeAfterCinemaSlider />

          <div className="pt-14 border-t border-hairline grid lg:grid-cols-3 gap-8">
            {AI_TECH_CASES.map((c) => (
              <article key={c.id} className="p-8 surface-card flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="text-[10px] font-numeral uppercase tracking-[0.2em] text-champagne">{t(c.category)}</div>
                  <h3 className="font-serif-editorial text-2xl font-normal text-ink">{t(c.title)}</h3>
                  <p className="text-xs text-ink-secondary leading-relaxed">{t(c.summary)}</p>
                </div>
                <div className="pt-4 border-t border-hairline space-y-1 text-xs">
                  <div className="text-ink">{t(c.expert)}</div>
                  <div className="font-numeral text-[11px] text-ink-muted">{t(c.metrics)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {tab === 'hackathon' && (
        <div className="space-y-14">
          <HackathonTimecodeBand onRegister={() => setDrawerType('hackathon')} />
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-3 gap-8">
            {HACKATHON_SQUADS.map((sq) => (
              <div key={sq.id} className="p-7 surface-card space-y-3">
                <div className="text-[10px] font-mono-cinema text-champagne">{t(sq.rank)} · {t(sq.city)}</div>
                <h3 className="font-serif-editorial text-2xl font-normal text-ink">{sq.squadName}</h3>
                <div className="text-xs text-ink-secondary">{t(sq.filmTitle)}</div>
                <div className="text-[11px] font-mono-cinema text-ink-muted pt-3 border-t border-hairline">{sq.tools}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'academia' && (
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid md:grid-cols-3 gap-8">
            {ACADEMIA_PROJECTS.map((p, i) => (
              <div key={i} className="p-8 surface-card space-y-3">
                <div className="text-[10px] font-mono-cinema text-champagne">{t(p.status)}</div>
                <div className="text-xs text-ink-muted">{t(p.institution)}</div>
                <h3 className="font-serif-editorial text-2xl font-normal text-ink">{t(p.project)}</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">{t(p.desc)}</p>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setDrawerType('partner')} className="px-7 py-3.5 btn-luxury-primary text-xs tracking-[0.16em] uppercase cursor-pointer">
            {t(L('申报高校课题 / 青年孵化', '申報高校課題 / 青年孵化', 'Apply for Lab / Fellowship'))}
          </button>
        </div>
      )}

      {tab === 'community' && (
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex justify-end">
            <button type="button" onClick={() => setDrawerType('community')} className="px-7 py-3 btn-luxury-primary text-xs tracking-[0.16em] uppercase cursor-pointer">
              {t(L('提交创作观点 / 提案', '提交創作觀點 / 提案', 'Submit Viewpoint'))}
            </button>
          </div>
          <div className="divide-y divide-[var(--border-hairline)] border-t border-hairline">
            {posts.map((post) => (
              <div key={post.id} className="py-7 grid md:grid-cols-12 gap-4">
                <div className="md:col-span-3 space-y-1">
                  <div className="font-serif-editorial text-xl text-ink">{post.name}</div>
                  <div className="text-[11px] text-ink-muted">{post.organization}</div>
                  <div className="font-mono-cinema text-[10px] text-champagne">{post.createdAt.slice(0, 10)}</div>
                </div>
                <p className="md:col-span-9 text-sm text-ink-secondary leading-[1.8]">{post.details}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <SlideDrawer
        open={drawerType !== null}
        onClose={() => setDrawerType(null)}
        eyebrow={L('HKAIFF AI LAB', 'HKAIFF AI LAB', 'HKAIFF AI LAB')}
        title={
          drawerType === 'hackathon'
            ? L('全球黑客松战队报名', '全球黑客松戰隊報名', 'Hackathon Squad Entry')
            : drawerType === 'community'
              ? L('提交 AI 影像创作观点', '提交 AI 影像創作觀點', 'Submit Creator Viewpoint')
              : L('产教融合与青年孵化申报', '產教融合與青年孵化申報', 'Academic & Incubation Inquiry')
        }
      >
        <RegistrationForm
          type={drawerType || 'community'}
          detailsPlaceholder={L('请填写您的战队分工、研究课题或 AI 电影创作观点…', '請填寫您的戰隊分工、研究課題或 AI 電影創作觀點…', 'Share your squad roles, lab proposal, or AI cinema viewpoint...')}
        />
      </SlideDrawer>
    </div>
  );
};
