import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Handshake, LineChart, MessagesSquare, Ship } from "lucide-react";
import { appMeta } from "@/lib/site";
import { Fade, Grow, MaskLine } from "./primitives";
import { R, WRAP } from "./shared";
import { PhoneFrame, StoreButtons } from "./app/parts";

/* Accord Interact on the home page (replaces "Our Process", which repeated
   the consignment journey). Left: app identity, pitch, four features and the
   store buttons. Right: two real screenshots in phone frames on a grey field.
   All content comes from the client's store listing (site.ts appMeta). */

const FEATURES = [
  { icon: LineChart, title: "Live market prices", desc: "Real-time prices by market and port, with charts from 1 day to 5 years." },
  { icon: Handshake, title: "Seamless trading", desc: "Buy orders, bids and in-app negotiation on every term." },
  { icon: Ship, title: "Supplier collaboration", desc: "Suppliers quote price, terms, ports, origin, ETA and vessel details." },
  { icon: MessagesSquare, title: "Real-time chat", desc: "A direct line to your salesperson and team." },
];

export default function AppBand() {
  const stats = [
    { value: `${appMeta.rating}★`, label: "Rating" },
    { value: appMeta.downloads, label: "Downloads" },
    { value: appMeta.category, label: "Category" },
  ];
  return (
    <section id="app" aria-labelledby="app-heading" className={`${WRAP} py-12 lg:py-20`}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="flex flex-col lg:col-span-6">
          <Fade className="flex items-center gap-4">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl ring-1 ring-[#3C3C3C]/10">
              <Image src="/app/icon.png" alt={`${appMeta.name} app icon`} fill sizes="56px" className="object-cover" />
            </span>
            <span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#888888]">
                Our trading app
              </span>
              <span className="mt-1 block text-[17px] font-medium text-[#3C3C3C]">{appMeta.name}</span>
            </span>
          </Fade>

          <h2
            id="app-heading"
            className="mt-8 font-sans text-[clamp(2.2rem,4vw,3.75rem)] font-medium uppercase leading-[0.9] tracking-[-0.045em] text-[#3C3C3C]"
          >
            <MaskLine>The trading desk,</MaskLine>
            <MaskLine delay={0.08}>
              <span className="font-extralight text-[#888888]">in your</span>{" "}
              <span className="text-accord-red">pocket.</span>
            </MaskLine>
          </h2>

          <Fade delay={0.15}>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#5A5A5A]">{appMeta.tagline}</p>

            <dl className="mt-6 flex flex-wrap gap-2">
              {stats.map((s) => (
                <div key={s.label} className="bg-[#F6F6F6] px-4 py-3">
                  <dt className="text-[11px] text-[#888888]">{s.label}</dt>
                  <dd className="mt-0.5 text-[17px] font-medium tabular-nums text-[#3C3C3C]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Fade>

          <ul className="mt-8 grid gap-2 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <li key={f.title}>
                <Fade delay={0.1 + i * 0.05} className="h-full">
                  <div className="flex h-full gap-3 bg-[#F6F6F6] p-4">
                    <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-accord-red" strokeWidth={1.5} />
                    <div>
                      <p className="text-[14px] font-medium text-[#3C3C3C]">{f.title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#6D6D6D]">{f.desc}</p>
                    </div>
                  </div>
                </Fade>
              </li>
            ))}
          </ul>

          <Fade delay={0.2} className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
            <StoreButtons tone="dark" />
            <Link
              href={R.app}
              className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3C3C3C] transition-colors hover:text-accord-red"
            >
              Explore the app
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
            </Link>
          </Fade>
        </div>

        {/* Screens */}
        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[440px] overflow-hidden bg-[#EFF1F0] sm:min-h-[560px]">
            <Grow
              axis="y"
              origin="bottom"
              duration={1.2}
              className="absolute inset-x-0 bottom-0 h-[22%] max-h-[140px]"
              fill="bg-accord-red"
            />
            <div className="absolute inset-0 flex items-center justify-center gap-4 px-6 sm:gap-6">
              {/* Offsets live on wrappers: Fade animates its own transform. */}
              <div className="w-[42%] max-w-[230px] -translate-y-6">
                <Fade delay={0.1} y={30}>
                  <PhoneFrame src={appMeta.screens[1].src} sizes="(min-width: 1024px) 230px, 40vw" />
                </Fade>
              </div>
              <div className="w-[42%] max-w-[230px] translate-y-8">
                <Fade delay={0.25} y={30}>
                  <PhoneFrame src={appMeta.screens[0].src} sizes="(min-width: 1024px) 230px, 40vw" />
                </Fade>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
