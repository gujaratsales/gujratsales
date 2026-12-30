import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, FeatureTiles, Container, SectionTitle, CheckList, Button, CtaBand } from "@/components/ui";
import { GRASS_PRODUCTS, BIOMASS_PRODUCTS, EBC_SPECS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Napier Green Grass & Organic Farming",
  description:
    "Agriculture income-enhancement projects with Bajwa-6 Super Napier: green fodder, silage, pashu aahar, bio-fuel for boilers and Bio-CBG, plus EBC bio-composting units.",
};

export default function AgriculturePage() {
  return (
    <>
      <PageHero
        kicker="Global Economic Peace Project · Aarthik Shanti"
        title="Napier Green Grass & Organic Farming"
        subtitle="Agriculture income-enhancement projects, from Green Grass cultivation to finished products."
        image="/images/agri/napier-field.jpg"
      />
      <FeatureTiles
        items={[
          { icon: "sprout", label: "Bajwa-6 Super Napier" },
          { icon: "box", label: "Fodder & Silage" },
          { icon: "bolt", label: "Bio-Fuel & Bio-CBG" },
          { icon: "drop", label: "EBC Bio-Composting" },
        ]}
      />

      {/* Income statement */}
      <section className="py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label text-brand-600">Income generation formula</p>
            <p className="mt-5 font-display text-4xl md:text-6xl leading-[1.05] text-brand-900">
              ₹5 Lakh to ₹10 Lakh <em className="text-brand-600">per acre, per year.</em>
            </p>
          </div>
          <div className="lg:col-span-5 space-y-5 text-lg text-muted">
            <p>
              Our agriculture input formula turns Green Grass into several income streams for farmers and investors, as part of the
              betterment of the Indian agriculture revolution.
            </p>
            <p className="font-semibold text-brand-900">On demand, we can also make your electricity bill zero.</p>
          </div>
        </Container>
      </section>

      {/* Products from Green Grass */}
      <section className="bg-paper-2 py-20 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle
              eyebrow="Green Grass finished products"
              title="One raw material, five businesses."
              text="Bajwa-6 Super Napier gives 400+ tonnes per acre a year, is 100% organic, and is harvested about four times a year."
            />
            <div className="mt-10 relative aspect-square max-w-md overflow-hidden rounded-sm bg-white">
              <Image
                src="/images/agri/napier-applications.jpg"
                alt="Multiple applications of Bajwa-6 Super Napier: fodder, biogas, fuel pellets, fertiliser, power, biochar and vegan leather"
                fill
                sizes="(min-width: 1024px) 28rem, 100vw"
                className="object-contain"
              />
            </div>
          </div>
          <ol className="lg:col-span-7 border-t border-line">
            {GRASS_PRODUCTS.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-x-6 gap-y-2 border-b border-line py-7">
                <span className="font-display text-2xl text-clay">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl text-brand-900 leading-tight">{p.title}</h3>
                  <p className="mt-2 text-muted">{p.text}</p>
                </div>
              </li>
            ))}
            <li className="pt-8">
              <Button href="/bio-cbg" variant="ghost">See the Bio-CBG plant project</Button>
            </li>
          </ol>
        </Container>
      </section>

      {/* Global biomass products */}
      <section className="py-20 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle eyebrow="Global bio-mass products" title="Biomass for economic growth." text="Projects we develop around biomass, for farmers, industries and every economy's GDP." />
          </div>
          <div className="lg:col-span-7">
            <CheckList items={BIOMASS_PRODUCTS} />
          </div>
        </Container>
      </section>

      {/* EBC unit */}
      <section className="bg-brand-900 text-white py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionTitle
                light
                eyebrow="CSR solution · EBC unit"
                title="Effective Bio Composting unit."
                text="An anaerobic digestion system inspired by the human intestine. It turns gobar, gaumutra and organic waste into cooking gas and liquid organic fertiliser (LFOM) in a sealed, odour-free unit, and supports carbon credits."
              />
              <dl className="mt-10 border-t border-white/20">
                {EBC_SPECS.map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-b border-white/20 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                    <dt className="label text-lime">{k}</dt>
                    <dd className="text-white/85">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-6 grid gap-4 content-start">
              <div className="relative aspect-[650/1140] max-h-[34rem] w-full overflow-hidden rounded-sm">
                <Image src="/images/agri/ebc-unit.jpg" alt="Two HDPE membrane EBC bio-composting units installed on a farm" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
          <div className="mt-14 space-y-6">
            <p className="label text-lime">The problem, and how the EBC unit solves it</p>
            <Image
              src="/images/agri/ebc-csr.jpg"
              alt="Problem statement (chemical fertiliser dependency, fuel crisis, soil carbon depletion, malnutrition, unmanaged waste, stray cattle) and the EBC unit solution producing biofertiliser, biogas and carbon credits"
              width={1506}
              height={588}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="w-full h-auto rounded-sm bg-white"
            />
            <Image
              src="/images/agri/ebc-diagram.jpg"
              alt="Cross-section of the EBC unit: inlet funnel, anaerobic chamber, biogas output to stove and LFOM output"
              width={1505}
              height={431}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="w-full h-auto rounded-sm bg-white"
            />
          </div>
        </Container>
      </section>

      <CtaBand title="Start a Green Grass project." text="Planting material, farm guidance, buy-back linkages and plant setup. Tell us your land and goals." />
    </>
  );
}
