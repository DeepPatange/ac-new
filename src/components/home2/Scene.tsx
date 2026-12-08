"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Fade, MaskLine } from "./primitives";
import { R, WRAP } from "./shared";
import { PORTS } from "./services/data";

/* The client's port scene as a full-bleed band: a heading card over the open
   water and the six source ports as tiles along the bottom.
   The scene used to be the live Spline (WebGL) file: ~5 MB of runtime + scene
   and a ~1 s main-thread freeze when it initialised mid-scroll, plus constant
   GPU work for the tint filter. It is now a pre-rendered, pre-tinted 12.8 s
   seamless loop of the same scene (public/video, H.264 first, VP9 fallback,
   960 px files on phones):
   - the poster (frame 0 of the loop) renders instantly;
   - the <video> is attached only when the band nears the viewport;
   - it plays only while the band is on screen;
   - reduced motion gets the poster alone. */

const POSTER = "/video/ports-poster.webp";
const VIDEO = {
  lg: { mp4: "/video/ports-loop-1920.mp4", webm: "/video/ports-loop-1920.webm" },
  sm: { mp4: "/video/ports-loop-960.mp4", webm: "/video/ports-loop-960.webm" },
} as const;

function PortsVideo({ playing }: { playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<(typeof VIDEO)[keyof typeof VIDEO] | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setSrc(window.matchMedia("(max-width: 767px)").matches ? VIDEO.sm : VIDEO.lg);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (playing) v.play()?.catch(() => {});
    else v.pause();
  }, [playing, src]);

  if (!src) return null;
  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      onPlaying={() => setShown(true)}
      className={`absolute inset-0 h-full w-full select-none object-cover object-center transition-opacity duration-500 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    >
      <source src={src.mp4} type="video/mp4" />
      <source src={src.webm} type="video/webm" />
    </video>
  );
}

/* Source ports from the Services page data (kept in one place), with the
   state each port sits in. */
const STATE: Record<string, string> = {
  Kandla: "Gujarat",
  Hazira: "Gujarat",
  JNPT: "Maharashtra",
  Mundra: "Gujarat",
  Mumbai: "Maharashtra",
  Cochin: "Kerala",
};
const LEGS = PORTS.map((port) => ({ port, state: STATE[port] ?? "India" }));

export default function Scene() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const near = useInView(ref, { margin: "600px 0px 600px 0px" });
  const active = useInView(ref, { margin: "200px 0px 200px 0px" });
  /* Latch: once the band has come near, keep the video mounted (paused when
     off screen) so scrolling back never re-creates it. */
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (near) setArmed(true);
  }, [near]);

  return (
    <section ref={ref} aria-labelledby="scene-heading" className="relative overflow-hidden bg-[#ECECEC]">
      <div className="relative h-[520px] sm:h-[620px] lg:h-[760px]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image src={POSTER} alt="" fill sizes="100vw" className="select-none object-cover object-center" />
          {armed && !reduced && <PortsVideo playing={active} />}
        </div>

        {/* Heading card (top left, over the open water) + the six ports as a
            row of tiles along the bottom edge. */}
        <div
          className={`${WRAP} pointer-events-none relative flex h-full flex-col justify-between gap-6 py-6 sm:py-10 lg:py-12`}
        >
          <Fade className="pointer-events-auto w-full max-w-[520px] bg-[#fff] p-6 sm:p-8">
            <h2
              id="scene-heading"
              className="font-sans text-[clamp(1.9rem,3.2vw,2.9rem)] font-medium uppercase leading-[0.92] tracking-[-0.04em] text-[#3C3C3C]"
            >
              <MaskLine>
                Six <span className="font-extralight text-[#888888]">source</span> ports.
              </MaskLine>
              <MaskLine delay={0.08}>
                <span className="text-accord-red">One desk.</span>
              </MaskLine>
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-[#5A5A5A]">
              Cargo lands at India&rsquo;s major west and south coast ports and moves through one
              accountable chain, from vessel to your gate.
            </p>
            <Link
              href={R.services}
              className="group mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-accord-red"
            >
              Our port and logistics network
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </Link>
          </Fade>

          <ol className="pointer-events-auto grid grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-2">
            {LEGS.map((l, i) => (
              <li key={l.port}>
                <Fade delay={0.1 + i * 0.05} y={10} className="h-full">
                  <div className="group h-full bg-[#fff] px-3 py-3 transition-colors duration-300 hover:bg-accord-red sm:px-5 sm:py-4">
                    <span className="block text-[11px] font-medium tabular-nums text-accord-red transition-colors group-hover:text-[#fff]/80">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1.5 block text-[14px] font-medium leading-tight text-[#3C3C3C] transition-colors group-hover:text-[#fff] sm:text-[16px]">
                      {l.port}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#888888] transition-colors group-hover:text-[#fff]/75 sm:text-[12px]">
                      {l.state}
                    </span>
                  </div>
                </Fade>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
