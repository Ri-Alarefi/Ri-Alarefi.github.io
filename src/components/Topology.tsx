import { useEffect, useRef } from 'react';
import { useLang } from '../i18n';

// An abstract network: one perimeter node in the middle, four branch nodes around it, and a few endpoints.
// Positions are offsets from the centre in units of the drawing radius. Nothing here maps to a real network.
type Node = { x: number; y: number; r: number; kind: 'core' | 'branch' | 'edge' };
const NODES: Node[] = [
  { x: 0, y: 0, r: 9, kind: 'core' },
  { x: -0.78, y: -0.56, r: 5.5, kind: 'branch' },
  { x: 0.74, y: -0.62, r: 5.5, kind: 'branch' },
  { x: 0.84, y: 0.6, r: 5.5, kind: 'branch' },
  { x: -0.7, y: 0.68, r: 5.5, kind: 'branch' },
  { x: -0.18, y: -1.04, r: 3, kind: 'edge' },
  { x: 1.2, y: -0.04, r: 3, kind: 'edge' },
  { x: 0.2, y: 1.08, r: 3, kind: 'edge' },
  { x: -1.22, y: 0.05, r: 3, kind: 'edge' },
  { x: -0.34, y: 0.4, r: 2.5, kind: 'edge' },
  { x: 0.4, y: -0.28, r: 2.5, kind: 'edge' }
];
const LINKS: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [1, 5], [2, 5], [2, 6], [3, 6], [3, 7], [4, 7], [4, 8], [1, 8],
  [0, 9], [0, 10], [9, 4], [10, 2]
];

const CYAN = '53, 213, 242';
const ICE = '165, 234, 247';

type Packet = { link: number; t: number; speed: number; forward: boolean };

export const Topology = () => {
  const { t, dir } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dirRef = useRef(dir);
  dirRef.current = dir;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const view = { w: 1, h: 1, cx: 0, cy: 0, R: 1, dpr: 1 };
    const pointer = { x: -1e4, y: -1e4, k: 0 };
    const glow = new Float32Array(LINKS.length);
    const packets: Packet[] = Array.from({ length: coarse ? 9 : 16 }, (_, i) => ({
      link: i % LINKS.length,
      t: Math.random(),
      speed: 0.12 + Math.random() * 0.16,
      forward: Math.random() > 0.5
    }));
    let pts: { x: number; y: number }[] = [];
    let raf = 0;
    let last = 0;
    let visible = true;
    let clock = 0;

    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      view.w = rect.width;
      view.h = rect.height;
      view.dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(view.w * view.dpr);
      canvas.height = Math.round(view.h * view.dpr);
      const narrow = view.w < 760;
      const rtl = dirRef.current === 'rtl';
      view.cx = narrow ? view.w * 0.5 : view.w * (rtl ? 0.31 : 0.69);
      view.cy = narrow ? view.h * 0.48 : view.h * 0.5;
      view.R = narrow ? Math.min(view.w * 0.34, view.h * 0.36) : Math.min(view.w * 0.24, view.h * 0.34);
      pts = NODES.map(n => ({ x: view.cx + n.x * view.R, y: view.cy + n.y * view.R }));
    };

    // Distance from a point to a segment, used to light the links near the pointer.
    const segDist = (px: number, py: number, a: { x: number; y: number }, b: { x: number; y: number }) => {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const k = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / (dx * dx + dy * dy)));
      return Math.hypot(px - (a.x + dx * k), py - (a.y + dy * k));
    };

    const draw = (dt: number) => {
      const { dpr } = view;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, view.w, view.h);

      // Soft light behind the core, and faint range rings.
      const halo = ctx.createRadialGradient(view.cx, view.cy, 0, view.cx, view.cy, view.R * 1.25);
      halo.addColorStop(0, `rgba(${CYAN}, 0.16)`);
      halo.addColorStop(1, `rgba(${CYAN}, 0)`);
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, view.w, view.h);
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        ctx.strokeStyle = `rgba(${ICE}, ${0.05 - i * 0.008})`;
        ctx.beginPath();
        ctx.arc(view.cx, view.cy, view.R * (0.42 * i), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Links, brightened near the pointer.
      pointer.k += ((pointer.x > -1e3 ? 1 : 0) - pointer.k) * Math.min(1, dt * 6);
      LINKS.forEach(([a, b], i) => {
        const near = Math.max(0, 1 - segDist(pointer.x, pointer.y, pts[a], pts[b]) / 140) * pointer.k;
        glow[i] += (near - glow[i]) * Math.min(1, dt * 8);
        const g = glow[i];
        ctx.strokeStyle = g > 0.04 ? `rgba(${CYAN}, ${0.16 + g * 0.6})` : `rgba(${ICE}, 0.14)`;
        ctx.lineWidth = 1 + g * 0.8;
        ctx.beginPath();
        ctx.moveTo(pts[a].x, pts[a].y);
        ctx.lineTo(pts[b].x, pts[b].y);
        ctx.stroke();
      });

      // Packets travelling along links.
      ctx.fillStyle = `rgb(${CYAN})`;
      packets.forEach(p => {
        p.t += p.speed * dt;
        if (p.t >= 1) {
          p.t = 0;
          p.link = Math.floor(Math.random() * LINKS.length);
          p.forward = Math.random() > 0.5;
        }
        const [a, b] = LINKS[p.link];
        const from = p.forward ? pts[a] : pts[b];
        const to = p.forward ? pts[b] : pts[a];
        const x = from.x + (to.x - from.x) * p.t;
        const y = from.y + (to.y - from.y) * p.t;
        const fade = Math.sin(Math.PI * p.t);
        ctx.globalAlpha = 0.35 + 0.65 * fade;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Nodes.
      const pulse = reduce ? 0 : (Math.sin(clock * 1.6) + 1) / 2;
      NODES.forEach((n, i) => {
        const { x, y } = pts[i];
        if (n.kind === 'core') {
          ctx.fillStyle = `rgba(${CYAN}, ${0.1 + pulse * 0.08})`;
          ctx.beginPath();
          ctx.arc(x, y, n.r + 10 + pulse * 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgb(${CYAN})`;
          ctx.beginPath();
          ctx.arc(x, y, n.r, 0, Math.PI * 2);
          ctx.fill();
          return;
        }
        ctx.fillStyle = n.kind === 'branch' ? 'rgba(22, 34, 53, 1)' : 'rgba(16, 24, 39, 1)';
        ctx.strokeStyle = `rgba(${ICE}, ${n.kind === 'branch' ? 0.55 : 0.3})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x, y, n.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (n.kind === 'branch') {
          ctx.strokeStyle = `rgba(${ICE}, 0.12)`;
          ctx.beginPath();
          ctx.arc(x, y, n.r + 7, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      clock += dt;
      draw(dt);
      raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (reduce) return draw(1);
      if (!raf && visible && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (reduce) draw(1);
    };
    const onLeave = () => {
      pointer.x = -1e4;
      pointer.y = -1e4;
      if (reduce) draw(1);
    };

    const resizeObserver = new ResizeObserver(() => {
      layout();
      draw(0);
    });
    resizeObserver.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(canvas);
    // Listen on the whole hero so the probe also works while the pointer is over the headline.
    const host: HTMLElement = canvas.closest('section') ?? canvas;
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', wake);
    layout();
    draw(0);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', wake);
    };
  }, [dir]);

  return <canvas ref={canvasRef} className="topology" role="img" aria-label={t.hero.topologyAria} />;
};
