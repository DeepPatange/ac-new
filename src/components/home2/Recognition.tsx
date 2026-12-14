import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { icisRecognition } from "@/lib/site";
import { Fade, MaskLine } from "./primitives";
import RecognitionMap from "./RecognitionMap";
import { WRAP } from "./shared";

/* Recognition (home): the ICIS Top Chemical Distributors 2026 ranking on ONE
   world map. The three ranked regions are highlighted in red; each rank sits
   in open ocean beside its region (never over land), and the worldwide rank
   takes the empty South Pacific. Positions come from `world` / `regions` in
   site.ts. Below lg the map is too small to carry text: the same ranks drop
   into a grid under it. The map itself, and its hover/tap effects, live in
   RecognitionMap. The ICIS masthead sits by the heading, in its own colours.
   Renders only while `icisRecognition` in site.ts is filled. */

export default function Recognition() {
  const r = icisRecognition;
  if (!r) return null;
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

      {/* The map: interactive, but complete at rest (see RecognitionMap) */}
      <Fade className="mt-10 lg:mt-14">
        <RecognitionMap regions={r.regions} rank={r.rank} year={r.year} world={r.world} />
      </Fade>
    </section>
  );
}
