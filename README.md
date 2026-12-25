# HKAIFF · 香港国际 AI 电影节官方平台
**Hong Kong International AI Film Festival (HKAIFF 2026–2027)**

Full-stack official website & operations CMS built to international Class-A film festival standards.

## Key Features
- **Trilingual (简 / 繁 / EN)**: Synchronized Simplified Chinese, Traditional Chinese, and English switching.
- **Ivory & Noir Themes**: Museum-grade White-Gold (白金) & Obsidian-Champagne (黑金) toggle in the Footer.
- **Seven Top-Level Modules**: About (Jury Portrait Gallery & 3D AI Cinema Whitepaper), Program (GoldGen Award & Smart Image Unit with online PDF/image submission), Film Archive (2026–2027 multi-facet search), Market, Press Center, Partners, and Visitor Guide.
- **Exclusive AI Lab**: Interactive 35mm Pre-Viz ↔ AI Neural Render Before/After curtain slider, 3-Hour Global Hackathon darkroom timecode scrubber, HKUST Academia Hub, and Global Creator Community.
- **Protected Admin & Jury Portal (`/admin`)**: Dual-role HMAC-authenticated Operations CMS & Online Jury Scoring (`ADMIN_PASSWORD` / `JURY_PASSWORD` configurable via env).

## Quick Start
```bash
npm install
npm run build
npm start
# Open http://localhost:3001
```

## Development
```bash
npm run dev
```
