import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/site";
import { Fade, MaskLine } from "./primitives";
import { WRAP, R, enquire } from "./shared";

/* Products: a left-aligned heading with the intro on the right, then a
   4 x 2 grid of family cards. Every card shares one top-aligned rhythm
   (number + arrow, name held to two lines, description) so rows line up
   whatever the name length. No rules inside the cards; hover fills red.
   Custom Sourcing is the red card. */
export default function Products() {
  return (
    <section id="products" className={`${WRAP} py-12 lg:py-20`}>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 className="font-sans text-[clamp(2.4rem,5.6vw,5.25rem)] font-medium uppercase leading-[0.9] tracking-[-0.045em] text-[#3C3C3C] lg:col-span-8">
          <MaskLine>
            Our <span className="font-extralight text-[#888888]">product</span>
          </MaskLine>
          <MaskLine delay={0.08}>
            <span className="text-accord-red">portfolio</span>
          </MaskLine>
        </h2>
        <Fade className="lg:col-span-4 lg:pb-2">
          <p className="max-w-[380px] text-[15px] leading-relaxed text-[#5A5A5A]">
            Commodity and specialty petrochemicals, sourced from leading manufacturers and delivered on
            specification, with a certificate of analysis on every lot.
          </p>
          <Link
            href={R.products}
            className="group mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3C3C3C] transition-colors hover:text-accord-red"
          >
            View all products
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
          </Link>
        </Fade>
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {products.map((p, i) => {
          const custom = p.slug === "custom-sourcing";
          return (
            <li key={p.slug}>
              <Fade delay={(i % 4) * 0.06} className="h-full">
                <Link
                  href={enquire(p.slug)}
                  aria-label={`${custom ? "Send a specification" : "Enquire about"} ${p.name}`}
                  className={`group flex h-full flex-col p-6 transition-colors duration-300 sm:min-h-[272px] lg:p-7 ${
                    custom
                      ? "bg-accord-red text-[#fff] hover:bg-accord-redDark"
                      : "bg-[#F6F6F6] text-[#3C3C3C] hover:bg-accord-red hover:text-[#fff]"
                  }`}
                >
                  <span className="flex items-start justify-between">
                    <span
                      className={`font-sans text-[40px] font-extralight leading-none tracking-[-0.04em] tabular-nums transition-colors ${
                        custom ? "text-[#fff]" : "text-accord-red group-hover:text-[#fff]"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden
                      className={`flex h-10 w-10 items-center justify-center transition-colors ${
                        custom
                          ? "bg-[#fff] text-accord-red"
                          : "bg-[#fff] text-[#3C3C3C] group-hover:text-accord-red"
                      }`}
                    >
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                      />
                    </span>
                  </span>

                  <h3 className="mt-10 text-[19px] font-medium leading-snug tracking-[-0.01em] sm:min-h-[2.75em]">
                    {p.name}
                  </h3>
                  <p
                    className={`mt-3 text-[13px] leading-relaxed transition-colors ${
                      custom ? "text-[#fff]/85" : "text-[#6D6D6D] group-hover:text-[#fff]/85"
                    }`}
                  >
                    {p.desc}
                  </p>
                </Link>
              </Fade>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
