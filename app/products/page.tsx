import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, Container, CtaBand } from "@/components/ui";

export const metadata: Metadata = { title: "Products" };

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;

const categories = [
  {
    name: "Green Grass products",
    items: [
      { name: "Green Grass Fodder", desc: "Fresh Bajwa-6 Super Napier for daily animal feeding in dairies and gaushalas.", img: "/images/agri/napier-field.jpg", color: "#4c8c2b" },
      { name: "Silage Grass", desc: "Fermented Napier silage for year-round animal feeding.", img: u("photo-1574323347407-f5e1ad6d020b"), color: "#6f8f2b" },
      { name: "Solid Animal Fodder (Pashu Aahar)", desc: "Napier-based fodder pellets and pashu aahar inputs for livestock.", img: u("photo-1464226184884-fa280b87c399"), color: "#8a6a2b" },
      { name: "Bio Pellets for Boilers", desc: "Biomass fuel pellets for industrial and process boilers.", img: u("photo-1611270629569-8b357cb88da9"), color: "#6b4226" },
    ],
  },
  {
    name: "5D health powders",
    items: [
      { name: "Mix Green Leaves Vegetable Powder", desc: "Dried leafy greens rich in vitamins and minerals, for soups, sauces and smoothies.", img: "/images/dehydration/greens-tray.jpg", color: "#3f7a2a" },
      { name: "Mix Vegetables Powder", desc: "A convenient way to add vegetables to curries, stews and baked goods.", img: "/images/dehydration/carrot-trays.jpg", color: "#e4782c" },
      { name: "Fruits Powder and Sweet & Fruits Powder", desc: "Concentrated fruit powders that also work as a natural sweetener.", img: "/images/dehydration/banana-tray.jpg", color: "#d9a441" },
      { name: "Kandmul Powder", desc: "Root vegetable and tuber powder for soups, gravies and doughs.", img: "/images/projects/vegetables.jpg", color: "#8a5a2b" },
    ],
  },
  {
    name: "Dehydrated & freeze-dried",
    items: [
      { name: "Dehydrated Fruits & Vegetables", desc: "Heat-pump dried produce for food brands, HoReCa and exporters.", img: "/images/dehydration/carrot-trolley.jpg", color: "#e4782c" },
      { name: "Freeze-Dried Foods", desc: "Fruits, vegetables, dairy, paneer and ready meals with near-fresh taste and long shelf life.", img: "/images/dehydration/freeze-dryer.jpg", color: "#cfd6d2" },
    ],
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        kicker="Products"
        title="Made from what we grow."
        subtitle="Green Grass feed and fuel, 5D health powders, and dehydrated and freeze-dried foods for B2B markets."
        image="/images/dehydration/carrot-trays.jpg"
      />
      <Container className="py-16 md:py-24 space-y-20">
        {categories.map((c, ci) => (
          <section key={c.name} className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="font-display text-clay">0{ci + 1}</p>
              <h2 className="font-display mt-2 text-3xl text-brand-900">{c.name}</h2>
            </div>
            <div className="lg:col-span-9 grid gap-10 sm:grid-cols-2">
              {c.items.map((p) => (
                <article key={p.name}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm" style={{ backgroundColor: p.color }}>
                    <Image src={p.img} alt={p.name} fill sizes="(min-width: 1280px) 420px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-brand-900">{p.name}</h3>
                  <p className="mt-2 text-muted">{p.desc}</p>
                  <Link href="/contact" className="mt-4 inline-block link-underline font-semibold text-brand-800">
                    Bulk enquiry →
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}
      </Container>
      <CtaBand title="Looking for bulk orders?" text="Get pricing, specifications and samples for B2B and export orders." />
    </>
  );
}
