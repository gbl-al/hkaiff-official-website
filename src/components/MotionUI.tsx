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

/* 4. Re-export Full-Screen Scroll-Driven 3D Generative Art Hackathon Stage */
export { HackathonScrollStage as HackathonTimecodeBand } from './HackathonScrollStage';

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
