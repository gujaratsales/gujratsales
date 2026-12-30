import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, FeatureTiles, Container, SectionTitle, SpecTable, Gallery, CtaBand } from "@/components/ui";
import { HEAT_PUMP_MODELS, FREEZE_DRYER_MODELS, HEALTH_POWDERS, FREEZE_DRIED_EXAMPLES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Food Dehydration Technology",
  description:
    "Heat-pump food dehydrators and vacuum freeze dryers from 20 kg to 5,000 kg input, plus dehydrated product sales and marketing strategies.",
};

export default function FoodProcessingPage() {
  return (
    <>
      <PageHero
        kicker="Global Health Peace Project · Sharirik Shanti"
        title="Food Dehydration Technology"
        subtitle="One-stop solutions for dehydration technology, dehydrated products, and sales & marketing strategies."
        image="/images/dehydration/carrot-trolley.jpg"
      />
      <FeatureTiles
        items={[
          { icon: "sun", label: "Heat-Pump Dehydration" },
          { icon: "snow", label: "Vacuum Freeze Drying" },
          { icon: "box", label: "5D Health Powders" },
          { icon: "chart", label: "Sales & Marketing" },
        ]}
      />

      {/* Heat pump */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionTitle
                eyebrow="Heat-pump food dehydration"
                title="20 kg to 5,000 kg input capacity."
                text="Low-temperature, energy-efficient drying that keeps colour, aroma and nutrients in fruits, vegetables, spices, herbs and leafy greens."
              />
            </div>
            <div className="lg:col-span-7">
              <div className="relative aspect-[879/410] w-full">
                <Image
                  src="/images/dehydration/heat-pump-dryer.jpg"
                  alt="Heat-pump food dehydrator with control panel and drying chamber"
                  fill
                  sizes="(min-width: 1280px) 700px, (min-width: 1024px) 58vw, 100vw"
                  className="object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>
          <div className="mt-14">
            <SpecTable caption="Heat-pump dehydrator technical specifications" head={HEAT_PUMP_MODELS.head} rows={HEAT_PUMP_MODELS.rows} />
          </div>
        </Container>
      </section>

      {/* Real installations */}
      <section className="bg-paper-2 py-20 md:py-28">
        <Container>
          <SectionTitle eyebrow="From our installations" title="Dryers at work." />
          <Gallery
            className="mt-12"
            items={[
              { src: "/images/dehydration/dryer-chamber.jpg", alt: "Loaded trolley inside a heat-pump drying chamber", caption: "Trolley loaded inside the drying chamber" },
              { src: "/images/dehydration/carrot-trays.jpg", alt: "Diced carrots on mesh drying trays", caption: "Diced carrots ready for drying" },
              { src: "/images/dehydration/greens-tray.jpg", alt: "Leafy greens spread on a drying tray", caption: "Leafy vegetables for green powder" },
              { src: "/images/dehydration/banana-tray.jpg", alt: "Workers placing banana pieces on a drying tray", caption: "Banana pieces being tray-loaded" },
              { src: "/images/dehydration/dryer-installed.jpg", alt: "Two-trolley heat-pump dehydrator installed at a facility", caption: "Two-trolley dehydrator installation" },
              { src: "/images/dehydration/expo-demo.jpg", alt: "Dignitaries viewing a dehydration demonstration at an exhibition", caption: "Live demonstration at an agriculture exhibition" },
            ]}
          />
          <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionTitle
                eyebrow="Video"
                title="Walk around a heat-pump dehydrator."
                text="A look at the drying chamber, heat-pump unit, control panel and touch-screen controller of an installed machine."
              />
            </div>
            <div className="lg:col-span-7 flex justify-center">
              <video
                controls
                preload="none"
                playsInline
                poster="/videos/heat-pump-dehydrator.jpg"
                className="w-full max-w-sm rounded-sm bg-black aspect-[9/16]"
              >
                <source src="/videos/heat-pump-dehydrator.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </Container>
      </section>

      {/* Freeze dryer */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionTitle
                eyebrow="Vacuum freeze dryer"
                title="Premium shelf-stable products."
                text="Freeze drying removes water at very low temperature and pressure, so taste, colour, shape and nutrition stay close to fresh."
              />
              <ul className="mt-8 flex flex-wrap gap-2">
                {FREEZE_DRIED_EXAMPLES.map((f) => (
                  <li key={f} className="rounded-full border border-line px-3 py-1 text-sm text-ink/80">{f}</li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <div className="relative aspect-[663/444] w-full">
                <Image
                  src="/images/dehydration/freeze-dryer.jpg"
                  alt="Industrial vacuum freeze dryer with three drying chambers"
                  fill
                  sizes="(min-width: 1280px) 700px, (min-width: 1024px) 58vw, 100vw"
                  className="object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>
          <div className="mt-14">
            <SpecTable
              caption="Vacuum freeze dryer technical parameters"
              head={FREEZE_DRYER_MODELS.head}
              rows={FREEZE_DRYER_MODELS.rows}
              note={FREEZE_DRYER_MODELS.note}
            />
          </div>
        </Container>
      </section>

      {/* Health powders */}
      <section className="bg-brand-900 text-white py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTitle light eyebrow="Nutritional innovations" title="Our five signature health powders." text="Made from natural-farming produce, dried with our technology and blended into everyday food." />
          </div>
          <ol className="lg:col-span-8 border-t border-white/20">
            {HEALTH_POWDERS.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-x-6 gap-y-2 border-b border-white/20 py-6 md:grid-cols-[3rem_16rem_1fr]">
                <span className="font-display text-2xl text-lime">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl leading-tight">{p.title}</h3>
                <p className="col-start-2 md:col-start-3 text-white/70">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand title="Planning a dehydration unit?" text="Tell us your raw material and daily volume. We will recommend the right dryer, layout and product mix." />
    </>
  );
}
