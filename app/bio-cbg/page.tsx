import type { Metadata } from "next";
import { PageHero, Container, SectionTitle, CheckList, CtaBand } from "@/components/ui";
import { CBG_COSTS, CBG_TOTAL, CBG_FACTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Bio-CBG Plant Projects",
  description:
    "3 TPD Bio-CBG (compressed biogas) plant from Napier green grass: ₹16 Cr total project cost, 45 acres farming land, ROI in 2–3 years and production in 5 months.",
};

export default function BioCbgPage() {
  return (
    <>
      <PageHero
        kicker="Bio-CBG projects"
        title="Bio-CBG plants from Green Grass."
        subtitle="India's most economical and feasible Bio-CBG plant model, with Napier feedstock grown in company scope."
        image="/images/agri/napier-field.jpg"
      />

      {/* Key facts */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionTitle eyebrow="3 TPD Bio-CBG plant" title="The project at a glance." />
          <dl className="mt-12 grid gap-px bg-line border border-line sm:grid-cols-2 lg:grid-cols-3">
            {CBG_FACTS.map((f) => (
              <div key={f.k} className="bg-paper p-8">
                <dt className="label text-muted">{f.k}</dt>
                <dd className="mt-3 font-display text-4xl md:text-5xl text-brand-800">{f.v}</dd>
                {f.note && <dd className="mt-1 text-sm text-muted">{f.note}</dd>}
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Cost breakdown */}
      <section className="bg-paper-2 py-20 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle
              eyebrow="Cost breakdown"
              title={`Total project cost: ${CBG_TOTAL}.`}
              text="An indicative breakdown for a 3 TPD plant. The final cost depends on site, land and the subsidies available."
            />
          </div>
          <div className="lg:col-span-7">
            <table className="w-full text-left">
              <caption className="sr-only">3 TPD Bio-CBG plant cost breakdown</caption>
              <tbody>
                {CBG_COSTS.map((c, i) => (
                  <tr key={c.item} className="border-b border-line align-baseline">
                    <th scope="row" className="py-5 pr-4 font-display text-lg text-clay w-12">{String(i + 1).padStart(2, "0")}</th>
                    <td className="py-5 pr-6 text-ink">{c.item}</td>
                    <td className="py-5 text-right font-display text-xl text-brand-900 whitespace-nowrap">{c.value}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-brand-900">
                  <td />
                  <th scope="row" className="py-5 pr-6 text-left font-semibold text-brand-900">Total project cost</th>
                  <td className="py-5 text-right font-display text-3xl text-brand-800 whitespace-nowrap">{CBG_TOTAL}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Container>
      </section>

      {/* Why */}
      <section className="py-20 md:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle eyebrow="Why Napier-based CBG" title="Fuel, fertiliser and income from one crop." />
          </div>
          <div className="lg:col-span-7">
            <CheckList
              items={[
                "Bajwa-6 Super Napier yields 400+ tonnes per acre per year, with about four harvests a year",
                "Steady, low-cost feedstock grown next to the plant in company scope",
                "Bio-CBG for fuel pumps, plus liquid organic fertiliser as a by-product",
                "Production starts within 5 months of advance payment",
                "ROI in about 3 years, or about 2 years with all government subsidies",
                "Supports carbon credits and soil health through organic farming",
              ]}
            />
          </div>
        </Container>
      </section>

      <CtaBand title="Interested in a Bio-CBG plant?" text="Share your land, location and budget. We will send a project proposal and DPR roadmap." />
    </>
  );
}
