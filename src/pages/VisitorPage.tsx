import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Clock, ChevronDown } from 'lucide-react';
import { useLang, L } from '../i18n/LanguageContext';
import { FAQ_ITEMS } from '../data/festivalData';
import { SectionHeading, RegistrationForm } from '../components/SharedUI';
import { SlideDrawer } from '../components/MotionUI';

type VisitorTab = 'venues' | 'creators' | 'faq';
const VALID_TABS: VisitorTab[] = ['venues', 'creators', 'faq'];

export const VisitorPage: React.FC = () => {
  const { t } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = searchParams.get('tab') as VisitorTab | null;
  const [tab, setTab] = useState<VisitorTab>(paramTab && VALID_TABS.includes(paramTab) ? paramTab : 'venues');
  const [faqCat, setFaqCat] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);
  const [rsvpOpen, setRsvpOpen] = useState(false);

  useEffect(() => {
    const next = searchParams.get('tab') as VisitorTab | null;
    setTab(next && VALID_TABS.includes(next) ? next : 'venues');
  }, [searchParams]);

  const switchTab = (next: VisitorTab) => {
    setTab(next);
    setSearchParams({ tab: next });
  };

  const filteredFaqs = faqCat === 'all' ? FAQ_ITEMS : FAQ_ITEMS.filter((f) => f.category === faqCat);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32 space-y-14">
      <SectionHeading
        title={L('访客与观展指南', '訪客與觀展指南', 'Visitor Guide')}
        action={
          <button type="button" onClick={() => setRsvpOpen(true)} className="px-6 py-3 btn-luxury-primary text-xs tracking-[0.14em] uppercase cursor-pointer">
            {t(L('红毯与观影预约', '紅毯與觀影預約', 'Reserve Pass'))}
          </button>
        }
      />

      <div className="flex flex-wrap gap-8 border-b border-hairline">
        {[
          { k: 'venues', l: L('场馆与票务', '場館與票務', 'Venues & Tickets') },
          { k: 'creators', l: L('创作者指引与周边', '創作者指引與周邊', 'Creators & Merch') },
          { k: 'faq', l: L('常见问题 FAQ', '常見問題 FAQ', 'FAQ') },
        ].map((item) => (
          <button key={item.k} type="button" data-active={tab === item.k} onClick={() => switchTab(item.k as VisitorTab)} className="tab-editorial">
            {t(item.l)}
          </button>
        ))}
      </div>

      {tab === 'venues' && (
        <div className="space-y-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { name: L('西九文化区 · 戏曲中心与自由空间', '西九文化區 · 戲曲中心與自由空間', 'West Kowloon · Xiqu & Freespace'), role: L('开幕红毯 · 金帧奖展映 · 黑客松', '開幕紅毯 · 金幀獎展映 · 黑客松', 'Opening · GoldGen · Hackathon'), addr: L('香港九龙柯士甸道西 88 号', '香港九龍柯士甸道西 88 號', '88 Austin Rd West, Kowloon'), hrs: '09:30 – 22:30' },
              { name: L('M+ 戏院与香港文化中心', 'M+ 戲院與香港文化中心', 'M+ Cinema & Cultural Centre'), role: L('大师班 · 智能影像 · 颁奖盛典', '大師班 · 智能影像 · 頒獎盛典', 'Masterclasses · Smart Image · Gala'), addr: L('香港九龙博物馆道 38 号', '香港九龍博物館道 38 號', '38 Museum Drive, West Kowloon'), hrs: '10:00 – 22:00' },
              { name: L('香港会议展览中心 HKCEC', '香港會議展覽中心 HKCEC', 'HKCEC Hall 3B / N101'), role: L('高峰论坛 · 产业市场 · 创投', '高峰論壇 · 產業市場 · 創投', 'Summit · Market · Pitch'), addr: L('香港湾仔博览道 1 号', '香港灣仔博覽道 1 號', '1 Expo Drive, Wan Chai'), hrs: '09:00 – 18:30' },
            ].map((v, i) => (
              <div key={i} className="p-7 surface-card space-y-3">
                <div className="text-[10px] font-mono-cinema tracking-[0.18em] uppercase text-champagne">{t(v.role)}</div>
                <h3 className="font-serif-editorial text-2xl font-normal text-ink">{t(v.name)}</h3>
                <div className="text-xs text-ink-secondary flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-champagne" /> {t(v.addr)}</div>
                <div className="text-xs font-mono-cinema text-ink-muted flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-champagne" /> {v.hrs}</div>
              </div>
            ))}
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-y border-hairline">
            {[
              { n: L('单场展映影迷票', '單場展映影迷票', 'Single Screening'), p: 'HK$ 110' },
              { n: L('大师班与论坛全日通票', '大師班與論壇全日通票', 'Summit Day Pass'), p: 'HK$ 680' },
              { n: L('青年学生 / 创作者通证', '青年學生 / 創作者通證', 'Student / Youth Pass'), p: 'HK$ 360' },
            ].map((tk, i) => (
              <div key={i} className="py-5 flex items-center justify-between">
                <span className="font-serif-editorial text-xl text-ink">{t(tk.n)}</span>
                <span className="font-numeral text-base font-medium text-ink">{tk.p}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'creators' && (
        <div className="space-y-12">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: '01', t: L('个人独立参赛', '個人獨立參賽', 'Individual'), d: L('早鸟免报名费，独立创作者可申请云端算力额度。', '早鳥免報名費，獨立創作者可申請雲端算力額度。', 'Early-bird waiver and starter cloud GPU credits.') },
              { n: '02', t: L('团队与工作室', '團隊與工作室', 'Studios & Teams'), d: L('支持 15 人联合署名，入围享差旅补贴与创投引荐。', '支持 15 人聯合署名，入圍享差旅補貼與創投引薦。', 'Up to 15 credited members with finalist stipends.') },
              { n: '03', t: L('高校院系集体报名', '高校院系集體報名', 'Universities'), d: L('全球高校批量免报名费通道，设专属青年推荐榜。', '全球高校批量免報名費通道，設專屬青年推薦榜。', 'Fee-waived faculty submissions and Youth Spotlight.') },
            ].map((c) => (
              <div key={c.n} className="p-7 surface-card space-y-2.5">
                <div className="text-[11px] font-mono-cinema text-champagne">{c.n}</div>
                <h4 className="font-serif-editorial text-2xl font-normal text-ink">{t(c.t)}</h4>
                <p className="text-xs text-ink-secondary leading-relaxed">{t(c.d)}</p>
              </div>
            ))}
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-y border-hairline">
            {[
              { n: L('2027 金帧奖典藏金属徽章', '2027 金幀獎典藏金屬徽章', '2027 GoldGen Collector Pin'), p: 'HK$ 260' },
              { n: L('《AI 电影白皮书》精装典藏本', '《AI 電影白皮書》精裝典藏本', 'Whitepaper Cloth Hardcover'), p: 'HK$ 320' },
              { n: L('HKAIFF 联名帆布托特包', 'HKAIFF 聯名帆布托特包', 'Architect Canvas Tote'), p: 'HK$ 180' },
            ].map((m, i) => (
              <div key={i} className="py-5 flex items-center justify-between">
                <span className="font-serif-editorial text-xl text-ink">{t(m.n)}</span>
                <span className="font-numeral text-base font-medium text-ink">{m.p}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'faq' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-6 border-b border-hairline">
            {[
              { k: 'all', l: L('全部', '全部', 'All') },
              { k: 'submission', l: L('征片', '徵片', 'Submission') },
              { k: 'exhibition', l: L('市场', '市場', 'Market') },
              { k: 'press', l: L('媒体', '媒體', 'Press') },
              { k: 'visitor', l: L('观展', '觀展', 'Visitor') },
            ].map((c) => (
              <button key={c.k} type="button" data-active={faqCat === c.k} onClick={() => setFaqCat(c.k)} className="tab-editorial">
                {t(c.l)}
              </button>
            ))}
          </div>

          <div className="divide-y divide-[var(--border-hairline)]">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : idx)} className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span className="font-serif-editorial text-xl text-ink">{t(item.q)}</span>
                    <ChevronDown className={`w-4 h-4 text-champagne shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && <div className="pb-5 text-xs text-ink-secondary leading-relaxed max-w-3xl">{t(item.a)}</div>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <SlideDrawer
        open={rsvpOpen}
        onClose={() => setRsvpOpen(false)}
        eyebrow={L('VISITOR RSVP', 'VISITOR RSVP', 'VISITOR RSVP')}
        title={L('红毯观礼 / 线下展映 / 周边预约', '紅毯觀禮 / 線下展映 / 周邊預約', 'Red Carpet, Screenings & Merch RSVP')}
      >
        <RegistrationForm
          type="visitor"
          detailsPlaceholder={L('请填写预约场次日期、红毯人数或周边预订清单…', '請填寫預約場次日期、紅毯人數或周邊預訂清單…', 'Specify screening dates, red carpet guests, or merch items...')}
        />
      </SlideDrawer>
    </div>
  );
};
