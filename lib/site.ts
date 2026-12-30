/**
 * Canonical site URL used for metadata, sitemap and robots.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://gujaratsales.org).
 * On Vercel it falls back to the project's production domain automatically.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

/** Business contact details — edit here and every page updates. */
export const CONTACT = {
  person: "Harshad Acharya",
  phones: [
    { label: "+91 91066 67678", tel: "+919106667678" },
    { label: "+91 95120 37101", tel: "+919512037101" },
  ],
  emails: ["md@gujaratsales.org", "gujaratsales10@gmail.com"],
  address: {
    lines: ["22, Virkrupa Park Society, Behind PTC College,", "Ognaj By Pass Road, Ognaj,", "Ahmedabad, Gujarat 380060"],
    short: "Ognaj, Ahmedabad, Gujarat",
    mapQuery: "Virkrupa Park Society, Ognaj, Ahmedabad, Gujarat 380060",
  },
  gstin: "24ABVPA3898G1ZA",
  websites: ["www.dryshala.com", "www.drytons.com"],
};

export const PRIMARY_PHONE = CONTACT.phones[0];
export const PRIMARY_EMAIL = CONTACT.emails[0];
export const WHATSAPP_URL = `https://wa.me/${PRIMARY_PHONE.tel.replace("+", "")}`;
