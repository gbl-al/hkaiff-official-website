import express from 'express';
import cors from 'cors';
import multer from 'multer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initialDb } from './seedData.js';

const AUTH_SECRET = process.env.HKAIFF_AUTH_SECRET || 'hkaiff-hong-kong-2027-secret-key';
const ADMIN_PASS = process.env.ADMIN_PASSWORD || 'HKAIFF2027';
const JURY_PASS = process.env.JURY_PASSWORD || 'JURY2027';

function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', AUTH_SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', AUTH_SECRET).update(data).digest('base64url');
  if (sig !== expected) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf-8'));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function requireRole(roles) {
  return (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    const user = verifyToken(token);
    if (!user || !roles.includes(user.role)) {
      return res.status(401).json({ error: 'Authentication required for this operation.' });
    }
    req.authUser = user;
    next();
  };
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');
const UPLOAD_DIR = path.join(ROOT_DIR, 'uploads');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

function loadDb() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(initialDb, null, 2), 'utf-8');
    return structuredClone(initialDb);
  }
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  } catch {
    fs.writeFileSync(DB_PATH, JSON.stringify(initialDb, null, 2), 'utf-8');
    return structuredClone(initialDb);
  }
}

function saveDb(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-\u4e00-\u9fa5]/g, '_');
    cb(null, `${Date.now()}-${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'video/mp4',
    ];
    if (allowed.includes(file.mimetype) || /\.(pdf|png|jpe?g|webp|mp4)$/i.test(file.originalname)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, PNG, JPG, WEBP, or MP4 attachments are supported.'));
    }
  },
});

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use('/uploads', express.static(UPLOAD_DIR));

// Admin & Jury Authentication
app.post('/api/auth/login', (req, res) => {
  const { role, password, name } = req.body || {};
  if (role === 'admin' && password === ADMIN_PASS) {
    const user = { role: 'admin', name: name || 'HKAIFF Secretariat Admin', exp: Date.now() + 24 * 60 * 60 * 1000 };
    return res.json({ token: signToken(user), user });
  }
  if (role === 'jury' && password === JURY_PASS) {
    const user = { role: 'jury', name: name || 'Prof. Elena Vance', exp: Date.now() + 24 * 60 * 60 * 1000 };
    return res.json({ token: signToken(user), user });
  }
  return res.status(401).json({ error: 'Invalid credentials.' });
});

app.get('/api/auth/me', (req, res) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const user = verifyToken(token);
  if (!user) return res.status(401).json({ authenticated: false });
  res.json({ authenticated: true, user });
});

// Overview & analytics
app.get('/api/overview', (_req, res) => {
  const db = loadDb();
  const totalSubmissions = db.submissions.length;
  const totalRegistrations = db.registrations.length;
  const totalFilmViews = Object.values(db.analytics.filmViews).reduce((a, b) => a + b, 0);
  res.json({
    analytics: {
      ...db.analytics,
      liveSubmissions: totalSubmissions,
      liveRegistrations: totalRegistrations,
      totalFilmViews,
    },
    archives: db.archives,
  });
});

// Film Submissions (GoldGen Award & Smart Image Unit)
app.get('/api/submissions', (req, res) => {
  const db = loadDb();
  const { unit, status } = req.query;
  let list = [...db.submissions].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  if (unit && unit !== 'all') list = list.filter((s) => s.unit === unit);
  if (status && status !== 'all') list = list.filter((s) => s.status === status);
  res.json(list);
});

app.post('/api/submissions', upload.array('attachments', 5), (req, res) => {
  const db = loadDb();
  const body = req.body || {};
  if (!body.title || !body.director || !body.email) {
    return res.status(400).json({ error: 'Title, director, and email are required.' });
  }
  const files = (req.files || []).map((f) => ({
    name: f.originalname,
    url: `/uploads/${f.filename}`,
    size: f.size,
    mimetype: f.mimetype,
  }));
  const record = {
    id: `SUB-2027-${String(db.submissions.length + 1).padStart(3, '0')}`,
    unit: body.unit === 'smart-image' ? 'smart-image' : 'goldgen',
    edition: Number(body.edition) || 2027,
    title: String(body.title).trim(),
    director: String(body.director).trim(),
    email: String(body.email).trim(),
    country: String(body.country || 'Hong Kong SAR').trim(),
    category: String(body.category || 'Experimental Short').trim(),
    runtime: String(body.runtime || '15 min').trim(),
    aiRatio: Math.min(100, Math.max(0, Number(body.aiRatio) || 70)),
    aiTools: String(body.aiTools || '').trim(),
    synopsis: String(body.synopsis || '').trim(),
    screenerUrl: String(body.screenerUrl || '').trim(),
    attachments: files,
    status: 'submitted',
    createdAt: new Date().toISOString(),
    scores: [],
  };
  db.submissions.unshift(record);
  const existingCountries = new Set(db.submissions.map((s) => s.country.toLowerCase()));
  db.analytics.submissionCountries = Math.max(db.analytics.submissionCountries, 60 + existingCountries.size);
  saveDb(db);
  res.status(201).json(record);
});

app.patch('/api/submissions/:id/review', requireRole(['admin', 'jury']), (req, res) => {
  const db = loadDb();
  const item = db.submissions.find((s) => s.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Submission not found.' });

  const { status, juror, score, comment } = req.body || {};
  if (status && ['submitted', 'preliminary', 'finalist', 'winner'].includes(status)) {
    item.status = status;
  }
  if (juror && typeof score === 'number' && !Number.isNaN(score)) {
    item.scores.push({
      juror: String(juror).trim(),
      score: Math.min(100, Math.max(0, Math.round(score))),
      comment: String(comment || '').trim(),
      ratedAt: new Date().toISOString(),
    });
  }
  saveDb(db);
  res.json(item);
});

// Registrations (Press, Exhibitor, Venture BP, Partner, Visitor/Event, Hackathon, Community)
app.get('/api/registrations', (req, res) => {
  const db = loadDb();
  const { type } = req.query;
  let list = [...db.registrations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  if (type && type !== 'all') list = list.filter((r) => r.type === type);
  res.json(list);
});

app.post('/api/registrations', upload.single('attachment'), (req, res) => {
  const db = loadDb();
  const body = req.body || {};
  if (!body.name || !body.email) {
    return res.status(400).json({ error: 'Name and email are required.' });
  }
  const record = {
    id: `REG-2027-${String(db.registrations.length + 101).padStart(3, '0')}`,
    type: String(body.type || 'visitor'),
    name: String(body.name).trim(),
    organization: String(body.organization || 'Independent').trim(),
    email: String(body.email).trim(),
    phone: String(body.phone || '').trim(),
    details: String(body.details || '').trim(),
    attachment: req.file ? `/uploads/${req.file.filename}` : undefined,
    attachmentName: req.file ? req.file.originalname : undefined,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  db.registrations.unshift(record);
  saveDb(db);
  res.status(201).json(record);
});

app.patch('/api/registrations/:id', requireRole(['admin']), (req, res) => {
  const db = loadDb();
  const item = db.registrations.find((r) => r.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Registration not found.' });
  const { status } = req.body || {};
  if (status && ['pending', 'approved', 'archived'].includes(status)) {
    item.status = status;
  }
  saveDb(db);
  res.json(item);
});

// CMS: Multilingual News & Edition Archive
app.get('/api/cms', (_req, res) => {
  const db = loadDb();
  res.json({
    customNews: db.customNews,
    archives: db.archives,
    filmViews: db.analytics.filmViews,
  });
});

app.post('/api/cms/news', requireRole(['admin']), (req, res) => {
  const db = loadDb();
  const body = req.body || {};
  if (!body.titleZh || !body.titleEn) {
    return res.status(400).json({ error: 'Chinese and English titles are required.' });
  }
  const article = {
    id: `news-custom-${Date.now()}`,
    category: body.category || 'festival',
    date: body.date || new Date().toISOString().slice(0, 10),
    title: {
      'zh-CN': body.titleZh,
      'zh-HK': body.titleHk || body.titleZh,
      en: body.titleEn,
    },
    summary: {
      'zh-CN': body.summaryZh || body.titleZh,
      'zh-HK': body.summaryHk || body.summaryZh || body.titleZh,
      en: body.summaryEn || body.titleEn,
    },
    content: {
      'zh-CN': body.contentZh || body.summaryZh || body.titleZh,
      'zh-HK': body.contentHk || body.contentZh || body.titleZh,
      en: body.contentEn || body.summaryEn || body.titleEn,
    },
    image: '/images/gala-venue.jpg',
  };
  db.customNews.unshift(article);
  saveDb(db);
  res.status(201).json(article);
});

app.post('/api/cms/archive-edition', requireRole(['admin']), (req, res) => {
  const db = loadDb();
  const { year, themeZh, themeHk, themeEn, dates, venue } = req.body || {};
  const numericYear = Number(year);
  if (!numericYear || !themeZh || !themeEn) {
    return res.status(400).json({ error: 'Year and themes (ZH/EN) are required.' });
  }
  const existing = db.archives.find((a) => a.year === numericYear);
  if (existing) {
    existing.themeZh = themeZh;
    existing.themeHk = themeHk || themeZh;
    existing.themeEn = themeEn;
    if (dates) existing.dates = dates;
    if (venue) existing.venue = venue;
    existing.publishedAt = new Date().toISOString();
  } else {
    db.archives.push({
      year: numericYear,
      editionLabel: `${numericYear - 2025}th Edition · Snapshot`,
      themeZh,
      themeHk: themeHk || themeZh,
      themeEn,
      dates: dates || `${numericYear}.05.18 – ${numericYear}.05.25`,
      venue: venue || 'West Kowloon Cultural District, Hong Kong',
      submissionsCount: db.submissions.length,
      countriesCount: db.analytics.submissionCountries,
      selectedFilms: db.submissions.filter((s) => s.status === 'finalist' || s.status === 'winner').length,
      status: 'archived',
      publishedAt: new Date().toISOString(),
    });
  }
  saveDb(db);
  res.status(201).json(db.archives);
});

// Film view tracking
app.post('/api/films/:id/view', (req, res) => {
  const db = loadDb();
  const id = req.params.id;
  db.analytics.filmViews[id] = (db.analytics.filmViews[id] || 1000) + 1;
  saveDb(db);
  res.json({ id, views: db.analytics.filmViews[id] });
});

// Official Document Downloads (Whitepaper, Media Kit, Partner Deck)
app.get('/api/download/whitepaper', (_req, res) => {
  const db = loadDb();
  db.analytics.whitepaperDownloads += 1;
  saveDb(db);
  const content = `======================================================================
HONG KONG INTERNATIONAL AI FILM FESTIVAL (HKAIFF)
香港国际 AI 电影节 · 《2026–2027 全球 AI 电影白皮书》官方摘录版
======================================================================

1. 执行摘要 / Executive Summary
- 全球首份对标国际 A 类电影节标准的人工智能电影行业白皮书。
- 涵盖 64 个国家与地区、超过 3,600 部 AI 参与创作影像作品的一线产业数据。

2. AI 电影创作占比分级标准 (HKAIFF Classification Standard)
- Tier A (Native AI Cinema · 原生 AI 电影): AI 生成镜头/资产占比 >= 70%
- Tier B (Hybrid Neural Cinema · 人机协同电影): AI 生成占比 30%–69%（含 AI 分镜、虚拟制片、神经渲染）
- Tier C (AI-Assisted Post · 智能辅助影像): AI 占比 < 30%（调色、配乐、修复、VFX）

3. 版权伦理与可追溯声明 (Provenance & Ethics)
- 所有金帧奖 (GoldGen Award) 与智能影像单元 (Smart Image Unit) 入围影片均须提交《AI 模型与训练溯源声明》。
- 鼓励开源管线透明披露，保障人类导演的作者权与视听表达完整性。

4. 学术支持与联合发布单位
- 香港国际 AI 电影节组委会 / 产教融合实验室 / 腾讯灵芽联合研究组
- Official Contact: whitepaper@hkaiff.org | https://hkaiff.org
`;
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="HKAIFF-AI-Film-Whitepaper-2027.md"');
  res.send(content);
});

app.get('/api/download/media-kit', (_req, res) => {
  const db = loadDb();
  db.analytics.mediaKitDownloads += 1;
  saveDb(db);
  const content = `HONG KONG INTERNATIONAL AI FILM FESTIVAL (HKAIFF 2027)
OFFICIAL PRESS & MEDIA KIT PACKAGE (ROYALTY-FREE EDITORIAL USE)
----------------------------------------------------------------------
Included Brand Specifications:
- Primary Palette: Obsidian Velvet (#08080A), Champagne Gold (#D4AF37), Ivory (#F5F2EB)
- Official Bilingual Name: 香港国际 AI 电影节 / 香港國際 AI 電影節 / Hong Kong International AI Film Festival (HKAIFF)
- Main Competition Award: 金帧奖 / 金幀獎 / GoldGen Award
- Special Annual Section: 智能影像单元 / 智能影像單元 / Smart Image Unit
- Press Inquiries & High-Res 8K Assets: press@hkaiff.org
- Broadcast & Livestream Partner Channel: Tencent Video / Tencent Lingya / Phoenix Net
`;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="HKAIFF-2027-Official-Media-Kit.txt"');
  res.send(content);
});

app.get('/api/download/partner-deck', (_req, res) => {
  const content = `HONG KONG INTERNATIONAL AI FILM FESTIVAL (HKAIFF 2027)
PARTNERSHIP, SPONSORSHIP & EXHIBITION PROSPECTUS
----------------------------------------------------------------------
Tier 1: Strategic Co-Host (联合主办单位) — Global naming rights, Opening Gala Keynote, Jury Advisory Seat
Tier 2: Principal Tech & Compute Partner (技术算力合作伙伴) — Dedicated GPU Showcase, Hackathon Exclusive Engine
Tier 3: Exhibition Booth & Market Pavilion (产业市场参展商) — 18–54 sqm West Kowloon / HKCEC Pavilion, Investor Pitch Access
Tier 4: University & Academic Alliance (产教融合合作院校) — Joint AI Film Lab Showcase & Youth Talent Incubation

Business Development: partners@hkaiff.org | +852 3892 2027
`;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="HKAIFF-2027-Partner-Prospectus.txt"');
  res.send(content);
});

// Serve built frontend in production
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

// Global error handler
app.use((err, _req, res, _next) => {
  res.status(400).json({ error: err.message || 'Request failed.' });
});

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, () => {
  console.log(`HKAIFF API & Web Server running at http://localhost:${PORT}`);
});
