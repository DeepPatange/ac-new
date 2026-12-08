import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2 } from "lucide-react";
import { PARTNER_PLACEHOLDERS, partners } from "@/lib/site";
import { Fade, MaskLine } from "./primitives";
import { R, WRAP } from "./shared";

/* Supplier partners (home). Left: the producer / principal logo wall, fed by
   `partners` in site.ts; neutral placeholder tiles until the client supplies
   logos with permission. Right: the supplier side of Accord Interact, i.e.
   what a supplier broadcasts when quoting a request (from the app's
   "Supplier collaboration" feature). Nothing is invented. */

const BROADCAST = [
  "Price and currency",
  "Payment terms",
  "Load and discharge ports",
  "Origin and make",
  "ETA",
  "Vessel details",
];

export default function SupplierPartners() {
  const hasLogos = partners.length > 0;
  const tiles = hasLogos ? partners.slice(0, 8) : Array.from({ length: Math.min(PARTNER_PLACEHOLDERS, 8) });

  return (
    <section id="suppliers" aria-labelledby="suppliers-heading" className={`${WRAP} py-12 lg:py-20`}>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2
          id="suppliers-heading"
          className="font-sans text-[clamp(2.4rem,5.6vw,5.25rem)] font-medium uppercase leading-[0.9] tracking-[-0.045em] text-[#3C3C3C] lg:col-span-8"
        >
          <MaskLine>
            Supplier <span className="text-accord-red">partners</span>
          </MaskLine>
        </h2>
        <Fade className="lg:col-span-4 lg:pb-2">
          <p className="max-w-[380px] text-[15px] leading-relaxed text-[#5A5A5A]">
            The manufacturers and principals we source from directly, and the logistics and service
            partners who move every consignment.
          </p>
          <Link
            href={R.partners}
            className="group mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3C3C3C] transition-colors hover:text-accord-red"
          >
            All partners
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
          </Link>
        </Fade>
      </div>

      <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-12">
        {/* Logo wall */}
        <ul
          className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-8 lg:grid-rows-2"
          aria-label={hasLogos ? "Supplier partners" : "Supplier partner logos (coming soon)"}
        >
          {tiles.map((p, i) => {
            const partner = p as (typeof partners)[number] | undefined;
            return (
              <li key={partner?.name ?? i} aria-hidden={!partner} className={!partner && i >= 4 ? "hidden sm:block" : ""}>
                <Fade delay={(i % 4) * 0.05} className="h-full">
                  <div className="group flex aspect-[4/3] flex-col lg:aspect-auto lg:h-full items-center justify-center gap-2 bg-[#F6F6F6] p-5 text-[#888888] transition-colors duration-300 hover:bg-[#EFF1F0]">
                    {partner ? (
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={200}
                        height={80}
                        className="h-12 w-auto max-w-[80%] object-contain opacity-80 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                      />
                    ) : (
                      <>
                        <Building2 className="h-6 w-6" strokeWidth={1.25} />
                        <span className="text-[12px] font-medium">Partner logo</span>
                      </>
                    )}
                  </div>
                </Fade>
              </li>
            );
          })}
        </ul>

        {/* For suppliers: what they broadcast through Accord Interact */}
        <Fade delay={0.1} className="lg:col-span-4">
          <div className="flex h-full flex-col bg-accord-red p-6 text-[#fff] sm:p-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#fff]/75">For suppliers</p>
            <h3 className="mt-4 text-[clamp(1.5rem,2.2vw,1.9rem)] font-medium leading-[1.1] tracking-[-0.02em]">
              Broadcast your offer to our buyer desk.
            </h3>
            <p className="mt-4 text-[14px] leading-relaxed text-[#fff]/85">
              On Accord Interact, suppliers receive live product requests and quote back with the full
              details of the offer:
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-1.5">
              {BROADCAST.map((b) => (
                <li key={b} className="bg-[#fff]/15 px-3 py-2 text-[12px] font-medium leading-snug">
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-7">
              <Link
                href={R.app}
                className="inline-flex h-11 items-center bg-[#fff] px-5 text-[13px] font-medium text-accord-red transition-colors hover:bg-[#EFF1F0]"
              >
                Get Accord Interact
              </Link>
              <Link
                href={R.contact}
                className="inline-flex h-11 items-center border border-[#fff]/70 px-5 text-[13px] font-medium text-[#fff] transition-colors hover:bg-[#fff] hover:text-accord-red"
              >
                Become a supplier
              </Link>
            </div>
          </div>
        </Fade>
      </div>
    </section>
  );
}
