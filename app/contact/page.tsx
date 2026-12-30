import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { CONTACT, WHATSAPP_URL } from "@/lib/site";
import EnquiryForm from "./EnquiryForm";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <Container className="py-16 md:py-24 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label text-brand-600">Contact</p>
          <h1 className="font-display mt-5 text-5xl md:text-7xl leading-[1.02] text-brand-900">
            Let&apos;s talk <em className="text-brand-600">business.</em>
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted">
            Your project, sourcing or plant requirement. Every enquiry gets a reply within 24 hours.
          </p>
          <dl className="mt-12 border-t border-line">
            <Row k="Contact person">{CONTACT.person}</Row>
            <Row k="Phone">
              {CONTACT.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="link-underline block">{p.label}</a>
              ))}
            </Row>
            <Row k="WhatsApp">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link-underline">Chat on WhatsApp</a>
            </Row>
            <Row k="Email">
              {CONTACT.emails.map((e) => (
                <a key={e} href={`mailto:${e}`} className="link-underline block break-all">{e}</a>
              ))}
            </Row>
            <Row k="Office">
              {CONTACT.address.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </Row>
            <Row k="GSTIN">{CONTACT.gstin}</Row>
          </dl>
        </div>
        <div className="lg:col-span-7">
          <EnquiryForm />
        </div>
      </Container>
      <Container className="pb-24">
        <iframe
          title="Gujarat Sales office location"
          src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.address.mapQuery)}&output=embed`}
          className="w-full h-80 rounded-sm border border-line grayscale-[60%]"
          loading="lazy"
        />
      </Container>
    </>
  );
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-5">
      <dt className="label text-muted shrink-0">{k}</dt>
      <dd className="font-display text-lg md:text-xl text-brand-900 text-right">{children}</dd>
    </div>
  );
}
