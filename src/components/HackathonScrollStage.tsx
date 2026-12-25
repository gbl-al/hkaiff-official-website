import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { useLang, L } from '../i18n/LanguageContext';

const PHASES = [
  {
    minutes: 0,
    tc: '00:00',
    label: L('命题启封', '命題啟封', 'Prompt Reveal'),
    figureCaption: L('FIG. 01 · 四城经纬封缄开启', 'FIG. 01 · 四城經緯封緘開啟', 'FIG. 01 · FOUR-CITY MERIDIAN SEAL'),
    title: L('四城同步揭晓隐藏母题', '四城同步揭曉隱藏母題', 'Simultaneous Secret Theme Unveil'),
    desc: L(
      '香港、东京、伦敦、旧金山四座城市在同一秒拆封命题信封，180 分钟全球极限创作倒计时启动。',
      '香港、東京、倫敦、舊金山四座城市在同一秒拆封命題信封，180 分鐘全球極限創作倒計時啟動。',
      'Hong Kong, Tokyo, London, and San Francisco unseal the hidden prompt at the exact same second.'
    ),
    squad: 'Kowloon Latent Crew · Hong Kong',
  },
  {
    minutes: 35,
    tc: '00:35',
    label: L('动态分镜', '動態分鏡', 'Pre-Viz Lock'),
    title: L('镜头语法锁定与视觉定调', '鏡頭語法鎖定與視覺定調', 'Anamorphic Lens Grammar & Look-Dev'),
    figureCaption: L('FIG. 02 · 2.39:1 变形宽银幕光路', 'FIG. 02 · 2.39:1 變形寬銀幕光路', 'FIG. 02 · 2.39:1 ANAMORPHIC OPTICS'),
    desc: L(
      '导演与算法美术师以物理焦段约束锁定分镜景别，建立跨镜头统一的角色与胶片光影种子。',
      '導演與算法美術師以物理焦段約束鎖定分鏡景別，建立跨鏡頭統一的角色與膠片光影種子。',
      'Directors lock focal lengths, camera blocking, and consistent identity seeds across every shot.'
    ),
    squad: 'Shibuya Diffusion Lab · Tokyo',
  },
  {
    minutes: 105,
    tc: '01:45',
    label: L('神经渲染', '神經渲染', 'Neural Pass'),
    figureCaption: L('FIG. 03 · 潜空间神经粒子波场', 'FIG. 03 · 潛空間神經粒子波場', 'FIG. 03 · LATENT NEURAL WAVEFIELD'),
    title: L('全片镜头生成与时序一致性合成', '全片鏡頭生成與時序一致性合成', '4K Sequence Synthesis & Coherence'),
    desc: L(
      '云端算力集群并行渲染高帧率神经画面，如潮汐般在潜空间雕琢细腻光影与 35mm 银盐质感。',
      '雲端算力集群並行渲染高幀率神經畫面，如潮汐般在潛空間雕琢細膩光影與 35mm 銀鹽質感。',
      'Cloud GPU clusters synthesize temporal-coherent 4K sequences sculpted from latent point fields.'
    ),
    squad: 'Thames & Frames · London',
  },
  {
    minutes: 150,
    tc: '02:30',
    label: L('声音雕塑', '聲音雕塑', 'Sound Mix'),
    figureCaption: L('FIG. 04 · 杜比全景声谐波织体', 'FIG. 04 · 杜比全景聲諧波織體', 'FIG. 04 · SPATIAL HARMONIC SCORE'),
    title: L('AI 空间配乐与剧场声场终混', 'AI 空間配樂與劇場聲場終混', 'Spatial AI Score & Theatrical Mix'),
    desc: L(
      '依据每一帧情绪张力曲线生成多轨交响织体，与环境拟音及人声对白融合成沉浸剧场声场。',
      '依據每一幀情緒張力曲線生成多軌交響織體，與環境擬音及人聲對白融合成沉浸劇場聲場。',
      'Emotion-curve symphonic stems weave with bespoke foley and dialogue for theatrical projection.'
    ),
    squad: 'Bay Area Visionaries · San Francisco',
  },
  {
    minutes: 178,
    tc: '02:58',
    label: L('银幕首映', '銀幕首映', 'Premiere'),
    figureCaption: L('FIG. 05 · 放映机光束点亮西九大银幕', 'FIG. 05 · 放映機光束點亮西九大銀幕', 'FIG. 05 · WEST KOWLOON PROJECTION'),
    title: L('母版压片直推西九剧场大银幕', '母版壓片直推西九劇場大銀幕', 'Master Delivery to the Big Screen'),
    desc: L(
      '倒计时归零前完成成片交付，放映光束穿透暗房，当晚即刻面向国际评委与全场观众世界首映。',
      '倒計時歸零前完成成片交付，放映光束穿透暗房，當晚即刻面向國際評委與全場觀眾世界首映。',
      'Final masters lock before zero as projector light cuts through the hall for the world premiere.'
    ),
    squad: 'West Kowloon Freespace · Grand Finale',
  },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function formatTimecode(progress: number): string {
  const milestones = [0, 35, 105, 150, 178];
  const scaled = clamp(progress, 0, 1) * (milestones.length - 1);
  const idx = Math.min(milestones.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  const totalMinutes = lerp(milestones[idx], milestones[idx + 1], frac);
  const totalSeconds = Math.round(totalMinutes * 60);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/* Bespoke 60fps 3D-Projected Fine-Art Canvas visualizing each of the 5 film birth stages */
const GenerativeArtStage: React.FC<{
  progressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}> = ({ progressRef, mouseRef }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 600;
    let height = 420;
    let smoothedP = progressRef.current;
    let smoothedMx = 0;
    let smoothedMy = 0;

    // Precompute deterministic dust motes for Stage 5 projector beam
    const dust = Array.from({ length: 64 }, (_, i) => ({
      u: ((i * 73) % 100) / 100,
      v: ((i * 41 + 17) % 100) / 100,
      r: 0.7 + ((i * 19) % 14) / 10,
      speed: 0.25 + ((i * 11) % 10) / 20,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(280, rect.width);
      height = Math.max(240, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // 3D perspective projection helper
    const project = (x: number, y: number, z: number, yaw: number, pitch: number, fov: number) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const y2 = y * cosP - z1 * sinP;
      const z2 = y * sinP + z1 * cosP;

      const dist = fov + z2;
      const scale = dist > 20 ? fov / dist : fov / 20;
      return {
        sx: width * 0.5 + x1 * scale,
        sy: height * 0.5 + y2 * scale,
        scale,
        z: z2,
      };
    };

    const draw = (now: number) => {
      const time = now * 0.001;
      // Smoothly damp scroll progress & mouse orbit for museum-grade fluidity
      smoothedP += (progressRef.current - smoothedP) * 0.1;
      smoothedMx += (mouseRef.current.x - smoothedMx) * 0.08;
      smoothedMy += (mouseRef.current.y - smoothedMy) * 0.08;

      const p = clamp(smoothedP, 0, 1);
      const stageFloat = p * 4; // 0..4 across 5 stages
      const yaw = smoothedMx * 0.45 + Math.sin(time * 0.28) * 0.14;
      const pitch = smoothedMy * 0.3 + Math.cos(time * 0.22) * 0.06;
      const minDim = Math.min(width, height);
      const fov = minDim * 1.45;

      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric darkroom vignette aura
      const aura = ctx.createRadialGradient(width * 0.5, height * 0.5, 10, width * 0.5, height * 0.5, minDim * 0.62);
      aura.addColorStop(0, 'rgba(199, 176, 135, 0.11)');
      aura.addColorStop(0.55, 'rgba(199, 176, 135, 0.025)');
      aura.addColorStop(1, 'rgba(10, 10, 12, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Stage weights (smooth overlapping transitions between adjacent chapters)
      const w0 = 1 - smoothstep(0.35, 1.0, stageFloat);
      const w1 = smoothstep(0.3, 0.95, stageFloat) * (1 - smoothstep(1.35, 2.0, stageFloat));
      const w2 = smoothstep(1.3, 1.95, stageFloat) * (1 - smoothstep(2.35, 3.0, stageFloat));
      const w3 = smoothstep(2.3, 2.95, stageFloat) * (1 - smoothstep(3.35, 3.95, stageFloat));
      const w4 = smoothstep(3.25, 3.9, stageFloat);

      // =========================================================================
      // STAGE 0 (00:00): 3D Celestial Four-City Astrolabe & Unsealing Aperture
      // =========================================================================
      if (w0 > 0.01) {
        const R = minDim * 0.34;
        ctx.save();
        ctx.globalAlpha = w0;

        // Latitude & longitude 3D rings
        for (let ring = 0; ring < 6; ring++) {
          const angleOffset = (ring / 6) * Math.PI + time * 0.15;
          ctx.beginPath();
          for (let s = 0; s <= 72; s++) {
            const theta = (s / 72) * Math.PI * 2;
            const x = R * Math.cos(theta) * Math.cos(angleOffset);
            const y = R * Math.sin(theta);
            const z = R * Math.cos(theta) * Math.sin(angleOffset);
            const pt = project(x, y, z, yaw, pitch, fov);
            if (s === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.strokeStyle = ring % 2 === 0 ? 'rgba(199, 176, 135, 0.34)' : 'rgba(245, 243, 238, 0.14)';
          ctx.lineWidth = ring === 0 ? 1.3 : 0.8;
          ctx.stroke();
        }

        // Equator + 2 tilted orbital rings
        for (let lat = -1; lat <= 1; lat++) {
          const rLat = Math.cos(lat * 0.55) * R;
          const yLat = Math.sin(lat * 0.55) * R;
          ctx.beginPath();
          for (let s = 0; s <= 72; s++) {
            const theta = (s / 72) * Math.PI * 2;
            const pt = project(Math.cos(theta) * rLat, yLat, Math.sin(theta) * rLat, yaw, pitch, fov);
            if (s === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.strokeStyle = lat === 0 ? 'rgba(222, 201, 164, 0.5)' : 'rgba(255, 255, 255, 0.12)';
          ctx.lineWidth = lat === 0 ? 1.2 : 0.7;
          ctx.stroke();
        }

        // 4 Global Cities orbiting nodes + unsealing pulse beams
        const cities = [
          { name: 'HKG', lon: 0.4 + time * 0.2, lat: 0.22 },
          { name: 'TYO', lon: 1.5 + time * 0.2, lat: 0.38 },
          { name: 'LON', lon: 3.1 + time * 0.2, lat: 0.52 },
          { name: 'SFO', lon: 4.8 + time * 0.2, lat: 0.32 },
        ];
        const centerPt = project(0, 0, 0, yaw, pitch, fov);

        cities.forEach((c) => {
          const cx = R * Math.cos(c.lat) * Math.cos(c.lon);
          const cy = -R * Math.sin(c.lat);
          const cz = R * Math.cos(c.lat) * Math.sin(c.lon);
          const pt = project(cx, cy, cz, yaw, pitch, fov);

          ctx.beginPath();
          ctx.moveTo(centerPt.sx, centerPt.sy);
          ctx.lineTo(pt.sx, pt.sy);
          ctx.strokeStyle = 'rgba(222, 201, 164, 0.26)';
          ctx.lineWidth = 0.8;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, 3.6 * pt.scale, 0, Math.PI * 2);
          ctx.fillStyle = '#DEC9A4';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, (8 + Math.sin(time * 2.5) * 3) * pt.scale, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(222, 201, 164, 0.4)';
          ctx.lineWidth = 0.8;
          ctx.stroke();

          ctx.fillStyle = 'rgba(245, 243, 238, 0.72)';
          ctx.font = '10px Inter, sans-serif';
          ctx.fillText(c.name, pt.sx + 9, pt.sy + 3);
        });

        // Central unsealing prism core
        ctx.beginPath();
        ctx.arc(centerPt.sx, centerPt.sy, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#F5F3EE';
        ctx.fill();
        ctx.restore();
      }

      // =========================================================================
      // STAGE 1 (00:35): 3D Anamorphic Cinema Frames & Optical Lens Grammar
      // =========================================================================
      if (w1 > 0.01) {
        ctx.save();
        ctx.globalAlpha = w1;
        const frameW = minDim * 0.44;
        const frameH = frameW / 2.39;

        // 7 receding 2.39:1 cinema storyboard frames along Z axis
        for (let i = 0; i < 7; i++) {
          const z = lerp(-minDim * 0.55, minDim * 0.65, i / 6) + Math.sin(time * 0.8 + i) * 8;
          const corners = [
            project(-frameW, -frameH, z, yaw, pitch, fov),
            project(frameW, -frameH, z, yaw, pitch, fov),
            project(frameW, frameH, z, yaw, pitch, fov),
            project(-frameW, frameH, z, yaw, pitch, fov),
          ];
          ctx.beginPath();
          ctx.moveTo(corners[0].sx, corners[0].sy);
          corners.slice(1).forEach((c) => ctx.lineTo(c.sx, c.sy));
          ctx.closePath();
          const isFocus = i === 2;
          ctx.strokeStyle = isFocus ? 'rgba(222, 201, 164, 0.92)' : `rgba(245, 243, 238, ${0.12 + (1 - i / 7) * 0.25})`;
          ctx.lineWidth = isFocus ? 1.6 : 0.85;
          ctx.stroke();

          // Rule-of-thirds & center crosshair on the focused storyboard frame
          if (isFocus) {
            const topMid = project(0, -frameH, z, yaw, pitch, fov);
            const botMid = project(0, frameH, z, yaw, pitch, fov);
            const leftMid = project(-frameW, 0, z, yaw, pitch, fov);
            const rightMid = project(frameW, 0, z, yaw, pitch, fov);
            ctx.beginPath();
            ctx.moveTo(topMid.sx, topMid.sy);
            ctx.lineTo(botMid.sx, botMid.sy);
            ctx.moveTo(leftMid.sx, leftMid.sy);
            ctx.lineTo(rightMid.sx, rightMid.sy);
            ctx.strokeStyle = 'rgba(222, 201, 164, 0.22)';
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        // Rotating optical lens barrel ring with aperture ticks
        const lensR = minDim * 0.24;
        ctx.beginPath();
        for (let s = 0; s <= 72; s++) {
          const th = (s / 72) * Math.PI * 2;
          const pt = project(Math.cos(th) * lensR, Math.sin(th) * lensR, -minDim * 0.2, yaw, pitch, fov);
          if (s === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.strokeStyle = 'rgba(199, 176, 135, 0.55)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        for (let k = 0; k < 16; k++) {
          const th = (k / 16) * Math.PI * 2 + time * 0.25;
          const p1 = project(Math.cos(th) * (lensR - 6), Math.sin(th) * (lensR - 6), -minDim * 0.2, yaw, pitch, fov);
          const p2 = project(Math.cos(th) * (lensR + 6), Math.sin(th) * (lensR + 6), -minDim * 0.2, yaw, pitch, fov);
          ctx.beginPath();
          ctx.moveTo(p1.sx, p1.sy);
          ctx.lineTo(p2.sx, p2.sy);
          ctx.strokeStyle = 'rgba(222, 201, 164, 0.5)';
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
        ctx.restore();
      }

      // =========================================================================
      // STAGE 2 (01:45): 3D Latent Neural Wavefield & Gaussian Point Cloud
      // =========================================================================
      if (w2 > 0.01) {
        ctx.save();
        ctx.globalAlpha = w2;
        const cols = 18;
        const rows = 12;
        const spanX = minDim * 0.88;
        const spanZ = minDim * 0.65;
        const pts: { sx: number; sy: number; scale: number; h: number }[][] = [];

        for (let r = 0; r < rows; r++) {
          const rowArr: { sx: number; sy: number; scale: number; h: number }[] = [];
          for (let c = 0; c < cols; c++) {
            const nx = (c / (cols - 1) - 0.5) * 2;
            const nz = (r / (rows - 1) - 0.5) * 2;
            const wave =
              Math.sin(nx * 3.1 + time * 1.4) * Math.cos(nz * 2.4 - time * 0.9) * minDim * 0.13 +
              Math.sin((nx + nz) * 4.5 - time * 1.8) * minDim * 0.035;
            const pt = project(nx * spanX * 0.5, wave, nz * spanZ * 0.5, yaw, pitch + 0.35, fov);
            rowArr.push({ sx: pt.sx, sy: pt.sy, scale: pt.scale, h: wave });
          }
          pts.push(rowArr);
        }

        // Delicate neural filament mesh lines
        for (let r = 0; r < rows; r++) {
          ctx.beginPath();
          for (let c = 0; c < cols; c++) {
            const pt = pts[r][c];
            if (c === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.strokeStyle = r % 2 === 0 ? 'rgba(199, 176, 135, 0.34)' : 'rgba(245, 243, 238, 0.14)';
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }

        for (let c = 0; c < cols; c += 2) {
          ctx.beginPath();
          for (let r = 0; r < rows; r++) {
            const pt = pts[r][c];
            if (r === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.strokeStyle = 'rgba(199, 176, 135, 0.16)';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }

        // Luminous Gaussian nodes at wave crests
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const pt = pts[r][c];
            const crest = clamp((pt.h + minDim * 0.14) / (minDim * 0.28), 0, 1);
            ctx.beginPath();
            ctx.arc(pt.sx, pt.sy, (1.1 + crest * 1.9) * pt.scale, 0, Math.PI * 2);
            ctx.fillStyle = crest > 0.55 ? `rgba(222, 201, 164, ${0.45 + crest * 0.5})` : 'rgba(245, 243, 238, 0.35)';
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // =========================================================================
      // STAGE 3 (02:30): Sculptural Symphonic Harmonics & Dolby Atmos Rings
      // =========================================================================
      if (w3 > 0.01) {
        ctx.save();
        ctx.globalAlpha = w3;

        // Concentric spatial acoustic rings
        for (let ring = 1; ring <= 4; ring++) {
          const r = minDim * (0.1 + ring * 0.085) + Math.sin(time * 1.5 - ring) * 4;
          ctx.beginPath();
          ctx.ellipse(width * 0.5, height * 0.5, r * 1.28, r * 0.52, smoothedMx * 0.12, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(199, 176, 135, ${0.28 - ring * 0.05})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        // 7 flowing silk-like multi-stem harmonic ribbons
        const ribbonW = width * 0.84;
        const startX = (width - ribbonW) * 0.5;
        for (let stem = 0; stem < 7; stem++) {
          const ratio = stem / 6;
          const freq = 1.6 + stem * 0.42;
          const amp = minDim * (0.15 - Math.abs(ratio - 0.5) * 0.14);
          ctx.beginPath();
          for (let x = 0; x <= 140; x++) {
            const u = x / 140;
            const envelope = Math.sin(u * Math.PI);
            const y =
              height * 0.5 +
              Math.sin(u * Math.PI * freq * 2 + time * (1.8 + stem * 0.25) + stem) * amp * envelope +
              Math.cos(u * Math.PI * 5 - time * 1.1) * (amp * 0.22) * envelope;
            if (x === 0) ctx.moveTo(startX + u * ribbonW, y);
            else ctx.lineTo(startX + u * ribbonW, y);
          }
          ctx.strokeStyle =
            stem === 3
              ? 'rgba(222, 201, 164, 0.95)'
              : stem % 2 === 0
                ? 'rgba(199, 176, 135, 0.45)'
                : 'rgba(245, 243, 238, 0.24)';
          ctx.lineWidth = stem === 3 ? 1.8 : 0.95;
          ctx.stroke();
        }
        ctx.restore();
      }

      // =========================================================================
      // STAGE 4 (02:58): Grand Cinema Projector Beam onto Illuminated 2.39:1 Screen
      // =========================================================================
      if (w4 > 0.01) {
        ctx.save();
        ctx.globalAlpha = w4;
        const srcX = width * 0.12;
        const srcY = height * 0.24;
        const scrX = width * 0.34;
        const scrW = width * 0.56;
        const scrH = scrW / 2.39;
        const scrY = height * 0.5 - scrH * 0.45;

        // Volumetric golden projection cone
        const coneGrad = ctx.createLinearGradient(srcX, srcY, scrX + scrW, scrY + scrH);
        coneGrad.addColorStop(0, 'rgba(222, 201, 164, 0.42)');
        coneGrad.addColorStop(0.55, 'rgba(199, 176, 135, 0.12)');
        coneGrad.addColorStop(1, 'rgba(199, 176, 135, 0.02)');
        ctx.beginPath();
        ctx.moveTo(srcX, srcY);
        ctx.lineTo(scrX, scrY);
        ctx.lineTo(scrX + scrW, scrY);
        ctx.lineTo(scrX + scrW, scrY + scrH);
        ctx.lineTo(scrX, scrY + scrH);
        ctx.closePath();
        ctx.fillStyle = coneGrad;
        ctx.fill();

        // Projector aperture prism glow
        ctx.beginPath();
        ctx.arc(srcX, srcY, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#FAF3E3';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(srcX, srcY, 16 + Math.sin(time * 2) * 3, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(222, 201, 164, 0.45)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Floating luminous cinema dust motes inside the beam
        dust.forEach((d) => {
          const px = lerp(srcX + 18, scrX + scrW * 0.92, d.u);
          const minY = lerp(srcY, scrY, d.u);
          const maxY = lerp(srcY + 12, scrY + scrH, d.u);
          const py = lerp(minY, maxY, (d.v + time * 0.04 * d.speed) % 1);
          ctx.beginPath();
          ctx.arc(px, py, d.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 236, 215, ${(1 - d.u * 0.5) * 0.45})`;
          ctx.fill();
        });

        // Illuminated 2.39:1 West Kowloon silver screen frame
        const scrGrad = ctx.createRadialGradient(
          scrX + scrW * 0.5,
          scrY + scrH * 0.5,
          10,
          scrX + scrW * 0.5,
          scrY + scrH * 0.5,
          scrW * 0.65
        );
        scrGrad.addColorStop(0, 'rgba(245, 240, 228, 0.16)');
        scrGrad.addColorStop(1, 'rgba(199, 176, 135, 0.03)');
        ctx.fillStyle = scrGrad;
        ctx.fillRect(scrX, scrY, scrW, scrH);

        ctx.strokeStyle = 'rgba(222, 201, 164, 0.85)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(scrX, scrY, scrW, scrH);

        // Minimal screen projection title
        ctx.fillStyle = 'rgba(245, 243, 238, 0.88)';
        ctx.font = 'italic 22px "Cormorant Garamond", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('WORLD PREMIERE · HONG KONG', scrX + scrW * 0.5, scrY + scrH * 0.52);
        ctx.fillStyle = 'rgba(222, 201, 164, 0.65)';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText('2.39:1 ANAMORPHIC · DCP 4K', scrX + scrW * 0.5, scrY + scrH * 0.66);
        ctx.textAlign = 'left';
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [progressRef, mouseRef]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
};

export const HackathonScrollStage: React.FC<{ onRegister?: () => void }> = ({ onRegister }) => {
  const { t } = useLang();
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  const [progress, setProgress] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const headerOffset = 76;
        const scrollable = Math.max(1, el.offsetHeight - (window.innerHeight - headerOffset));
        const raw = (-rect.top + headerOffset) / scrollable;
        const clamped = clamp(raw, 0, 1);
        progressRef.current = clamped;
        setProgress(clamped);
        const idx = Math.min(PHASES.length - 1, Math.round(clamped * (PHASES.length - 1)));
        setPhaseIdx(idx);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToPhase = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const headerOffset = 76;
    const scrollable = Math.max(1, el.offsetHeight - (window.innerHeight - headerOffset));
    const elTop = el.getBoundingClientRect().top + window.scrollY;
    const targetScrollY = elTop - headerOffset + (idx / (PHASES.length - 1)) * scrollable;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  const current = PHASES[phaseIdx];

  return (
    <section ref={trackRef} className="relative bg-[#08080A] text-[#F5F3EE] h-[420vh]">
      {/* Full-Viewport Pinned Cinema Darkroom Stage */}
      <div
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mouseRef.current = {
            x: (e.clientX - rect.left) / rect.width - 0.5,
            y: (e.clientY - rect.top) / rect.height - 0.5,
          };
        }}
        onMouseLeave={() => {
          mouseRef.current = { x: 0, y: 0 };
        }}
        className="sticky top-[76px] h-[calc(100vh-76px)] min-h-[600px] overflow-hidden flex flex-col justify-between py-10 lg:py-12"
      >
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 flex-1 flex flex-col justify-between gap-6">
          {/* Top Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-[11px] font-numeral tracking-[0.26em] uppercase text-[#C7B087]">
                GLOBAL TOUR · 180-MINUTE LIVE CINEMA
              </div>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal leading-[1.08] text-white">
                {t(L('三小时，一部电影的诞生', '三小時，一部電影的誕生', 'Three Hours. One Film Born Live.'))}
              </h2>
            </div>

            <div className="flex items-center gap-6 shrink-0">
              {onRegister && (
                <button
                  type="button"
                  onClick={onRegister}
                  className="px-6 py-2.5 bg-white text-[#08080A] text-xs tracking-[0.14em] uppercase hover:bg-[#EAE8E3] transition-colors cursor-pointer"
                >
                  {t(L('战队报名', '戰隊報名', 'Enter Squad'))}
                </button>
              )}
              <Link to="/ai-lab?tab=hackathon" className="editorial-link text-xs tracking-wider text-[#C7B087]">
                {t(L('进入数字展厅', '進入數字展廳', 'Digital Hall'))}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Center Pinned Split Stage: Left Story & Live Scrubbed Timecode | Right 3D Generative Art Canvas */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center flex-1 min-h-0">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <div className="font-numeral text-5xl sm:text-6xl lg:text-7xl font-extralight tracking-tight text-[#DEC9A4]">
                  {formatTimecode(progress)}
                </div>
                <div className="text-[11px] font-numeral tracking-[0.2em] uppercase text-white/45">
                  {current.squad}
                </div>
              </div>

              <div key={current.tc} className="space-y-3 pt-4 border-t border-white/10 animate-stage-swap">
                <div className="text-[11px] font-numeral tracking-[0.18em] uppercase text-[#C7B087]">
                  {t(current.figureCaption)}
                </div>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-white leading-snug">
                  {t(current.title)}
                </h3>
                <p className="text-xs sm:text-sm text-white/65 leading-[1.85] max-w-md font-light">
                  {t(current.desc)}
                </p>
              </div>
            </div>

            {/* Right: 60fps 3D Generative Sculpture Canvas */}
            <div className="lg:col-span-7 h-[270px] sm:h-[340px] lg:h-[420px] relative">
              <GenerativeArtStage progressRef={progressRef} mouseRef={mouseRef} />
            </div>
          </div>

          {/* Bottom Interactive Scroll-Synced Timeline Track */}
          <div className="space-y-5 pt-2">
            <div className="relative">
              <div className="h-px bg-white/15 w-full" />
              <div
                className="h-[2px] bg-[#C7B087] absolute top-0 left-0"
                style={{ width: `${progress * 100}%` }}
              />
              <div
                className="w-2.5 h-2.5 rounded-full bg-[#DEC9A4] absolute -top-[4px] -translate-x-1/2 shadow-[0_0_14px_rgba(222,201,164,0.85)]"
                style={{ left: `${progress * 100}%` }}
              />
              <div className="grid grid-cols-5 pt-5 gap-2">
                {PHASES.map((p, idx) => {
                  const active = idx === phaseIdx;
                  const passed = progress >= idx / (PHASES.length - 1) - 0.02;
                  return (
                    <button
                      key={p.tc}
                      type="button"
                      onClick={() => scrollToPhase(idx)}
                      className="text-left group cursor-pointer space-y-1 pr-2"
                    >
                      <div
                        className={`font-numeral text-xs sm:text-sm tracking-wider transition-colors ${
                          active
                            ? 'text-[#DEC9A4] font-medium'
                            : passed
                              ? 'text-white/75'
                              : 'text-white/35 group-hover:text-white/75'
                        }`}
                      >
                        {p.tc}
                      </div>
                      <div
                        className={`text-[11px] sm:text-xs transition-colors ${
                          active ? 'text-white font-medium' : 'text-white/40 group-hover:text-white/75'
                        }`}
                      >
                        {t(p.label)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-numeral tracking-[0.2em] uppercase text-white/35">
              <span>{t(L('向下滚动驱动时间轴，或点击节点直达', '向下滾動驅動時間軸，或點擊節點直達', 'SCROLL TO SCRUB TIMELINE · CLICK ANY CHAPTER'))}</span>
              <span
                className={`inline-flex items-center gap-1.5 transition-opacity duration-500 ${
                  progress > 0.92 ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <span>{Math.round(progress * 100)}%</span>
                <ArrowDown className="w-3 h-3 text-[#C7B087]" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
