import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { partnersIn } from "@/lib/site";
import LogoTile from "./partners/LogoTile";
import { Fade, MaskLine } from "./primitives";
import { R, WRAP } from "./shared";

/* Supplier partners (home). Left: the manufacturers and trading houses Accord
   buys from, fed by `partners` in site.ts. Right: the supplier side of Accord
   Interact, i.e. what a supplier broadcasts when quoting a request (from the
   app's "Supplier collaboration" feature). Below: the customers on the same
   client list, under their own heading because they are not suppliers. */

const BROADCAST = [
  "Price and currency",
  "Payment terms",
  "Load and discharge ports",
  "Origin and make",
  "ETA",
  "Vessel details",
];

/* Fixed height on phones, 3:2 from tablets up. */
const TILE = "h-[104px] sm:h-auto sm:aspect-[3/2]";

export default function SupplierPartners() {
  const suppliers = partnersIn("manufacturer", "trader");
  const customers = partnersIn("customer");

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
            The manufacturers and trading houses we source from, in India and overseas.
          </p>
        </Fade>
      </div>

      <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-12">
        {/* Logo wall: 15 suppliers + the link tile fill a 4 x 4 grid */}
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-8 lg:grid-rows-4" aria-label="Supplier partners">
          {suppliers.map((p, i) => (
            <li key={p.name}>
              <Fade delay={(i % 4) * 0.05} className="h-full">
                <LogoTile partner={p} className={`${TILE} lg:aspect-auto lg:h-full lg:min-h-[132px]`} />
              </Fade>
            </li>
          ))}
          <li>
            <Fade delay={0.15} className="h-full">
              <Link
                href={R.partners}
                className={`group flex flex-col justify-between bg-[#E5E7E6] p-4 text-[#3C3C3C] transition-colors hover:bg-accord-red hover:text-[#fff] ${TILE} lg:aspect-auto lg:h-full lg:min-h-[132px]`}
              >
                <ArrowUpRight
                  className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
                <span className="text-[14px] font-medium leading-snug">All partners</span>
              </Link>
            </Fade>
          </li>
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

      {/* Customers: 11 logos + the enquiry tile fill 6 x 2, 4 x 3 or 2 x 6 */}
      <div className="mt-12 lg:mt-16">
        <Fade className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h3 className="text-[clamp(1.5rem,2.4vw,2.1rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#3C3C3C]">
            Customers we supply
          </h3>
          <p className="text-[14px] leading-relaxed text-[#5A5A5A]">
            Paint, adhesive, resin, rubber and agrochemical companies.
          </p>
        </Fade>
        <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6" aria-label="Customers">
          {customers.map((p, i) => (
            <li key={p.name}>
              <Fade delay={(i % 6) * 0.04}>
                <LogoTile partner={p} className={TILE} />
              </Fade>
            </li>
          ))}
          <li>
            <Fade delay={0.2}>
              <Link
                href={R.contact}
                className={`group flex flex-col justify-between bg-accord-red p-4 text-[#fff] transition-colors hover:bg-accord-redDark ${TILE}`}
              >
                <ArrowUpRight
                  className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
                <span className="text-[14px] font-medium leading-snug">Request a quote</span>
              </Link>
            </Fade>
          </li>
        </ul>
      </div>
    </section>
  );
}
