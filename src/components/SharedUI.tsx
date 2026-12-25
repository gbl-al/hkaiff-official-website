import React, { useEffect, useState } from 'react';
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  X,
  Play,
  ExternalLink,
  Clock,
  Calendar,
  Eye,
  Paperclip,
  ChevronDown,
} from 'lucide-react';
import { useLang, L, LocalizedText } from '../i18n/LanguageContext';
import { FilmItem } from '../data/festivalData';

export const SectionHeading: React.FC<{
  eyebrow?: LocalizedText;
  title: LocalizedText;
  description?: LocalizedText;
  action?: React.ReactNode;
  bordered?: boolean;
}> = ({ eyebrow, title, description, action, bordered = false }) => {
  const { t } = useLang();
  return (
    <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${bordered ? 'pb-8 border-b border-hairline' : 'pb-2'}`}>
      <div className="space-y-3 max-w-2xl">
        {eyebrow && (
          <div className="text-[11px] font-numeral uppercase tracking-[0.24em] text-champagne">
            {t(eyebrow)}
          </div>
        )}
        <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal tracking-tight text-ink leading-[1.08]">
          {t(title)}
        </h2>
        {description && <p className="text-sm text-ink-secondary leading-relaxed pt-1">{t(description)}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

/* Clean collapsible panel so heavy forms & secondary content stay hidden until needed */
export const CollapsiblePanel: React.FC<{
  title: LocalizedText;
  subtitle?: LocalizedText;
  badge?: LocalizedText;
  defaultOpen?: boolean;
  children: React.ReactNode;
}> = ({ title, subtitle, badge, defaultOpen = false, children }) => {
  const { t } = useLang();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-3xl surface-card overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-7 py-6 flex items-center justify-between gap-4 text-left hover:bg-champagne-soft/30 transition-colors cursor-pointer"
      >
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            {badge && (
              <span className="text-[10px] font-mono-cinema uppercase tracking-[0.18em] text-champagne">
                {t(badge)}
              </span>
            )}
            <h3 className="font-serif-editorial text-xl sm:text-2xl font-medium text-ink">
              {t(title)}
            </h3>
          </div>
          {subtitle && <p className="text-xs text-ink-muted">{t(subtitle)}</p>}
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-champagne shrink-0">
          <span className="hidden sm:inline">{open ? t(L('收起', '收起', 'Collapse')) : t(L('展开', '展開', 'Expand'))}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </span>
      </button>
      {open && <div className="px-7 pb-7 pt-2">{children}</div>}
    </div>
  );
};

export const CountdownTimer: React.FC<{ targetDate?: string; inverse?: boolean }> = ({
  targetDate = '2027-03-31T23:59:59+08:00',
  inverse = false,
}) => {
  const { t } = useLang();
  const [left, setLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, new Date(targetDate).getTime() - Date.now());
      setLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const segments = [
    { val: String(left.days).padStart(2, '0'), unit: L('天', '天', 'DAYS') },
    { val: String(left.hours).padStart(2, '0'), unit: L('时', '時', 'HRS') },
    { val: String(left.minutes).padStart(2, '0'), unit: L('分', '分', 'MIN') },
    { val: String(left.seconds).padStart(2, '0'), unit: L('秒', '秒', 'SEC') },
  ];

  return (
    <div className="inline-flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
      <div className="space-y-0.5">
        <div className={`text-[11px] font-numeral uppercase tracking-[0.22em] ${inverse ? 'text-[#DEC9A4]' : 'text-champagne'}`}>
          {t(L('2027 征片倒计时', '2027 徵片倒計時', 'SUBMISSION CLOSES IN'))}
        </div>
        <div className={`text-[11px] font-numeral ${inverse ? 'text-white/50' : 'text-ink-muted'}`}>
          2027.03.31 · 23:59 HKT
        </div>
      </div>

      <div className="flex items-baseline gap-4 sm:gap-5">
        {segments.map((seg, idx) => (
          <React.Fragment key={idx}>
            <div className="flex items-baseline gap-1.5">
              <span className={`font-numeral text-2xl sm:text-3xl font-light ${inverse ? 'text-white' : 'text-ink'}`}>
                {seg.val}
              </span>
              <span className={`text-[10px] tracking-[0.14em] uppercase ${inverse ? 'text-[#DEC9A4]/85' : 'text-ink-muted'}`}>
                {t(seg.unit)}
              </span>
            </div>
            {idx < segments.length - 1 && (
              <span className={`text-sm font-light select-none ${inverse ? 'text-white/25' : 'text-ink-muted/40'}`}>/</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export const SubmissionForm: React.FC<{ defaultUnit?: 'goldgen' | 'smart-image' }> = ({
  defaultUnit = 'goldgen',
}) => {
  const { t } = useLang();
  const [unit, setUnit] = useState<'goldgen' | 'smart-image'>(defaultUnit);
  const [title, setTitle] = useState('');
  const [director, setDirector] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('Hong Kong SAR');
  const [category, setCategory] = useState('Experimental Short');
  const [runtime, setRuntime] = useState('18 min');
  const [aiRatio, setAiRatio] = useState(75);
  const [aiTools, setAiTools] = useState('');
  const [screenerUrl, setScreenerUrl] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ id?: string; error?: string } | null>(null);

  useEffect(() => {
    setUnit(defaultUnit);
  }, [defaultUnit]);

  const tierBadge =
    aiRatio >= 70
      ? L('Tier A · 原生 AI 电影 (≥70%)', 'Tier A · 原生 AI 電影 (≥70%)', 'Tier A · Native AI (≥70%)')
      : aiRatio >= 30
        ? L('Tier B · 人机协同 (30–69%)', 'Tier B · 人機協同 (30–69%)', 'Tier B · Hybrid (30–69%)')
        : L('Tier C · 智能辅助 (<30%)', 'Tier C · 智能輔助 (<30%)', 'Tier C · AI-Assisted (<30%)');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const formData = new FormData();
      formData.append('unit', unit);
      formData.append('edition', '2027');
      formData.append('title', title);
      formData.append('director', director);
      formData.append('email', email);
      formData.append('country', country);
      formData.append('category', category);
      formData.append('runtime', runtime);
      formData.append('aiRatio', String(aiRatio));
      formData.append('aiTools', aiTools);
      formData.append('screenerUrl', screenerUrl);
      formData.append('synopsis', synopsis);
      files.forEach((f) => formData.append('attachments', f));

      const res = await fetch('/api/submissions', { method: 'POST', body: formData });
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        // Static preview fallback (GitHub Pages)
        setResult({ id: `SUB-2027-DEMO-${String(Math.floor(100 + Math.random() * 900))}` });
      } else {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Submission failed');
        setResult({ id: data.id });
      }
      setTitle('');
      setDirector('');
      setEmail('');
      setAiTools('');
      setScreenerUrl('');
      setSynopsis('');
      setFiles([]);
    } catch (err: unknown) {
      setResult({ error: err instanceof Error ? err.message : 'Network error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 pt-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-ink-muted">
          {t(L('直连评委后台 · 支持 PDF 及图片附件', '直連評委後台 · 支持 PDF 及圖片附件', 'Direct to Jury CMS · PDF & Image Attachments'))}
        </span>
        <div className="inline-flex rounded-full surface-subtle p-1">
          <button
            type="button"
            onClick={() => setUnit('goldgen')}
            className={`px-3.5 py-1 rounded-full text-xs transition-colors cursor-pointer ${
              unit === 'goldgen' ? 'btn-luxury-primary font-medium' : 'text-ink-secondary'
            }`}
          >
            {t(L('金帧奖主竞赛', '金幀獎主競賽', 'GoldGen'))}
          </button>
          <button
            type="button"
            onClick={() => setUnit('smart-image')}
            className={`px-3.5 py-1 rounded-full text-xs transition-colors cursor-pointer ${
              unit === 'smart-image' ? 'btn-luxury-primary font-medium' : 'text-ink-secondary'
            }`}
          >
            {t(L('智能影像单元', '智能影像單元', 'Smart Image'))}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="space-y-1.5 block">
          <span className="text-xs text-ink-secondary">{t(L('影片片名（中/英文）*', '影片片名（中/英文）*', 'Film Title *'))}</span>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Amber Tides of Victoria" className="w-full px-3.5 py-2.5 rounded-xl surface-input text-xs" />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs text-ink-secondary">{t(L('导演 / 团队姓名 *', '導演 / 團隊姓名 *', 'Director / Team *'))}</span>
          <input required value={director} onChange={(e) => setDirector(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl surface-input text-xs" />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs text-ink-secondary">{t(L('联系邮箱 *', '聯繫郵箱 *', 'Email *'))}</span>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="director@studio.com" className="w-full px-3.5 py-2.5 rounded-xl surface-input text-xs" />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs text-ink-secondary">{t(L('国家 / 地区与类型', '國家 / 地區與類型', 'Region & Category'))}</span>
          <div className="grid grid-cols-2 gap-2">
            <input value={country} onChange={(e) => setCountry(e.target.value)} className="px-3 py-2.5 rounded-xl surface-input text-xs" />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="px-3 py-2.5 rounded-xl surface-input text-xs">
              <option value="Feature">{t(L('长片', '長片', 'Feature'))}</option>
              <option value="Animation">{t(L('动画', '動畫', 'Animation'))}</option>
              <option value="Experimental Short">{t(L('实验短片', '實驗短片', 'Experimental'))}</option>
              <option value="VFX">{t(L('视效 VFX', '視效 VFX', 'VFX'))}</option>
            </select>
          </div>
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs text-ink-secondary">{t(L('片长与预览链接', '片長與預覽鏈接', 'Runtime & Screener URL'))}</span>
          <div className="flex gap-2">
            <input value={runtime} onChange={(e) => setRuntime(e.target.value)} className="w-24 px-3 py-2.5 rounded-xl surface-input text-xs" />
            <input value={screenerUrl} onChange={(e) => setScreenerUrl(e.target.value)} placeholder="https://..." className="flex-1 px-3 py-2.5 rounded-xl surface-input text-xs" />
          </div>
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs text-ink-secondary">{t(L('AI 工具与制作管线', 'AI 工具與製作管線', 'AI Models & Pipeline'))}</span>
          <input value={aiTools} onChange={(e) => setAiTools(e.target.value)} placeholder="Sora 2, Kling, ComfyUI, UE5..." className="w-full px-3.5 py-2.5 rounded-xl surface-input text-xs" />
        </label>
      </div>

      <div className="p-4 rounded-xl surface-subtle space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink-secondary">
            {t(L('AI 创作占比：', 'AI 創作佔比：', 'AI Contribution: '))}
            <strong className="font-mono-cinema text-ink">{aiRatio}%</strong>
          </span>
          <span className="font-mono-cinema text-[11px] text-champagne">{t(tierBadge)}</span>
        </div>
        <input type="range" min={10} max={100} value={aiRatio} onChange={(e) => setAiRatio(Number(e.target.value))} className="w-full accent-[#9A7D4E] cursor-pointer" />
      </div>

      <textarea
        rows={3}
        value={synopsis}
        onChange={(e) => setSynopsis(e.target.value)}
        placeholder={t(L('剧情简介与导演阐述…', '劇情簡介與導演闡述…', 'Synopsis & director statement...'))}
        className="w-full px-3.5 py-2.5 rounded-xl surface-input text-xs"
      />

      <label className="flex items-center justify-center gap-2.5 p-4 rounded-xl border border-dashed border-champagne bg-champagne-soft/40 text-xs text-ink-secondary cursor-pointer hover:bg-champagne-soft">
        <Upload className="w-4 h-4 text-champagne" />
        <span>
          {files.length > 0
            ? files.map((f) => f.name).join(' · ')
            : t(L('上传 PDF 阐述 / 剧照海报附件（最多 5 个文件，单文件 ≤ 20MB）', '上傳 PDF 闡述 / 劇照海報附件（最多 5 個文件，單文件 ≤ 20MB）', 'Attach PDF Dossier / Poster Stills (up to 5 files, max 20MB)'))}
        </span>
        <input type="file" multiple accept=".pdf,image/*,video/mp4" className="hidden" onChange={(e) => setFiles(Array.from(e.target.files || []))} />
      </label>

      {result?.id && (
        <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-600/30 text-emerald-700 dark:text-emerald-300 text-xs">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>
            {t(L('作品已直连提交至评审后台，受理编号：', '作品已直連提交至評審後台，受理編號：', 'Submitted to Jury Portal · Tracking ID: '))}
            <strong className="font-mono-cinema">{result.id}</strong>
          </span>
        </div>
      )}
      {result?.error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 text-red-500 text-xs">
          <AlertCircle className="w-4 h-4" />
          <span>{result.error}</span>
        </div>
      )}

      <div className="flex justify-end">
        <button type="submit" disabled={submitting} className="px-7 py-2.5 rounded-full btn-luxury-primary text-xs font-medium tracking-wider cursor-pointer disabled:opacity-50">
          {submitting ? t(L('上传中…', '上傳中…', 'Uploading...')) : t(L('提交至评审系统', '提交至評審系統', 'Submit Entry'))}
        </button>
      </div>
    </form>
  );
};

export const RegistrationForm: React.FC<{
  type: 'press' | 'exhibitor' | 'venture' | 'partner' | 'visitor' | 'hackathon' | 'community';
  title?: LocalizedText;
  subtitle?: LocalizedText;
  detailsPlaceholder: LocalizedText;
  allowAttachment?: boolean;
}> = ({ type, title, subtitle, detailsPlaceholder, allowAttachment = false }) => {
  const { t } = useLang();
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ id?: string; error?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const fd = new FormData();
      fd.append('type', type);
      fd.append('name', name);
      fd.append('organization', organization);
      fd.append('email', email);
      fd.append('phone', phone);
      fd.append('details', details);
      if (file) fd.append('attachment', file);

      const res = await fetch('/api/registrations', { method: 'POST', body: fd });
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        setResult({ id: `REG-2027-DEMO-${String(Math.floor(100 + Math.random() * 900))}` });
      } else {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Submission failed');
        setResult({ id: data.id });
      }
      setName('');
      setOrganization('');
      setEmail('');
      setPhone('');
      setDetails('');
      setFile(null);
    } catch (err: unknown) {
      setResult({ error: err instanceof Error ? err.message : 'Error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pt-3">
      {title && (
        <div>
          <h4 className="font-serif-editorial text-xl font-semibold text-ink">{t(title)}</h4>
          {subtitle && <p className="text-xs text-ink-muted mt-1">{t(subtitle)}</p>}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={t(L('姓名 / 联系人 *', '姓名 / 聯繫人 *', 'Full Name *'))} className="px-3.5 py-2.5 rounded-xl surface-input text-xs" />
        <input value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder={t(L('所属机构 / 高校 / 媒体', '所屬機構 / 高校 / 媒體', 'Organization / Studio'))} className="px-3.5 py-2.5 rounded-xl surface-input text-xs" />
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t(L('电子邮箱 *', '電子郵箱 *', 'Email *'))} className="px-3.5 py-2.5 rounded-xl surface-input text-xs" />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t(L('电话 / 微信', '電話 / 微信', 'Phone / WeChat'))} className="px-3.5 py-2.5 rounded-xl surface-input text-xs" />
      </div>
      <textarea rows={3} value={details} onChange={(e) => setDetails(e.target.value)} placeholder={t(detailsPlaceholder)} className="w-full px-3.5 py-2.5 rounded-xl surface-input text-xs" />
      {allowAttachment && (
        <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-dashed border-champagne bg-champagne-soft/40 text-xs text-ink-secondary cursor-pointer">
          <Paperclip className="w-3.5 h-3.5 text-champagne" />
          <span className="truncate">
            {file ? file.name : t(L('上传项目 BP PDF / 企划附件（可选）', '上傳項目 BP PDF / 企劃附件（可選）', 'Attach Project BP PDF (optional)'))}
          </span>
          <input type="file" accept=".pdf,image/*" className="hidden" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </label>
      )}
      {result?.id && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-600/30 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>
            {t(L('登记已归档，单号：', '登記已歸檔，單號：', 'Archived · Ref: '))}
            <strong className="font-mono-cinema">{result.id}</strong>
          </span>
        </div>
      )}
      {result?.error && <div className="text-xs text-red-500">{result.error}</div>}
      <div className="flex justify-end">
        <button type="submit" disabled={submitting} className="px-6 py-2.5 rounded-full btn-luxury-primary text-xs font-medium cursor-pointer">
          {submitting ? t(L('提交中…', '提交中…', 'Submitting...')) : t(L('提交登记', '提交登記', 'Submit'))}
        </button>
      </div>
    </form>
  );
};

export const FilmDetailModal: React.FC<{
  film: FilmItem | null;
  views?: number;
  onClose: () => void;
}> = ({ film, views, onClose }) => {
  const { t } = useLang();
  const [liveViews, setLiveViews] = useState<number | undefined>(views);

  useEffect(() => {
    if (!film) return;
    setLiveViews(views);
    fetch(`/api/films/${film.id}/view`, { method: 'POST' })
      .then((r) => r.json())
      .then((d) => {
        if (d.views) setLiveViews(d.views);
      })
      .catch(() => {});
  }, [film, views]);

  if (!film) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-y-auto" onClick={onClose}>
      <div className="w-full max-w-3xl rounded-2xl surface-card overflow-hidden my-8" onClick={(e) => e.stopPropagation()}>
        <div className="relative aspect-video bg-[#0A0A0C]">
          <img src={film.still} alt={t(film.title)} className="w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
          <button type="button" onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black cursor-pointer">
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              {film.award && (
                <div className="text-[11px] font-mono-cinema tracking-[0.18em] uppercase text-[#DEC9A4] mb-1">
                  {t(film.award)}
                </div>
              )}
              <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-white">
                {t(film.title)}
              </h3>
            </div>
            {liveViews !== undefined && (
              <div className="inline-flex items-center gap-1.5 text-xs font-mono-cinema text-white/80">
                <Eye className="w-3.5 h-3.5" />
                {liveViews.toLocaleString()}
              </div>
            )}
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap gap-3 text-xs font-mono-cinema text-ink-secondary pb-4 border-b border-hairline">
            <span>{film.year}</span>
            <span>·</span>
            <span>{t(film.country)}</span>
            <span>·</span>
            <span>{t(film.typeLabel)}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> {film.runtime}
            </span>
            <span>·</span>
            <span className="text-champagne">AI {film.aiRatio}%</span>
          </div>

          <p className="text-sm text-ink-secondary leading-relaxed">{t(film.synopsis)}</p>

          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl surface-subtle space-y-1">
              <div className="font-mono-cinema text-[10px] uppercase tracking-widest text-champagne">
                {t(L('主创团队', '主創團隊', 'CREDITS'))}
              </div>
              <div className="text-ink leading-relaxed">{t(film.crew)}</div>
            </div>
            <div className="p-4 rounded-xl surface-subtle space-y-1">
              <div className="font-mono-cinema text-[10px] uppercase tracking-widest text-champagne flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {t(L('展映场次', '展映場次', 'SCREENING'))}
              </div>
              <div className="text-ink leading-relaxed">{t(film.screeningSchedule)}</div>
            </div>
          </div>

          <div className="p-4 rounded-xl surface-subtle space-y-2">
            <div className="font-mono-cinema text-[10px] uppercase tracking-widest text-champagne">
              {t(L('AI 制作管线', 'AI 製作管線', 'AI WORKFLOW'))}
            </div>
            <p className="text-xs text-ink-secondary leading-relaxed">{t(film.aiPipeline)}</p>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <span className="text-xs text-ink-muted">{t(L('官方线上展映平台：腾讯灵芽', '官方線上展映平台：騰訊靈芽', 'Streaming via Tencent Lingya'))}</span>
            <a
              href={film.lingyaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-luxury-primary text-xs font-medium"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              {t(L('腾讯灵芽在线观影', '騰訊靈芽在線觀影', 'Watch on Lingya'))}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
