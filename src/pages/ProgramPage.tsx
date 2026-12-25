import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';
import { useLang, L } from '../i18n/LanguageContext';
import { FILMS_CATALOG, INDUSTRY_EVENTS, HACKATHON_SQUADS, FilmItem } from '../data/festivalData';
import { SectionHeading, SubmissionForm, RegistrationForm, CountdownTimer, FilmDetailModal } from '../components/SharedUI';
import { Reveal, SlideDrawer } from '../components/MotionUI';

type ProgramTab = 'goldgen' | 'smart-image' | 'summit' | 'side-events';

export const ProgramPage: React.FC = () => {
  const { t } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as ProgramTab) || 'goldgen';
  const [activeTab, setActiveTab] = useState<ProgramTab>(
    ['goldgen', 'smart-image', 'summit', 'side-events'].includes(initialTab) ? initialTab : 'goldgen'
  );
  const [selectedFilm, setSelectedFilm] = useState<FilmItem | null>(null);
  const [submitDrawerUnit, setSubmitDrawerUnit] = useState<'goldgen' | 'smart-image' | null>(null);
  const [rsvpDrawerType, setRsvpDrawerType] = useState<'hackathon' | 'visitor' | null>(null);

  useEffect(() => {
    const param = searchParams.get('tab') as ProgramTab | null;
    if (param && ['goldgen', 'smart-image', 'summit', 'side-events'].includes(param)) {
      setActiveTab(param);
    } else if (!param) {
      setActiveTab('goldgen');
    }
  }, [searchParams]);

  const switchTab = (next: ProgramTab) => {
    setActiveTab(next);
    setSearchParams({ tab: next });
  };

  const goldgenFilms = FILMS_CATALOG.filter((f) => f.unit === 'goldgen');
  const smartFilms = FILMS_CATALOG.filter((f) => f.unit === 'smart-image');

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32 space-y-14">
      <SectionHeading
        title={L('竞赛与年度活动', '競賽與年度活動', 'Competitions & Program')}
        action={
          <button
            type="button"
            onClick={() => setSubmitDrawerUnit(activeTab === 'smart-image' ? 'smart-image' : 'goldgen')}
            className="px-7 py-3 btn-luxury-primary text-xs tracking-[0.16em] uppercase cursor-pointer"
          >
            {t(L('2027 在线投片', '2027 在線投片', 'Submit Film'))}
          </button>
        }
      />

      <div className="flex flex-wrap gap-8 border-b border-hairline">
        {[
          { key: 'goldgen', label: L('主竞赛 · 金帧奖', '主競賽 · 金幀獎', 'GoldGen Award') },
          { key: 'smart-image', label: L('特别单元 · 智能影像', '特別單元 · 智能影像', 'Smart Image Unit') },
          { key: 'summit', label: L('高峰论坛与大师班', '高峰論壇與大師班', 'Industry Summit') },
          { key: 'side-events', label: L('展映与线下活动', '展映與線下活動', 'Side Events') },
        ].map((tab) => (
          <button key={tab.key} type="button" data-active={activeTab === tab.key} onClick={() => switchTab(tab.key as ProgramTab)} className="tab-editorial">
            {t(tab.label)}
          </button>
        ))}
      </div>

      {activeTab === 'goldgen' && (
        <div className="space-y-16">
          <Reveal className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-7">
              <h3 className="font-serif-editorial text-4xl font-normal text-ink leading-tight">
                {t(L('主竞赛单元 · 金帧奖', '主競賽單元 · 金幀獎', 'GoldGen Main Competition'))}
              </h3>
              <p className="text-sm text-ink-secondary leading-[1.9] max-w-xl">
                {t(
                  L('面向全球征集 AI 创作占比 ≥ 30% 的长短片与生成式动画，于香港西九文化区大银幕世界首映并同步登陆腾讯灵芽展映。', '面向全球徵集 AI 創作佔比 ≥ 30% 的長短片與生成式動畫，於香港西九文化區大銀幕世界首映並同步登陸騰訊靈芽展映。', 'Global competition for features, shorts, and generative animation with ≥30% AI contribution, premiering in Hong Kong and streaming on Tencent Lingya.')
                )}
              </p>
              <div className="pt-2">
                <CountdownTimer />
              </div>
            </div>

            <div className="lg:col-span-5 divide-y divide-[var(--border-hairline)] border-y border-hairline">
              {[
                [L('金帧奖 · 最佳影片大奖', '金幀獎 · 最佳影片大獎', 'GoldGen Grand Prix'), '500,000'],
                [L('最佳 AI 导演奖', '最佳 AI 導演獎', 'Best AI Director'), '250,000'],
                [L('最佳 AI 动画美学奖', '最佳 AI 動畫美學獎', 'Best AI Animation'), '200,000'],
                [L('评委会特别奖', '評委會特別獎', 'Jury Special Prize'), '150,000'],
                [L('最佳人机协同配乐奖', '最佳人機協同配樂獎', 'Best AI Score & Sound'), '100,000'],
              ].map(([name, prize], i) => (
                <div key={i} className="py-4 flex items-baseline justify-between gap-4">
                  <span className="text-xs text-ink-secondary">{t(name as ReturnType<typeof L>)}</span>
                  <span className="font-numeral text-base font-medium text-ink">
                    <span className="text-[11px] font-normal text-champagne mr-1">HK$</span>
                    {prize as string}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="space-y-8 pt-6 border-t border-hairline">
            <h4 className="font-serif-editorial text-3xl font-normal text-ink">
              {t(L('入围展映精选', '入圍展映精選', 'Official Selection'))}
            </h4>
            <div className="grid md:grid-cols-3 gap-8">
              {goldgenFilms.map((film) => (
                <article key={film.id} onClick={() => setSelectedFilm(film)} className="group cursor-pointer space-y-4">
                  <div className="aspect-video bg-[#0A0A0C] overflow-hidden">
                    <img src={film.still} alt={t(film.title)} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono-cinema text-champagne">{film.year} · AI {film.aiRatio}%</div>
                    <h5 className="font-serif-editorial text-2xl font-normal text-ink group-hover:text-champagne transition-colors">{t(film.title)}</h5>
                    <div className="text-xs text-ink-muted flex items-center justify-between pt-1">
                      <span>{t(film.director)}</span>
                      <span className="inline-flex items-center gap-1 text-champagne"><Play className="w-3 h-3 fill-current" /> {t(L('检视', '檢視', 'View'))}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'smart-image' && (
        <div className="space-y-14">
          <div className="grid lg:grid-cols-12 gap-10 items-end pb-10 border-b border-hairline">
            <div className="lg:col-span-8 space-y-4">
              <div className="text-[11px] font-mono-cinema tracking-[0.24em] uppercase text-champagne">
                ANNUAL SPECIAL SECTION
              </div>
              <h3 className="font-serif-editorial text-4xl font-normal text-ink">
                {t(L('智能影像单元 · Smart Image Unit', '智能影像單元 · Smart Image Unit', 'Smart Image Unit'))}
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed max-w-2xl">
                {t(L('致敬实时 LED 虚拟制片、世界模型、3D 高斯泼溅与先锋生成交互影像，不设片长边界。', '致敬實時 LED 虛擬製片、世界模型、3D 高斯潑濺與先鋒生成交互影像，不設片長邊界。', 'Honoring real-time LED virtual production, world models, 3D Gaussian cinema, and experimental interactive works.'))}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button type="button" onClick={() => setSubmitDrawerUnit('smart-image')} className="px-7 py-3.5 btn-luxury-primary text-xs tracking-[0.16em] uppercase cursor-pointer">
                {t(L('申报智能影像单元', '申報智能影像單元', 'Enter Smart Image'))}
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {smartFilms.map((film) => (
              <article key={film.id} onClick={() => setSelectedFilm(film)} className="group cursor-pointer space-y-4">
                <div className="aspect-[16/10] bg-[#0A0A0C] overflow-hidden">
                  <img src={film.still} alt={t(film.title)} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-mono-cinema text-champagne">{film.year} · AI {film.aiRatio}%</div>
                  <h4 className="font-serif-editorial text-2xl font-normal text-ink group-hover:text-champagne">{t(film.title)}</h4>
                  <p className="text-xs text-ink-muted">{t(film.screeningSchedule)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'summit' && (
        <div className="space-y-14">
          <div className="divide-y divide-[var(--border-hairline)]">
            {[
              { n: '01', t: L('全球 AI 影视高峰论坛', '全球 AI 影視高峰論壇', 'Global AI Film Summit'), d: L('国际制片人、导演与基础模型研究者的年度对话与主题演讲。', '國際製片人、導演與基礎模型研究者的年度對話與主題演講。', 'Annual dialogue uniting international producers, auteurs, and vision scientists.') },
              { n: '02', t: L('大师班系列', '大師班系列', 'Masterclasses'), d: L('国际电影大师与 AI 科学家同台对谈，剖析算法时代的作者美学。', '國際電影大師與 AI 科學家同台對談，剖析算法時代的作者美學。', 'Cinema masters alongside AI researchers dissecting modern authorship.') },
              { n: '03', t: L('产业学院 & 港科大实验室', '產業學院 & 港科大實驗室', 'Industry Academy & HKUST Lab'), d: L('高校联合研究、青年 AIGC 导演孵化计划与跨国工作坊。', '高校聯合研究、青年 AIGC 導演孵化計劃與跨國工作坊。', 'Joint university labs, youth director fellowships, and global workshops.') },
              { n: '04', t: L('IP AI 叙事实验计划', 'IP AI 敘事實驗計劃', 'IP AI Narrative Lab'), d: L('面向经典文学与东方美学 IP 开放生成式共创与创投对接。', '面向經典文學與東方美學 IP 開放生成式共創與創投對接。', 'Co-creating classic literary and cinematic IP with festival financiers.') },
              { n: '05', t: L('全球 3 小时黑客松极限赛', '全球 3 小時黑客松極限賽', 'Global 3-Hour Hackathon'), d: L('香港、东京、伦敦、旧金山四城巡回 180 分钟成片首映挑战。', '香港、東京、倫敦、舊金山四城巡迴 180 分鐘成片首映挑戰。', '180-minute live cinema sprint across Hong Kong, Tokyo, London, and San Francisco.') },
            ].map((item) => (
              <div key={item.n} className="editorial-row py-7 grid md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-1 font-mono-cinema text-xs text-champagne">{item.n}</div>
                <div className="md:col-span-4 font-serif-editorial text-2xl font-normal text-ink">{t(item.t)}</div>
                <div className="md:col-span-5 text-xs text-ink-secondary leading-relaxed">{t(item.d)}</div>
                <div className="md:col-span-2 md:text-right">
                  <button type="button" onClick={() => setRsvpDrawerType('hackathon')} className="editorial-link text-xs text-champagne cursor-pointer">
                    {t(L('预约席位', '預約席位', 'Reserve'))} <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8 pt-4">
            {HACKATHON_SQUADS.map((sq) => (
              <div key={sq.id} className="p-6 surface-card space-y-2.5">
                <div className="text-[10px] font-mono-cinema text-champagne">{t(sq.rank)} · {t(sq.city)}</div>
                <div className="font-serif-editorial text-2xl text-ink">{sq.squadName}</div>
                <div className="text-xs text-ink-secondary">{t(sq.filmTitle)}</div>
                <div className="text-[11px] font-mono-cinema text-ink-muted pt-2 border-t border-hairline">{sq.tools}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'side-events' && (
        <div className="space-y-8">
          <div className="divide-y divide-[var(--border-hairline)]">
            {INDUSTRY_EVENTS.map((ev) => (
              <div key={ev.id} className="editorial-row py-6 grid md:grid-cols-12 gap-3 items-center">
                <div className="md:col-span-2 font-mono-cinema text-xs text-champagne">{ev.date}</div>
                <div className="md:col-span-2 text-xs text-ink-muted">{t(ev.category)}</div>
                <div className="md:col-span-5 font-serif-editorial text-2xl font-normal text-ink">{t(ev.title)}</div>
                <div className="md:col-span-3 text-xs text-ink-muted md:text-right">{t(ev.venue)}</div>
              </div>
            ))}
          </div>
          <div className="pt-4">
            <button type="button" onClick={() => setRsvpDrawerType('visitor')} className="px-7 py-3.5 btn-luxury-primary text-xs tracking-[0.16em] uppercase cursor-pointer">
              {t(L('预约线下活动席位', '預約線下活動席位', 'Reserve Event Seat'))}
            </button>
          </div>
        </div>
      )}

      <FilmDetailModal film={selectedFilm} onClose={() => setSelectedFilm(null)} />

      <SlideDrawer
        open={submitDrawerUnit !== null}
        onClose={() => setSubmitDrawerUnit(null)}
        eyebrow={L('HKAIFF 2027 · SUBMISSION', 'HKAIFF 2027 · SUBMISSION', 'HKAIFF 2027 · SUBMISSION')}
        title={submitDrawerUnit === 'smart-image' ? L('智能影像单元投片', '智能影像單元投片', 'Smart Image Entry') : L('金帧奖主竞赛投片', '金幀獎主競賽投片', 'GoldGen Competition Entry')}
      >
        <SubmissionForm defaultUnit={submitDrawerUnit || 'goldgen'} />
      </SlideDrawer>

      <SlideDrawer
        open={rsvpDrawerType !== null}
        onClose={() => setRsvpDrawerType(null)}
        eyebrow={L('HKAIFF 2027 · RSVP', 'HKAIFF 2027 · RSVP', 'HKAIFF 2027 · RSVP')}
        title={L('活动席位与战队报名', '活動席位與戰隊報名', 'Event & Squad Registration')}
      >
        <RegistrationForm
          type={rsvpDrawerType || 'hackathon'}
          detailsPlaceholder={L('请填写拟参加场次、大师班或黑客松战队信息…', '請填寫擬參加場次、大師班或黑客松戰隊信息…', 'Specify event, masterclass, or hackathon squad details...')}
        />
      </SlideDrawer>
    </div>
  );
};
