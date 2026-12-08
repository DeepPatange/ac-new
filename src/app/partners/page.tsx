import Shell from "@/components/home2/Shell";
import ContactBand from "@/components/home2/ContactBand";
import { ButtonLink, PageHeader } from "@/components/home2/blocks";
import { PHOTOS, R, v2Meta } from "@/components/home2/shared";
import { PartnerGrid } from "@/components/home2/partners/PartnerSections";

export const metadata = v2Meta(
  "Partners",
  "Accord Chemical Corporation's manufacturing, logistics and service partners across India and international markets."
);

export default function PartnersTwo() {
  return (
    <Shell>
      <PageHeader
        crumb="Partners"
        lead={
          <>
            Manufacturers. Logistics.
            <br />
            <span className="text-accord-red">Service</span> partners.
          </>
        }
        note={
          <>
            Worldwide sourcing.
            <br />
            One accountable desk.
          </>
        }
        title={[[{ text: "Our" }], [{ text: "trusted", tone: "light" }], [{ text: "partners", tone: "red" }]]}
        intro="We work with established petrochemical manufacturers, logistics providers and service partners worldwide to deliver consistent quality and dependable supply to the clients we serve."
        image={{ id: PHOTOS.refinery, alt: "Petrochemical refinery with distillation columns and flare stacks" }}
      >
        <ButtonLink href={R.contact}>Talk to our desk</ButtonLink>
      </PageHeader>

      <PartnerGrid />
      <ContactBand />
    </Shell>
  );
}
