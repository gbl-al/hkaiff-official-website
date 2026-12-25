import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowUpRight, Download, MoveHorizontal } from 'lucide-react';
import { useLang, L, LocalizedText } from '../i18n/LanguageContext';
import { asset } from '../utils/assets';

/* 1. Scroll-Triggered Museum Reveal (Fade-Up or Cinema Curtain) */
export const Reveal: React.FC<{
  children: React.ReactNode;
  variant?: 'fade' | 'curtain';
  delayMs?: number;
  className?: string;
}> = ({ children, variant = 'fade', delayMs = 0, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`${variant === 'curtain' ? 'curtain-base' : 'reveal-base'} ${className}`}
    >
      {children}
    </div>
  );
};

/* 2. Immersive Architectural Slide-Over Drawer (Replaces Inline Form Walls!) */
export const SlideDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  eyebrow?: LocalizedText;
  title: LocalizedText;
  children: React.ReactNode;
}> = ({ open, onClose, eyebrow, title, children }) => {
  const { t } = useLang();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div
        className="w-full max-w-2xl h-full surface-page border-l border-hairline overflow-y-auto animate-drawer-in flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 surface-header px-7 sm:px-10 py-6 flex items-start justify-between gap-4">
          <div>
            {eyebrow && (
              <div className="text-[10px] font-mono-cinema uppercase tracking-[0.26em] text-champagne">
                {t(eyebrow)}
              </div>
            )}
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-ink mt-1">
              {t(title)}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-ink-muted hover:text-ink transition-colors cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="px-7 sm:px-10 py-8 flex-1">{children}</div>
      </div>
    </div>
  );
};

/* 3. Interactive 3D-Tilt Hardcover Monograph for 《2027 AI 电影白皮书》 */
export const InteractiveWhitepaperBook: React.FC = () => {
  const { t } = useLang();
  const [tilt, setTilt] = useState({ rx: 0, ry: -8, gx: 50, gy: 30 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 14,
      ry: (x - 0.5) * 20 - 4,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: -8, gx: 50, gy: 30 });

  return (
    <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
      {/* Sculptural 3D Hardcover Object */}
      <div className="lg:col-span-5 flex justify-center py-6">
        <div
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
          style={{ perspective: '1200px' }}
          className="cursor-pointer select-none"
        >
          <div
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="relative w-[260px] sm:w-[300px] aspect-[3/4.1] bg-[#0D0D10] text-[#F5F3EE] shadow-[22px_28px_56px_-18px_rgba(0,0,0,0.42)] flex flex-col justify-between p-8 overflow-hidden"
          >
            {/* Book Spine Groove */}
            <div className="absolute left-0 top-0 bottom-0 w-5 bg-gradient-to-r from-black/60 via-white/10 to-transparent" />
            <div className="absolute left-5 top-0 bottom-0 w-px bg-white/10" />
            {/* Interactive Silk Light Sheen */}
            <div
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(199,176,135,0.22), transparent 62%)`,
              }}
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            />

            <div className="relative z-10 pl-3 flex items-center justify-between text-[9px] font-mono-cinema tracking-[0.26em] text-[#C7B087]">
              <span>HKAIFF MONOGRAPH</span>
              <span>NO. 02</span>
            </div>

            <div className="relative z-10 pl-3 space-y-4">
              <div className="w-10 h-px bg-[#C7B087]/70" />
              <div className="font-serif-editorial text-3xl sm:text-[34px] leading-[1.12] tracking-wide font-normal">
                AI Cinema
                <br />
                Whitepaper
              </div>
              <div className="font-serif-editorial text-sm tracking-[0.22em] text-[#C7B087]">
                全球 AI 电影白皮书
              </div>
            </div>

            <div className="relative z-10 pl-3 pt-4 border-t border-white/10 flex items-center justify-between text-[9px] font-mono-cinema tracking-[0.2em] text-white/50">
              <span>HONG KONG · 2027</span>
              <span>TIER A / B / C</span>
            </div>
          </div>
        </div>
      </div>

      {/* Distilled Editorial Monograph Details */}
      <div className="lg:col-span-7 space-y-8">
        <div className="space-y-3">
          <div className="text-[11px] font-mono-cinema uppercase tracking-[0.26em] text-champagne">
            ANNUAL PUBLICATION · 2027
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl font-medium text-ink leading-[1.12]">
            {t(L('《全球 AI 电影白皮书》', '《全球 AI 電影白皮書》', 'The Global AI Cinema Whitepaper'))}
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed max-w-xl">
            {t(
              L('关于生成式影像作者权、分级伦理与算力美学的第一份国际年鉴。', '關於生成式影像作者權、分級倫理與算力美學的第一份國際年鑑。', 'The inaugural international monograph on generative authorship, provenance ethics, and neural cinematography.')
            )}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 py-7 border-y border-hairline">
          <div>
            <div className="font-numeral text-3xl sm:text-4xl font-light text-ink">64</div>
            <div className="text-[11px] text-ink-muted mt-1.5 tracking-wide">{t(L('参与国家与地区', '參與國家與地區', 'Nations Indexed'))}</div>
          </div>
          <div>
            <div className="font-numeral text-3xl sm:text-4xl font-light text-ink">3,600+</div>
            <div className="text-[11px] text-ink-muted mt-1.5 tracking-wide">{t(L('样本影像分析', '樣本影像分析', 'Works Analyzed'))}</div>
          </div>
          <div>
            <div className="font-numeral text-3xl sm:text-4xl font-light text-champagne">A · B · C</div>
            <div className="text-[11px] text-ink-muted mt-1.5 tracking-wide">{t(L('创作占比分级', '創作佔比分級', 'AI Ratio Tiers'))}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={asset('/downloads/HKAIFF-AI-Film-Whitepaper-2027.md')}
            download
            className="inline-flex items-center gap-2.5 px-7 py-3.5 btn-luxury-primary text-xs tracking-[0.14em] uppercase"
          >
            <Download className="w-3.5 h-3.5" />
            {t(L('获取白皮书全文', '獲取白皮書全文', 'Download Monograph'))}
          </a>
          <Link to="/about?tab=whitepaper" className="editorial-link text-xs tracking-wider text-ink-secondary hover:text-ink">
            {t(L('阅读专家圆桌实录', '閱讀專家圓桌實錄', 'Read Roundtables'))}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

/* 4. Interactive 3-Hour Global AI Hackathon Darkroom Timecode Scrubber */
const HACKATHON_PHASES = [
  {
    tc: '00:00',
    label: L('命题启封', '命題啟封', 'Prompt Reveal'),
    title: L('四城同步揭晓隐藏母题', '四城同步揭曉隱藏母題', 'Simultaneous Secret Theme Unveil'),
    desc: L('香港、东京、伦敦、旧金山四座城市在同一秒拆封命题信封，180 分钟倒计时启动。', '香港、東京、倫敦、舊金山四座城市在同一秒拆封命題信封，180 分鐘倒計時啟動。', 'Hong Kong, Tokyo, London, and San Francisco unseal the theme simultaneously as the 180-minute clock begins.'),
    squad: 'Kowloon Latent Crew · Hong Kong',
  },
  {
    tc: '00:35',
    label: L('动态分镜', '動態分鏡', 'Pre-Viz Lock'),
    title: L('镜头语法锁定与视觉定调', '鏡頭語法鎖定與視覺定調', 'Lens Grammar & Visual Look-Dev'),
    desc: L('导演与算法美术师以物理焦段约束锁定分镜节奏，建立统一角色与光影种子。', '導演與算法美術師以物理焦段約束鎖定分鏡節奏，建立統一角色與光影種子。', 'Directors and visual engineers lock focal lengths, character identity seeds, and noir lighting palettes.'),
    squad: 'Shibuya Diffusion Lab · Tokyo',
  },
  {
    tc: '01:45',
    label: L('神经渲染', '神經渲染', 'Neural Pass'),
    title: L('全片镜头生成与时序一致性合成', '全片鏡頭生成與時序一致性合成', 'Full Sequence Generation & Temporal Coherence'),
    desc: L('云端 GPU 集群并行渲染 4K 镜头，实时控制运镜轨迹与胶片颗粒质感。', '雲端 GPU 集群並行渲染 4K 鏡頭，實時控制運鏡軌跡與膠片顆粒質感。', 'Cloud GPU clusters render coherent 4K sequences with controlled camera choreography and 35mm grain.'),
    squad: 'Thames & Frames · London',
  },
  {
    tc: '02:30',
    label: L('声音雕塑', '聲音雕塑', 'Sound Mix'),
    title: L('AI 空间配乐与人声对白终混', 'AI 空間配樂與人聲對白終混', 'Spatial AI Score & Final Soundscape'),
    desc: L('依据情绪曲线生成多轨管弦配乐，与环境拟音同步合成剧场声场。', '依據情緒曲線生成多軌管弦配樂，與環境擬音同步合成劇場聲場。', 'Emotion-curve orchestral stems blend with bespoke foley for theatrical projection.'),
    squad: 'Bay Area Visionaries · San Francisco',
  },
  {
    tc: '02:58',
    label: L('银幕首映', '銀幕首映', 'Premiere'),
    title: L('母版压片直推西九剧场大银幕', '母版壓片直推西九劇場大銀幕', 'Master Delivery to West Kowloon Big Screen'),
    desc: L('倒计时归零前完成成片交付，当晚即刻面向国际评委与全场观众公映。', '倒計時歸零前完成成片交付，當晚即刻面向國際評委與全場觀眾公映。', 'Final masters lock before zero and premiere immediately before the international jury.'),
    squad: 'West Kowloon Freespace · Grand Finale',
  },
];

export const HackathonTimecodeBand: React.FC<{ onRegister?: () => void }> = ({ onRegister }) => {
  const { t } = useLang();
  const [phaseIdx, setPhaseIdx] = useState(0);
  const current = HACKATHON_PHASES[phaseIdx];

  return (
    <section className="bg-[#0A0A0C] text-[#F5F3EE] py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="text-[11px] font-mono-cinema tracking-[0.28em] uppercase text-[#C7B087]">
              GLOBAL TOUR · 180-MINUTE LIVE CINEMA
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal leading-[1.1] text-white">
              {t(L('三小时，一部电影的诞生', '三小時，一部電影的誕生', 'Three Hours. One Film Born Live.'))}
            </h2>
          </div>
          <div className="flex items-center gap-6">
            {onRegister && (
              <button
                type="button"
                onClick={onRegister}
                className="px-6 py-3 bg-white text-[#0A0A0C] text-xs tracking-[0.14em] uppercase hover:bg-[#EAE8E3] transition-colors cursor-pointer"
              >
                {t(L('战队报名', '戰隊報名', 'Enter a Squad'))}
              </button>
            )}
            <Link to="/ai-lab?tab=hackathon" className="editorial-link text-xs tracking-wider text-[#C7B087]">
              {t(L('进入数字展厅', '進入數字展廳', 'Digital Hall'))}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Interactive Film Timecode Scrubber */}
        <div className="space-y-14">
          <div className="relative">
            <div className="h-px bg-white/15 w-full" />
            <div
              className="h-[2px] bg-[#C7B087] absolute top-0 left-0 transition-all duration-500 ease-out"
              style={{ width: `${(phaseIdx / (HACKATHON_PHASES.length - 1)) * 100}%` }}
            />
            <div
              className="w-2.5 h-2.5 rounded-full bg-[#C7B087] absolute -top-[4px] -translate-x-1/2 transition-all duration-500 ease-out shadow-[0_0_12px_rgba(199,176,135,0.75)]"
              style={{ left: `${(phaseIdx / (HACKATHON_PHASES.length - 1)) * 100}%` }}
            />
            <div className="grid grid-cols-5 pt-7 gap-2">
              {HACKATHON_PHASES.map((p, idx) => {
                const active = idx === phaseIdx;
                return (
                  <button
                    key={p.tc}
                    type="button"
                    onClick={() => setPhaseIdx(idx)}
                    className="text-left group cursor-pointer space-y-2 pr-2"
                  >
                    <div
                      className={`font-numeral text-sm sm:text-base tracking-wider transition-colors ${
                        active ? 'text-[#C7B087] font-medium' : 'text-white/40 group-hover:text-white/80'
                      }`}
                    >
                      {p.tc}
                    </div>
                    <div
                      className={`text-[11px] sm:text-xs transition-colors ${
                        active ? 'text-white font-medium' : 'text-white/40 group-hover:text-white/80'
                      }`}
                    >
                      {t(p.label)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Stage Display with Smooth Stage Swap Transition */}
          <div key={current.tc} className="grid lg:grid-cols-12 gap-10 items-center pt-10 border-t border-white/10 animate-stage-swap">
            <div className="lg:col-span-5">
              <div className="font-numeral text-6xl sm:text-7xl font-extralight tracking-tight text-[#C7B087]">
                {current.tc}:00
              </div>
              <div className="text-xs font-numeral tracking-[0.18em] uppercase text-white/45 mt-3">
                {current.squad}
              </div>
            </div>
            <div className="lg:col-span-7 space-y-3 border-l border-white/10 pl-6 sm:pl-10">
              <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-white">
                {t(current.title)}
              </h3>
              <p className="text-sm text-white/65 leading-relaxed max-w-xl">
                {t(current.desc)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* 5. Interactive Before/After Cinema Comparison Curtain (Pre-Viz Plate <-> Neural Render) */
export const BeforeAfterCinemaSlider: React.FC = () => {
  const { t } = useLang();
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(96, Math.max(4, raw)));
  };

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => updatePosition(e.clientX);
    const onUp = () => setDragging(false);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [dragging]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="text-[11px] font-numeral uppercase tracking-[0.24em] text-champagne">
            HUMAN-AI WORKFLOW · LIVE COMPARISON
          </div>
          <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-ink">
            {t(L('从 35mm 构图线稿到神经光影成片', '從 35mm 構圖線稿到神經光影成片', 'From 35mm Pre-Viz Plate to Neural Final Render'))}
          </h3>
        </div>

        <div className="flex items-center gap-3 text-xs font-numeral">
          {[20, 50, 80].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setPercent(preset)}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${
                Math.abs(percent - preset) < 6 ? 'btn-luxury-primary' : 'btn-luxury-outline'
              }`}
            >
              {preset}%
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Curtain Viewport */}
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          setDragging(true);
          updatePosition(e.clientX);
        }}
        role="slider"
        tabIndex={0}
        aria-label="Before and After AI Cinema Comparison"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(percent)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPercent((p) => Math.max(4, p - 5));
          if (e.key === 'ArrowRight') setPercent((p) => Math.min(96, p + 5));
        }}
        className="relative aspect-[16/9] bg-[#0A0A0C] overflow-hidden select-none touch-none cursor-ew-resize group"
      >
        {/* Right / Full Layer: Final AI Neural Render */}
        <img
          src={asset('/images/still-projectionist.jpg')}
          alt="Final Neural Render"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Left Clipped Layer: 35mm Pre-Viz & Depth Wireframe Plate */}
        <div
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
          className="absolute inset-0"
        >
          <img
            src={asset('/images/still-projectionist-plate.svg')}
            alt="35mm Anamorphic Pre-Viz Plate"
            draggable={false}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Labels */}
        <div className="absolute top-5 left-5 px-3 py-1.5 bg-black/70 backdrop-blur-sm text-[10px] font-numeral tracking-[0.18em] uppercase text-[#DEC9A4] pointer-events-none">
          {t(L('实拍构图 / 深度分镜底片', '實拍構圖 / 深度分鏡底片', '35MM PRE-VIZ / DEPTH PLATE'))}
        </div>
        <div className="absolute top-5 right-5 px-3 py-1.5 bg-black/70 backdrop-blur-sm text-[10px] font-numeral tracking-[0.18em] uppercase text-white pointer-events-none">
          {t(L('AI 神经光影终版成片', 'AI 神經光影終版成片', 'NEURAL FINAL RENDER'))}
        </div>

        {/* Vertical Champagne Divider Line & Tactile Handle */}
        <div
          style={{ left: `${percent}%` }}
          className="absolute top-0 bottom-0 w-px bg-[#DEC9A4] pointer-events-none"
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#0A0A0C]/90 border border-[#DEC9A4] text-[#DEC9A4] flex items-center justify-center shadow-xl">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
        <span>
          {t(L('左右拖动香槟金分割线，实时对比《九龙最后的放映师》人机协同渲染管线', '左右拖動香檳金分割線，實時對比《九龍最後的放映師》人機協同渲染管線', 'Drag the champagne divider to inspect the human-AI pipeline of “The Last Projectionist of Kowloon”'))}
        </span>
        <span className="font-numeral text-champagne">
          {Math.round(percent)}% PLATE · {Math.round(100 - percent)}% NEURAL
        </span>
      </div>
    </div>
  );
};
