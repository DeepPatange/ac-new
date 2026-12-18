import Image from "next/image";
import type { Partner } from "@/lib/site";

/* One company on a logo wall, in its own colours.
   Logos range from upright badges (Bharat Petroleum) to very wide wordmarks
   (Sumitomo), so each is sized by area rather than by height: the width grows
   with the square root of its proportions, which keeps them all at the same
   visual weight. Units are the tile's own (cqw / cqh). `maxWidth` stops small
   source files from being blown up.
   Light tiles multiply the logo onto the grey, so files that came on white
   paper show no box around them. */

export default function LogoTile({ partner, className = "" }: { partner: Partner; className?: string }) {
  const { name, logo } = partner;
  return (
    <div
      className={`flex items-center justify-center [container-type:size] ${
        logo?.onDark ? "bg-[#1F2A44]" : "bg-[#F6F6F6]"
      } ${className}`}
    >
      {logo ? (
        <Image
          src={logo.src}
          alt={name}
          width={logo.width}
          height={logo.height}
          quality={92}
          sizes="(min-width: 1024px) 260px, 45vw"
          className={`h-auto ${logo.onDark ? "" : "mix-blend-multiply"}`}
          style={{
            width: `min(80cqw, ${(Math.sqrt(logo.width / logo.height) * 52).toFixed(1)}cqh)`,
            maxWidth: logo.width,
          }}
        />
      ) : (
        <span className="max-w-[80%] text-center text-[14px] font-medium leading-snug text-[#3C3C3C] sm:text-[15px]">
          {name}
        </span>
      )}
    </div>
  );
}
