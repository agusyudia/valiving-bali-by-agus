import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import CtaLink from "@/components/CtaLink";
import HeroSearch from "@/components/HeroSearch";
import Photo from "@/components/Photo";
import Icon from "@/components/Icon";
import NavLinks from "@/components/NavLinks";
import SpecIcons from "@/components/SpecIcons";
import { SITE, waLink } from "@/lib/site";

const listings = [
  { photo: "villa-canggu", status: "For sale", area: "Canggu", name: "Batu Bolong Villa", tenure: "Leasehold, 25 years", beds: 3, baths: 3, land: 300, build: 240, price: "IDR 6.8 bn" },
  { photo: "villa-ubud", status: "For rent", area: "Ubud", name: "Sawah Tegal House", tenure: "Minimum 1-year lease", beds: 2, baths: 2, land: 500, build: 150, price: "IDR 280 million / year" },
  { photo: "villa-uluwatu", status: "For sale", area: "Uluwatu", name: "Karang Putih Villa", tenure: "Freehold (Indonesian owner / PT PMA)", beds: 4, baths: 4, land: 800, build: 450, price: "IDR 18.5 bn" },
];

const perks = [
  { icon: "doc", title: "Documents checked", text: "Titles and permits are reviewed before we list a property." },
  { icon: "tag", title: "Transparent pricing", text: "Market price and extra costs explained up front." },
  { icon: "shield", title: "Notary support", text: "We connect you with notaries and legal advisers." },
  { icon: "headset", title: "Local team", text: "Viewings, negotiation and handover handled by one team." },
] as const;

const services = [
  ["Buy", "Search, viewing, negotiation, all the way to title transfer."],
  ["Rent long-term", "Houses and villas to live in or run a business from."],
  ["Sell / list", "Price appraisal, marketing and qualified buyers."],
  ["Manage", "Maintenance, tenants and reporting for owners."],
];

const stats = [
  ["3", "Areas in Bali"],
  ["4", "Property services"],
  ["2 hrs", "Reply time"],
  ["1 team", "One contact"],
];

const faqs = [
  ["Can foreigners buy property in Bali?", "Foreigners cannot hold Hak Milik (freehold) title. Common options are Hak Pakai (right of use), a long-term lease (leasehold, usually 25–30 years and extendable), or ownership through a PT PMA company. Rules can change, so we always recommend speaking to a notary before signing anything."],
  ["Which documents do you check before I buy?", "We review the certificate status, building permit and zoning compliance, and ownership history. The official checks are still carried out by the notary or land deed official (PPAT) you choose."],
  ["What costs come on top of the price?", "Typically taxes and notary fees, plus an agent fee where applicable. We explain the estimated figures before you decide, not after."],
  ["Can you manage my property after I buy?", "Yes. We handle maintenance, find long-term tenants and send regular reports for owners who live outside Bali."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": `${SITE.url}/#agency`,
      name: SITE.name,
      url: SITE.url,
      description: "Property agent in Bali: buy, rent, sell and property management.",
      areaServed: ["Canggu", "Ubud", "Uluwatu", "Seminyak", "Sanur"],
      address: { "@type": "PostalAddress", addressRegion: "Bali", addressCountry: "ID" },
      telephone: `+${SITE.whatsapp}`,
      email: SITE.email,
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: "en" },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

const eyebrow = "font-sans text-xs uppercase tracking-[0.3em]";

export default function Home() {
  const wa = waLink("Hello Valiving Bali, I would like to talk about property in Bali.");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5 sm:gap-6">
          <Link href="/" className="font-serif text-2xl sm:text-3xl">Valiving<span className="text-gold-deep">Bali</span></Link>
          <NavLinks />
          <CtaLink href={wa} kind="whatsapp" location="header" className="shrink-0 rounded-full bg-ink px-4 py-2 font-sans text-xs text-cream hover:bg-gold hover:text-ink sm:px-5 sm:py-2.5 sm:text-sm">
            Consult now
          </CtaLink>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-10 pt-6 lg:grid-cols-2 lg:items-center lg:pb-24">
            <div className="lg:py-16">
              <p className={`${eyebrow} text-gold-deep`}>Buy · Rent · Sell · Manage</p>
              <h1 className="mt-4 text-5xl leading-[1.05] sm:text-6xl">
                Property in Bali,
                <em className="block text-gold-deep">clear titles, open pricing.</em>
              </h1>
              <p className="mt-5 max-w-md font-sans text-base text-ink/75">
                Villas, houses and land in Canggu, Ubud and Uluwatu. We guide you from first viewing to handover, including the legal side.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <CtaLink href="#contact" kind="booking" location="hero" className="rounded-full bg-ink px-7 py-3.5 text-center font-sans text-sm uppercase tracking-[0.15em] text-cream hover:bg-gold hover:text-ink">
                  Book a consultation
                </CtaLink>
                <CtaLink href={wa} kind="whatsapp" location="hero" className="rounded-full border border-ink px-7 py-3.5 text-center font-sans text-sm uppercase tracking-[0.15em] text-ink hover:border-gold hover:bg-gold">
                  Chat on WhatsApp
                </CtaLink>
              </div>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[5/4]">
              <Photo name="hero" alt="Modern villa with a swimming pool in Bali" />
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-5 pb-10 lg:-mt-14 lg:pb-14">
            <HeroSearch />
          </div>
        </section>

        {/* Perks */}
        <section aria-label="Why choose us" className="bg-cream">
          <ul className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-ink/10">
            {perks.map((p) => (
              <li key={p.title} className="text-center lg:px-6">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-gold-deep">
                  <Icon name={p.icon} />
                </span>
                <h2 className="mt-4 font-sans text-base font-semibold">{p.title}</h2>
                <p className="mt-1 font-sans text-sm text-ink/70">{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Listings */}
        <section id="properties" aria-labelledby="properties-h" className="scroll-mt-4">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className={`${eyebrow} text-gold-deep`}>Featured listings</p>
                <h2 id="properties-h" className="mt-2 text-4xl">Handpicked properties for you</h2>
              </div>
              <CtaLink href="#contact" kind="booking" location="listing_header" className="hidden font-nav text-sm font-medium text-gold-deep sm:block">
                Request the full list →
              </CtaLink>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {listings.map((v) => (
                <li key={v.name} className="flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white">
                  <div className="relative aspect-[4/3] shrink-0 overflow-hidden">
                    <Photo name={v.photo} alt={`${v.name}, ${v.area}`} />
                    <span className={`absolute left-3 top-3 rounded-full px-3 py-1 font-sans text-xs ${v.status === "For sale" ? "bg-ink text-cream" : "bg-gold text-ink"}`}>{v.status}</span>
                    <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 font-sans text-xs">{v.area}</span>
                    <SpecIcons
                      specs={[
                        { icon: "bed", value: String(v.beds), label: "Bedrooms" },
                        { icon: "bath", value: String(v.baths), label: "Bathrooms" },
                        { icon: "land", value: `${v.land} m²`, label: "Land area" },
                        { icon: "build", value: `${v.build} m²`, label: "Building area" },
                      ]}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-2xl">{v.name}</h3>
                    <p className="mb-4 mt-1 font-sans text-xs uppercase tracking-[0.1em] text-gold-deep">{v.tenure}</p>
                    <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-4">
                      <p className="font-sans text-base font-semibold">{v.price}</p>
                      <CtaLink
                        href={waLink(`Hello, I am interested in ${v.name} in ${v.area} (${v.status.toLowerCase()}). Could you send me the details?`)}
                        kind="whatsapp"
                        location={`listing_${v.photo}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 hover:bg-ink hover:text-cream"
                      >
                        <span className="sr-only">Ask about {v.name} on WhatsApp</span>
                        <Icon name="arrow" className="h-4 w-4" />
                      </CtaLink>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 font-sans text-xs text-ink/55">Listings, prices and property details on this page are sample data for demonstration.</p>
          </div>
        </section>

        {/* Services */}
        <section id="services" aria-labelledby="services-h" className="scroll-mt-4 bg-cream">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <p className={`${eyebrow} text-gold-deep`}>Services</p>
            <h2 id="services-h" className="mt-2 text-4xl">How we can help</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-ink/10">
              {services.map(([t, d]) => (
                <li key={t} className="lg:px-6 lg:first:pl-0">
                  <h3 className="text-2xl">{t}</h3>
                  <p className="mt-2 font-sans text-sm text-ink/70">{d}</p>
                  <CtaLink href="#contact" kind="booking" location={`service_${t.toLowerCase().replace(/\W+/g, "_")}`} className="mt-3 inline-block font-nav text-sm font-medium text-gold-deep">
                    Talk to us →
                  </CtaLink>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* About */}
        <section id="about" aria-labelledby="about-h" className="scroll-mt-4">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2 lg:items-center">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <Photo name="tentang" alt="Modern living room interior of a villa" />
            </div>
            <div>
              <p className={`${eyebrow} text-gold-deep`}>About us</p>
              <h2 id="about-h" className="mt-2 text-4xl leading-tight">A property agent that stays with you until handover.</h2>
              <p className="mt-4 font-sans text-base text-ink/75">
                Buying or renting in Bali involves many parties: owners, notaries, taxes and permits. We act as your single point of contact for all of it, from the first viewing to the day you get the keys.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-ink/10">
                {stats.map(([n, l]) => (
                  <div key={l} className="flex flex-col-reverse justify-end sm:px-4 sm:first:pl-0">
                    <dt className="mt-1 font-sans text-sm text-ink/65">{l}</dt>
                    <dd className="text-3xl">{n}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Form */}
        <section id="contact" aria-labelledby="contact-h" className="scroll-mt-4 px-3 py-12">
          <div className="mx-auto grid max-w-6xl gap-8 rounded-3xl bg-[#111] p-6 text-cream sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className={`${eyebrow} text-gold`}>Looking for property in Bali?</p>
              <h2 id="contact-h" className="mt-3 text-4xl leading-tight sm:text-5xl">Tell us what you need.</h2>
              <p className="mt-4 max-w-sm font-sans text-base text-cream/75">
                One of our agents will send matching properties and an estimate of costs by WhatsApp or email, usually within 2 hours.
              </p>
              <CtaLink href={wa} kind="whatsapp" location="contact_banner" className="mt-6 inline-block rounded-full bg-gold px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-ink hover:bg-white">
                Prefer WhatsApp?
              </CtaLink>
            </div>
            <div className="text-ink">
              <LeadForm />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-h" className="scroll-mt-4">
          <div className="mx-auto max-w-3xl px-5 py-12">
            <h2 id="faq-h" className="text-4xl">Frequently asked questions</h2>
            <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {faqs.map(([q, a]) => (
                <details key={q} className="py-4">
                  <summary className="cursor-pointer text-xl">{q}</summary>
                  <p className="mt-2 font-sans text-ink/75">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 font-sans text-sm sm:grid-cols-3">
          <div>
            <Link href="/" className="font-serif text-2xl">Valiving<span className="text-gold-deep">Bali</span></Link>
            <p className="mt-2 max-w-xs text-ink/65">Property agent in Bali: buy, rent, sell and manage.</p>
          </div>
          <nav aria-label="Footer links">
            <h2 className="font-semibold">Links</h2>
            <ul className="mt-3 space-y-2 text-ink/70">
              <li><a href="#properties" className="hover:text-gold-deep">Properties</a></li>
              <li><a href="#services" className="hover:text-gold-deep">Services</a></li>
              <li><a href="#about" className="hover:text-gold-deep">About</a></li>
              <li><a href="#faq" className="hover:text-gold-deep">FAQ</a></li>
              <li><a href="#contact" className="hover:text-gold-deep">Contact</a></li>
            </ul>
          </nav>
          <div>
            <h2 className="font-semibold">Get in touch</h2>
            <ul className="mt-3 space-y-2 text-ink/70">
              <li>
                <CtaLink href={wa} kind="whatsapp" location="footer" className="hover:text-gold-deep">WhatsApp +{SITE.whatsapp}</CtaLink>
              </li>
              <li>{SITE.email}</li>
              <li>Bali, Indonesia</li>
            </ul>
          </div>
        </div>
        <p className="mx-auto max-w-6xl border-t border-ink/10 px-5 py-5 font-sans text-xs text-ink/55">
          © 2026 Valiving Bali. Demo page for a case study. Photos from <a href="https://www.pexels.com" className="underline">Pexels</a>.
        </p>
      </footer>
    </>
  );
}
