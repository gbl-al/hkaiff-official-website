import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Download, ArrowUpRight } from 'lucide-react';
import { useLang, L } from '../i18n/LanguageContext';
import { SectionHeading, RegistrationForm } from '../components/SharedUI';
import { SlideDrawer } from '../components/MotionUI';
import { asset } from '../utils/assets';

type MarketTab = 'booths' | 'vendors' | 'rights';
const VALID_TABS: MarketTab[] = ['booths', 'vendors', 'rights'];

export const MarketPage: React.FC = () => {
  const { t } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();
  const param = searchParams.get('tab') as MarketTab | null;
  const [tab, setTab] = useState<MarketTab>(param && VALID_TABS.includes(param) ? param : 'booths');
  const [drawerType, setDrawerType] = useState<'venture' | 'exhibitor' | null>(null);

  useEffect(() => {
    const next = searchParams.get('tab') as MarketTab | null;
    setTab(next && VALID_TABS.includes(next) ? next : 'booths');
  }, [searchParams]);

  const switchTab = (next: MarketTab) => {
    setTab(next);
    setSearchParams({ tab: next });
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32 space-y-14">
      <SectionHeading
        title={L('产业市场与创投', '產業市場與創投', 'Film Market & Venture')}
        action={
          <div className="flex items-center gap-4">
            <a href={asset('/downloads/HKAIFF-2027-Partner-Prospectus.txt')} download className="editorial-link text-xs text-ink-secondary hover:text-ink">
              <Download className="w-3.5 h-3.5 text-champagne" />
              {t(L('招商手册', '招商手冊', 'Prospectus'))}
            </a>
            <button type="button" onClick={() => setDrawerType('venture')} className="px-6 py-3 btn-luxury-primary text-xs tracking-[0.14em] uppercase cursor-pointer">
              {t(L('提交创投项目 BP', '提交創投項目 BP', 'Submit Pitch BP'))}
            </button>
          </div>
        }
      />

      <div className="flex flex-wrap gap-8 border-b border-hairline">
        {[
          { k: 'booths', l: L('展区与展位', '展區與展位', 'Pavilions') },
          { k: 'vendors', l: L('算力与技术伙伴', '算力與技術夥伴', 'Tech Vendors') },
          { k: 'rights', l: L('全球版权发行', '全球版權發行', 'Global Rights') },
        ].map((item) => (
          <button key={item.k} type="button" data-active={tab === item.k} onClick={() => switchTab(item.k as MarketTab)} className="tab-editorial">
            {t(item.l)}
          </button>
        ))}
      </div>

      {tab === 'booths' && (
        <div className="divide-y divide-[var(--border-hairline)]">
          {[
            { tier: L('旗舰品牌馆 · 54㎡', '旗艦品牌館 · 54㎡', 'Flagship Pavilion · 54 sqm'), price: 'HK$ 280,000', desc: L('HKCEC 主通道特装展位 · 高峰论坛主旨席位 · 12 张全通证', 'HKCEC 主通道特裝展位 · 高峰論壇主旨席位 · 12 張全通證', 'Prime HKCEC pavilion · Summit keynote · 12 All-Access Badges') },
            { tier: L('技术生态展区 · 24㎡', '技術生態展區 · 24㎡', 'Tech Ecosystem · 24 sqm'), price: 'HK$ 135,000', desc: L('GPU 演示专线电力 · 一对一买家撮合 · 6 张通行证', 'GPU 演示專線電力 · 一對一買家撮合 · 6 張通行證', 'GPU demo infrastructure · Curated buyer meetings · 6 Badges') },
            { tier: L('高校与初创联合展位', '高校與初創聯合展位', 'Startup & Lab Pod'), price: 'HK$ 45,000', desc: L('标准演示屏 · 创投路演席位 · 3 张通行证', '標準演示屏 · 創投路演席位 · 3 張通行證', 'Turnkey demo station · Stage pitch · 3 Badges') },
          ].map((b, i) => (
            <div key={i} className="editorial-row py-8 grid md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-4 font-serif-editorial text-2xl sm:text-3xl font-normal text-ink">{t(b.tier)}</div>
              <div className="md:col-span-5 text-xs text-ink-secondary">{t(b.desc)}</div>
              <div className="md:col-span-2 font-numeral text-base font-medium text-ink">{b.price}</div>
              <div className="md:col-span-1 md:text-right">
                <button type="button" onClick={() => setDrawerType('exhibitor')} className="editorial-link text-xs text-ink cursor-pointer">
                  {t(L('申请', '申請', 'Apply'))} <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'vendors' && (
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { tag: 'GENERATIVE VIDEO', name: 'CineNeural Foundation', desc: L('4K 电影级可控运镜与跨镜头角色一致性生成引擎。', '4K 電影級可控運鏡與跨鏡頭角色一致性生成引擎。', '4K controllable cinematic video foundation engine.') },
            { tag: 'GPU COMPUTE', name: 'NovaCompute Film Cloud', desc: L('亚太低延迟影视级模型微调、3DGS 与 8K 神经渲染集群。', '亞太低延遲影視級模型微調、3DGS 與 8K 神經渲染集群。', 'Low-latency APAC GPU cloud for LoRA, 3DGS & 8K rendering.') },
            { tag: 'VIRTUAL PRODUCTION', name: 'Kowloon Stage LED', desc: L('Unreal Engine 5.5 摄像机追踪与实时生成式片场方案。', 'Unreal Engine 5.5 攝像機追蹤與實時生成式片場方案。', 'UE5.5 camera-tracked real-time generative LED volumes.') },
          ].map((v, i) => (
            <div key={i} className="p-8 surface-card space-y-3">
              <div className="text-[10px] font-mono-cinema tracking-[0.2em] text-champagne">{v.tag}</div>
              <h4 className="font-serif-editorial text-2xl font-normal text-ink">{v.name}</h4>
              <p className="text-xs text-ink-secondary leading-relaxed">{t(v.desc)}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'rights' && (
        <div className="max-w-3xl space-y-6 py-4">
          <div className="text-[11px] font-mono-cinema tracking-[0.24em] uppercase text-champagne">OVERSEAS DISTRIBUTION</div>
          <h3 className="font-serif-editorial text-4xl font-normal text-ink">
            {t(L('全球版权交易与海外发行', '全球版權交易與海外發行', 'Global Rights & International Distribution'))}
          </h3>
          <p className="text-sm text-ink-secondary leading-[1.85]">
            {t(L('连接欧美及亚太 80 余家国际买片方与流媒体平台，为官方入围 AI 影片提供版权溯源认证与跨国发行撮合。', '連接歐美及亞太 80 餘家國際買片方與流媒體平台，為官方入圍 AI 影片提供版權溯源認證與跨國發行撮合。', 'Connecting 80+ global sales agents and streaming platforms with provenance-certified AI cinema titles.'))}
          </p>
          <button type="button" onClick={() => setDrawerType('exhibitor')} className="px-7 py-3.5 btn-luxury-primary text-xs tracking-[0.16em] uppercase cursor-pointer">
            {t(L('海外买家注册', '海外買家註冊', 'Buyer Registration'))}
          </button>
        </div>
      )}

      <SlideDrawer
        open={drawerType !== null}
        onClose={() => setDrawerType(null)}
        eyebrow={L('HKAIFF MARKET', 'HKAIFF MARKET', 'HKAIFF MARKET')}
        title={drawerType === 'venture' ? L('创投项目 BP 提交', '創投項目 BP 提交', 'Submit Venture Pitch BP') : L('参展展位与买家注册', '參展展位與買家註冊', 'Exhibitor & Buyer Registration')}
      >
        <RegistrationForm
          type={drawerType || 'exhibitor'}
          allowAttachment={drawerType === 'venture'}
          detailsPlaceholder={
            drawerType === 'venture'
              ? L('请简述项目名称、预算规模、融资意向及 AI 制片亮点…', '請簡述項目名稱、預算規模、融資意向及 AI 製片亮點…', 'Project title, budget, financing target, and AI production notes...')
              : L('请注明意向展位规格或版权采购方向…', '請註明意向展位規格或版權採購方向…', 'Indicate booth tier or rights acquisition focus...')
          }
        />
      </SlideDrawer>
    </div>
  );
};
