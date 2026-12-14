"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/* The ICIS world map (home, Recognition section).

   At rest it shows everything: all three ranked regions in red and every rank
   on the map (lg) or in cards under it (smaller screens), so nothing depends
   on interaction. Interaction only adds to it:
   - hover a region (on the map or its rank): that region stays red and lifts,
     the other two fade, a route draws from Mumbai HQ to it, and its rank
     "climbs" into place;
   - hover the worldwide rank or Mumbai HQ: routes to all three regions;
   - a soft light follows the cursor across the map.
   On touch, tapping a rank or a region does the same (tap again to clear).
   Keyboard focus on a rank does it too. Reduced motion: no drawing, rolling
   or pulsing; the highlight still works.

   Regions are separate SVG layers (site.ts `regions[].layer`) over a grey
   base, so each can react on its own. Hovering is hit-tested against those
   same layers, drawn once into a small offscreen canvas. */

type Region = {
  name: string;
  rank: number;
  label: { x: number; y: number; align?: "right" };
  layer: string;
  anchor: { x: number; y: number };
};
type World = {
  base: string;
  aspect: number;
  hq: { x: number; y: number };
  worldwide: { x: number; y: number };
};
/** A region index, "all" (worldwide rank / Mumbai HQ), or nothing. */
type Active = number | "all" | null;

const LABEL =
  "font-medium uppercase leading-snug tracking-[0.14em] text-[11px] lg:text-[clamp(10px,0.9cqw,12px)]";
const VB_W = 1000;
const HIT_W = 500; // hit-test canvas width (px)

/** A gentle arc from a to b (viewBox units), bowing upwards. */
function arc(a: { x: number; y: number }, b: { x: number; y: number }) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  let nx = -dy / len;
  let ny = dx / len;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const k = len * 0.28;
  const cx = (a.x + b.x) / 2 + nx * k;
  const cy = (a.y + b.y) / 2 + ny * k;
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

/** The rank, which counts down into place ("climbing the table") each time
 *  its region is picked. Renders the real value on the server and at rest. */
function Rank({ value, run, still }: { value: number; run: boolean; still: boolean }) {
  const [n, setN] = useState(value);
  useEffect(() => {
    if (!run || still) {
      setN(value);
      return;
    }
    const digits = String(value).length;
    const start = Math.min(value + Math.max(4, Math.round(value * 0.35)), 10 ** digits - 1);
    const t0 = performance.now();
    const dur = 650;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setN(Math.round(start - (start - value) * e));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, still, value]);
  return (
    <>
      <span className="sr-only">Rank #{value}</span>
      <span aria-hidden>#{n}</span>
    </>
  );
}

export default function RecognitionMap({
  regions,
  rank,
  year,
  world,
}: {
  regions: Region[];
  rank: number;
  year: string;
  world: World;
}) {
  const still = useReducedMotion() ?? false;
  const [active, setActive] = useState<Active>(null);
  const tileRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const hit = useRef<{ w: number; h: number; data: Uint8Array } | null>(null);
  const building = useRef(false);
  const clearTimer = useRef<number | undefined>(undefined);
  const lastPointer = useRef<string>("mouse");

  // SVG units per CSS pixel, so routes and markers keep a constant on-screen
  // size whether the map is 310px (phone) or 1250px wide.
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = mapRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      if (w) setK(VB_W / w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const VB_H = VB_W / world.aspect;
  const pt = (p: { x: number; y: number }) => ({ x: (p.x / 100) * VB_W, y: (p.y / 100) * VB_H });
  const hq = pt(world.hq);

  /* Draw each region layer into one small label map (0 = none, i + 1 = region i). */
  const buildHit = useCallback(() => {
    if (hit.current || building.current) return;
    building.current = true;
    const w = HIT_W;
    const h = Math.round(HIT_W / world.aspect);
    const data = new Uint8Array(w * h);
    Promise.all(
      regions.map(
        (g, i) =>
          new Promise<void>((done) => {
            const img = new window.Image();
            img.onload = () => {
              try {
                const c = document.createElement("canvas");
                c.width = w;
                c.height = h;
                const ctx = c.getContext("2d", { willReadFrequently: true });
                if (ctx) {
                  ctx.drawImage(img, 0, 0, w, h);
                  const px = ctx.getImageData(0, 0, w, h).data;
                  for (let p = 0; p < w * h; p++) if (px[p * 4 + 3] > 40) data[p] = i + 1;
                }
              } catch {
                /* no hit-testing: ranks still work */
              }
              done();
            };
            img.onerror = () => done();
            img.src = g.layer;
          }),
      ),
    ).then(() => {
      hit.current = { w, h, data };
    });
  }, [regions, world.aspect]);

  /* Which region (or HQ) is under a viewport point over the map, if any. */
  const regionAt = useCallback(
    (clientX: number, clientY: number): Active => {
      const box = mapRef.current?.getBoundingClientRect();
      if (!box) return null;
      const fx = (clientX - box.left) / box.width;
      const fy = (clientY - box.top) / box.height;
      if (fx < 0 || fx > 1 || fy < 0 || fy > 1) return null;
      if (Math.hypot((fx - world.hq.x / 100) * box.width, (fy - world.hq.y / 100) * box.height) < 14) return "all";
      const m = hit.current;
      if (!m) return null;
      const x = Math.round(fx * (m.w - 1));
      const y = Math.round(fy * (m.h - 1));
      for (let r = 0; r <= 2; r++)
        for (let dy = -r; dy <= r; dy++)
          for (let dx = -r; dx <= r; dx++) {
            const xx = x + dx;
            const yy = y + dy;
            if (xx < 0 || yy < 0 || xx >= m.w || yy >= m.h) continue;
            const v = m.data[yy * m.w + xx];
            if (v) return v - 1;
          }
      return null;
    },
    [world.hq.x, world.hq.y],
  );

  /** What the pointer is on: a rank / HQ tag (data-key), else the map. */
  const targetOf = (e: ReactMouseEvent<HTMLDivElement>): Active => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-key]");
    if (el) return el.dataset.key === "all" ? "all" : Number(el.dataset.key);
    return regionAt(e.clientX, e.clientY);
  };

  const pick = (a: Active) => {
    window.clearTimeout(clearTimer.current);
    if (a !== null) setActive(a);
    // Brief grace before clearing, so crossing a coastline doesn't flicker.
    else clearTimer.current = window.setTimeout(() => setActive(null), 140);
  };

  useEffect(() => () => window.clearTimeout(clearTimer.current), []);

  // Get the hit map ready soon after load, so the first tap already works.
  useEffect(() => {
    const t = window.setTimeout(buildHit, 1500);
    return () => window.clearTimeout(t);
  }, [buildHit]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    lastPointer.current = e.pointerType;
    if (e.pointerType !== "mouse") return;
    const tile = tileRef.current;
    if (tile) {
      const b = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", `${e.clientX - b.left}px`);
      tile.style.setProperty("--my", `${e.clientY - b.top}px`);
    }
    pick(targetOf(e));
  };

  const onLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") pick(null);
  };

  /* Touch / pen: tap to pick, tap the same thing (or empty sea) to clear. */
  const onTap = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (lastPointer.current === "mouse") return;
    buildHit();
    const a = targetOf(e);
    window.clearTimeout(clearTimer.current);
    setActive((cur) => (a === null || a === cur ? null : a));
  };

  const lit = (i: number) => active === i || active === "all";
  const dimmed = (i: number) => typeof active === "number" && active !== i;
  const routes = regions
    .map((g, i) => ({ i, d: arc(hq, pt(g.anchor)), end: pt(g.anchor) }))
    .filter((r) => lit(r.i));

  const ranks: { key: "all" | number; name: string; rank: number; big?: boolean; right?: boolean; style: CSSProperties }[] = [
    { key: "all", name: "Worldwide", rank, big: true, style: { left: `${world.worldwide.x}%`, top: `${world.worldwide.y}%` } },
    ...regions.map((g, i) => ({
      key: i,
      name: g.name,
      rank: g.rank,
      right: g.label.align === "right",
      style:
        g.label.align === "right"
          ? { right: `${100 - g.label.x}%`, top: `${g.label.y}%` }
          : { left: `${g.label.x}%`, top: `${g.label.y}%` },
    })),
  ];

  return (
    <div>
      <div
        ref={tileRef}
        onPointerEnter={buildHit}
        onPointerDown={(e) => {
          lastPointer.current = e.pointerType;
        }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={onTap}
        className="group/map relative overflow-hidden bg-[#EFF1F0] p-5 sm:p-8 lg:p-12"
      >
        {/* Cursor light (mouse only) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover/map:opacity-100"
          style={{
            background:
              "radial-gradient(560px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.9), rgba(255,255,255,0) 70%)",
          }}
        />

        <div className="relative [container-type:inline-size]">
          <div ref={mapRef} className="relative w-full" style={{ aspectRatio: world.aspect }}>
            <Image
              src={world.base}
              alt="World map with Asia-Pacific, the Middle East & Africa and North America highlighted in red"
              fill
              unoptimized
              className="object-contain"
            />
            {regions.map((g, i) => (
              <Image
                key={g.layer}
                src={g.layer}
                alt=""
                fill
                unoptimized
                className="object-contain transition-[opacity,filter] duration-500 ease-out"
                style={{
                  opacity: dimmed(i) ? 0.22 : 1,
                  filter:
                    active === i ? "drop-shadow(0 10px 16px rgba(225,27,34,0.35))" : "drop-shadow(0 0 0 rgba(225,27,34,0))",
                }}
              />
            ))}

            {/* Routes from Mumbai HQ to the picked region(s) */}
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              viewBox={`0 0 ${VB_W} ${VB_H}`}
            >
              <AnimatePresence>
                {routes.map((r) => (
                  <motion.g key={r.i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                    <motion.path
                      d={r.d}
                      fill="none"
                      stroke="#3C3C3C"
                      strokeWidth={1.6 * k}
                      strokeLinecap="round"
                      initial={still ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {!still && (
                      <circle r={3.6 * k} fill="#E11B22" stroke="#fff" strokeWidth={1.4 * k}>
                        <animateMotion dur="2.4s" repeatCount="indefinite" path={r.d} />
                      </circle>
                    )}
                    {!still && (
                      <circle cx={r.end.x} cy={r.end.y} r={5 * k} fill="none" stroke="#fff" strokeWidth={1.5 * k}>
                        <animate attributeName="r" values={`${5 * k};${16 * k}`} dur="1.6s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.9;0" dur="1.6s" repeatCount="indefinite" />
                      </circle>
                    )}
                    <circle cx={r.end.x} cy={r.end.y} r={4.5 * k} fill="#fff" stroke="#3C3C3C" strokeWidth={2 * k} />
                  </motion.g>
                ))}
              </AnimatePresence>
            </svg>

            {/* Mumbai HQ: a white marker on red India; on lg a short leader
                runs to a tag in the open Indian Ocean below it. */}
            <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1={world.hq.x} y1={world.hq.y} x2={world.hq.x - 2} y2={world.hq.y + 12} stroke="#3C3C3C" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="pointer-events-none absolute" style={{ left: `${world.hq.x}%`, top: `${world.hq.y}%` }}>
              <span aria-hidden className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff]/70 motion-safe:animate-ping" />
              <span
                aria-hidden
                className={`absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff] ring-2 ring-[#3C3C3C] transition-transform duration-300 ${
                  active === "all" ? "scale-150" : ""
                }`}
              />
            </span>
            <span
              data-key="all"
              className={`absolute hidden -translate-x-full cursor-default whitespace-nowrap px-2 py-1 text-[clamp(9px,0.8cqw,11px)] font-medium uppercase tracking-[0.12em] text-[#fff] transition-colors duration-300 lg:block ${
                active === "all" ? "bg-accord-red" : "bg-[#3C3C3C]"
              }`}
              style={{ left: `${world.hq.x + 0.5}%`, top: `${world.hq.y + 12}%` }}
            >
              Mumbai HQ
            </span>
          </div>

          {/* Ranks: on the map from lg up, in a grid below it otherwise */}
          <ul aria-label={`ICIS ranks ${year}`} className="mt-5 grid grid-cols-3 gap-2 lg:absolute lg:inset-0 lg:mt-0 lg:block">
            {ranks.map((k) => {
              const on = k.key === "all" ? active === "all" : lit(k.key);
              const faded = active !== null && !on;
              return (
                <li key={k.name} style={k.style} className={`lg:absolute ${k.big ? "col-span-3" : ""}`}>
                  <button
                    type="button"
                    data-key={k.key}
                    aria-pressed={on}
                    onFocus={(e) => {
                      // Keyboard focus only: a tap focuses too, and its click handles it.
                      if (!e.currentTarget.matches(":focus-visible")) return;
                      buildHit();
                      pick(k.key);
                    }}
                    onBlur={() => pick(null)}
                    className={`flex h-full w-full cursor-default flex-col justify-between bg-[#fff] p-3 text-left outline-none ring-inset transition-[opacity,box-shadow,transform] duration-300 focus-visible:ring-2 focus-visible:ring-accord-red sm:p-4 lg:block lg:w-auto lg:bg-transparent lg:p-0 lg:focus-visible:outline-offset-[6px] lg:focus-visible:outline-accord-red lg:focus-visible:ring-0 ${
                      k.right ? "lg:text-right" : ""
                    } ${on ? "ring-1 ring-accord-red lg:ring-0" : ""} ${faded ? "opacity-40" : "opacity-100"} ${
                      on && !k.big ? "lg:-translate-y-[0.3cqw]" : ""
                    }`}
                  >
                    <span
                      className={`block ${LABEL} transition-colors duration-300 ${on ? "text-[#3C3C3C]" : "text-[#6D6D6D]"} ${
                        k.name === "Middle East & Africa" ? "lg:max-w-[9cqw]" : ""
                      } ${k.right ? "lg:ml-auto" : ""}`}
                    >
                      {k.name}
                    </span>
                    <span
                      className={`mt-1.5 block font-sans font-medium tracking-[-0.05em] tabular-nums transition-colors duration-300 lg:mt-[0.5cqw] ${
                        k.big
                          ? "text-[clamp(3.5rem,16vw,5rem)] leading-[0.85] text-accord-red lg:text-[8cqw]"
                          : `text-[clamp(1.6rem,7.5vw,2.75rem)] leading-none lg:text-[4.4cqw] ${on ? "text-accord-red" : "text-[#3C3C3C]"}`
                      }`}
                    >
                      <Rank value={k.rank} run={on} still={still} />
                    </span>
                    {k.big && (
                      <span className="mt-2 block text-[12px] leading-snug text-[#6D6D6D] lg:mt-[0.8cqw] lg:text-[clamp(11px,0.95cqw,13px)]">
                        ICIS Top Chemical Distributors {year}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-[#888888]">
        <span className="[@media(hover:hover)]:hidden">Tap a rank to trace it from Mumbai HQ</span>
        <span className="hidden [@media(hover:hover)]:inline">Hover a region or a rank to trace it from Mumbai HQ</span>
      </p>
    </div>
  );
}
