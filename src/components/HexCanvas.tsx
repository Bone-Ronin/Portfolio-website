"use client";

import { useEffect, useRef } from "react";

type RGB = { r: number; g: number; b: number };
type Vertex = { x: number; y: number; glow: number };
type Edge = { ax: number; ay: number; bx: number; by: number; vaIdx: number; vbIdx: number };
type Ray = { edge: Edge; t: number; forward: boolean; col: RGB; soft: RGB; speed: number; alpha: number; tail: number };

const SKY:  RGB = { r: 14,  g: 165, b: 233 };
const MINT: RGB = { r: 16,  g: 185, b: 129 };
const SSOFT: RGB = { r: 125, g: 211, b: 252 };
const MSOFT: RGB = { r: 110, g: 231, b: 183 };

const rgb = (c: RGB, a: number) => `rgba(${c.r},${c.g},${c.b},${a})`;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function hexCorners(cx: number, cy: number, r: number) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
  }
  return pts;
}

function buildGrid(W: number, H: number, R: number) {
  const vertices: Vertex[] = [], edges: Edge[] = [];
  const vMap = new Map<string, number>(), eSet = new Set<string>();
  const colStep = R * 1.5, rowStep = R * Math.sqrt(3);
  const cols = Math.ceil(W / colStep) + 3, rows = Math.ceil(H / rowStep) + 3;
  for (let col = -1; col < cols; col++) {
    for (let row = -1; row < rows; row++) {
      const cx = col * colStep;
      const cy = row * rowStep + (col % 2 !== 0 ? rowStep / 2 : 0);
      const vIdxs = hexCorners(cx, cy, R).map(pt => {
        const key = `${Math.round(pt.x)},${Math.round(pt.y)}`;
        if (!vMap.has(key)) { vMap.set(key, vertices.length); vertices.push({ x: pt.x, y: pt.y, glow: 0 }); }
        return vMap.get(key)!;
      });
      for (let i = 0; i < 6; i++) {
        const a = vIdxs[i], b = vIdxs[(i + 1) % 6];
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (!eSet.has(key)) { eSet.add(key); edges.push({ ax: vertices[a].x, ay: vertices[a].y, bx: vertices[b].x, by: vertices[b].y, vaIdx: a, vbIdx: b }); }
      }
    }
  }
  return { vertices, edges };
}

function activity(x: number, y: number, W: number, H: number) {
  const d = (x / W + (1 - y / H)) / 2;
  const t = Math.max(0, Math.min(1, (d - 0.25) / 0.55));
  return t * t * (3 - 2 * t);
}

function spawnRay(edges: Edge[], vertices: Vertex[], W: number, H: number): Ray | null {
  let best: Edge | null = null, bestScore = -1;
  for (let i = 0; i < 25; i++) {
    const e = edges[Math.floor(Math.random() * edges.length)];
    const score = activity((e.ax + e.bx) / 2, (e.ay + e.by) / 2, W, H) * Math.random();
    if (score > bestScore) { bestScore = score; best = e; }
  }
  if (!best || bestScore < 0.04) return null;
  const isMint = Math.random() < 0.45;
  return { edge: best, t: 0, forward: Math.random() < 0.5, col: isMint ? MINT : SKY, soft: isMint ? MSOFT : SSOFT, speed: 0.007 + Math.random() * 0.011, alpha: 0.55 + Math.random() * 0.45, tail: 0.28 + Math.random() * 0.18 };
}

function draw(ctx: CanvasRenderingContext2D, W: number, H: number, vertices: Vertex[], edges: Edge[], rays: Ray[]) {
  for (const e of edges) {
    const act = activity((e.ax + e.bx) / 2, (e.ay + e.by) / 2, W, H);
    if (act < 0.015) continue;
    ctx.beginPath(); ctx.moveTo(e.ax, e.ay); ctx.lineTo(e.bx, e.by);
    ctx.strokeStyle = `rgba(125,211,252,${0.06 + act * 0.14})`; ctx.lineWidth = 0.8; ctx.stroke();
  }
  for (const v of vertices) {
    const act = activity(v.x, v.y, W, H);
    if (act < 0.015) continue;
    const g = Math.max(0, v.glow), baseA = 0.12 + act * 0.18, glowA = baseA + g * 0.7, radius = 2.2 + g * 3.5;
    if (g > 0.05) {
      const grad = ctx.createRadialGradient(v.x, v.y, 0, v.x, v.y, radius * 3);
      const gc = g > 0.5 ? SKY : MINT;
      grad.addColorStop(0, rgb(gc, glowA * 0.9)); grad.addColorStop(0.4, rgb(gc, glowA * 0.3)); grad.addColorStop(1, rgb(gc, 0));
      ctx.beginPath(); ctx.arc(v.x, v.y, radius * 3, 0, Math.PI * 2); ctx.fillStyle = grad; ctx.fill();
    }
    ctx.beginPath(); ctx.arc(v.x, v.y, Math.max(1.2, radius * 0.55), 0, Math.PI * 2);
    ctx.fillStyle = g > 0.05 ? rgb(SKY, Math.min(1, glowA * 1.4)) : `rgba(125,211,252,${baseA})`; ctx.fill();
    v.glow *= 0.94;
  }
  for (let i = rays.length - 1; i >= 0; i--) {
    const ray = rays[i]; ray.t += ray.speed;
    const e = ray.edge, t = ray.forward ? ray.t : 1 - ray.t;
    const hx = lerp(e.ax, e.bx, t), hy = lerp(e.ay, e.by, t);
    const tailT = Math.max(0, t - ray.tail), tx0 = lerp(e.ax, e.bx, tailT), ty0 = lerp(e.ay, e.by, tailT);
    const act = activity(hx, hy, W, H), alpha = ray.alpha * act;
    if (alpha > 0.01) {
      const grad = ctx.createLinearGradient(tx0, ty0, hx, hy);
      grad.addColorStop(0, rgb(ray.col, 0)); grad.addColorStop(0.6, rgb(ray.col, alpha * 0.4)); grad.addColorStop(1, rgb(ray.col, alpha));
      ctx.beginPath(); ctx.moveTo(tx0, ty0); ctx.lineTo(hx, hy); ctx.strokeStyle = grad; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.stroke();
      const hGrad = ctx.createRadialGradient(hx, hy, 0, hx, hy, 7);
      hGrad.addColorStop(0, rgb(ray.soft, alpha * 0.95)); hGrad.addColorStop(0.4, rgb(ray.col, alpha * 0.5)); hGrad.addColorStop(1, rgb(ray.col, 0));
      ctx.beginPath(); ctx.arc(hx, hy, 7, 0, Math.PI * 2); ctx.fillStyle = hGrad; ctx.fill();
    }
    if (ray.t >= 0.9) { const vIdx = ray.forward ? e.vbIdx : e.vaIdx; if (vertices[vIdx]) vertices[vIdx].glow = Math.min(1, (vertices[vIdx].glow || 0) + 0.6 * act); }
    if (ray.t >= 1.05) rays.splice(i, 1);
  }
}

export default function HexCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let W = 0, H = 0, vertices: Vertex[] = [], edges: Edge[] = [], rays: Ray[] = [], animId: number;

    function resize() {
      W = canvas!.width = canvas!.offsetWidth;
      H = canvas!.height = canvas!.offsetHeight;
      const g = buildGrid(W, H, 42); vertices = g.vertices; edges = g.edges; rays = [];
    }

    function frame() {
      ctx.clearRect(0, 0, W, H);
      const bg = ctx.createLinearGradient(W, 0, 0, H);
      bg.addColorStop(0, "rgba(224,246,255,1)"); bg.addColorStop(0.5, "rgba(240,253,250,1)"); bg.addColorStop(1, "rgba(248,252,255,1)");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      draw(ctx, W, H, vertices, edges, rays);
      if (rays.length < 55) { const r = spawnRay(edges, vertices, W, H); if (r) rays.push(r); }
      if (rays.length < 30 && Math.random() < 0.4) { const r = spawnRay(edges, vertices, W, H); if (r) rays.push(r); }
      animId = requestAnimationFrame(frame);
    }

    window.addEventListener("resize", resize);
    resize(); frame();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
}
