import React, { useEffect, useState } from 'react';
import { RefreshCw, Star, Download, CheckCircle2, Paperclip, Lock, LogOut } from 'lucide-react';
import { useLang, L } from '../i18n/LanguageContext';
import { SectionHeading } from '../components/SharedUI';

interface SubmissionRecord {
  id: string;
  unit: string;
  edition: number;
  title: string;
  director: string;
  email: string;
  country: string;
  category: string;
  runtime: string;
  aiRatio: number;
  aiTools: string;
  synopsis: string;
  attachments: { name: string; url: string; size: number }[];
  status: string;
  createdAt: string;
  scores: { juror: string; score: number; comment: string }[];
}

interface RegistrationRecord {
  id: string;
  type: string;
  name: string;
  organization: string;
  email: string;
  phone: string;
  details: string;
  attachment?: string;
  attachmentName?: string;
  status: string;
  createdAt: string;
}

interface OverviewData {
  analytics: {
    totalVisits: number;
    submissionCountries: number;
    whitepaperDownloads: number;
    mediaKitDownloads: number;
    liveSubmissions: number;
    liveRegistrations: number;
    totalFilmViews: number;
    regionBreakdown: { region: string; regionZh: string; percentage: number; visits: number }[];
  };
  archives: {
    year: number;
    editionLabel: string;
    themeZh: string;
    themeEn: string;
    dates: string;
    submissionsCount: number;
    countriesCount: number;
    selectedFilms: number;
    status: string;
  }[];
}

interface AuthSession {
  token: string;
  user: { role: 'admin' | 'jury'; name: string };
}

export const AdminPage: React.FC = () => {
  const { lang, t } = useLang();
  const [session, setSession] = useState<AuthSession | null>(() => {
    try {
      const saved = sessionStorage.getItem('hkaiff_auth');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loginRole, setLoginRole] = useState<'admin' | 'jury'>('admin');
  const [loginName, setLoginName] = useState('HKAIFF Secretariat');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [tab, setTab] = useState<'analytics' | 'submissions' | 'registrations' | 'cms' | 'archives'>('analytics');
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);
  const [regFilter, setRegFilter] = useState<string>('all');
  const [loading, setLoading] = useState(false);

  const [scoringId, setScoringId] = useState<string | null>(null);
  const [jurorName, setJurorName] = useState('Prof. Elena Vance');
  const [scoreVal, setScoreVal] = useState(92);
  const [scoreComment, setScoreComment] = useState('');

  const [newsZh, setNewsZh] = useState('');
  const [newsHk, setNewsHk] = useState('');
  const [newsEn, setNewsEn] = useState('');
  const [newsSummaryZh, setNewsSummaryZh] = useState('');
  const [newsSummaryEn, setNewsSummaryEn] = useState('');
  const [cmsFeedback, setCmsFeedback] = useState('');

  const [archYear, setArchYear] = useState(2028);
  const [archThemeZh, setArchThemeZh] = useState('');
  const [archThemeEn, setArchThemeEn] = useState('');
  const [archFeedback, setArchFeedback] = useState('');

  const authHeaders = (extra: Record<string, string> = {}) => ({
    ...extra,
    ...(session?.token ? { Authorization: `Bearer ${session.token}` } : {}),
  });

  const handleLogin = async (role: 'admin' | 'jury', password: string, name: string) => {
    setLoginError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, password, name }),
      });
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        // Static preview fallback (GitHub Pages)
        if ((role === 'admin' && password === 'HKAIFF2027') || (role === 'jury' && password === 'JURY2027')) {
          const nextSession: AuthSession = { token: 'static-preview', user: { role, name } };
          setSession(nextSession);
          sessionStorage.setItem('hkaiff_auth', JSON.stringify(nextSession));
          if (role === 'jury') setTab('submissions');
          return;
        }
        throw new Error('Invalid credentials');
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Authentication failed');
      const nextSession: AuthSession = { token: data.token, user: data.user };
      setSession(nextSession);
      sessionStorage.setItem('hkaiff_auth', JSON.stringify(nextSession));
      if (data.user.role === 'jury') {
        setJurorName(data.user.name);
        setTab('submissions');
      }
    } catch {
      setLoginError(t(L('口令不正确，请重试。', '口令不正確，請重試。', 'Invalid access passcode.')));
    }
  };

  const handleLogout = () => {
    setSession(null);
    sessionStorage.removeItem('hkaiff_auth');
  };

  const refreshAll = async () => {
    if (!session) return;
    setLoading(true);
    try {
      const [ovRes, subsRes, regsRes] = await Promise.all([
        fetch('/api/overview'),
        fetch('/api/submissions'),
        fetch('/api/registrations'),
      ]);
      const isJson = (ovRes.headers.get('content-type') || '').includes('application/json');
      if (!isJson) {
        setOverview({
          analytics: {
            totalVisits: 148620,
            submissionCountries: 64,
            whitepaperDownloads: 18420,
            mediaKitDownloads: 5390,
            liveSubmissions: 3,
            liveRegistrations: 4,
            totalFilmViews: 216410,
            regionBreakdown: [
              { region: 'Hong Kong SAR', regionZh: '中国香港', percentage: 28, visits: 41614 },
              { region: 'Chinese Mainland', regionZh: '中国内地', percentage: 31, visits: 46072 },
              { region: 'North America', regionZh: '北美地区', percentage: 16, visits: 23779 },
              { region: 'Europe', regionZh: '欧洲地区', percentage: 13, visits: 19321 },
              { region: 'East & SE Asia', regionZh: '日韩及东南亚', percentage: 9, visits: 13376 },
              { region: 'Other Regions', regionZh: '其他国家与地区', percentage: 3, visits: 4458 },
            ],
          },
          archives: [
            { year: 2026, editionLabel: '1st Edition', themeZh: '光影奇点 · 人机共创纪元', themeEn: 'Singularity of Light', dates: '2026.05.18 – 2026.05.24', submissionsCount: 1420, countriesCount: 52, selectedFilms: 48, status: 'archived' },
            { year: 2027, editionLabel: '2nd Edition', themeZh: '智影无界 · 全球新浪潮', themeEn: 'Boundless Intelligence', dates: '2027.05.20 – 2027.05.27', submissionsCount: 2180, countriesCount: 64, selectedFilms: 60, status: 'active' },
          ],
        });
        setSubmissions([
          { id: 'SUB-2027-001', unit: 'goldgen', edition: 2027, title: 'The Neon Cartographer / 霓虹制图师', director: 'Lin Chen-Yu (林晨宇)', email: 'chenyu.lin@neuralcinema.hk', country: 'Hong Kong SAR', category: 'Experimental Short', runtime: '18 min', aiRatio: 82, aiTools: 'Sora 2, ComfyUI', synopsis: '', attachments: [], status: 'finalist', createdAt: '2026-12-10T09:15:00Z', scores: [{ juror: 'Prof. Elena Vance', score: 94, comment: 'Extraordinary poetic restraint.' }] },
          { id: 'SUB-2027-002', unit: 'smart-image', edition: 2027, title: 'Echoes of Silicon Silk / 硅丝回响', director: 'Aoi Takahashi (高桥葵)', email: 'aoi@kinetiklab.jp', country: 'Japan', category: 'Animation', runtime: '14 min', aiRatio: 90, aiTools: 'Kling 3.0, Blender', synopsis: '', attachments: [], status: 'preliminary', createdAt: '2026-12-16T14:30:00Z', scores: [{ juror: 'Dr. Marcus Chen', score: 89, comment: 'Impressive temporal coherence.' }] },
        ]);
        setRegistrations([
          { id: 'REG-2027-101', type: 'press', name: 'Sophia Wong', organization: 'Variety Asia', email: 's.wong@varietyasia.example', phone: '+852 6123 4401', details: 'Accreditation for Opening Gala & Summit.', status: 'approved', createdAt: '2026-12-12T11:20:00Z' },
        ]);
        return;
      }
      const [ov, subs, regs] = await Promise.all([ovRes.json(), subsRes.json(), regsRes.json()]);
      setOverview(ov);
      setSubmissions(Array.isArray(subs) ? subs : []);
      setRegistrations(Array.isArray(regs) ? regs : []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session) {
      if (session.user.role === 'jury') setTab('submissions');
      refreshAll();
    }
  }, [session]);

  const updateSubmissionStatus = async (id: string, status: string) => {
    await fetch(`/api/submissions/${id}/review`, {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ status }),
    });
    refreshAll();
  };

  const submitJuryScore = async (id: string) => {
    await fetch(`/api/submissions/${id}/review`, {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ juror: jurorName, score: Number(scoreVal), comment: scoreComment }),
    });
    setScoringId(null);
    setScoreComment('');
    refreshAll();
  };

  const updateRegStatus = async (id: string, status: string) => {
    await fetch(`/api/registrations/${id}`, {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ status }),
    });
    refreshAll();
  };

  const publishMultilingualNews = async (e: React.FormEvent) => {
    e.preventDefault();
    setCmsFeedback('');
    const res = await fetch('/api/cms/news', {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({
        titleZh: newsZh,
        titleHk: newsHk || newsZh,
        titleEn: newsEn,
        summaryZh: newsSummaryZh || newsZh,
        summaryEn: newsSummaryEn || newsEn,
      }),
    });
    if (res.ok) {
      setCmsFeedback(t(L('已同步发布三语新闻，首页资讯与媒体中心已实时更新。', '已同步發布三語新聞，首頁資訊與媒體中心已實時更新。', 'Published trilingual press release live.')));
      setNewsZh('');
      setNewsHk('');
      setNewsEn('');
      setNewsSummaryZh('');
      setNewsSummaryEn('');
    }
  };

  const createArchiveSnapshot = async (e: React.FormEvent) => {
    e.preventDefault();
    setArchFeedback('');
    const res = await fetch('/api/cms/archive-edition', {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ year: Number(archYear), themeZh: archThemeZh, themeEn: archThemeEn }),
    });
    if (res.ok) {
      setArchFeedback(t(L('年度档案已生成并同步至「概况 · 历届档案」。', '年度檔案已生成並同步至「概況 · 歷屆檔案」。', 'Edition archive generated and synced.')));
      setArchThemeZh('');
      setArchThemeEn('');
      refreshAll();
    }
  };

  // Protected Login Gate
  if (!session) {
    return (
      <div className="max-w-lg mx-auto px-5 py-28">
        <div className="p-10 surface-card space-y-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-numeral uppercase tracking-[0.22em] text-champagne">
              <Lock className="w-3.5 h-3.5" />
              RESTRICTED ACCESS · HKAIFF
            </div>
            <h1 className="font-serif-editorial text-3xl font-normal text-ink">
              {t(L('组委会运营与国际评委入口', '組委會運營與國際評委入口', 'Secretariat & Jury Portal'))}
            </h1>
            <p className="text-xs text-ink-muted leading-relaxed">
              {t(L('所有评审打分、状态审批与三语发布操作均受服务端口令鉴权保护。', '所有評審打分、狀態審批與三語發布操作均受服務端口令鑒權保護。', 'Jury scoring, registration approvals, and CMS publishing require server-verified credentials.'))}
            </p>
          </div>

          <div className="flex gap-8 border-b border-hairline">
            <button
              type="button"
              data-active={loginRole === 'admin'}
              onClick={() => {
                setLoginRole('admin');
                setLoginName('HKAIFF Secretariat');
              }}
              className="tab-editorial"
            >
              {t(L('组委会管理员', '組委會管理員', 'Secretariat Admin'))}
            </button>
            <button
              type="button"
              data-active={loginRole === 'jury'}
              onClick={() => {
                setLoginRole('jury');
                setLoginName('Prof. Elena Vance');
              }}
              className="tab-editorial"
            >
              {t(L('国际评委端', '國際評委端', 'International Jury'))}
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin(loginRole, loginPassword, loginName);
            }}
            className="space-y-4"
          >
            <label className="space-y-1.5 block">
              <span className="text-xs text-ink-secondary">{t(L('姓名 / 身份标识', '姓名 / 身份標識', 'Display Name'))}</span>
              <input value={loginName} onChange={(e) => setLoginName(e.target.value)} className="w-full px-3.5 py-2.5 surface-input text-xs" />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs text-ink-secondary">{t(L('访问口令', '訪問口令', 'Access Passcode'))}</span>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder={loginRole === 'admin' ? 'HKAIFF2027' : 'JURY2027'}
                className="w-full px-3.5 py-2.5 surface-input text-xs font-numeral"
              />
            </label>
            {loginError && <div className="text-xs text-red-500">{loginError}</div>}
            <button type="submit" className="w-full py-3 btn-luxury-primary text-xs tracking-[0.16em] uppercase cursor-pointer">
              {t(L('验证并进入系统', '驗證並進入系統', 'Sign In'))}
            </button>
          </form>

          {/* Local Demo Quick Access */}
          <div className="pt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted">
            <span>{t(L('本地试用快速登入：', '本地試用快速登入：', 'Quick Demo Sign-In:'))}</span>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => handleLogin('admin', 'HKAIFF2027', 'HKAIFF Secretariat')}
                className="text-champagne hover:underline cursor-pointer"
              >
                {t(L('管理员试用', '管理員試用', 'Demo Admin'))}
              </button>
              <button
                type="button"
                onClick={() => handleLogin('jury', 'JURY2027', 'Prof. Elena Vance')}
                className="text-champagne hover:underline cursor-pointer"
              >
                {t(L('评委端试用', '評委端試用', 'Demo Jury'))}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isAdmin = session.user.role === 'admin';
  const filteredRegs = regFilter === 'all' ? registrations : registrations.filter((r) => r.type === regFilter);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-32 space-y-12">
      <SectionHeading
        eyebrow={L(
          isAdmin ? `已登录 · 管理员 (${session.user.name})` : `已登录 · 国际评委 (${session.user.name})`,
          isAdmin ? `已登入 · 管理員 (${session.user.name})` : `已登入 · 國際評委 (${session.user.name})`,
          isAdmin ? `SIGNED IN · ADMIN (${session.user.name})` : `SIGNED IN · JURY (${session.user.name})`
        )}
        title={isAdmin ? L('运营管理后台与评委端口', '運營管理後台與評委端口', 'Operations CMS & Jury Console') : L('国际评委线上审片与打分端口', '國際評委線上審片與打分端口', 'International Jury Scoring Portal')}
        action={
          <div className="flex items-center gap-3">
            <button type="button" onClick={refreshAll} className="inline-flex items-center gap-2 px-4 py-2 btn-luxury-outline text-xs cursor-pointer">
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              {t(L('刷新数据', '刷新數據', 'Refresh'))}
            </button>
            <button type="button" onClick={handleLogout} className="inline-flex items-center gap-1.5 px-4 py-2 btn-luxury-outline text-xs cursor-pointer">
              <LogOut className="w-3.5 h-3.5" />
              {t(L('退出', '退出', 'Sign Out'))}
            </button>
          </div>
        }
      />

      <div className="flex flex-wrap gap-8 border-b border-hairline">
        {(isAdmin
          ? [
              { k: 'analytics', l: L('数据统计', '數據統計', 'Analytics') },
              { k: 'submissions', l: L(`征片与打分 (${submissions.length})`, `徵片與打分 (${submissions.length})`, `Submissions (${submissions.length})`) },
              { k: 'registrations', l: L(`预约汇总 (${registrations.length})`, `預約匯總 (${registrations.length})`, `Registrations (${registrations.length})`) },
              { k: 'cms', l: L('三语发布与素材库', '三語發布與素材庫', 'CMS & Cloud Kit') },
              { k: 'archives', l: L('年度自动归档', '年度自動歸檔', 'Auto-Archive') },
            ]
          : [{ k: 'submissions', l: L(`待评审影片 (${submissions.length})`, `待評審影片 (${submissions.length})`, `Assigned Films (${submissions.length})`) }]
        ).map((item) => (
          <button key={item.k} type="button" data-active={tab === item.k} onClick={() => setTab(item.k as typeof tab)} className="tab-editorial">
            {t(item.l)}
          </button>
        ))}
      </div>

      {isAdmin && tab === 'analytics' && overview && (
        <div className="space-y-10">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { l: L('全球累计访问', '全球累計訪問', 'Global Visits'), v: overview.analytics.totalVisits.toLocaleString() },
              { l: L('覆盖国家/地区', '覆蓋國家/地區', 'Nations'), v: `${overview.analytics.submissionCountries}` },
              { l: L('在线实时收片', '在線實時收片', 'Live Entries'), v: `${overview.analytics.liveSubmissions}` },
              { l: L('影片累计浏览', '影片累計瀏覽', 'Film Views'), v: overview.analytics.totalFilmViews.toLocaleString() },
              { l: L('白皮书下载', '白皮書下載', 'Whitepaper DLs'), v: overview.analytics.whitepaperDownloads.toLocaleString() },
            ].map((k, i) => (
              <div key={i} className="p-6 surface-card space-y-1.5">
                <div className="text-[11px] text-ink-muted">{t(k.l)}</div>
                <div className="font-numeral text-3xl font-light text-champagne">{k.v}</div>
              </div>
            ))}
          </div>

          <div className="p-8 surface-card space-y-5">
            <h3 className="font-serif-editorial text-2xl font-normal text-ink">
              {t(L('全球访问地域分布', '全球訪問地域分佈', 'Global Visitor Geography'))}
            </h3>
            <div className="space-y-3.5">
              {overview.analytics.regionBreakdown.map((r) => (
                <div key={r.region} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-ink-secondary">{lang === 'en' ? r.region : r.regionZh}</span>
                    <span className="font-numeral text-champagne">{r.percentage}% · {r.visits.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 surface-subtle overflow-hidden">
                    <div className="h-full bg-[var(--accent)]" style={{ width: `${r.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'submissions' && (
        <div className="space-y-5">
          {submissions.map((sub) => {
            const avgScore = sub.scores.length > 0 ? (sub.scores.reduce((a, b) => a + b.score, 0) / sub.scores.length).toFixed(1) : '—';
            return (
              <div key={sub.id} className="p-7 surface-card space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-numeral text-champagne">
                      {sub.id} · {sub.unit === 'goldgen' ? 'GoldGen' : 'Smart Image'} · AI {sub.aiRatio}% · {sub.country}
                    </div>
                    <h4 className="font-serif-editorial text-2xl font-normal text-ink">{sub.title}</h4>
                    <div className="text-xs text-ink-muted">{sub.director} ({sub.email})</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="px-4 py-1.5 surface-subtle text-center">
                      <div className="text-[9px] font-numeral text-ink-muted uppercase">JURY AVG</div>
                      <div className="font-numeral text-base font-medium text-champagne">{avgScore}</div>
                    </div>
                    <select value={sub.status} onChange={(e) => updateSubmissionStatus(sub.id, e.target.value)} className="px-3 py-2 surface-input text-xs">
                      <option value="submitted">Submitted</option>
                      <option value="preliminary">Preliminary</option>
                      <option value="finalist">Finalist</option>
                      <option value="winner">Winner</option>
                    </select>
                    <button type="button" onClick={() => setScoringId(scoringId === sub.id ? null : sub.id)} className="inline-flex items-center gap-1.5 px-4 py-2 btn-luxury-primary text-xs cursor-pointer">
                      <Star className="w-3.5 h-3.5" /> {t(L('打分', '打分', 'Score'))}
                    </button>
                  </div>
                </div>

                {sub.attachments.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {sub.attachments.map((att, idx) => (
                      <a key={idx} href={att.url || '#'} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1 surface-subtle text-[11px] text-champagne">
                        <Paperclip className="w-3 h-3" /> {att.name}
                      </a>
                    ))}
                  </div>
                )}

                {sub.scores.length > 0 && (
                  <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-hairline">
                    {sub.scores.map((sc, i) => (
                      <div key={i} className="p-3.5 surface-subtle text-xs flex justify-between gap-2">
                        <div>
                          <div className="font-medium text-ink">{sc.juror}</div>
                          <div className="text-ink-muted">{sc.comment || '—'}</div>
                        </div>
                        <span className="font-numeral text-sm font-medium text-champagne">{sc.score}</span>
                      </div>
                    ))}
                  </div>
                )}

                {scoringId === sub.id && (
                  <div className="p-4 surface-subtle grid sm:grid-cols-12 gap-3 items-end">
                    <input value={jurorName} onChange={(e) => setJurorName(e.target.value)} className="sm:col-span-3 px-3 py-2 surface-input text-xs" placeholder="Juror" />
                    <input type="number" min={0} max={100} value={scoreVal} onChange={(e) => setScoreVal(Number(e.target.value))} className="sm:col-span-2 px-3 py-2 surface-input text-xs font-numeral" />
                    <input value={scoreComment} onChange={(e) => setScoreComment(e.target.value)} placeholder={t(L('评委评语…', '評委評語…', 'Jury remarks...'))} className="sm:col-span-5 px-3 py-2 surface-input text-xs" />
                    <button type="button" onClick={() => submitJuryScore(sub.id)} className="sm:col-span-2 px-4 py-2 btn-luxury-primary text-xs cursor-pointer">
                      {t(L('保存', '保存', 'Save'))}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {isAdmin && tab === 'registrations' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-6 border-b border-hairline">
            {['all', 'press', 'exhibitor', 'venture', 'partner', 'hackathon', 'visitor', 'community'].map((type) => (
              <button key={type} type="button" data-active={regFilter === type} onClick={() => setRegFilter(type)} className="tab-editorial font-numeral uppercase">
                {type}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {filteredRegs.map((reg) => (
              <div key={reg.id} className="p-6 surface-card flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[11px] font-numeral text-champagne">{reg.id} · {reg.type.toUpperCase()} · {reg.createdAt.slice(0, 10)}</div>
                  <div className="text-sm font-medium text-ink">{reg.name} · <span className="text-ink-muted font-normal">{reg.organization}</span></div>
                  <div className="text-xs text-ink-secondary">{reg.details}</div>
                  {reg.attachment && (
                    <a href={reg.attachment} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-champagne underline">
                      <Paperclip className="w-3 h-3" /> {reg.attachmentName || reg.attachment}
                    </a>
                  )}
                </div>
                <select value={reg.status} onChange={(e) => updateRegStatus(reg.id, e.target.value)} className="px-3 py-2 surface-input text-xs shrink-0">
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {isAdmin && tab === 'cms' && (
        <div className="grid lg:grid-cols-12 gap-8">
          <form onSubmit={publishMultilingualNews} className="lg:col-span-7 p-8 surface-card space-y-4">
            <h3 className="font-serif-editorial text-2xl font-normal text-ink">{t(L('三语新闻同步发布', '三語新聞同步發布', 'Publish Trilingual News'))}</h3>
            <input required value={newsZh} onChange={(e) => setNewsZh(e.target.value)} placeholder="简体中文标题 *" className="w-full px-3.5 py-2.5 surface-input text-xs" />
            <input value={newsHk} onChange={(e) => setNewsHk(e.target.value)} placeholder="繁體中文標題（可选）" className="w-full px-3.5 py-2.5 surface-input text-xs" />
            <input required value={newsEn} onChange={(e) => setNewsEn(e.target.value)} placeholder="English Headline *" className="w-full px-3.5 py-2.5 surface-input text-xs" />
            <textarea rows={2} value={newsSummaryZh} onChange={(e) => setNewsSummaryZh(e.target.value)} placeholder="中文摘要" className="w-full px-3.5 py-2.5 surface-input text-xs" />
            <textarea rows={2} value={newsSummaryEn} onChange={(e) => setNewsSummaryEn(e.target.value)} placeholder="English Summary" className="w-full px-3.5 py-2.5 surface-input text-xs" />
            {cmsFeedback && (
              <div className="text-xs text-emerald-600 dark:text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> {cmsFeedback}
              </div>
            )}
            <button type="submit" className="px-7 py-3 btn-luxury-primary text-xs tracking-wider uppercase cursor-pointer">
              {t(L('立即三语发布', '立即三語發布', 'Publish'))}
            </button>
          </form>

          <div className="lg:col-span-5 p-8 surface-card space-y-4 h-fit">
            <h3 className="font-serif-editorial text-2xl font-normal text-ink">{t(L('媒体云端素材库', '媒體雲端素材庫', 'Cloud Media Kit'))}</h3>
            {[
              { l: L('2027 AI 电影白皮书', '2027 AI 電影白皮書', '2027 Whitepaper'), href: '/api/download/whitepaper' },
              { l: L('官方媒体包下载', '官方媒體包下載', 'Official Press Kit'), href: '/api/download/media-kit' },
              { l: L('商务与参展方案', '商務與參展方案', 'Partner Prospectus'), href: '/api/download/partner-deck' },
            ].map((d, i) => (
              <a key={i} href={d.href} className="flex items-center justify-between p-4 surface-subtle text-xs text-ink hover:text-champagne transition-colors">
                <span>{t(d.l)}</span>
                <Download className="w-4 h-4 text-champagne" />
              </a>
            ))}
          </div>
        </div>
      )}

      {isAdmin && tab === 'archives' && (
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            {(overview?.archives || []).map((ed) => (
              <div key={ed.year} className="p-6 surface-card flex items-center justify-between">
                <div>
                  <div className="text-xs font-numeral text-champagne">{ed.year} · {ed.dates}</div>
                  <div className="font-serif-editorial text-xl text-ink mt-1">{lang === 'en' ? ed.themeEn : ed.themeZh}</div>
                </div>
                <span className="text-[10px] font-numeral uppercase text-ink-muted">{ed.status}</span>
              </div>
            ))}
          </div>
          <form onSubmit={createArchiveSnapshot} className="lg:col-span-5 p-8 surface-card space-y-4 h-fit">
            <h3 className="font-serif-editorial text-xl text-ink">{t(L('生成新届次独立档案', '生成新屆次獨立檔案', 'Auto-Archive New Edition'))}</h3>
            <input type="number" required value={archYear} onChange={(e) => setArchYear(Number(e.target.value))} className="w-full px-3.5 py-2.5 surface-input text-xs font-numeral" />
            <input required value={archThemeZh} onChange={(e) => setArchThemeZh(e.target.value)} placeholder="中文主题 *" className="w-full px-3.5 py-2.5 surface-input text-xs" />
            <input required value={archThemeEn} onChange={(e) => setArchThemeEn(e.target.value)} placeholder="English Theme *" className="w-full px-3.5 py-2.5 surface-input text-xs" />
            {archFeedback && <div className="text-xs text-emerald-600 dark:text-emerald-300">{archFeedback}</div>}
            <button type="submit" className="w-full py-3 btn-luxury-primary text-xs tracking-wider uppercase cursor-pointer">
              {t(L('生成永久档案', '生成永久檔案', 'Generate Archive'))}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
