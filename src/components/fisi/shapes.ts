// The outlines the glass on /fisi/signup turns into. Drawn on a 400 x 400 board.
// Every shape has the same four parts, so any one can flow into any other.
import type { EmployerType } from "@/lib/fisi/config";

export type ShapeId = EmployerType | "idle" | "mail";
export type Part = "body" | "a" | "b" | "c";
export const PARTS: Part[] = ["body", "a", "b", "c"];

export interface Shape {
  d: Record<Part, string>;
  /** Fill for the three smaller parts. The body takes the scene colours. */
  fill: Record<"a" | "b" | "c", string>;
  rotate?: number;
}

const INK = "#14263f";
const PANE = "rgba(255,255,255,.82)";
const GOLD = "#f3cf5b";

const circle = (x: number, y: number, r: number) =>
  `M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${r} ${r} 0 0 1 ${x} ${y - r}Z`;
const box = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;

export const SHAPES: Record<ShapeId, Shape> = {
  idle: {
    d: { body: circle(196, 204, 126), a: circle(332, 96, 22), b: circle(70, 318, 16), c: circle(338, 312, 11) },
    fill: { a: GOLD, b: "#8fb4dc", c: "#8fb4dc" },
  },
  // Minibus taxi
  fleet: {
    d: {
      body: "M70 116H268Q298 116 316 142L346 188Q364 198 364 222V270Q364 288 346 288H54Q36 288 36 270V150Q36 116 70 116Z",
      a: circle(108, 288, 35), b: circle(292, 288, 35),
      c: "M76 142H258Q274 142 284 156L304 188Q310 200 296 200H76Q62 200 62 186V156Q62 142 76 142Z",
    },
    fill: { a: INK, b: INK, c: PANE },
  },
  // Sedan
  ehailing: {
    d: {
      body: "M32 238Q32 208 64 201L102 194L144 146Q156 132 178 132H240Q258 132 270 144L314 191L342 199Q368 208 368 238V262Q368 280 350 280H50Q32 280 32 262Z",
      a: circle(108, 280, 35), b: circle(294, 280, 35),
      c: "M170 151H236Q247 151 255 159L284 187Q290 195 279 195H138Q127 195 134 186L156 160Q162 151 170 151Z",
    },
    fill: { a: INK, b: INK, c: PANE },
  },
  // House
  domestic: {
    d: {
      body: "M182 66Q200 50 218 66L350 178Q364 194 344 200H328V314Q328 338 304 338H96Q72 338 72 314V200H56Q36 194 50 178Z",
      a: "M140 236H168Q184 236 184 252V338H124V252Q124 236 140 236Z",
      b: box(218, 236, 66, 54, 12), c: circle(200, 146, 21),
    },
    fill: { a: INK, b: PANE, c: PANE },
  },
  // Hard hat
  contractor: {
    d: {
      body: "M42 274Q42 252 64 252H68Q72 134 168 112Q176 90 200 90Q224 90 232 112Q328 134 332 252H336Q358 252 358 274V280Q358 302 336 302H64Q42 302 42 280Z",
      a: box(118, 158, 20, 74, 10), b: box(262, 158, 20, 74, 10), c: box(182, 104, 36, 130, 16),
    },
    fill: { a: INK, b: INK, c: PANE },
  },
  // Pen nib
  freelancer: {
    d: {
      body: "M200 362Q188 336 146 266Q118 218 134 168L150 104H250L266 168Q282 218 254 266Q212 336 200 362Z",
      a: circle(200, 206, 18), b: box(196, 218, 8, 120, 4), c: box(138, 52, 124, 62, 18),
    },
    fill: { a: INK, b: INK, c: PANE },
    rotate: 32,
  },
  // Envelope, for "check your email"
  mail: {
    d: {
      body: box(42, 104, 316, 204, 30), a: circle(200, 226, 24), b: circle(200, 226, 3),
      c: "M66 116H334Q352 120 338 136L218 230Q200 243 182 230L62 136Q48 120 66 116Z",
    },
    fill: { a: GOLD, b: GOLD, c: PANE },
  },
};
