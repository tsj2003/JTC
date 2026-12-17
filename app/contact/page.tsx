import { SectionTitle } from "@/components";
import { brand, whatsappEnquiryHref } from "@/lib/brand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `Contact ${brand.name}, Azad Market, Damoh 470661`,
  description: `Visit ${brand.nap}. Call ${brand.phone} or ${brand.phone2}. Email ${brand.email}. Open ${brand.hours}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-brand-paper">
      <SectionTitle title="Contact" path="Home | Contact" />
      <div className="mx-auto max-w-4xl px-4 py-12 text-brand-ink sm:px-6">
        <p className="font-hindi text-2xl text-brand-copper">
          {brand.nameHi} · {brand.tagline}
        </p>
        <h2 className="mt-2 font-display text-5xl max-sm:text-4xl">Come to the Damoh shop</h2>
        <p className="mt-4 text-lg text-brand-soot">
          Walk in at {brand.nap}, or call before you travel for a
          specific TV, fridge, AC, fan, or PA set.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            className="inline-flex min-h-12 items-center justify-center bg-brand-copper px-6 py-3 font-bold text-white hover:bg-brand-ink"
            href={brand.directionsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Get directions
          </a>
          <a
            className="inline-flex min-h-12 items-center justify-center bg-[#0E6E62] px-6 py-3 font-bold text-white hover:bg-[#075E54]"
            href={whatsappEnquiryHref(brand.phoneRaw, "product availability or repairs")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat with the shop on WhatsApp
          </a>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6 border border-brand-ink/10 bg-white p-6 sm:p-8">
            <p>
              <span className="block text-sm uppercase tracking-widest text-brand-copper">
                Phone
              </span>
              <a className="flex min-h-11 items-center text-2xl font-semibold hover:text-brand-copper" href={brand.phoneHref}>
                {brand.phone}
              </a>
              <a className="flex min-h-11 items-center text-2xl font-semibold hover:text-brand-copper" href={brand.phone2Href}>
                {brand.phone2}
              </a>
            </p>
            <p>
              <span className="block text-sm uppercase tracking-widest text-brand-copper">
                Email
              </span>
              <a className="text-lg font-semibold hover:text-brand-copper" href={brand.emailHref}>
                {brand.email}
              </a>
            </p>
            <p>
              <span className="block text-sm uppercase tracking-widest text-brand-copper">
                Address
              </span>
              <span className="text-xl font-semibold">{brand.nap}</span>
            </p>
            <p>
              <span className="block text-sm uppercase tracking-widest text-brand-copper">
                Hours
              </span>
              <span className="text-xl font-semibold">{brand.hours}</span>
            </p>
          </div>
          <iframe
            title="Juneja Trading Corporation on Google Maps"
            src={brand.mapsEmbed}
            className="h-80 w-full border border-brand-ink/10 bg-white"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
