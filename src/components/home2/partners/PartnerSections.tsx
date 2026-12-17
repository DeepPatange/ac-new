import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { partnersIn, type PartnerGroup } from "@/lib/site";
import { SplitHeading } from "../blocks";
import { Fade } from "../primitives";
import { R, WRAP } from "../shared";
import LogoTile from "./LogoTile";

/* Partner logo walls, fed by `partners` in site.ts. The client's list comes in
   three groups and they stay apart here: the paint and adhesive makers are
   companies Accord supplies, not companies it buys from. (Client testimonials
   were removed from the page on request.) */

const GROUPS: { group: PartnerGroup; title: string; note: string }[] = [
  {
    group: "manufacturer",
    title: "Manufacturers",
    note: "The producers and refiners we source from.",
  },
  {
    group: "trader",
    title: "Trading houses",
    note: "The chemical traders we work with.",
  },
  {
    group: "customer",
    title: "Customers",
    note: "The paint, adhesive, resin, rubber and agrochemical companies we supply.",
  },
];

const TILE = "h-[108px] sm:h-auto sm:aspect-[3/2]";

export function PartnerGrid() {
  return (
    <section aria-label="Our partners" className={`${WRAP} py-12 lg:py-20`}>
      <SplitHeading
        title={[[{ text: "Suppliers" }], [{ text: "and", tone: "light" }, { text: "customers", tone: "red" }]]}
        note="The companies we source from, and the companies we supply."
        link={{ href: R.contact, label: "Partner with Accord" }}
      />

      <div className="mt-12 space-y-12 lg:mt-16 lg:space-y-16">
        {GROUPS.map(({ group, title, note }) => {
          const list = partnersIn(group);
          const isCustomers = group === "customer";
          return (
            <div key={group} className="grid gap-5 lg:grid-cols-12 lg:gap-8">
              <Fade className="lg:col-span-3">
                <h3 className="text-[clamp(1.4rem,2vw,1.75rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#3C3C3C]">
                  {title}
                </h3>
                <p className="mt-2 max-w-[300px] text-[14px] leading-relaxed text-[#5A5A5A]">{note}</p>
              </Fade>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:col-span-9">
                {list.map((p, i) => (
                  <li key={p.name} className={isCustomers ? "" : "max-sm:last:odd:col-span-2"}>
                    <Fade delay={(i % 3) * 0.05}>
                      <LogoTile partner={p} className={TILE} />
                    </Fade>
                  </li>
                ))}
                {isCustomers && (
                  <li>
                    <Fade delay={0.1}>
                      <Link
                        href={R.contact}
                        className={`group flex flex-col justify-between bg-accord-red p-4 text-[#fff] transition-colors hover:bg-accord-redDark sm:p-5 ${TILE}`}
                      >
                        <ArrowUpRight
                          className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                        <span className="text-[15px] font-medium leading-snug">Request a quote</span>
                      </Link>
                    </Fade>
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
