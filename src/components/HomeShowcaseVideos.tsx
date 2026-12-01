import React, { useEffect, useRef, useState } from 'react';

export type DemoVideoKind = 'overview' | 'physics' | 'calculus' | 'code-graph' | 'learn-ai';

interface HomeShowcaseVideoProps {
  kind?: DemoVideoKind;
  isDark: boolean;
}

const CHAPTERS: Array<{
  id: Exclude<DemoVideoKind, 'overview'>;
  microCaption: string;
}> = [
  { id: 'physics', microCaption: 'Simulate chaotic physics live.' },
  { id: 'calculus', microCaption: 'Plot 3D wave manifolds.' },
  { id: 'code-graph', microCaption: 'Trace shortest network paths.' },
  { id: 'learn-ai', microCaption: 'Study with timbo ai.' },
];

interface PendulumFrame {
  t1: number;
  t2: number;
  w1: number;
  w2: number;
}

function buildDoublePendulumTrajectory(steps: number): PendulumFrame[] {
  const g = 9.81;
  const L1 = 1.0;
  const L2 = 0.95;
  const m1 = 1.2;
  const m2 = 1.0;

  let t1 = 2.08;
  let t2 = 2.62;
  let w1 = 0.0;
  let w2 = 0.25;
  const dt = 0.022;

  const deriv = (a1: number, a2: number, v1: number, v2: number) => {
    const d = a1 - a2;
    const denom = 2 * m1 + m2 - m2 * Math.cos(2 * d);
    const dw1 =
      (-g * (2 * m1 + m2) * Math.sin(a1) -
        m2 * g * Math.sin(a1 - 2 * a2) -
        2 * Math.sin(d) * m2 * (v2 * v2 * L2 + v1 * v1 * L1 * Math.cos(d))) /
      (L1 * denom);
    const dw2 =
      (2 *
        Math.sin(d) *
        (v1 * v1 * L1 * (m1 + m2) +
          g * (m1 + m2) * Math.cos(a1) +
          v2 * v2 * L2 * m2 * Math.cos(d))) /
      (L2 * denom);
    return { dt1: v1, dt2: v2, dw1, dw2 };
  };

  const frames: PendulumFrame[] = [];
  for (let i = 0; i < steps; i++) {
    frames.push({ t1, t2, w1, w2 });
    const k1 = deriv(t1, t2, w1, w2);
    const k2 = deriv(
      t1 + 0.5 * dt * k1.dt1,
      t2 + 0.5 * dt * k1.dt2,
      w1 + 0.5 * dt * k1.dw1,
      w2 + 0.5 * dt * k1.dw2
    );
    const k3 = deriv(
      t1 + 0.5 * dt * k2.dt1,
      t2 + 0.5 * dt * k2.dt2,
      w1 + 0.5 * dt * k2.dw1,
      w2 + 0.5 * dt * k2.dw2
    );
    const k4 = deriv(
      t1 + dt * k3.dt1,
      t2 + dt * k3.dt2,
      w1 + dt * k3.dw1,
      w2 + dt * k3.dw2
    );
    t1 += (dt / 6) * (k1.dt1 + 2 * k2.dt1 + 2 * k3.dt1 + k4.dt1);
    t2 += (dt / 6) * (k1.dt2 + 2 * k2.dt2 + 2 * k3.dt2 + k4.dt2);
    w1 += (dt / 6) * (k1.dw1 + 2 * k2.dw1 + 2 * k3.dw1 + k4.dw1);
    w2 += (dt / 6) * (k1.dw2 + 2 * k2.dw2 + 2 * k3.dw2 + k4.dw2);
  }
  return frames;
}

const PENDULUM_FRAMES = buildDoublePendulumTrajectory(420);

export const HomeShowcaseVideo: React.FC<HomeShowcaseVideoProps> = ({
  kind = 'overview',
  isDark,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);

  const progressRef = useRef(0);
  const darkRef = useRef(isDark);
  const activeIdxRef = useRef(activeChapterIdx);
  const drawRef = useRef<((rawNorm: number) => void) | null>(null);

  darkRef.current = isDark;
  activeIdxRef.current = activeChapterIdx;

  const advanceChapter = () => {
    const nextIdx = (activeIdxRef.current + 1) % CHAPTERS.length;
    setActiveChapterIdx(nextIdx);
    activeIdxRef.current = nextIdx;
    progressRef.current = (nextIdx + 0.2) / CHAPTERS.length;
    drawRef.current?.(progressRef.current);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const W = 960;
    const H = 480;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = W * dpr;
    canvas.height = H * dpr;

    let dotCache: HTMLCanvasElement | null = null;
    let dotCacheDark: boolean | null = null;

    const getDotOverlay = (dark: boolean) => {
      if (dotCache && dotCacheDark === dark) return dotCache;
      const off = document.createElement('canvas');
      off.width = W * dpr;
      off.height = H * dpr;
      const octx = off.getContext('2d');
      if (octx) {
        octx.scale(dpr, dpr);
        octx.fillStyle = dark
          ? 'rgba(255, 255, 255, 0.055)'
          : 'rgba(6, 95, 70, 0.07)';
        for (let x = 28; x < W; x += 28) {
          for (let y = 28; y < H; y += 28) {
            octx.fillRect(x, y, 1, 1);
          }
        }
      }
      dotCache = off;
      dotCacheDark = dark;
      return off;
    };

    let raf = 0;
    let lastTs = performance.now();
    let lastDrawTs = 0;
    let inViewport = true;
    const SCENE_DURATION_SEC = 5.5;
    const TOTAL_LOOP_SEC = SCENE_DURATION_SEC * CHAPTERS.length;
    const FRAME_INTERVAL_MS = 40;

    const observer = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const drawFrame = (rawNorm: number) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dark = darkRef.current;
      const numScenes = CHAPTERS.length;
      const norm = Number.isFinite(rawNorm)
        ? Math.min(0.999999, Math.max(0, rawNorm))
        : 0;
      const sceneIdx =
        kind === 'overview'
          ? Math.min(numScenes - 1, Math.floor(norm * numScenes))
          : Math.max(
              0,
              CHAPTERS.findIndex((c) => c.id === kind)
            );
      const localT = kind === 'overview' ? (norm * numScenes) % 1 : norm;
      const sceneId = CHAPTERS[sceneIdx].id;

      const fadeIn = Math.min(1, localT / 0.08);
      const fadeOut = Math.min(1, (1 - localT) / 0.08);
      const sceneAlpha = kind === 'overview' ? Math.min(fadeIn, fadeOut) : 1;

      ctx.save();
      ctx.scale(dpr, dpr);
      // Transparent background so the canvas blends directly into the page
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(getDotOverlay(dark), 0, 0, W, H);

      const emerald = dark ? '#34D399' : '#065F46';
      const teal = dark ? '#2DD4BF' : '#0D9488';
      const orange = '#F97316';
      const textMain = dark ? '#ECF4F0' : '#0D241A';
      const textMuted = dark ? '#7FA092' : '#517368';
      const hudBg = dark
        ? 'rgba(15, 26, 22, 0.56)'
        : 'rgba(255, 255, 255, 0.58)';
      const hudBorder = dark
        ? 'rgba(255, 255, 255, 0.08)'
        : 'rgba(15, 41, 30, 0.08)';

      ctx.globalAlpha = 0.12 + 0.88 * sceneAlpha;

      if (sceneId === 'physics') {
        const pivotX = 310;
        const pivotY = 172;
        const pxScale = 104;
        const L1 = 1.0;
        const L2 = 0.95;

        const maxIdx = PENDULUM_FRAMES.length - 1;
        const curIdx = Math.floor(localT * maxIdx);
        const trailLen = 68;
        const startIdx = Math.max(0, curIdx - trailLen);

        ctx.strokeStyle = dark
          ? 'rgba(255,255,255,0.06)'
          : 'rgba(6,95,70,0.07)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, L1 * pxScale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, (L1 + L2) * pxScale, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = startIdx + 1; i <= curIdx; i++) {
          const prev = PENDULUM_FRAMES[i - 1];
          const curr = PENDULUM_FRAMES[i];
          const x1p = pivotX + L1 * pxScale * Math.sin(prev.t1);
          const y1p = pivotY + L1 * pxScale * Math.cos(prev.t1);
          const x2p = x1p + L2 * pxScale * Math.sin(prev.t2);
          const y2p = y1p + L2 * pxScale * Math.cos(prev.t2);

          const x1c = pivotX + L1 * pxScale * Math.sin(curr.t1);
          const y1c = pivotY + L1 * pxScale * Math.cos(curr.t1);
          const x2c = x1c + L2 * pxScale * Math.sin(curr.t2);
          const y2c = y1c + L2 * pxScale * Math.cos(curr.t2);

          const ratio = (i - startIdx) / Math.max(1, curIdx - startIdx);
          ctx.strokeStyle = `rgba(249, 115, 22, ${(ratio * ratio * 0.85).toFixed(3)})`;
          ctx.lineWidth = 1 + ratio * 2.4;
          ctx.beginPath();
          ctx.moveTo(x2p, y2p);
          ctx.lineTo(x2c, y2c);
          ctx.stroke();
        }

        const f = PENDULUM_FRAMES[curIdx];
        const x1 = pivotX + L1 * pxScale * Math.sin(f.t1);
        const y1 = pivotY + L1 * pxScale * Math.cos(f.t1);
        const x2 = x1 + L2 * pxScale * Math.sin(f.t2);
        const y2 = y1 + L2 * pxScale * Math.cos(f.t2);

        ctx.strokeStyle = dark ? '#94B8A8' : '#1E3F32';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pivotX, pivotY, 6, 0, Math.PI * 2);
        ctx.fillStyle = textMain;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x1, y1, 10, 0, Math.PI * 2);
        ctx.fillStyle = emerald;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = dark ? '#09100E' : '#F2F6F3';
        ctx.stroke();

        const bobGlow = ctx.createRadialGradient(x2, y2, 2, x2, y2, 28);
        bobGlow.addColorStop(0, 'rgba(249, 115, 22, 0.45)');
        bobGlow.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = bobGlow;
        ctx.beginPath();
        ctx.arc(x2, y2, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x2, y2, 11.5, 0, Math.PI * 2);
        ctx.fillStyle = orange;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = dark ? '#09100E' : '#F2F6F3';
        ctx.stroke();

        // Phase portrait floating directly over transparent stage
        const hudX = 595;
        const hudY = 54;
        const hudW = 315;
        const hudH = 372;

        ctx.fillStyle = hudBg;
        ctx.strokeStyle = hudBorder;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(hudX, hudY, hudW, hudH, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = orange;
        ctx.font = '600 10.5px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText('PHASE SPACE · θ₁ vs ω₁', hudX + 20, hudY + 28);

        const px = hudX + 20;
        const py = hudY + 48;
        const pw = hudW - 40;
        const ph = 212;
        const pcx = px + pw / 2;
        const pcy = py + ph / 2;

        ctx.strokeStyle = dark
          ? 'rgba(255,255,255,0.1)'
          : 'rgba(15,41,30,0.1)';
        ctx.beginPath();
        ctx.moveTo(px, pcy);
        ctx.lineTo(px + pw, pcy);
        ctx.moveTo(pcx, py);
        ctx.lineTo(pcx, py + ph);
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i <= curIdx; i++) {
          const pf = PENDULUM_FRAMES[i];
          const gx = pcx + (pf.t1 / Math.PI) * (pw * 0.42);
          const gy = pcy - (pf.w1 / 6.2) * (ph * 0.42);
          if (i === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        }
        ctx.strokeStyle = teal;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        const curGx = pcx + (f.t1 / Math.PI) * (pw * 0.42);
        const curGy = pcy - (f.w1 / 6.2) * (ph * 0.42);
        ctx.beginPath();
        ctx.arc(curGx, curGy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = orange;
        ctx.fill();

        const rows = [
          ['θ₁ (rad)', `${f.t1.toFixed(3)}`],
          ['θ₂ (rad)', `${f.t2.toFixed(3)}`],
          ['ω₂ (rad/s)', `${f.w2.toFixed(2)}`],
        ];
        rows.forEach(([k, v], rIdx) => {
          const ry = hudY + 288 + rIdx * 26;
          ctx.fillStyle = textMuted;
          ctx.font = '500 11.5px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText(k, hudX + 20, ry);
          ctx.fillStyle = textMain;
          ctx.textAlign = 'right';
          ctx.fillText(v, hudX + hudW - 20, ry);
          ctx.textAlign = 'left';
        });
      } else if (sceneId === 'calculus') {
        const phase = localT * Math.PI * 2;
        const N = 16;
        const range = 3.2;
        const cx = 370;
        const cy = 255;
        const isoX = 56;
        const isoY = 26;
        const zScale = 58;

        const evalZ = (x: number, y: number) => {
          const r = Math.hypot(x, y);
          return (
            1.15 * Math.cos(r * 2.1 - phase) * Math.exp(-0.15 * r * r) +
            0.22 * Math.sin(x * 1.1 + phase * 0.5) * Math.cos(y * 1.1)
          );
        };

        const project = (x: number, y: number, z: number) => ({
          sx: cx + (x - y) * isoX,
          sy: cy + (x + y) * isoY - z * zScale,
        });

        const cells: Array<{
          depth: number;
          pts: Array<{ sx: number; sy: number }>;
          zAvg: number;
        }> = [];

        const step = (range * 2) / N;
        for (let ix = 0; ix < N; ix++) {
          for (let iy = 0; iy < N; iy++) {
            const x0 = -range + ix * step;
            const y0 = -range + iy * step;
            const x1 = x0 + step;
            const y1 = y0 + step;

            const z00 = evalZ(x0, y0);
            const z10 = evalZ(x1, y0);
            const z11 = evalZ(x1, y1);
            const z01 = evalZ(x0, y1);

            cells.push({
              depth: x0 + y0,
              zAvg: (z00 + z10 + z11 + z01) / 4,
              pts: [
                project(x0, y0, z00),
                project(x1, y0, z10),
                project(x1, y1, z11),
                project(x0, y1, z01),
              ],
            });
          }
        }
        cells.sort((a, b) => a.depth - b.depth);

        cells.forEach(({ pts, zAvg }) => {
          const norm = Math.max(0, Math.min(1, (zAvg + 0.7) / 1.75));
          ctx.beginPath();
          ctx.moveTo(pts[0].sx, pts[0].sy);
          ctx.lineTo(pts[1].sx, pts[1].sy);
          ctx.lineTo(pts[2].sx, pts[2].sy);
          ctx.lineTo(pts[3].sx, pts[3].sy);
          ctx.closePath();

          if (norm > 0.72) {
            ctx.fillStyle = `rgba(249, 115, 22, ${(0.24 + norm * 0.42).toFixed(2)})`;
          } else {
            ctx.fillStyle = dark
              ? `rgba(16, 185, 129, ${(0.1 + norm * 0.36).toFixed(2)})`
              : `rgba(6, 95, 70, ${(0.08 + norm * 0.32).toFixed(2)})`;
          }
          ctx.fill();

          ctx.strokeStyle = dark
            ? 'rgba(167, 243, 208, 0.22)'
            : 'rgba(6, 95, 70, 0.22)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        });

        const px = 1.05 * Math.cos(phase * 0.5);
        const py = 1.05 * Math.sin(phase * 0.5);
        const pz = evalZ(px, py);
        const eps = 0.05;
        const dzdx = (evalZ(px + eps, py) - evalZ(px - eps, py)) / (2 * eps);
        const dzdy = (evalZ(px, py + eps) - evalZ(px, py - eps)) / (2 * eps);

        const pBase = project(px, py, pz);
        const pTip = project(px - dzdx * 0.28, py - dzdy * 0.28, pz + 0.65);

        ctx.strokeStyle = orange;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(pBase.sx, pBase.sy);
        ctx.lineTo(pTip.sx, pTip.sy);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pBase.sx, pBase.sy, 5, 0, Math.PI * 2);
        ctx.fillStyle = orange;
        ctx.fill();

        const hudX = 675;
        const hudY = 62;
        const hudW = 235;
        const hudH = 224;
        ctx.fillStyle = hudBg;
        ctx.strokeStyle = hudBorder;
        ctx.beginPath();
        ctx.roundRect(hudX, hudY, hudW, hudH, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = orange;
        ctx.font = '600 10.5px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText('SCALAR FIELD · z = f(x, y)', hudX + 18, hudY + 28);

        ctx.fillStyle = textMain;
        ctx.font = '600 13px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText('cos(2.1r - ωt) · e^(-0.15r²)', hudX + 18, hudY + 54);

        const metrics = [
          ['x', px.toFixed(2)],
          ['y', py.toFixed(2)],
          ['z(x,y)', pz.toFixed(3)],
          ['∂z/∂x', dzdx.toFixed(3)],
          ['∂z/∂y', dzdy.toFixed(3)],
        ];
        metrics.forEach(([k, v], i) => {
          const ry = hudY + 88 + i * 26;
          ctx.fillStyle = textMuted;
          ctx.font = '500 11.5px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText(k, hudX + 18, ry);
          ctx.fillStyle = textMain;
          ctx.textAlign = 'right';
          ctx.fillText(v, hudX + hudW - 18, ry);
          ctx.textAlign = 'left';
        });
      } else if (sceneId === 'code-graph') {
        const nodes = [
          { id: 'S', x: 105, y: 240 },
          { id: 'A', x: 205, y: 120 },
          { id: 'B', x: 225, y: 340 },
          { id: 'C', x: 345, y: 100 },
          { id: 'D', x: 350, y: 235 },
          { id: 'E', x: 375, y: 370 },
          { id: 'F', x: 495, y: 155 },
          { id: 'G', x: 505, y: 305 },
          { id: 'T', x: 615, y: 225 },
        ];

        const edges: Array<[number, number, number, boolean]> = [
          [0, 1, 3, false],
          [0, 2, 2, true],
          [1, 3, 4, false],
          [1, 4, 3, false],
          [2, 4, 2, true],
          [2, 5, 4, false],
          [3, 6, 3, false],
          [4, 6, 3, true],
          [4, 7, 4, false],
          [5, 7, 5, false],
          [6, 8, 2, true],
          [7, 8, 3, false],
        ];

        const spEdges = [1, 4, 7, 10];
        const progressNodes = localT * 5.2;

        edges.forEach(([u, v, w, isSp], eIdx) => {
          const nu = nodes[u];
          const nv = nodes[v];
          const spOrder = spEdges.indexOf(eIdx);
          const lit = isSp && progressNodes >= spOrder + 0.4;

          ctx.strokeStyle = lit
            ? orange
            : dark
              ? 'rgba(255, 255, 255, 0.14)'
              : 'rgba(15, 41, 30, 0.14)';
          ctx.lineWidth = lit ? 3 : 1.3;
          ctx.beginPath();
          ctx.moveTo(nu.x, nu.y);
          ctx.lineTo(nv.x, nv.y);
          ctx.stroke();

          if (lit && spOrder >= 0) {
            const segT = (localT * 3.5 - spOrder * 0.25) % 1;
            if (segT >= 0 && segT <= 1) {
              const px = nu.x + (nv.x - nu.x) * segT;
              const py = nu.y + (nv.y - nu.y) * segT;
              ctx.beginPath();
              ctx.arc(px, py, 4.5, 0, Math.PI * 2);
              ctx.fillStyle = '#FFFFFF';
              ctx.fill();
            }
          }

          const mx = (nu.x + nv.x) / 2;
          const my = (nu.y + nv.y) / 2;
          ctx.fillStyle = lit ? orange : textMuted;
          ctx.font = '600 10.5px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText(String(w), mx + 4, my - 5);
        });

        const settledIds = [0, 2, 4, 6, 8];
        nodes.forEach((n, idx) => {
          const spPos = settledIds.indexOf(idx);
          const isActive = spPos >= 0 && progressNodes >= spPos;
          const r = isActive ? 19 : 16;

          if (isActive) {
            const halo = ctx.createRadialGradient(n.x, n.y, 6, n.x, n.y, 32);
            halo.addColorStop(0, 'rgba(249, 115, 22, 0.34)');
            halo.addColorStop(1, 'rgba(249, 115, 22, 0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(n.x, n.y, 32, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
          ctx.fillStyle = isActive
            ? orange
            : dark
              ? '#172822'
              : '#FFFFFF';
          ctx.fill();
          ctx.lineWidth = isActive ? 2 : 1.5;
          ctx.strokeStyle = isActive ? '#FFFFFF' : emerald;
          ctx.stroke();

          ctx.fillStyle = isActive ? '#FFFFFF' : textMain;
          ctx.font = '700 12px -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(n.id, n.x, n.y + 4);
          ctx.textAlign = 'left';
        });

        const hudX = 670;
        const hudY = 54;
        const hudW = 244;
        const hudH = 372;
        ctx.fillStyle = hudBg;
        ctx.strokeStyle = hudBorder;
        ctx.beginPath();
        ctx.roundRect(hudX, hudY, hudW, hudH, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = orange;
        ctx.font = '600 10.5px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText('DIJKSTRA TRACE · S → T', hudX + 18, hudY + 28);

        const traceRows = [
          { node: 'S', dist: '0', state: 'Source' },
          { node: 'B', dist: '2', state: 'Relaxed' },
          { node: 'D', dist: '4', state: 'Relaxed' },
          { node: 'F', dist: '7', state: 'Relaxed' },
          { node: 'T', dist: '9', state: 'Target' },
        ];
        traceRows.forEach((row, i) => {
          const ry = hudY + 74 + i * 44;
          const activeRow = progressNodes >= i;
          ctx.fillStyle = activeRow
            ? 'rgba(249, 115, 22, 0.14)'
            : dark
              ? 'rgba(255,255,255,0.03)'
              : 'rgba(15,41,30,0.04)';
          ctx.beginPath();
          ctx.roundRect(hudX + 16, ry - 18, hudW - 32, 34, 8);
          ctx.fill();

          ctx.fillStyle = activeRow ? orange : textMuted;
          ctx.font = '700 12px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText(`node ${row.node}`, hudX + 26, ry + 3);

          ctx.fillStyle = textMain;
          ctx.textAlign = 'right';
          ctx.fillText(`d=${row.dist} · ${row.state}`, hudX + hudW - 26, ry + 3);
          ctx.textAlign = 'left';
        });

        ctx.fillStyle = emerald;
        ctx.font = '600 11.5px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText('Total Cost: 9 · O((V+E) log V)', hudX + 18, hudY + 332);
      } else {
        // Wave interference + timbo ai blending without outer frames
        const s1 = { x: 185, y: H * 0.41 };
        const s2 = { x: 185, y: H * 0.59 };
        const waveShift = (localT * 4) % 1;

        for (let k = 0; k < 12; k++) {
          const r = (k + waveShift) * 28;
          const alpha = Math.max(0.04, 0.52 - r / 390);
          ctx.strokeStyle = dark
            ? `rgba(45, 212, 191, ${alpha.toFixed(2)})`
            : `rgba(6, 95, 70, ${alpha.toFixed(2)})`;
          ctx.lineWidth = 1.5;

          ctx.beginPath();
          ctx.arc(s1.x, s1.y, r, -Math.PI / 2.2, Math.PI / 2.2);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(s2.x, s2.y, r, -Math.PI / 2.2, Math.PI / 2.2);
          ctx.stroke();
        }

        const screenX = 520;
        ctx.beginPath();
        for (let py = 72; py <= H - 72; py += 2) {
          const dy = py - H / 2;
          const intensity = Math.pow(Math.cos(dy * 0.068), 2);
          const ix = screenX + intensity * 62;
          if (py === 72) ctx.moveTo(ix, py);
          else ctx.lineTo(ix, py);
        }
        ctx.strokeStyle = orange;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        ctx.strokeStyle = textMain;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(s1.x, 76);
        ctx.lineTo(s1.x, s1.y - 8);
        ctx.moveTo(s1.x, s1.y + 8);
        ctx.lineTo(s1.x, s2.y - 8);
        ctx.moveTo(s1.x, s2.y + 8);
        ctx.lineTo(s1.x, H - 76);
        ctx.stroke();

        const ax = 664;
        const ay = 78;
        const aw = 248;
        const ah = H - 156;
        ctx.fillStyle = hudBg;
        ctx.strokeStyle = hudBorder;
        ctx.beginPath();
        ctx.roundRect(ax, ay, aw, ah, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = orange;
        ctx.font = '600 10.5px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText('timbo ai', ax + 20, ay + 30);

        ctx.fillStyle = orange;
        ctx.beginPath();
        ctx.roundRect(ax + 34, ay + 52, aw - 54, 38, 10);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '500 11.5px -apple-system, sans-serif';
        ctx.fillText('Derive fringe spacing Δy?', ax + 48, ay + 75);

        const lines = [
          'd sinθ = mλ',
          'yₘ ≈ mλD / d',
          'Δy = λD / d = 3.0 mm',
        ];
        const reveal = Math.min(lines.length, Math.max(1, Math.ceil(localT * 4.2)));
        for (let i = 0; i < reveal; i++) {
          ctx.fillStyle = i === 2 ? orange : textMain;
          ctx.font =
            i === 2
              ? '700 12.5px ui-monospace, SFMono-Regular, monospace'
              : '500 12px -apple-system, sans-serif';
          ctx.fillText(lines[i], ax + 22, ay + 132 + i * 34);
        }
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min((now - lastTs) / 1000, 0.1));
      lastTs = now;
      if (inViewport && !reducedMotion) {
        progressRef.current =
          (progressRef.current + dt / TOTAL_LOOP_SEC) % 1;
        const computedIdx = Math.min(
          CHAPTERS.length - 1,
          Math.floor(progressRef.current * CHAPTERS.length)
        );
        if (computedIdx !== activeIdxRef.current) {
          activeIdxRef.current = computedIdx;
          setActiveChapterIdx(computedIdx);
        }

        if (now - lastDrawTs >= FRAME_INTERVAL_MS) {
          lastDrawTs = now;
          drawFrame(progressRef.current);
        }
      }
      if (!reducedMotion) {
        raf = requestAnimationFrame(tick);
      }
    };

    drawRef.current = drawFrame;
    drawFrame(progressRef.current);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      drawRef.current = null;
    };
  }, [kind]);

  const activeChapter = CHAPTERS[activeChapterIdx] ?? CHAPTERS[0];

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
      {/* <= 5-word display caption */}
      <p
        className="md:col-span-4 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-center md:text-left text-balance leading-tight"
        style={{ color: 'var(--text-main)' }}
      >
        {activeChapter.microCaption}
      </p>

      {/* Borderless transparent canvas softly feathered into page background */}
      <button
        type="button"
        onClick={advanceChapter}
        aria-label={`${activeChapter.microCaption} Click to switch preview`}
        className="md:col-span-8 relative aspect-[960/480] w-full overflow-hidden bg-transparent border-0 p-0 focus:outline-none"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 94% 92% at 50% 50%, #000 74%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 94% 92% at 50% 50%, #000 74%, transparent 100%)',
        }}
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
      </button>
    </div>
  );
};
