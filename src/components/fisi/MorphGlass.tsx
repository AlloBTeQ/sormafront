"use client";

// The one showpiece on /fisi/signup: a drop of glass that flows into a taxi, a
// car, a house, a hard hat or a pen nib. Every outline is a ring of points on
// its own small spring, so a change part-way through simply bends the way.
// Plain SVG, no library: this page is opened on phones that pay for data.
import { useEffect, useRef } from "react";
import { PARTS, SHAPES, type Part, type ShapeId } from "./shapes";

const COUNT: Record<Part, number> = { body: 220, a: 60, b: 60, c: 90 };
type Ring = Float32Array; // x0, y0, x1, y1 …

const cache = new Map<string, Ring>();

function sample(id: ShapeId, part: Part): Ring {
  const key = `${id}:${part}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const n = COUNT[part];
  const { d, rotate = 0 } = SHAPES[id];
  const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
  el.setAttribute("d", d[part]);
  const len = el.getTotalLength();
  const cos = Math.cos((rotate * Math.PI) / 180), sin = Math.sin((rotate * Math.PI) / 180);
  const raw = new Float32Array(n * 2);
  let cx = 0, cy = 0;
  for (let i = 0; i < n; i++) {
    const p = el.getPointAtLength((i / n) * len);
    const x = 200 + (p.x - 200) * cos - (p.y - 200) * sin;
    const y = 200 + (p.x - 200) * sin + (p.y - 200) * cos;
    raw[i * 2] = x; raw[i * 2 + 1] = y; cx += x / n; cy += y / n;
  }
  // Start every ring at its topmost middle, so points travel short, uncrossed paths.
  let start = 0, best = Infinity;
  for (let i = 0; i < n; i++) {
    const a = Math.abs(Math.atan2(raw[i * 2] - cx, cy - raw[i * 2 + 1]));
    if (a < best) { best = a; start = i; }
  }
  const out = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const j = (start + i) % n;
    out[i * 2] = raw[j * 2]; out[i * 2 + 1] = raw[j * 2 + 1];
  }
  cache.set(key, out);
  return out;
}

const toPath = (r: Ring) => {
  let s = `M${r[0].toFixed(1)} ${r[1].toFixed(1)}`;
  for (let i = 2; i < r.length; i += 2) s += `L${r[i].toFixed(1)} ${r[i + 1].toFixed(1)}`;
  return s + "Z";
};

export default function MorphGlass({ shape, busy = false }: { shape: ShapeId; busy?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const light = useRef<SVGFEPointLightElement>(null);
  const paths = useRef<Partial<Record<Part, SVGPathElement | null>>>({});
  const pos = useRef<Partial<Record<Part, Ring>>>({});
  const vel = useRef<Partial<Record<Part, Ring>>>({});
  const raf = useRef(0);
  const wake = useRef<() => void>(() => {});
  const id: ShapeId = busy ? "idle" : shape;

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const breathing = id === "idle" && !still;
    let last = performance.now();

    const frame = (now: number) => {
      // A frame's own time can be earlier than the moment we asked for it. On a slow
      // phone that made time run backwards and threw the shape apart.
      const dt = Math.min(Math.max((now - last) / 16.67, 0), 2);
      last = now;
      let moving = false;
      for (const part of PARTS) {
        const goal = sample(id, part);
        const p = (pos.current[part] ??= sample("idle", part).slice());
        const v = (vel.current[part] ??= new Float32Array(p.length));
        const n = p.length / 2;
        for (let i = 0; i < n; i++) {
          let gx = goal[i * 2], gy = goal[i * 2 + 1];
          if (breathing) {
            const a = (i / n) * Math.PI * 2, t = now / 1000;
            const swell = part === "body"
              ? 9 * Math.sin(a * 2 + t * 1.1) + 7 * Math.sin(a * 3 - t * 0.8)
              : 0;
            const drift = part === "body" ? 0 : 7;
            gx += Math.sin(a) * swell + drift * Math.sin(t * 0.9 + part.charCodeAt(0));
            gy += -Math.cos(a) * swell + drift * Math.cos(t * 0.7 + part.charCodeAt(0));
          }
          // Uneven stiffness round the body is what makes it read as liquid. The small
          // parts travel too far for that and would tear, so they move as one.
          const k = part === "body" ? 0.055 + 0.025 * Math.sin((i / n) * Math.PI * 4) : 0.07;
          for (const [o, g] of [[i * 2, gx], [i * 2 + 1, gy]] as const) {
            if (still) { p[o] = g; v[o] = 0; continue; }
            v[o] = (v[o] + (g - p[o]) * k * dt) * Math.pow(0.8, dt);
            p[o] += v[o] * dt;
            if (Math.abs(v[o]) > 0.02 || Math.abs(g - p[o]) > 0.1) moving = true;
          }
        }
        paths.current[part]?.setAttribute("d", toPath(p));
      }
      raf.current = moving || breathing ? requestAnimationFrame(frame) : 0;
    };

    wake.current = () => {
      if (raf.current) return;
      last = performance.now();
      raf.current = requestAnimationFrame(frame);
    };
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf.current); raf.current = 0; };
  }, [id]);

  // The light on the glass follows the pointer anywhere on the page.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let queued = 0;
    const move = (e: PointerEvent) => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        const box = svg.current?.getBoundingClientRect();
        if (!box?.width) return;
        const x = Math.max(-80, Math.min(480, ((e.clientX - box.left) / box.width) * 400));
        const y = Math.max(-140, Math.min(300, ((e.clientY - box.top) / box.height) * 400));
        light.current?.setAttribute("x", x.toFixed(0));
        light.current?.setAttribute("y", y.toFixed(0));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(queued); };
  }, []);

  // Touch it and it gives.
  const poke = (e: React.PointerEvent<SVGSVGElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * 400, py = ((e.clientY - box.top) / box.height) * 400;
    for (const part of PARTS) {
      const p = pos.current[part], v = vel.current[part];
      if (!p || !v) continue;
      for (let o = 0; o < p.length; o += 2) {
        const dx = p[o] - px, dy = p[o + 1] - py, dist = Math.hypot(dx, dy) || 1;
        const push = 16 * Math.exp(-dist / 90);
        v[o] += (dx / dist) * push; v[o + 1] += (dy / dist) * push;
      }
    }
    wake.current();
  };

  const { fill } = SHAPES[id];
  return (
    <svg ref={svg} className="su-morph" viewBox="0 0 400 400" aria-hidden="true" onPointerDown={poke}>
      <defs>
        <linearGradient id="su-body" x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" className="su-stop-1" /><stop offset="1" className="su-stop-2" />
        </linearGradient>
        <filter id="su-gel" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="bump" />
          <feSpecularLighting in="bump" surfaceScale="8" specularConstant=".95" specularExponent="26" lightingColor="#fff" result="shine">
            <fePointLight ref={light} x="90" y="-60" z="230" />
          </feSpecularLighting>
          <feComposite in="shine" in2="SourceAlpha" operator="in" result="shine" />
          <feComposite in="SourceGraphic" in2="shine" operator="arithmetic" k1="0" k2="1" k3=".9" k4="0" />
        </filter>
      </defs>
      <g filter="url(#su-gel)">
        {PARTS.map((part) => (
          <path
            key={part}
            ref={(el) => { paths.current[part] = el; }}
            d={SHAPES.idle.d[part]}
            style={{ fill: part === "body" ? "url(#su-body)" : fill[part] }}
          />
        ))}
      </g>
    </svg>
  );
}
