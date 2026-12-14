import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { icisRecognition } from "@/lib/site";
import { Fade, MaskLine } from "./primitives";
import { WRAP } from "./shared";

/* Recognition (home): the ICIS Top Chemical Distributors 2026 ranking on ONE
   world map. The three ranked regions are highlighted in red; each rank sits
   in open ocean beside its region (never over land), and the worldwide rank
   takes the empty South Pacific. Positions come from `world` / `regions` in
   site.ts. Label sizes use container units (cqw) so they scale with the map.
   Below lg the map is too small to carry text: the same list drops into a
   grid under it. The ICIS masthead sits by the heading, in its own colours.
   Renders only while `icisRecognition` in site.ts is filled. */

const LABEL =
  "font-medium uppercase leading-snug tracking-[0.14em] text-[#6D6D6D] text-[11px] lg:text-[clamp(10px,0.9cqw,12px)]";

export default function Recognition() {
  const r = icisRecognition;
  if (!r) return null;
  const { world } = r;

  const ranks: {
    name: string;
    rank: number;
    big?: boolean;
    style: CSSProperties;
    right?: boolean;
  }[] = [
    { name: "Worldwide", rank: r.rank, big: true, style: { left: `${world.worldwide.x}%`, top: `${world.worldwide.y}%` } },
    ...r.regions.map((g) => ({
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
    <section id="recognition" aria-labelledby="recognition-heading" className={`${WRAP} py-12 lg:py-20`}>
      {/* Heading row: title left; source masthead, note and PDF link right */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          <Fade>
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#888888]">Recognition</p>
          </Fade>
          <h2
            id="recognition-heading"
            className="mt-4 font-sans text-[clamp(2.2rem,4vw,3.5rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#3C3C3C]"
          >
            <MaskLine>
              <span className="font-extralight text-[#888888]">Ranked among the world&apos;s</span>
            </MaskLine>
            <MaskLine delay={0.08}>leading chemical distributors.</MaskLine>
          </h2>
        </div>
        <Fade delay={0.15} className="lg:col-span-5 lg:pb-1">
          {/* ICIS's own masthead, in its own colours (never recoloured). */}
          <Image
            src={r.masthead.src}
            alt={r.masthead.alt}
            width={r.masthead.width}
            height={r.masthead.height}
            sizes="(min-width: 1024px) 340px, 80vw"
            className="h-auto w-full max-w-[340px]"
          />
          <p className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-[#5A5A5A]">
            Listed in the ICIS Top Chemical Distributors Report {r.year}, published by ICIS Chemical
            Business in association with Fecc, the European Association of Chemical Distributors.
          </p>
          <a
            href={r.pdf}
            target="_blank"
            rel="noopener"
            className="group mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3C3C3C] transition-colors hover:text-accord-red"
          >
            View the report (PDF)
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
          </a>
        </Fade>
      </div>

      {/* The map */}
      <Fade className="mt-10 lg:mt-14">
        <div className="bg-[#EFF1F0] p-5 sm:p-8 lg:p-12">
          <div className="relative [container-type:inline-size]">
            <div className="relative w-full" style={{ aspectRatio: world.aspect }}>
              <Image
                src={world.map}
                alt="World map with Asia-Pacific, the Middle East & Africa and North America highlighted in red"
                fill
                unoptimized
                className="object-contain"
              />

              {/* Mumbai HQ: a white marker on red India; on lg a short leader
                  runs to a tag in the open Indian Ocean below it. */}
              <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1={world.hq.x} y1={world.hq.y} x2={world.hq.x - 2} y2={world.hq.y + 12} stroke="#3C3C3C" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className="absolute" style={{ left: `${world.hq.x}%`, top: `${world.hq.y}%` }}>
                <span aria-hidden className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff]/70 motion-safe:animate-ping" />
                <span aria-hidden className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff] ring-2 ring-[#3C3C3C]" />
              </span>
              <span
                className="absolute hidden -translate-x-full whitespace-nowrap bg-[#3C3C3C] px-2 py-1 text-[clamp(9px,0.8cqw,11px)] font-medium uppercase tracking-[0.12em] text-[#fff] lg:block"
                style={{ left: `${world.hq.x + 0.5}%`, top: `${world.hq.y + 12}%` }}
              >
                Mumbai HQ
              </span>
            </div>

            {/* Ranks: on the map from lg up, in a grid below it otherwise */}
            <ul aria-label={`ICIS ranks ${r.year}`} className="mt-5 grid grid-cols-3 gap-2 lg:absolute lg:inset-0 lg:mt-0 lg:block">
              {ranks.map((k) => (
                <li
                  key={k.name}
                  style={k.style}
                  className={`flex flex-col justify-between bg-[#fff] p-3 sm:p-4 lg:absolute lg:block lg:bg-transparent lg:p-0 ${k.right ? "lg:text-right" : ""} ${
                    k.big ? "col-span-3" : ""
                  }`}
                >
                  <p className={`${LABEL} ${k.name === "Middle East & Africa" ? "lg:max-w-[9cqw]" : ""}`}>{k.name}</p>
                  <p
                    className={`mt-1.5 font-sans font-medium tracking-[-0.05em] tabular-nums lg:mt-[0.5cqw] ${
                      k.big
                        ? "text-[clamp(3.5rem,16vw,5rem)] leading-[0.85] text-accord-red lg:text-[8cqw]"
                        : "text-[clamp(1.6rem,7.5vw,2.75rem)] leading-none text-[#3C3C3C] lg:text-[4.4cqw]"
                    }`}
                  >
                    <span className="sr-only">Rank </span>#{k.rank}
                  </p>
                  {k.big && (
                    <p className="mt-2 text-[12px] leading-snug text-[#6D6D6D] lg:mt-[0.8cqw] lg:text-[clamp(11px,0.95cqw,13px)]">
                      ICIS Top Chemical Distributors {r.year}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Fade>
    </section>
  );
}
