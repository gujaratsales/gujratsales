import Link from "next/link";
import Logo from "./Logo";
import Reveal, { BackToTop } from "./Reveal";
import { CONTACT } from "@/lib/site";

const cols = [
  { h: "Company", links: [["/about", "About"], ["/services", "Services"], ["/products", "Products"], ["/contact", "Contact"]] },
  { h: "Solutions", links: [["/agriculture", "Napier & Organic Farming"], ["/food-processing", "Food Dehydration"], ["/bio-cbg", "Bio-CBG Plants"], ["/machinery", "Machinery & Sanhita Project"]] },
];

export default function Footer() {
  return (
    <footer className="bg-paper-2 border-t border-line overflow-hidden">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-8 pt-16 pb-10">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="reveal-item" style={{ transitionDelay: "350ms" }}>
            <Logo />
            <p className="mt-4 text-sm text-muted max-w-xs">One-stop solutions for Napier &amp; biomass, food dehydration technology and Bio-CBG projects. Ahmedabad, Gujarat.</p>
          </div>
          {cols.map((c, i) => (
            <div key={c.h} className="reveal-item" style={{ transitionDelay: `${450 + i * 100}ms` }}>
              <p className="label text-muted">{c.h}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {c.links.map(([href, label]) => (
                  <li key={href}><Link href={href} className="link-underline text-ink">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="reveal-item" style={{ transitionDelay: "650ms" }}>
            <p className="label text-muted">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CONTACT.phones.map((p) => (
                <li key={p.tel}><a href={`tel:${p.tel}`} className="link-underline">{p.label}</a></li>
              ))}
              {CONTACT.emails.map((e) => (
                <li key={e}><a href={`mailto:${e}`} className="link-underline break-all">{e}</a></li>
              ))}
              <li className="text-muted">{CONTACT.address.lines.join(" ")}</li>
            </ul>
          </div>
        </div>
        <div className="reveal-item mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-muted" style={{ transitionDelay: "750ms" }}>
          <span>© 2026 Gujarat Sales · GSTIN {CONTACT.gstin}</span>
        </div>
      </Reveal>
      <BackToTop />
    </footer>
  );
}
