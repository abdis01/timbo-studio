import React, { useEffect, useRef } from 'react';

interface CursorReactiveBenchProps {
  isDark: boolean;
}

interface KineticNode {
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  kind: 'circle' | 'diamond' | 'cross' | 'ring';
}

export const CursorReactiveBench: React.FC<CursorReactiveBenchProps> = ({
  isDark,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = parent.clientWidth || 1280;
    let height = parent.clientHeight || 620;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setupSize = () => {
      width = parent.clientWidth || 1280;
      height = parent.clientHeight || 620;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    setupSize();

    // Seed an asymmetric kinetic constellation of geometric nodes
    const nodes: KineticNode[] = [];
    const cols = 8;
    const rows = 5;
    const kinds: KineticNode['kind'][] = ['circle', 'diamond', 'cross', 'ring'];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Keep central headline zone airy by nudging center nodes outward
        const nx = (c + 0.5) / cols;
        const ny = (r + 0.5) / rows;
        const jitterX = Math.sin(r * 3.1 + c * 1.7) * 0.045;
        const jitterY = Math.cos(c * 2.7 + r * 1.3) * 0.055;
        const px = (nx + jitterX) * width;
        const py = (ny + jitterY) * height;
        nodes.push({
          bx: px,
          by: py,
          x: px,
          y: py,
          vx: 0,
          vy: 0,
          radius: 4 + ((r + c) % 4) * 2.2,
          phase: r * 0.9 + c * 0.65,
          kind: kinds[(r * cols + c) % kinds.length],
        });
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };
    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    parent.addEventListener('pointermove', onPointerMove);
    parent.addEventListener('pointerleave', onPointerLeave);

    const ro = new ResizeObserver(() => {
      const oldW = width;
      const oldH = height;
      setupSize();
      const sx = width / Math.max(1, oldW);
      const sy = height / Math.max(1, oldH);
      for (const n of nodes) {
        n.bx *= sx;
        n.by *= sy;
        n.x *= sx;
        n.y *= sy;
      }
    });
    ro.observe(parent);

    let raf = 0;
    let time = 0;

    const draw = () => {
      time += 0.016;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const dark = isDarkRef.current;
      const primary = dark ? '#22C55E' : '#065F46';
      const accent = dark ? '#2DD4BF' : '#10B981';
      const mutedLine = dark
        ? 'rgba(45, 212, 191, 0.14)'
        : 'rgba(6, 95, 70, 0.11)';

      const ptr = pointerRef.current;

      if (ptr.active) {
        const spot = ctx.createRadialGradient(ptr.x, ptr.y, 6, ptr.x, ptr.y, 240);
        spot.addColorStop(
          0,
          dark ? 'rgba(34, 197, 94, 0.14)' : 'rgba(16, 185, 129, 0.13)'
        );
        spot.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      // Kinetic NotebookLM-style harmonic ribbons reacting to cursor Y
      const cursorNormX = ptr.active ? (ptr.x / width - 0.5) * 2 : 0;
      const cursorNormY = ptr.active ? (ptr.y / height - 0.5) * 2 : 0;

      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const baseY = height * (0.24 + w * 0.26);
        const amp = 18 + w * 9;
        for (let x = 0; x <= width; x += 24) {
          const t = (x / width) * Math.PI * 2.4 + time * (0.45 + w * 0.12);
          const pointerPull = ptr.active
            ? Math.exp(-Math.pow((x - ptr.x) / 220, 2)) * (ptr.y - baseY) * 0.18
            : 0;
          const y =
            baseY +
            Math.sin(t + cursorNormX * 0.8) * amp +
            cursorNormY * 14 +
            pointerPull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = dark
          ? `rgba(34, 197, 94, ${0.12 - w * 0.025})`
          : `rgba(16, 185, 129, ${0.16 - w * 0.03})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Spring-damped cursor physics on constellation nodes
      for (const n of nodes) {
        const driftX = reducedMotion ? 0 : Math.cos(time * 0.7 + n.phase) * 9;
        const driftY = reducedMotion ? 0 : Math.sin(time * 0.8 + n.phase) * 9;
        const targetX = n.bx + driftX;
        const targetY = n.by + driftY;

        // Spring toward home
        n.vx += (targetX - n.x) * 0.045;
        n.vy += (targetY - n.y) * 0.045;

        // Cursor magnetic repulsion / orbital swirl
        if (ptr.active && !reducedMotion) {
          const dx = n.x - ptr.x;
          const dy = n.y - ptr.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 190 && dist > 1) {
            const force = ((190 - dist) / 190) * 1.9;
            n.vx += (dx / dist) * force;
            n.vy += (dy / dist) * force;
          }
        }

        n.vx *= 0.86;
        n.vy *= 0.86;
        n.x += n.vx;
        n.y += n.vy;
      }

      // Neighbor edges
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 24000) {
            ctx.strokeStyle = mutedLine;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }

        // Direct cursor tether lines near pointer
        if (ptr.active) {
          const dx = nodes[i].x - ptr.x;
          const dy = nodes[i].y - ptr.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 165) {
            ctx.strokeStyle = dark
              ? `rgba(45, 212, 191, ${(1 - d / 165) * 0.45})`
              : `rgba(6, 95, 70, ${(1 - d / 165) * 0.35})`;
            ctx.beginPath();
            ctx.moveTo(ptr.x, ptr.y);
            ctx.lineTo(nodes[i].x, nodes[i].y);
            ctx.stroke();
          }
        }
      }

      // Draw crisp geometric node shapes
      for (const n of nodes) {
        const distPtr = ptr.active
          ? Math.hypot(n.x - ptr.x, n.y - ptr.y)
          : 999;
        const near = distPtr < 160;
        ctx.strokeStyle = near ? accent : primary;
        ctx.fillStyle = near ? accent : primary;
        ctx.globalAlpha = near ? 0.85 : 0.42;

        if (n.kind === 'circle') {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else if (n.kind === 'ring') {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 0.85, 0, Math.PI * 2);
          ctx.lineWidth = 1.4;
          ctx.stroke();
        } else if (n.kind === 'diamond') {
          const r = n.radius * 0.85;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y - r);
          ctx.lineTo(n.x + r, n.y);
          ctx.lineTo(n.x, n.y + r);
          ctx.lineTo(n.x - r, n.y);
          ctx.closePath();
          ctx.lineWidth = 1.3;
          ctx.stroke();
        } else {
          const r = n.radius * 0.75;
          ctx.beginPath();
          ctx.moveTo(n.x - r, n.y);
          ctx.lineTo(n.x + r, n.y);
          ctx.moveTo(n.x, n.y - r);
          ctx.lineTo(n.x, n.y + r);
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }

      ctx.restore();
      if (!reducedMotion) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      parent.removeEventListener('pointermove', onPointerMove);
      parent.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="hero-reactive-canvas"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};
