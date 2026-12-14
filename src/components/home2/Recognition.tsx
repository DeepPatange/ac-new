import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { icisRecognition } from "@/lib/site";
import { Fade, MaskLine } from "./primitives";
import { WRAP } from "./shared";

/* Recognition (home): the ICIS Top Chemical Distributors 2026 ranking.
   One wide grey field for the worldwide rank, set against the world map with
   a red marker on the Mumbai HQ; below it, one field per region with its rank
   and map. The world map is Natural Earth data (see `world` in site.ts); the
   regional maps are cut from the report page's own maps. All are used as CSS
   masks, so they take the site's greys (and the regions turn red on hover).
   Renders only while `icisRecognition` in site.ts is filled. */

/** A map silhouette drawn in the element's background colour. */
function MapMask({ src, position, className = "" }: { src: string; position: string; className?: string }) {
  const url = `url(${src})`;
  const style: CSSProperties = {
    WebkitMaskImage: url,
    maskImage: url,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskPosition: position,
    maskPosition: position,
  };
  return <span aria-hidden className={`block ${className}`} style={style} />;
}

const LABEL = "text-[11px] font-medium uppercase leading-snug tracking-[0.14em] text-[#6D6D6D] sm:text-[12px]";

export default function Recognition() {
  const r = icisRecognition;
  if (!r) return null;

  return (
    <section id="recognition" aria-labelledby="recognition-heading" className={`${WRAP} py-12 lg:py-20`}>
      {/* Heading row */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-8">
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
        <Fade delay={0.15} className="lg:col-span-4 lg:pb-1">
          <p className="max-w-[380px] text-[15px] leading-relaxed text-[#5A5A5A]">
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

      {/* Worldwide */}
      <Fade className="mt-10 lg:mt-12">
        <div className="grid bg-[#EFF1F0] lg:grid-cols-12">
          <div className="px-6 pb-8 sm:px-10 sm:pb-10 lg:col-span-8 lg:py-12 lg:pl-12 lg:pr-4">
            <div className="relative w-full" style={{ aspectRatio: r.world.aspect }}>
              <MapMask src={r.world.map} position="center" className="absolute inset-0 bg-[#C4C6C5]" />
              <span className="absolute" style={{ left: `${r.world.hq.x}%`, top: `${r.world.hq.y}%` }}>
                <span aria-hidden className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accord-red/40 motion-safe:animate-ping" />
                <span aria-hidden className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accord-red ring-[3px] ring-[#EFF1F0]" />
                <span className="absolute left-3 top-0 -translate-y-1/2 whitespace-nowrap bg-[#3C3C3C] px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#fff] sm:text-[11px]">
                  Mumbai HQ
                </span>
              </span>
            </div>
          </div>
          <div className="order-first flex flex-col justify-between gap-6 p-6 sm:p-10 lg:order-last lg:col-span-4 lg:py-12 lg:pl-4 lg:pr-12">
            <p className={LABEL}>Worldwide</p>
            <p className="font-sans text-[clamp(4.5rem,11vw,10rem)] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums text-accord-red">
              <span className="sr-only">Rank </span>#{r.rank}
            </p>
            <div>
              {/* Source masthead, in ICIS's own colours (never recoloured). */}
              <div className="bg-[#fff] px-4 py-3 sm:px-5 sm:py-4">
                <Image
                  src={r.masthead.src}
                  alt={r.masthead.alt}
                  width={r.masthead.width}
                  height={r.masthead.height}
                  sizes="(min-width: 1024px) 340px, 85vw"
                  className="h-auto w-full max-w-[340px]"
                />
              </div>
              <p className="mt-3 text-[12px] leading-relaxed text-[#6D6D6D]">
                Top Chemical Distributors Report {r.year}
              </p>
            </div>
          </div>
        </div>
      </Fade>

      {/* By region */}
      <ul className="mt-2 grid gap-2 md:grid-cols-3" aria-label="Regional ranks">
        {r.regions.map((g, i) => (
          <li key={g.name}>
            <Fade delay={0.08 * i} className="h-full">
              <div className="group relative h-[188px] overflow-hidden bg-[#EFF1F0] p-6 md:h-[300px] md:p-8 lg:h-[360px]">
                {/* The map fills the field behind the rank, anchored bottom-right. */}
                <MapMask
                  src={g.map}
                  position="right bottom"
                  className="absolute bottom-5 right-5 top-5 w-[50%] bg-[#D2D4D3] transition-colors duration-500 group-hover:bg-[#F4D3D4] md:bottom-6 md:left-[22%] md:right-6 md:top-6 md:w-auto"
                />
                <p className={`relative max-w-[48%] md:max-w-none ${LABEL}`}>{g.name}</p>
                <p className="relative mt-3 font-sans text-[clamp(2.75rem,4.6vw,4.5rem)] font-medium leading-none tracking-[-0.05em] tabular-nums text-[#3C3C3C] transition-colors duration-500 group-hover:text-accord-red">
                  <span className="sr-only">Rank </span>#{g.rank}
                </p>
              </div>
            </Fade>
          </li>
        ))}
      </ul>
    </section>
  );
}
