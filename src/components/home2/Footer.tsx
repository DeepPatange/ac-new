import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { appMeta, footerCopy, products, siteConfig } from "@/lib/site";
import { StoreButtons } from "./app/parts";
import { R, WRAP, enquire } from "./shared";

const COMPANY = [
  { label: "Home", href: R.home },
  { label: "About us", href: R.about },
  { label: "Services", href: R.services },
  { label: "Industries served", href: R.industries },
  { label: "Career", href: R.career },
  { label: "Partners", href: R.partners },
  { label: "Blog", href: R.blog },
  { label: "Contact us", href: R.contact },
];

const LABEL = "text-[11px] font-medium uppercase tracking-[0.18em] text-[#888888]";
const LINK = "text-[14px] text-[#3C3C3C] transition-colors hover:text-accord-red";

/* Footer: draft-palette grey, no rules. A full Accord Interact strip on top;
   brand + head office on the left, link columns and the desk on the right, then a slim legal line and an
   oversized white ACCORD wordmark cropped by the bottom edge. */
export default function Footer() {
  const c = siteConfig.contact;
  return (
    <footer className="relative overflow-hidden bg-[#E5E7E6] text-[#3C3C3C]">
      {/* Accord Interact: the company's trading app, given a full block */}
      <div className={`${WRAP} pt-12 lg:pt-16`}>
        <div className="grid items-center gap-6 bg-[#fff] p-6 sm:p-8 lg:grid-cols-12 lg:gap-8">
          <div className="flex items-center gap-4 lg:col-span-5">
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-[#3C3C3C]/10">
              <Image src="/app/icon.png" alt="" fill sizes="64px" className="object-cover" />
            </span>
            <div>
              <p className={LABEL}>Our trading app</p>
              <p className="mt-1 text-[22px] font-medium leading-tight tracking-[-0.01em] text-[#3C3C3C]">
                {appMeta.name}
              </p>
              <p className="mt-1 text-[13px] text-[#6D6D6D]">
                {appMeta.rating}★ rating · {appMeta.downloads} downloads
              </p>
            </div>
          </div>
          <p className="text-[14px] leading-relaxed text-[#5A5A5A] lg:col-span-3">
            Live prices, trading, supplier quotes and chat with our desk, in one app.
          </p>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <StoreButtons tone="dark" />
            <Link href={R.app} className="group inline-flex items-center gap-1 text-[12px] font-medium text-[#3C3C3C] hover:text-accord-red">
              Explore the app
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>

      <div className={`${WRAP} grid grid-cols-2 gap-x-6 gap-y-12 pt-14 lg:grid-cols-12 lg:gap-8 lg:pt-16`}>
        {/* Brand + head office */}
        <div className="col-span-2 lg:col-span-4">
          <Link href={R.home} aria-label={`${siteConfig.name}, home`} className="inline-block">
            <Image
              src="/v2/logo-horizontal.png"
              alt={siteConfig.name}
              width={1280}
              height={196}
              className="h-10 w-auto"
            />
          </Link>
          <p className="mt-6 max-w-xs text-[13px] leading-relaxed text-[#5A5A5A]">{footerCopy.oneLiner}</p>

          <div className="mt-8 bg-[#fff] p-5 sm:max-w-sm">
            <p className={LABEL}>Head office</p>
            <address className="mt-3 text-[14px] not-italic leading-relaxed text-[#3C3C3C]">
              {c.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[12px] text-[#6D6D6D]">Branches: Ahmedabad · Gandhidham</span>
              <a
                href={c.mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-[12px] font-medium text-accord-red"
              >
                Open in Google Maps
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>

        <nav aria-label="Company" className="lg:col-span-2 lg:col-start-6">
          <p className={LABEL}>Company</p>
          <ul className="mt-5 space-y-2.5">
            {COMPANY.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={LINK}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products" className="lg:col-span-3">
          <p className={LABEL}>Products</p>
          <ul className="mt-5 space-y-2.5">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={enquire(p.slug)} className={LINK}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-2">
          <p className={LABEL}>Desk</p>
          <div className="mt-5 space-y-2.5">
            <a href={c.phoneHref} className={`block ${LINK}`}>
              {c.phone}
            </a>
            <a href={c.emailHref} className={`block break-all ${LINK}`}>
              {c.email}
            </a>
            <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className={`block ${LINK}`}>
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div
        className={`${WRAP} mt-14 flex flex-col gap-3 text-[12px] text-[#6D6D6D] sm:flex-row sm:items-center sm:justify-between lg:mt-20`}
      >
        <p>
          © {new Date().getFullYear()} {siteConfig.name} · Accord Chemcorp Pvt. Ltd. All rights reserved.
        </p>
        <Link href="#top" className="group inline-flex items-center gap-1 hover:text-accord-red">
          {footerCopy.backToTop}
          <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" strokeWidth={2} />
        </Link>
      </div>

      {/* Oversized wordmark, cropped by the bottom edge */}
      <div aria-hidden className={`${WRAP} pointer-events-none mt-4 select-none`}>
        <svg viewBox="0 0 1000 178" className="-mb-[3.2%] block w-full" preserveAspectRatio="xMidYMax meet">
          <text
            x="0"
            y="168"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="#fff"
            style={{ fontFamily: "var(--font-sans), system-ui, sans-serif", fontSize: 232, fontWeight: 600, letterSpacing: "-0.04em" }}
          >
            ACCORD
          </text>
        </svg>
      </div>
    </footer>
  );
}
