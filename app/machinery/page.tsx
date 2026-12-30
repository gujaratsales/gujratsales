import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, FeatureTiles, ServiceDetail, Container, SectionTitle, CtaBand } from "@/components/ui";
import SanhitaProject from "./SanhitaProject";

export const metadata: Metadata = {
  title: "Machinery, Plants & Projects",
  description: "Dehydrators, freeze dryers, pellet and biogas plant solutions, the Acharya Agriculture Sanhita Project and Nakshatra Van.",
};

export default function MachineryPage() {
  return (
    <>
      <PageHero
        title="Machinery & Plant Solutions"
        subtitle="Dehydrators, freeze dryers, biomass and biogas plants, with complete project support."
        image="/images/dehydration/dryer-installed.jpg"
      />
      <FeatureTiles
        items={[
          { icon: "factory", label: "Machinery Supply" },
          { icon: "chart", label: "Capacity Selection" },
          { icon: "tools", label: "Technical Consultation" },
          { icon: "handshake", label: "Project Coordination" },
        ]}
      />
      <ServiceDetail
        cards={[
          { icon: "factory", title: "Equipment & Plant Solutions", text: "Dehydrators, freeze-dryers, pulverisers, pellet mills and allied equipment." },
          { icon: "chart", title: "Capacity & Application Guidance", text: "Right-sized machines based on raw material, volume and target product." },
          { icon: "tools", title: "Technical Consultation", text: "Layout, utilities, installation and operator training." },
          { icon: "handshake", title: "Project Integration", text: "End-to-end coordination from DPR to commissioning and market linkage." },
        ]}
        audience={["Factories", "Investors & new entrepreneurs", "Food processing units", "Biomass & bioenergy projects"]}
      />
      <SanhitaProject />
      <section id="nakshatra-van" className="scroll-mt-20 border-t border-line py-20 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle
              eyebrow="Global Mental Peace Project · Manshik Shanti"
              title="Nakshatra Van"
              text="A universal (aakashiya) energy project of 27 nakshatra trees, each planted with its own nakshatra, chaughadiya and shlokas."
            />
            <div className="mt-8 space-y-5 text-muted">
              <p>
                In Vedic astrology, the nakshatras are the 27 divisions of the lunar zodiac, each with its own symbolic qualities and
                traditional significance. Each nakshatra has its own energies, deities, symbols and traditional plants or trees,
                reflecting the deep link between the cosmos and nature.
              </p>
              <p>
                The 27 nakshatras are spread across the 12 rashis. The Moon&apos;s position at birth sets a person&apos;s janma nakshatra,
                and in this tradition the tree of that nakshatra is considered especially beneficial for that person.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2 content-start">
            <div className="relative aspect-[518/679] overflow-hidden rounded-sm bg-paper-2">
              <Image src="/images/projects/nakshatra-chart.jpg" alt="Chart of the 27 nakshatras with their rashis, planets and associated trees" fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-[408/272] overflow-hidden rounded-sm bg-paper-2 sm:self-end">
              <Image src="/images/projects/nakshatra-van.jpg" alt="Nakshatra Van layout with a table of the 27 nakshatras and their trees" fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
