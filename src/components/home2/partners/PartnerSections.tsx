import Image from "next/image";
import { Building2 } from "lucide-react";
import { PARTNER_PLACEHOLDERS, partners } from "@/lib/site";
import { SplitHeading } from "../blocks";
import { Fade } from "../primitives";
import { R, WRAP } from "../shared";

/* Partner logo wall, data-driven from site.ts. Until the client supplies
   logos it renders neutral, clearly labelled placeholder slots. Nothing is
   invented. (Client testimonials were removed from the page on request.) */

const pad = (n: number) => String(n).padStart(2, "0");

export function PartnerGrid() {
  const hasLogos = partners.length > 0;
  return (
    <section aria-label="Our partners" className={`${WRAP} py-12 lg:py-20`}>
      <SplitHeading
        title={[[{ text: "Manufacturers" }], [{ text: "and", tone: "light" }, { text: "principals", tone: "red" }]]}
        note="The manufacturers we source from, and the logistics and service partners who help move every consignment."
        link={{ href: R.contact, label: "Partner with Accord" }}
      />

      <ul
        className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:mt-16 lg:grid-cols-4"
        aria-label={hasLogos ? "Partner companies" : "Partner logos (coming soon)"}
      >
        {hasLogos
          ? partners.map((p, i) => {
              const logo = (
                <Image
                  src={p.logo}
                  alt={p.name}
                  width={200}
                  height={80}
                  className="h-12 w-auto max-w-[75%] object-contain opacity-80 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 sm:h-14"
                />
              );
              return (
                <li key={p.name}>
                  <Fade delay={(i % 4) * 0.05}>
                    <div className="group relative flex aspect-[5/3] items-center justify-center bg-[#EFF1F0] p-5 transition-colors duration-300 hover:bg-[#E5E7E6]">
                      <span className="absolute left-4 top-3 text-[11px] font-medium tabular-nums text-[#888888]">
                        {pad(i + 1)}
                      </span>
                      {p.url ? (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-full w-full items-center justify-center"
                        >
                          {logo}
                        </a>
                      ) : (
                        logo
                      )}
                      {p.category && (
                        <span className="absolute bottom-3 left-4 text-[11px] text-[#888888]">{p.category}</span>
                      )}
                    </div>
                  </Fade>
                </li>
              );
            })
          : Array.from({ length: PARTNER_PLACEHOLDERS }).map((_, i) => (
              <li key={i} aria-hidden>
                <Fade delay={(i % 4) * 0.05}>
                  <div className="relative flex aspect-[2/1] flex-col items-center justify-center gap-2 bg-[#F6F6F6] p-5 text-[#888888] lg:aspect-[5/2]">
                    <span className="absolute left-4 top-3 text-[11px] font-medium tabular-nums text-[#888888]">
                      {pad(i + 1)}
                    </span>
                    <Building2 className="h-6 w-6" strokeWidth={1.25} />
                    <span className="text-[12px] font-medium">Partner logo</span>
                  </div>
                </Fade>
              </li>
            ))}
      </ul>
      {!hasLogos && (
        <p className="mt-4 text-[12px] text-[#888888]">
          Partner logos will appear here once each partner has approved their use.
        </p>
      )}
    </section>
  );
}
