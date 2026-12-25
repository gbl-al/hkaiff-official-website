import { L, LocalizedText } from '../i18n/LanguageContext';
import { asset } from '../utils/assets';

export interface HeroSlide {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  ctaPrimary: { label: LocalizedText; to: string };
  ctaSecondary: { label: LocalizedText; to: string };
  image: string;
  showCountdown?: boolean;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'kv-2027',
    tag: L('2027 第二届 · 香港西九文化区', '2027 第二屆 · 香港西九文化區', '2ND EDITION · MAY 20–27, 2027 · HONG KONG'),
    title: L('智影无界 · 全球 AI 电影新浪潮', '智影無界 · 全球 AI 電影新浪潮', 'Boundless Intelligence: The New Wave of AI Cinema'),
    subtitle: L(
      '香港国际 AI 电影节（HKAIFF）对标戛纳、柏林、釜山国际 A 类影展标准，汇聚全球先锋电影人、AI 科学家与影视产业领军机构。',
      '香港國際 AI 電影節（HKAIFF）對標康城、柏林、釜山國際 A 類影展標準，匯聚全球先鋒電影人、AI 科學家與影視產業領軍機構。',
      'Modeled after Cannes, Berlinale, and BIFF, HKAIFF is the world’s premier vertical Class-A festival uniting visionary filmmakers, AI scientists, and global cinema studios.'
    ),
    ctaPrimary: { label: L('立即征片报名', '立即徵片報名', 'Submit Your Film'), to: '/program?tab=goldgen' },
    ctaSecondary: { label: L('探索 2026–2027 档案库', '探索 2026–2027 檔案庫', 'Explore Film Archive'), to: '/archive' },
    image: asset('/images/gala-venue.jpg'),
    showCountdown: true,
  },
  {
    id: 'kv-countdown',
    tag: L('2027 金帧奖 · 全球征片倒计时', '2027 金幀獎 · 全球徵片倒計時', 'GOLDGEN AWARD 2027 · CALL FOR ENTRIES'),
    title: L('主竞赛金帧奖 & 智能影像单元全面开启', '主競賽金幀獎 & 智能影像單元全面開啟', 'GoldGen Competition & Smart Image Unit Now Open'),
    subtitle: L(
      '总奖金池逾 200 万港元，面向全球征集 AI 原生电影、人机协同长短片、实验影像与生成式动画，直连腾讯灵芽全球展映通道。',
      '總獎金池逾 200 萬港元，面向全球徵集 AI 原生電影、人機協同長短片、實驗影像與生成式動畫，直連騰訊靈芽全球展映通道。',
      'Over HK$2M in awards & production grants for native AI cinema, hybrid features, experimental shorts, and generative animation, with global streaming via Tencent Lingya.'
    ),
    ctaPrimary: { label: L('进入征片系统', '進入徵片系統', 'Open Submission Portal'), to: '/program?tab=goldgen' },
    ctaSecondary: { label: L('查看征片章程', '查看徵片章程', 'Submission Rules'), to: '/program?tab=smart-image' },
    image: asset('/images/still-projectionist.jpg'),
    showCountdown: true,
  },
  {
    id: 'kv-whitepaper',
    tag: L('行业权威标准发布', '行業權威標準發布', 'GLOBAL INDUSTRY STANDARD'),
    title: L('《2027 全球 AI 电影白皮书》正式发布', '《2027 全球 AI 電影白皮書》正式發布', '2027 Global AI Cinema Whitepaper Released'),
    subtitle: L(
      '首次确立国际 AI 电影创作占比分级规范（Tier A/B/C）、版权溯源准则与跨国制片算力评估框架，覆盖 64 个国家一线调研数据。',
      '首次確立國際 AI 電影創作佔比分級規範（Tier A/B/C）、版權溯源準則與跨國製片算力評估框架，覆蓋 64 個國家一線調研數據。',
      'Establishing the first international AI creation ratio standard (Tier A/B/C), provenance ethics, and production compute benchmarks across 64 countries.'
    ),
    ctaPrimary: { label: L('全文免费下载', '全文免費下載', 'Download Whitepaper'), to: '/about?section=whitepaper' },
    ctaSecondary: { label: L('专家圆桌实录', '專家圓桌實錄', 'Expert Roundtables'), to: '/about?section=whitepaper' },
    image: asset('/images/gala-venue.jpg'),
  },
  {
    id: 'kv-masterclass',
    tag: L('大师班 & 产业高峰论坛', '大師班 & 產業高峰論壇', 'MASTERCLASSES & INDUSTRY SUMMIT'),
    title: L('国际电影大师 × AI 科学家巅峰对话', '國際電影大師 × AI 科學家巔峰對話', 'Cinema Masters Meet AI Scientists in Hong Kong'),
    subtitle: L(
      '连续八日高规格大师班、全球 3 小时 AI 黑客松巡回极限赛、IP AI 叙事实验计划与创投对接会，重塑下一个百年电影语言。',
      '連續八日高規格大師班、全球 3 小時 AI 黑客松巡迴極限賽、IP AI 敘事實驗計劃與創投對接會，重塑下一個百年電影語言。',
      'Eight days of masterclasses, the 3-hour Global AI Film Hackathon, IP AI Narrative Lab, and venture pitch forums reshaping the next century of cinema.'
    ),
    ctaPrimary: { label: L('预约线下席位', '預約線下席位', 'Reserve Summit Seat'), to: '/program?tab=summit' },
    ctaSecondary: { label: L('进入 AI 技术展厅', '進入 AI 技術展廳', 'Explore AI Lab'), to: '/ai-lab' },
    image: asset('/images/still-projectionist.jpg'),
  },
];

export interface FilmItem {
  id: string;
  year: 2026 | 2027;
  unit: 'goldgen' | 'smart-image';
  award?: LocalizedText;
  title: LocalizedText;
  director: LocalizedText;
  directorId: string;
  country: LocalizedText;
  countryCode: string;
  type: 'Animation' | 'Feature' | 'Experimental Short' | 'VFX';
  typeLabel: LocalizedText;
  runtime: string;
  aiRatio: number;
  aiTags: string[];
  poster: string;
  still: string;
  synopsis: LocalizedText;
  crew: LocalizedText;
  aiPipeline: LocalizedText;
  screeningSchedule: LocalizedText;
  lingyaUrl: string;
  featuredWinner?: boolean;
}

export const FILMS_CATALOG: FilmItem[] = [
  {
    id: 'film-2026-01',
    year: 2026,
    unit: 'goldgen',
    award: L('2026 金帧奖 · 最佳影片大奖', '2026 金幀獎 · 最佳影片大獎', '2026 GoldGen Grand Prix'),
    title: L('九龙最后的放映师', '九龍最後的放映師', 'The Last Projectionist of Kowloon'),
    director: L('陈镜明', '陳鏡明', 'Marcus Chan'),
    directorId: 'dir-01',
    country: L('中国香港', '中國香港', 'Hong Kong SAR'),
    countryCode: 'HK',
    type: 'Feature',
    typeLabel: L('长片', '長片', 'Feature'),
    runtime: '84 min',
    aiRatio: 76,
    aiTags: ['Neural Lighting', '35mm Hybrid', 'AI Scoring'],
    poster: asset('/images/poster-kowloon.svg'),
    still: asset('/images/still-projectionist.jpg'),
    synopsis: L(
      '在 2042 年即将拆除的九龙老戏院，一位年迈的胶片放映师借助记忆神经网络，将半个世纪的香江银幕残片重映成一片发光的海洋。',
      '在 2042 年即將拆除的九龍老戲院，一位年邁的膠片放映師借助記憶神經網絡，將半個世紀的香江銀幕殘片重映成一片發光的海洋。',
      'Inside a fading Kowloon Art Deco cinema in 2042, an elderly projectionist trains a memory network to resurrect half a century of Hong Kong silver-screen ghosts.'
    ),
    crew: L('导演：陈镜明｜AI 视觉总监：梁诗雅｜生成配乐：K. Sato', '導演：陳鏡明｜AI 視覺總監：梁詩雅｜生成配樂：K. Sato', 'Dir: Marcus Chan | AI Visual Dir: Siu-Nga Leung | Neural Score: K. Sato'),
    aiPipeline: L(
      '实拍 35mm 演员表演 + 自研粤语胶片风格 LoRA + ComfyUI 时序一致性渲染 + AI 空间杜比全景声配乐。',
      '實拍 35mm 演員表演 + 自研粵語膠片風格 LoRA + ComfyUI 時序一致性渲染 + AI 空間杜比全景聲配樂。',
      '35mm live-action plates + custom Hong Kong cinema LoRA + temporal-coherent diffusion relighting + spatial AI Dolby Atmos orchestration.'
    ),
    screeningSchedule: L('西九戏曲中心大剧院 · 5月21日 19:30（含映后对谈）', '西九戲曲中心大劇院 · 5月21日 19:30（含映後對談）', 'Xiqu Centre Grand Theatre · May 21, 19:30 (with Q&A)'),
    lingyaUrl: 'https://lingya.qq.com/hkaiff/film-2026-01',
    featuredWinner: true,
  },
  {
    id: 'film-2026-02',
    year: 2026,
    unit: 'goldgen',
    award: L('2026 金帧奖 · 最佳 AI 动画奖', '2026 金幀獎 · 最佳 AI 動畫獎', '2026 Best AI Animation'),
    title: L('折纸凤凰：雨夜霓虹志', '摺紙鳳凰：雨夜霓虹誌', 'Origami Phoenix: Neon Rain Chronicles'),
    director: L('林若曦 & 佐藤健', '林若曦 & 佐藤健', 'Ruo-Xi Lin & Ken Sato'),
    directorId: 'dir-02',
    country: L('中国内地 / 日本', '中國內地 / 日本', 'Chinese Mainland / Japan'),
    countryCode: 'CN/JP',
    type: 'Animation',
    typeLabel: L('动画', '動畫', 'Animation'),
    runtime: '22 min',
    aiRatio: 92,
    aiTags: ['Generative Animation', 'Ink Diffusion', 'ControlNet'],
    poster: asset('/images/poster-phoenix.svg'),
    still: asset('/images/gala-venue.jpg'),
    synopsis: L(
      '一只由水墨与金箔折叠而成的数字凤凰，穿越暴雨倾盆的未来东亚街巷，寻找失落的手工画师灵魂。',
      '一隻由水墨與金箔摺疊而成的數字鳳凰，穿越暴雨傾盆的未來東亞街巷，尋找失落的手工畫師靈魂。',
      'An origami phoenix forged from ink-wash and gold leaf glides above rain-drenched futuristic alleys in search of its forgotten human illustrator.'
    ),
    crew: L('联合导演：林若曦、佐藤健｜技术指导：陈宇轩', '聯合導演：林若曦、佐藤健｜技術指導：陳宇軒', 'Co-Dirs: Ruo-Xi Lin, Ken Sato | Tech Lead: Yuxuan Chen'),
    aiPipeline: L(
      '手绘关键帧绑定 3D 骨骼 + 定制水墨扩散模型逐帧风格迁移 + 4K 超分神经插帧。',
      '手繪關鍵幀綁定 3D 骨骼 + 定制水墨擴散模型逐幀風格遷移 + 4K 超分神經插幀。',
      'Hand-drawn keyframes rigged to 3D skeletons + bespoke ink-wash diffusion transfer + 4K neural frame interpolation.'
    ),
    screeningSchedule: L('M+ 戏院 1 号厅 · 5月22日 16:00', 'M+ 戲院 1 號廳 · 5月22日 16:00', 'M+ Cinema House 1 · May 22, 16:00'),
    lingyaUrl: 'https://lingya.qq.com/hkaiff/film-2026-02',
    featuredWinner: true,
  },
  {
    id: 'film-2026-03',
    year: 2026,
    unit: 'goldgen',
    award: L('2026 金帧奖 · 评委会特别奖', '2026 金幀獎 · 評委會特別獎', '2026 Jury Special Prize'),
    title: L('潜空间肖像', '潛空間肖像', 'Portrait in Latent Space'),
    director: L('克莱尔·博蒙特', '克萊爾·博蒙特', 'Claire Beaumont'),
    directorId: 'dir-03',
    country: L('法国', '法國', 'France'),
    countryCode: 'FR',
    type: 'Experimental Short',
    typeLabel: L('实验短片', '實驗短片', 'Experimental Short'),
    runtime: '16 min',
    aiRatio: 88,
    aiTags: ['Gaussian Splatting', 'Latent Morphing', 'AI Voice'],
    poster: asset('/images/poster-marble.svg'),
    still: asset('/images/gala-venue.jpg'),
    synopsis: L(
      '通过 3D 高斯泼溅扫描卢浮宫古典雕塑与当代移民面孔，在算法的呼吸间完成跨越三百年的身份对话。',
      '通過 3D 高斯潑濺掃描羅浮宮古典雕塑與當代移民面孔，在算法的呼吸間完成跨越三百年的身份對話。',
      'Using 3D Gaussian Splatting of classical marble sculptures and modern portraits, the film stages a hypnotic identity dialogue across three centuries.'
    ),
    crew: L('导演/算法设计：Claire Beaumont｜声音雕塑：Henri Moreau', '導演/算法設計：Claire Beaumont｜聲音雕塑：Henri Moreau', 'Dir/Algo: Claire Beaumont | Sound Sculpture: Henri Moreau'),
    aiPipeline: L(
      '多视角 3DGS 点云重建 + 潜空间插值镜头语言 + 神经声学合成。',
      '多視角 3DGS 點雲重建 + 潛空間插值鏡頭語言 + 神經聲學合成。',
      'Multi-view 3DGS reconstruction + latent-space camera choreography + neural acoustic synthesis.'
    ),
    screeningSchedule: L('M+ 戏院 2 号厅 · 5月22日 20:00', 'M+ 戲院 2 號廳 · 5月22日 20:00', 'M+ Cinema House 2 · May 22, 20:00'),
    lingyaUrl: 'https://lingya.qq.com/hkaiff/film-2026-03',
    featuredWinner: true,
  },
  {
    id: 'film-2026-04',
    year: 2026,
    unit: 'smart-image',
    award: L('2026 智能影像单元 · 最佳视觉突破奖', '2026 智能影像單元 · 最佳視覺突破獎', '2026 Smart Image Visual Breakthrough'),
    title: L('零号虚拟片场', '零號虛擬片場', 'Stage Zero: Neural Horizon'),
    director: L('李在勋', '李在勳', 'Jae-Hoon Lee'),
    directorId: 'dir-04',
    country: L('韩国', '韓國', 'South Korea'),
    countryCode: 'KR',
    type: 'VFX',
    typeLabel: L('视效 VFX', '視效 VFX', 'VFX'),
    runtime: '29 min',
    aiRatio: 64,
    aiTags: ['Virtual Production', 'LED Volume', 'Real-time GenAI'],
    poster: asset('/images/poster-stagezero.svg'),
    still: asset('/images/still-projectionist.jpg'),
    synopsis: L(
      '全球首部在 LED 虚拟摄影棚中实时驱动生成式背景与光影交互完成的科幻惊悚短片，展示工业级人机协同范式。',
      '全球首部在 LED 虛擬攝影棚中實時驅動生成式背景與光影交互完成的科幻驚悚短片，展示工業級人機協同範式。',
      'The world’s first sci-fi thriller shot inside an LED volume powered by real-time generative environments and camera-tracked neural lighting.'
    ),
    crew: L('导演：李在勋｜虚拟制片总监：Park Min-Ji', '導演：李在勳｜虛擬製片總監：Park Min-Ji', 'Dir: Jae-Hoon Lee | Virtual Production: Park Min-Ji'),
    aiPipeline: L(
      'Unreal Engine 5.5 实时同步 + 生成式环境资产流 + 实时神经去噪。',
      'Unreal Engine 5.5 實時同步 + 生成式環境資產流 + 實時神經去噪。',
      'Unreal Engine 5.5 camera tracking + real-time generative world streaming + neural relighting.'
    ),
    screeningSchedule: L('香港会议展览中心 N101 · 5月23日 14:30', '香港會議展覽中心 N101 · 5月23日 14:30', 'HKCEC Hall N101 · May 23, 14:30'),
    lingyaUrl: 'https://lingya.qq.com/hkaiff/film-2026-04',
    featuredWinner: true,
  },
  {
    id: 'film-2027-01',
    year: 2027,
    unit: 'goldgen',
    award: L('2027 主竞赛首批入围展映', '2027 主競賽首批入圍展映', '2027 Official Selection · Early Reveal'),
    title: L('维港时间琥珀', '維港時間琥珀', 'Amber Tides of Victoria'),
    director: L('何思远', '何思遠', 'Siyuan He'),
    directorId: 'dir-05',
    country: L('中国香港 / 英国', '中國香港 / 英國', 'Hong Kong SAR / UK'),
    countryCode: 'HK/UK',
    type: 'Feature',
    typeLabel: L('长片', '長片', 'Feature'),
    runtime: '96 min',
    aiRatio: 71,
    aiTags: ['AI Storyboard', 'World Model', 'Neural VFX'],
    poster: asset('/images/poster-phoenix.svg'),
    still: asset('/images/gala-venue.jpg'),
    synopsis: L(
      '跨越 1978 与 2078 两个平行香港，一段由声波档案重构的家族记忆在维多利亚港的潮汐间缓缓浮现。',
      '跨越 1978 與 2078 兩個平行香港，一段由聲波檔案重構的家族記憶在維多利亞港的潮汐間緩緩浮現。',
      'Bridging parallel Hong Kongs of 1978 and 2078, a family memory reconstructed from acoustic archives emerges across Victoria Harbour tides.'
    ),
    crew: L('导演：何思远｜编剧：A. Sterling｜AI 管线架构：HKUST Media Lab', '導演：何思遠｜編劇：A. Sterling｜AI 管線架構：HKUST Media Lab', 'Dir: Siyuan He | Writer: A. Sterling | AI Pipeline: HKUST Media Lab'),
    aiPipeline: L(
      '世界模型长镜头预演 + 实景扫描与生成式建筑修复 + 多模态 AI 原声带。',
      '世界模型長鏡頭預演 + 實景掃描與生成式建築修復 + 多模態 AI 原聲帶。',
      'World-model long-take pre-viz + LiDAR architectural neural restoration + multimodal AI score.'
    ),
    screeningSchedule: L('2027 开幕夜世界首映 · 5月20日 20:00', '2027 開幕夜世界首映 · 5月20日 20:00', '2027 Opening Night World Premiere · May 20, 20:00'),
    lingyaUrl: 'https://lingya.qq.com/hkaiff/film-2027-01',
  },
  {
    id: 'film-2027-02',
    year: 2027,
    unit: 'smart-image',
    award: L('2027 智能影像单元 · 特别展映', '2027 智能影像單元 · 特別展映', '2027 Smart Image Special Screening'),
    title: L('算法诗篇：硅基风物', '算法詩篇：硅基風物', 'Algorithmic Verses: Silicon Flora'),
    director: L('埃琳娜·罗西', '埃琳娜·羅西', 'Elena Rossi'),
    directorId: 'dir-06',
    country: L('意大利', '意大利', 'Italy'),
    countryCode: 'IT',
    type: 'Experimental Short',
    typeLabel: L('实验短片', '實驗短片', 'Experimental Short'),
    runtime: '19 min',
    aiRatio: 95,
    aiTags: ['Diffusion Cinema', 'AI Scoring', 'Generative Botanical'],
    poster: asset('/images/poster-marble.svg'),
    still: asset('/images/gala-venue.jpg'),
    synopsis: L(
      '以文艺复兴植物图谱为训练集，用纯神经渲染生成一座随观众心跳频谱生长的动态数字花园。',
      '以文藝復興植物圖譜為訓練集，用純神經渲染生成一座隨觀眾心跳頻譜生長的動態數字花園。',
      'Trained on Renaissance botanical manuscripts, pure neural rendering grows a living digital conservatory pulsing to acoustic biosignals.'
    ),
    crew: L('导演：Elena Rossi｜生成音频：Marco Bellini', '導演：Elena Rossi｜生成音頻：Marco Bellini', 'Dir: Elena Rossi | Generative Audio: Marco Bellini'),
    aiPipeline: L(
      '无版权公有领域手稿微调模型 + 60fps 神经流体模拟。',
      '無版權公有領域手稿微調模型 + 60fps 神經流體模擬。',
      'Public-domain manuscript fine-tuned diffusion + 60fps neural fluid dynamics.'
    ),
    screeningSchedule: L('M+ 戏院大台阶特映 · 5月24日 18:30', 'M+ 戲院大台階特映 · 5月24日 18:30', 'M+ Grand Stair Special · May 24, 18:30'),
    lingyaUrl: 'https://lingya.qq.com/hkaiff/film-2027-02',
  },
];

export const DIRECTORS_ARCHIVE = [
  {
    id: 'dir-01',
    name: L('陈镜明', '陳鏡明', 'Marcus Chan'),
    location: L('中国香港', '中國香港', 'Hong Kong SAR'),
    role: L('2026 金帧奖最佳影片导演', '2026 金幀獎最佳影片導演', '2026 GoldGen Grand Prix Director'),
    bio: L(
      '深耕香港胶片修复与神经影像实验十二年，主张“AI 并非取代摄影机，而是延续人类记忆的新感光乳剂”。',
      '深耕香港膠片修復與神經影像實驗十二年，主張「AI 並非取代攝影機，而是延續人類記憶的新感光乳劑」。',
      'Twelve years bridging 35mm restoration and neural imaging; champions AI as “a new photosensitive emulsion for human memory.”'
    ),
    films: ['film-2026-01'],
    aiSpecialty: '35mm Hybrid · Custom LoRA · Atmos AI',
  },
  {
    id: 'dir-02',
    name: L('林若曦 & 佐藤健', '林若曦 & 佐藤健', 'Ruo-Xi Lin & Ken Sato'),
    location: L('上海 / 东京', '上海 / 東京', 'Shanghai / Tokyo'),
    role: L('2026 最佳 AI 动画双人导演组', '2026 最佳 AI 動畫雙人導演組', '2026 Best AI Animation Duo'),
    bio: L(
      '跨国动画实验工作室 InkPulse 联合创始人，探索传统水墨材质与实时扩散管线的手工美学融合。',
      '跨國動畫實驗工作室 InkPulse 聯合創始人，探索傳統水墨材質與實時擴散管線的手工美學融合。',
      'Co-founders of InkPulse Studio, fusing traditional East Asian ink-wash craft with controllable diffusion animation pipelines.'
    ),
    films: ['film-2026-02'],
    aiSpecialty: 'Ink Diffusion · ControlNet · 3D Rigging',
  },
  {
    id: 'dir-03',
    name: L('克莱尔·博蒙特', '克萊爾·博蒙特', 'Claire Beaumont'),
    location: L('巴黎', '巴黎', 'Paris, France'),
    role: L('2026 评委会特别奖得主', '2026 評委會特別獎得主', '2026 Jury Special Prize Laureate'),
    bio: L(
      '法国当代影像艺术家、蓬皮杜中心驻地研究员，专注于 3D 高斯泼溅与实验电影本体论。',
      '法國當代影像藝術家、龐比度中心駐地研究員，專注於 3D 高斯潑濺與實驗電影本體論。',
      'French visual artist and Centre Pompidou fellow pioneering 3D Gaussian Splatting in experimental cinema.'
    ),
    films: ['film-2026-03'],
    aiSpecialty: '3D Gaussian Splatting · Latent Cinema',
  },
  {
    id: 'dir-04',
    name: L('李在勋', '李在勳', 'Jae-Hoon Lee'),
    location: L('首尔', '首爾', 'Seoul, South Korea'),
    role: L('2026 智能影像视觉突破导演', '2026 智能影像視覺突破導演', '2026 Smart Image Visual Pioneer'),
    bio: L(
      '资深科幻视效指导，主导亚洲首个实时生成式 LED 虚拟片场管线落地。',
      '資深科幻視效指導，主導亞洲首個實時生成式 LED 虛擬片場管線落地。',
      'Veteran sci-fi VFX supervisor leading Asia’s first real-time generative LED volume studio pipeline.'
    ),
    films: ['film-2026-04'],
    aiSpecialty: 'Virtual Production · UE5 · Real-time GenAI',
  },
];

export const OFFICIAL_NEWS = [
  {
    id: 'news-01',
    category: 'competition',
    date: '2026-12-20',
    title: L('2027 第二届香港国际 AI 电影节全球征片正式启动，双单元总奖金突破 200 万港元', '2027 第二屆香港國際 AI 電影節全球徵片正式啟動，雙單元總獎金突破 200 萬港元', 'HKAIFF 2027 Global Call for Entries Opens with Over HK$2M in GoldGen & Smart Image Prizes'),
    summary: L('主竞赛单元“金帧奖”与年度特别单元“智能影像单元”同步开放线上申报，新增 30%–100% AI 创作占比分级评审机制。', '主競賽單元「金幀獎」與年度特別單元「智能影像單元」同步開放線上申報，新增 30%–100% AI 創作佔比分級評審機制。', 'Both GoldGen Award and Smart Image Unit are now accepting global submissions featuring the new Tier A/B/C AI creation classification.'),
    content: L(
      '香港国际 AI 电影节（HKAIFF）组委会今日正式宣布，2027 第二届电影节全球征片系统全面上线。本届赛事延续国际 A 类影展严苛艺术标准，下设主竞赛“金帧奖（GoldGen Award）”与年度特别“智能影像单元（Smart Image Unit）”。入围作品除亮相香港西九文化区大银幕首映外，还将同步登陆战略线上展映平台“腾讯灵芽”面向全球影迷展播。',
      '香港國際 AI 電影節（HKAIFF）組委會今日正式宣佈，2027 第二屆電影節全球徵片系統全面上線。本屆賽事延續國際 A 類影展嚴苛藝術標準，下設主競賽「金幀獎（GoldGen Award）」與年度特別「智能影像單元（Smart Image Unit）」。入圍作品除亮相香港西九文化區大銀幕首映外，還將同步登陸戰略線上展映平台「騰訊靈芽」面向全球影迷展播。',
      'The HKAIFF Organizing Committee today officially opened submissions for the 2nd Edition (May 20–27, 2027). Featuring the flagship GoldGen Award and the Smart Image Unit, Official Selections will premiere in Hong Kong’s West Kowloon Cultural District and stream worldwide on partner platform Tencent Lingya.'
    ),
    image: asset('/images/gala-venue.jpg'),
  },
  {
    id: 'news-02',
    category: 'jury',
    date: '2026-12-12',
    title: L('2027 金帧奖终审评委团首批名单官宣：戛纳获奖导演携手图灵奖实验室科学家领衔', '2027 金幀獎終審評委團首批名單官宣：康城獲獎導演攜手圖靈獎實驗室科學家領銜', 'HKAIFF 2027 Final Jury Unveiled: Cannes Laureates Join Leading AI Scientists'),
    summary: L('首次采用“电影美学 × 人工智能前沿”双主席制度，确保艺术作者性与技术创新性的双重权威裁决。', '首次採用「電影美學 × 人工智能前沿」雙主席制度，確保藝術作者性與技術創新性的雙重權威裁決。', 'Introducing the dual-chair jury model uniting acclaimed auteurs and pioneering generative AI researchers.'),
    content: L(
      '为贯彻人机协同的电影美学理念，2027 年金帧奖终审评委会特设双联合主席机制，分别由华语电影艺术大师与国际顶尖生成式视觉科学家出任，并联合欧洲、北美及亚洲七国评委展开盲审与复审。',
      '為貫徹人機協同的電影美學理念，2027 年金幀獎終審評委會特設雙聯合主席機制，分別由華語電影藝術大師與國際頂尖生成式視覺科學家出任，並聯合歐洲、北美及亞洲七國評委展開盲審與複審。',
      'Embodying human-AI cinematic synergy, the 2027 GoldGen Final Jury adopts a Dual-Chair format led by an internationally celebrated film auteur alongside a pioneering generative AI vision scientist, supported by jurors from seven nations.'
    ),
    image: asset('/images/gala-venue.jpg'),
  },
  {
    id: 'news-03',
    category: 'partnership',
    date: '2026-12-03',
    title: L('HKAIFF 与腾讯灵芽、香港科技大学 AI 电影实验室达成三年期战略生态合作', 'HKAIFF 與騰訊靈芽、香港科技大學 AI 電影實驗室達成三年期戰略生態合作', 'HKAIFF Signs Three-Year Strategic Alliance with Tencent Lingya & HKUST AI Film Lab'),
    summary: L('打通线上展映长效阵地与高校产教融合孵化通道，为青年创作者提供算力补贴与全球宣发支持。', '打通線上展映長效陣地與高校產教融合孵化通道，為青年創作者提供算力補貼與全球宣發支持。', 'Bridging global online exhibition on Tencent Lingya with university R&D incubation and compute grants for emerging creators.'),
    content: L(
      '三方将共同建设“香港国际 AI 电影节线上永久展映厅”与“青年 AIGC 导演算力孵化基金”，2026 首届及 2027 第二届全部官方入围及获奖影片将在腾讯灵芽专区长期展映，同时面向香港科技大学等合作高校开放联合课题招募。',
      '三方將共同建設「香港國際 AI 電影節線上永久展映廳」與「青年 AIGC 導演算力孵化基金」，2026 首屆及 2027 第二屆全部官方入圍及獲獎影片將在騰訊靈芽專區長期展映，同時面向香港科技大學等合作高校開放聯合課題招募。',
      'The alliance launches the permanent HKAIFF Online Pavilion on Tencent Lingya and the Youth AIGC Director Compute Fellowship, showcasing all 2026 and 2027 official selections while funding joint university research labs.'
    ),
    image: asset('/images/still-projectionist.jpg'),
  },
  {
    id: 'news-04',
    category: 'hackathon',
    date: '2026-11-26',
    title: L('全球 AI 电影黑客松巡回极限挑战赛启动：东京、伦敦、旧金山、香港四城联动 3 小时成片', '全球 AI 電影黑客松巡迴極限挑戰賽啟動：東京、倫敦、舊金山、香港四城聯動 3 小時成片', 'Global AI Film Hackathon Tour Launches Across Tokyo, London, San Francisco & Hong Kong'),
    summary: L('限时 180 分钟命题共创，优胜战队直通香港总决赛红毯并获顶级算力与投资机构现场签约。', '限時 180 分鐘命題共創，優勝戰隊直通香港總決賽紅毯並獲頂級算力與投資機構現場簽約。', '180-minute live creation sprints worldwide; winning squads advance to the Hong Kong Grand Finale red carpet.'),
    content: L(
      '2027 赛季黑客松全面升级为四城巡回极限赛，每支战队由导演、AI 算法工程师与声音设计师组成，在现场公布命题后的 3 小时内完成从分镜、生成、剪辑到成片放映的全流程挑战。',
      '2027 賽季黑客松全面升級為四城巡迴極限賽，每支戰隊由導演、AI 算法工程師與聲音設計師組成，在現場公佈命題後的 3 小時內完成從分鏡、生成、剪輯到成片放映的全流程挑戰。',
      'Upgraded to a four-city world tour, multidisciplinary teams of directors, AI engineers, and sound designers race against a 180-minute clock from secret prompt reveal to big-screen premiere.'
    ),
    image: asset('/images/gala-venue.jpg'),
  },
];

export const INDUSTRY_EVENTS = [
  {
    id: 'evt-01',
    date: '2027.05.20',
    time: '19:00 – 22:00',
    category: L('开幕盛典', '開幕盛典', 'Opening Gala'),
    title: L('第二届香港国际 AI 电影节开幕红毯 & 世界首映', '第二屆香港國際 AI 電影節開幕紅毯 & 世界首映', '2nd HKAIFF Opening Red Carpet & World Premiere'),
    venue: L('香港西九文化区 · 戏曲中心大剧院', '香港西九文化區 · 戲曲中心大劇院', 'Xiqu Centre Grand Theatre, West Kowloon'),
  },
  {
    id: 'evt-02',
    date: '2027.05.21',
    time: '09:30 – 17:30',
    category: L('高峰论坛', '高峰論壇', 'Industry Summit'),
    title: L('全球 AI 影视产业高峰论坛 & 《2027 白皮书》主旨发布', '全球 AI 影視產業高峰論壇 & 《2027 白皮書》主旨發布', 'Global AI Film Industry Summit & 2027 Whitepaper Keynote'),
    venue: L('香港会议展览中心 · 演讲厅 N101', '香港會議展覽中心 · 演講廳 N101', 'HKCEC Auditorium N101'),
  },
  {
    id: 'evt-03',
    date: '2027.05.22',
    time: '14:00 – 17:00',
    category: L('大师班', '大師班', 'Masterclass'),
    title: L('国际电影大师 × AI 科学家巅峰对话：算法时代的光影作者论', '國際電影大師 × AI 科學家巔峰對話：算法時代的光影作者論', 'Masterclass: Auteur Theory in the Age of World Models'),
    venue: L('M+ 戏院大台阶 & 全球同步直播', 'M+ 戲院大台階 & 全球同步直播', 'M+ Grand Stair & Global Livestream'),
  },
  {
    id: 'evt-04',
    date: '2027.05.24',
    time: '10:00 – 15:00',
    category: L('黑客松', '黑客松', 'Hackathon'),
    title: L('黑客松全球巡回极限挑战赛 · 香港总决赛（3 小时极速成片）', '黑客松全球巡迴極限挑戰賽 · 香港總決賽（3 小時極速成片）', 'Global AI Film Hackathon · Hong Kong 3-Hour Grand Finale'),
    venue: L('西九自由空间 The Box', '西九自由空間 The Box', 'Freespace The Box, West Kowloon'),
  },
  {
    id: 'evt-05',
    date: '2027.05.25',
    time: '10:00 – 18:00',
    category: L('创投对接', '創投對接', 'Market Pitch'),
    title: L('IP AI 叙事实验计划路演 & 全球版权签约发布会', 'IP AI 敘事實驗計劃路演 & 全球版權簽約發布會', 'IP AI Narrative Lab Pitch & Global Rights Signing Ceremony'),
    venue: L('HKCEC 产业市场馆 Hall 3B', 'HKCEC 產業市場館 Hall 3B', 'HKCEC Market Pavilion Hall 3B'),
  },
  {
    id: 'evt-06',
    date: '2027.05.27',
    time: '18:30 – 22:30',
    category: L('颁奖盛典', '頒獎盛典', 'Awards Gala'),
    title: L('金帧奖 & 智能影像单元颁奖盛典暨闭幕晚宴', '金幀獎 & 智能影像單元頒獎盛典暨閉幕晚宴', 'GoldGen Award & Smart Image Unit Awards Gala'),
    venue: L('香港文化中心大剧院', '香港文化中心大劇院', 'Hong Kong Cultural Centre Grand Theatre'),
  },
];

export const JURY_MEMBERS = [
  {
    group: 'final',
    groupLabel: L('终审评委', '終審評委', 'Final Competition Jury'),
    portrait: asset('/images/jury-1.svg'),
    name: L('埃琳娜·万斯教授', '埃琳娜·萬斯教授', 'Prof. Elena Vance'),
    role: L('终审联合主席 · 国际视觉计算科学家', '終審聯合主席 · 國際視覺計算科學家', 'Co-Chair · Generative Vision Scientist'),
    affiliation: L('前欧洲电影学院技术委员会主席 / 神经渲染权威', '前歐洲電影學院技術委員會主席 / 神經渲染權威', 'Former EFA Tech Chair · Neural Rendering Pioneer'),
  },
  {
    group: 'final',
    groupLabel: L('终审评委', '終審評委', 'Final Competition Jury'),
    portrait: asset('/images/jury-2.svg'),
    name: L('顾明朗', '顧明朗', 'Ming-Long Koo'),
    role: L('终审联合主席 · 国际获奖电影导演', '終審聯合主席 · 國際獲獎電影導演', 'Co-Chair · International Film Auteur'),
    affiliation: L('戛纳与威尼斯电影节多次入围导演 · 香港电影学会资深委员', '康城與威尼斯電影節多次入圍導演 · 香港電影學會資深委員', 'Cannes & Venice Honoree · Hong Kong Film Academy Fellow'),
  },
  {
    group: 'final',
    groupLabel: L('终审评委', '終審評委', 'Final Competition Jury'),
    portrait: asset('/images/jury-3.svg'),
    name: L('高桥诚', '高橋誠', 'Makoto Takahashi'),
    role: L('终审评委 · 动画艺术总监', '終審評委 · 動畫藝術總監', 'Final Juror · Animation Art Director'),
    affiliation: L('东京新媒体影像联盟理事长', '東京新媒體影像聯盟理事長', 'Director, Tokyo New Media Cinema Guild'),
  },
  {
    group: 'preliminary',
    groupLabel: L('初审评委', '初審評委', 'Preliminary Selection Jury'),
    portrait: asset('/images/jury-4.svg'),
    name: L('陈致远博士', '陳致遠博士', 'Dr. Marcus Chen'),
    role: L('初审委员会主任', '初審委員會主任', 'Head of Preliminary Selection'),
    affiliation: L('香港科技大学 AI 电影实验室首席研究员', '香港科技大學 AI 電影實驗室首席研究員', 'Principal Investigator, HKUST AI Film Lab'),
  },
  {
    group: 'preliminary',
    groupLabel: L('初审评委', '初審評委', 'Preliminary Selection Jury'),
    portrait: asset('/images/jury-5.svg'),
    name: L('苏菲·劳伦特', '蘇菲·勞倫特', 'Sophie Laurent'),
    role: L('初审评委 · 国际选片人', '初審評委 · 國際選片人', 'Preliminary Juror · International Programmer'),
    affiliation: L('欧洲独立电影节资深策展人', '歐洲獨立電影節資深策展人', 'Senior Curator, European Independent Film Circuit'),
  },
  {
    group: 'hackathon',
    groupLabel: L('黑客松评委', '黑客松評委', 'Hackathon Jury'),
    portrait: asset('/images/jury-6.svg'),
    name: L('周启明', '周啟明', 'Kevin Chow'),
    role: L('黑客松评审总顾问', '黑客松評審總顧問', 'Chief Hackathon Judge'),
    affiliation: L('全球 AIGC 开源社区核心维护者 / 虚拟制片架构师', '全球 AIGC 開源社區核心維護者 / 虛擬製片架構師', 'Open-Source AIGC Pipeline Architect'),
  },
];

export const ORG_STRUCTURE = [
  {
    tier: L('指导单位', '指導單位', 'Guiding Bodies'),
    items: [
      L('亚太数字文化与创意产业促进委员会', '亞太數字文化與創意產業促進委員會', 'Asia-Pacific Digital Culture & Creative Council'),
      L('粤港澳大湾区人工智能影像标准工作组', '粵港澳大灣區人工智能影像標準工作組', 'GBA AI Cinema Standards Working Group'),
    ],
  },
  {
    tier: L('主办 / 联合主办单位', '主辦 / 聯合主辦單位', 'Host & Co-Hosts'),
    items: [
      L('香港国际 AI 电影节组委会（HKAIFF）', '香港國際 AI 電影節組委會（HKAIFF）', 'Hong Kong International AI Film Festival Committee'),
      L('香港智能影像艺术基金会', '香港智能影像藝術基金會', 'Hong Kong Smart Cinema Art Foundation'),
      L('国际生成式影视产业联盟', '國際生成式影視產業聯盟', 'Global Generative Film Industry Alliance'),
    ],
  },
  {
    tier: L('协办 / 承办 / 平台合作机构', '協辦 / 承辦 / 平台合作機構', 'Supporting & Platform Partners'),
    items: [
      L('腾讯视频 · 腾讯灵芽（官方战略线上展映平台）', '騰訊視頻 · 騰訊靈芽（官方戰略線上展映平台）', 'Tencent Video · Tencent Lingya (Official Streaming Partner)'),
      L('凤凰网（全球战略传播伙伴）', '鳳凰網（全球戰略傳播夥伴）', 'Phoenix Net (Global Strategic Media Partner)'),
      L('香港科技大学 AI 电影与媒体实验室（学术合作）', '香港科技大學 AI 電影與媒體實驗室（學術合作）', 'HKUST AI Film & Media Lab (Academic Partner)'),
    ],
  },
  {
    tier: L('产业顾问与评审委员会', '產業顧問與評審委員會', 'Industry Advisory Board'),
    items: [
      L('由来自全球 16 个国家与地区的制片厂总裁、A 类电影节前选片人及人工智能首席科学家组成。', '由來自全球 16 個國家與地區的製片廠總裁、A 類電影節前選片人及人工智能首席科學家組成。', 'Comprising studio executives, Class-A festival programmers, and AI chief scientists across 16 nations.'),
    ],
  },
];

export const AI_TECH_CASES = [
  {
    id: 'tech-01',
    category: L('AI 分镜与动态预演', 'AI 分鏡與動態預演', 'AI Storyboarding & Pre-Viz'),
    title: L('从剧本到 3D 运镜：世界模型驱动的长镜头动态分镜管线', '從劇本到 3D 運鏡：世界模型驅動的長鏡頭動態分鏡管線', 'Script to 3D Camera: World-Model Driven Dynamic Storyboarding'),
    expert: L('解读专家：陈镜明导演团队', '解讀專家：陳鏡明導演團隊', 'Breakdown by Marcus Chan Studio'),
    metrics: L('前期筹备周期缩短 62% · 分镜迭代提升 5x', '前期籌備週期縮短 62% · 分鏡迭代提升 5x', '62% faster pre-production · 5x shot iteration'),
    summary: L(
      '详解《九龙最后的放映师》如何通过镜头语法提示词（Lens Grammar Prompting）与物理焦段锁定，在 AI 预演阶段精确复现 35mm 变形宽银幕调度。',
      '詳解《九龍最後的放映師》如何通過鏡頭語法提示詞（Lens Grammar Prompting）與物理焦段鎖定，在 AI 預演階段精確復現 35mm 變形寬銀幕調度。',
      'How “The Last Projectionist of Kowloon” locked physical focal lengths and anamorphic blocking using Lens Grammar Prompting.'
    ),
  },
  {
    id: 'tech-02',
    category: L('虚拟拍摄与实时神经渲染', '虛擬拍攝與實時神經渲染', 'Virtual Production & Neural Rendering'),
    title: L('LED 虚拟片场实时生成环境光影同步技术实录', 'LED 虛擬片場實時生成環境光影同步技術實錄', 'Real-Time Generative Environments Inside LED Volumes'),
    expert: L('解读专家：李在勋视效工作室', '解讀專家：李在勳視效工作室', 'Breakdown by Jae-Hoon Lee VFX Lab'),
    metrics: L('实拍延迟 < 18ms · 后期抠像成本下降 74%', '實拍延遲 < 18ms · 後期摳像成本下降 74%', '< 18ms tracking latency · 74% lower compositing cost'),
    summary: L(
      '剖析 Unreal Engine 5.5 摄像机追踪信号与低延迟神经场景流协同工作流，为中小预算团队提供工业级科幻视效方案。',
      '剖析 Unreal Engine 5.5 攝像機追蹤信號與低延遲神經場景流協同工作流，為中小預算團隊提供工業級科幻視效方案。',
      'Connecting UE5.5 camera telemetry with low-latency neural environment streams for studio-grade indie sci-fi.'
    ),
  },
  {
    id: 'tech-03',
    category: L('AI 配乐与空间声音设计', 'AI 配樂與空間聲音設計', 'AI Scoring & Spatial Sound'),
    title: L('情感曲线驱动的杜比全景声 AI 交响配乐协作工作流', '情感曲線驅動的杜比全景聲 AI 交響配樂協作工作流', 'Emotion-Curve Driven AI Symphonic Scoring in Dolby Atmos'),
    expert: L('解读专家：Henri Moreau 声音实验室', '解讀專家：Henri Moreau 聲音實驗室', 'Breakdown by Henri Moreau Sound Lab'),
    metrics: L('多轨分茎输出 · 100% 版权清晰可商用', '多軌分莖輸出 · 100% 版權清晰可商用', 'Multi-stem MIDI+Audio · 100% cleared provenance'),
    summary: L(
      '通过视频帧情绪张力曲线自动生成分轨管弦乐草稿，再由人类作曲家进行精准二次配器与混音定版。',
      '通過視頻幀情緒張力曲線自動生成分軌管弦樂草稿，再由人類作曲家進行精準二次配器與混音定版。',
      'Mapping frame-by-frame dramatic tension curves into editable orchestral stems refined by human composers.'
    ),
  },
];

export const HACKATHON_SQUADS = [
  {
    id: 'sq-01',
    edition: '2026',
    rank: L('2026 总决赛冠军战队', '2026 總決賽冠軍戰隊', '2026 Grand Champion Squad'),
    squadName: 'Kowloon Latent Crew',
    city: L('中国香港', '中國香港', 'Hong Kong'),
    filmTitle: L('《180 分钟后的雨》', '《180 分鐘後的雨》', 'Rain After 180 Minutes'),
    tools: 'Kling 3.0 · ComfyUI · ElevenLabs · DaVinci Resolve',
    timeline: L('00:00 抽题 → 00:35 动态分镜锁稿 → 01:45 生成式镜头合批 → 02:30 AI 配乐混音 → 02:58 压片交付', '00:00 抽題 → 00:35 動態分鏡鎖稿 → 01:45 生成式鏡頭合批 → 02:30 AI 配樂混音 → 02:58 壓片交付', '00:00 Prompt → 00:35 Storyboard Lock → 01:45 Shot Batching → 02:30 AI Score → 02:58 Master Delivery'),
  },
  {
    id: 'sq-02',
    edition: '2026',
    rank: L('2026 最佳技术突破战队', '2026 最佳技術突破戰隊', '2026 Best Technical Innovation'),
    squadName: 'Shibuya Diffusion Lab',
    city: L('日本东京', '日本東京', 'Tokyo'),
    filmTitle: L('《末班车神经元》', '《末班車神經元》', 'Last Train Neuron'),
    tools: 'Sora 2 · Blender 3DGS · Suno Studio · Nuke',
    timeline: L('00:00 抽题 → 00:40 3D 场景扫描 → 01:55 一致性角色渲染 → 02:40 调色母版', '00:00 抽題 → 00:40 3D 場景掃描 → 01:55 一致性角色渲染 → 02:40 調色母版', '00:00 Prompt → 00:40 3D Scan → 01:55 Consistent Character Pass → 02:40 Color Master'),
  },
  {
    id: 'sq-03',
    edition: '2026',
    rank: L('2026 评委会叙事先锋奖', '2026 評委會敘事先鋒獎', '2026 Jury Narrative Pioneer'),
    squadName: 'Thames & Frames',
    city: L('英国伦敦', '英國倫敦', 'London'),
    filmTitle: L('《雾中回声》', '《霧中回聲》', 'Echoes in the Fog'),
    tools: 'Runway Gen-4 · Midjourney v7 · Udio · Premiere',
    timeline: L('00:00 抽题 → 00:25 双语剧本定稿 → 01:50 全片镜头生成 → 02:50 终混交付', '00:00 抽題 → 00:25 雙語劇本定稿 → 01:50 全片鏡頭生成 → 02:50 終混交付', '00:00 Prompt → 00:25 Script Lock → 01:50 Full Shot Gen → 02:50 Final Mix'),
  },
];

export const ACADEMIA_PROJECTS = [
  {
    institution: L('香港科技大学 AI 电影实验室', '香港科技大學 AI 電影實驗室', 'HKUST AI Film Laboratory'),
    project: L('可控摄影机语法与长时序视频生成一致性研究', '可控攝影機語法與長時序視頻生成一致性研究', 'Controllable Camera Grammar & Long-Horizon Video Coherence'),
    status: L('2026–2027 校企联合重点课题', '2026–2027 校企聯合重點課題', '2026–2027 Joint Industry-University Flagship'),
    desc: L('开放开源电影级运镜控制数据集，资助 20 支高校青年导演团队完成毕业 AI 短片制作。', '開放開源電影級運鏡控制數據集，資助 20 支高校青年導演團隊完成畢業 AI 短片製作。', 'Open-sourcing cinematic camera-control datasets and funding 20 graduate AI short films.'),
  },
  {
    institution: L('香港浸会大学电影学院 × 产业学院', '香港浸會大學電影學院 × 產業學院', 'HKBU Academy of Film × HKAIFF Academy'),
    project: L('“新锐光影”青年 AIGC 导演孵化计划', '「新銳光影」青年 AIGC 導演孵化計劃', '“New Light” Youth AIGC Director Incubation Fellowship'),
    status: L('全年滚动招募公示中', '全年滾動招募公示中', 'Open Rolling Fellowship'),
    desc: L('提供免费云端 GPU 算力额度、一对一金帧奖导师指导，以及腾讯灵芽直通展映权益。', '提供免費雲端 GPU 算力額度、一對一金幀獎導師指導，以及騰訊靈芽直通展映權益。', 'Cloud GPU credits, 1-on-1 GoldGen mentor guidance, and direct exhibition on Tencent Lingya.'),
  },
  {
    institution: L('全球高校 AI 影像联盟（18 所院校）', '全球高校 AI 影像聯盟（18 所院校）', 'Global University AI Cinema Consortium (18 Schools)'),
    project: L('跨校联合工作坊与全球学生短片交换展映', '跨校聯合工作坊與全球學生短片交換展映', 'Cross-Campus AI Film Labs & Student Exchange Screenings'),
    status: L('2027 春季课题开放申报', '2027 春季課題開放申報', '2027 Spring Cohort Open'),
    desc: L('联合伦敦电影学院、纽约大学 Tisch、北京电影学院等院校开展跨文化 AI 叙事实验。', '聯合倫敦電影學院、紐約大學 Tisch、北京電影學院等院校開展跨文化 AI 敘事實驗。', 'Cross-cultural AI narrative workshops uniting London Film School, NYU Tisch, BFA, and Asian academies.'),
  },
];

export const PARTNERS_TIERS = [
  {
    tierKey: 'cohosts',
    title: L('联合主办单位', '聯合主辦單位', 'Strategic Co-Hosts'),
    items: [
      { name: 'HK Smart Cinema Foundation', sub: L('香港智能影像艺术基金会', '香港智能影像藝術基金會', 'Founding Co-Host') },
      { name: 'Global Generative Film Alliance', sub: L('国际生成式影视产业联盟', '國際生成式影視產業聯盟', 'Global Co-Host') },
      { name: 'West Kowloon Cultural Partners', sub: L('西九艺术展演合作伙伴', '西九藝術展演合作夥伴', 'Venue Co-Host') },
    ],
  },
  {
    tierKey: 'platforms',
    title: L('指导 / 承办 / 平台合作机构', '指導 / 承辦 / 平台合作機構', 'Guiding, Organizing & Platform Partners'),
    items: [
      { name: '腾讯灵芽 Tencent Lingya', sub: L('独家线上展映战略平台', '獨家線上展映戰略平台', 'Exclusive Online Screening Platform') },
      { name: '腾讯视频 Tencent Video', sub: L('联合展播与内容生态伙伴', '聯合展播與內容生態夥伴', 'Official Video Ecosystem Partner') },
      { name: '凤凰网 Phoenix Net', sub: L('全球华人核心合作媒体', '全球華人核心合作媒體', 'Global Strategic Media Partner') },
      { name: 'HKAIFF Executive Office', sub: L('电影节官方执行承办机构', '電影節官方執行承辦機構', 'Official Organizing Secretariat') },
    ],
  },
  {
    tierKey: 'ecosystem',
    title: L('全球战略媒体 · 院校合作 · 技术算力 · 品牌赞助', '全球戰略媒體 · 院校合作 · 技術算力 · 品牌贊助', 'Global Media · Academia · Compute & Brand Sponsors'),
    items: [
      { name: 'HKUST AI Film Lab', sub: L('香港科技大学产教融合伙伴', '香港科技大學產教融合夥伴', 'Academic R&D Partner') },
      { name: 'NovaCompute GPU Cloud', sub: L('官方指定渲染算力伙伴', '官方指定渲染算力夥伴', 'Official Compute Partner') },
      { name: 'CineNeural Systems', sub: L('生成式影像工具生态伙伴', '生成式影像工具生態夥伴', 'Generative Tooling Partner') },
      { name: 'Asia Cinema Review', sub: L('国际电影评论媒体联盟', '國際電影評論媒體聯盟', 'International Press Alliance') },
      { name: 'Atelier Lumière Paris', sub: L('欧洲策展与发行伙伴', '歐洲策展與發行夥伴', 'European Distribution Partner') },
      { name: 'Harbour Horizon Hospitality', sub: L('官方指定嘉宾下榻酒店', '官方指定嘉賓下榻酒店', 'Official Festival Hospitality') },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    category: 'submission',
    catLabel: L('征片参赛', '徵片參賽', 'Submission'),
    q: L('2027 金帧奖与智能影像单元对 AI 创作占比有何要求？', '2027 金幀獎與智能影像單元對 AI 創作佔比有何要求？', 'What are the AI creation ratio standards for GoldGen Award and Smart Image Unit?'),
    a: L('主竞赛金帧奖接受 AI 创作占比 ≥ 30% 的人机协同长短片（Tier A 原生 ≥ 70%，Tier B 协同 30%–69%）；智能影像单元重点鼓励突破性生成技术、实时虚拟制片与实验交互影像，无严格片长限制。', '主競賽金幀獎接受 AI 創作佔比 ≥ 30% 的人機協同長短片（Tier A 原生 ≥ 70%，Tier B 協同 30%–69%）；智能影像單元重點鼓勵突破性生成技術、實時虛擬製片與實驗交互影像，無嚴格片長限制。', 'GoldGen Competition accepts hybrid and native works with ≥30% AI contribution (Tier A ≥70%, Tier B 30%–69%). Smart Image Unit spotlights breakthrough generative workflows, real-time virtual production, and interactive visual cinema.'),
  },
  {
    category: 'submission',
    catLabel: L('征片参赛', '徵片參賽', 'Submission'),
    q: L('线上报名需要上传哪些附件？是否支持手机端提交？', '線上報名需要上傳哪些附件？是否支持手機端提交？', 'What attachments are supported in the online submission form?'),
    a: L('报名表单直连电影节评审后台，支持上传 PDF 格式作品阐述/AI 创作管线说明以及高清剧照/海报图片附件（单文件最高 20MB），PC 端与移动端均已完整适配。', '報名表單直連電影節評審後台，支持上傳 PDF 格式作品闡述/AI 創作管線說明以及高清劇照/海報圖片附件（單文件最高 20MB），PC 端與移動端均已完整適配。', 'Our direct-to-jury submission portal accepts PDF dossiers/AI pipeline statements and high-res stills/posters (up to 20MB each), fully optimized for both desktop and mobile uploads.'),
  },
  {
    category: 'exhibition',
    catLabel: L('参展与市场', '參展與市場', 'Market & Booths'),
    q: L('AI 算力企业或影视科技公司如何申请产业市场展位？', 'AI 算力企業或影視科技公司如何申請產業市場展位？', 'How do AI compute vendors and film tech companies book Market booths?'),
    a: L('请前往“产业市场 Market”页面下载《2027 商务合作与参展方案》，并在线提交展位申请表。组委会将在 3 个工作日内对接展区平面图与定制算力演示电力配置。', '請前往「產業市場 Market」頁面下載《2027 商務合作與參展方案》，並在線提交展位申請表。組委會將在 3 個工作日內對接展區平面圖與定制算力演示電力配置。', 'Visit the Market page to download the 2027 Prospectus and submit an Exhibitor Application. Our Market Office responds within 3 business days with pavilion floorplans.'),
  },
  {
    category: 'press',
    catLabel: L('媒体注册', '媒體註冊', 'Press'),
    q: L('媒体记者如何申领记者证与预约红毯及专访？', '媒體記者如何申領記者證與預約紅毯及專訪？', 'How do journalists apply for Press Accreditation and interviews?'),
    a: L('进入“媒体中心 Press”完成线上记者证注册，审核通过后可下载全套无版权高清媒体素材包，并获得开幕红毯机位及主创专访排期权限。', '進入「媒體中心 Press」完成線上記者證註冊，審核通過後可下載全套無版權高清媒體素材包，並獲得開幕紅毯機位及主創專訪排期權限。', 'Complete Press Accreditation in the Press Center to receive press credentials, access royalty-free 8K media kits, and schedule red-carpet positions and interviews.'),
  },
  {
    category: 'visitor',
    catLabel: L('观展服务', '觀展服務', 'Visitor'),
    q: L('普通影迷如何在香港线下观影或在线观看入围影片？', '普通影迷如何在香港線下觀影或在線觀看入圍影片？', 'How can audiences attend screenings in Hong Kong or watch online?'),
    a: L('线下展映将于 2027 年 5 月 20–27 日在香港西九文化区及香港会展中心举行，可通过“访客服务”提前预约红毯与展映场次；全球观众亦可一键跳转“腾讯灵芽”线上展映专区免费/点播观看官方精选影片。', '線下展映將於 2027 年 5 月 20–27 日在香港西九文化區及香港會展中心舉行，可通過「訪客服務」提前預約紅毯與展映場次；全球觀眾亦可一鍵跳轉「騰訊靈芽」線上展映專區免費/點播觀看官方精選影片。', 'In-person screenings run May 20–27, 2027 at West Kowloon Cultural District & HKCEC. Global audiences can also stream Official Selections via our one-click Tencent Lingya online pavilion.'),
  },
];
