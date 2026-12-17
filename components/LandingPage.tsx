import { brand, whatsappEnquiryHref } from "@/lib/brand";
import { sharedFaqs } from "@/lib/faqs";
import type { Landing, LandingProduct } from "@/lib/landings";
import { visitLine } from "@/lib/landings";
import { SITE_URL } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { EmiSection } from "./EmiNotice";
import FaqList from "./FaqList";
import HinglishFaq from "./HinglishFaq";
import { hinglishFaqsFor } from "@/lib/hinglish-faqs";
import OfferBadges from "./OfferBadges";
import ReviewButton from "./ReviewButton";
import VisitActions from "./VisitActions";
import WhatsAppGroupButton from "./WhatsAppGroupButton";
import { categoryOfferLine } from "@/lib/offer-copy";

const soundDemoSlugs = new Set([
  "dj-sound-system-damoh",
  "amplifier-damoh",
  "sound-home-theatre-damoh",
  "sasta-speaker-damoh",
]);

const soundDemoCopy = {
  en: "Hear a system before you buy. Call ahead to check which models are available for an in-store demo.",
  hi: "खरीदने से पहले दुकान पर सिस्टम सुनें। आने से पहले कॉल करके पूछें कि किन मॉडलों का डेमो मिल सकता है।",
};

const repairVisitCopy = {
  en: "Before you visit Shop No. 6, Azad Market, near Ghanta Ghar, call or message with the item, model number and what went wrong. On WhatsApp, you can include a photo of the label. Repair options and timing depend on the fault and available parts.",
  hi: "शॉप नंबर 6, आज़ाद मार्केट, घंटा घर के पास आने से पहले कॉल या मैसेज करके सामान का नाम, मॉडल नंबर और खराबी बताएँ। WhatsApp पर लेबल की फोटो भी भेज सकते हैं। रिपेयर का विकल्प और समय खराबी और पुर्ज़ों की उपलब्धता पर निर्भर हैं।",
};

function speakerProductsJsonLd(products: LandingProduct[]) {
  return {
    "@context": "https://schema.org",
    "@graph": products.map((product) => {
      const data: Record<string, unknown> = {
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: [`${SITE_URL}/${product.image}`],
        sku: product.sku,
        url: `${SITE_URL}${product.href}`,
      };
      if (product.brandName) {
        data.brand = { "@type": "Brand", name: product.brandName };
      }
      if (product.price != null && product.price > 0) {
        const offer: Record<string, unknown> = {
          "@type": "Offer",
          priceCurrency: "INR",
          price: String(product.price),
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}${product.href}`,
          seller: {
            "@type": "ElectronicsStore",
            "@id": `${SITE_URL}/#store`,
            name: brand.name,
            email: brand.email,
          },
        };
        if (product.mrp) {
          offer.priceSpecification = {
            "@type": "UnitPriceSpecification",
            price: String(product.mrp),
            priceCurrency: "INR",
            priceType: "https://schema.org/MSRP",
          };
        }
        data.offers = offer;
      }
      return data;
    }),
  };
}

const LandingPage = ({ page }: { page: Landing }) => {
  const lang = page.lang ?? "en";
  const showRepairVisit = page.slug === "repair-damoh";
  const showSoundDemo = soundDemoSlugs.has(page.slug);
  const showHeaderVisit =
    showRepairVisit ||
    showSoundDemo ||
    page.slug === "electricals-damoh" ||
    page.slug === "kisan-agri-damoh" ||
    page.slug === "jhatka-machine-damoh" ||
    page.slug === "frp-fencing-rods-damoh" ||
    page.slug === "winter-appliances-damoh";
  const faqs = page.showSharedFaqs === false ? page.faqs : [...page.faqs, ...sharedFaqs(lang)];
  const hinglish = hinglishFaqsFor(page.slug);
  const visitHeading = lang === "hi" ? "दुकान पर आइए" : "Visit us";
  const hoursLine =
    lang === "hi"
      ? `${brand.hoursHi}। दमोह में होम डिलीवरी।`
      : visitLine;
  const plain = [
    page.intro,
    page.h1,
    ...page.sections.flatMap((section) => [
      section.heading,
      ...(section.paragraphs ?? []),
      ...(section.items ?? []),
    ]),
  ]
    .filter(Boolean)
    .join(" ");
  const rateMentions =
    lang === "hi" ? (plain.match(/थोक रेट/g) || []).length : (plain.match(/wholesale rate/gi) || []).length;
  const homePath = lang === "hi" ? "/hi" : "/";
  const homeName = lang === "hi" ? "होम" : "Home";
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: homeName,
        item: `${SITE_URL}${homePath === "/hi" ? "/hi" : "/"}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: page.h1,
        item: `${SITE_URL}${page.path}`,
      },
    ],
  };

  return (
    <article lang={lang} className={`bg-brand-paper text-brand-ink ${lang === "hi" ? "font-hindi" : ""}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      {page.products && page.products.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(speakerProductsJsonLd(page.products)).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      <header className="bg-brand-ink px-4 py-12 text-brand-cream sm:px-8">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-brand-cream/80">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={homePath} className="hover:text-brand-amber">
                  {homeName}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-brand-cream">
                {page.h1}
              </li>
            </ol>
          </nav>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-brand-amber">
            {brand.name} · {brand.city}
          </p>
          <h1 className="mt-3 font-display text-5xl leading-none sm:text-6xl">{page.h1}</h1>
          <p lang="hi" className="mt-4 font-hindi text-xl text-brand-amber">
            {page.hindi}
          </p>
          {page.intro ? <p className="mt-4 max-w-2xl text-lg text-brand-cream/85">{page.intro}</p> : null}
          {showHeaderVisit ? (
            <div className="mt-6 max-w-2xl">
              {showRepairVisit || showSoundDemo ? (
                <p className="text-base text-brand-cream">
                  {(showRepairVisit ? repairVisitCopy : soundDemoCopy)[lang]}
                </p>
              ) : null}
              <VisitActions
                lang={lang}
                darkBackground
                whatsappEnquiry={showRepairVisit ? {
                  href: whatsappEnquiryHref(brand.phoneRaw, "a repair"),
                  label: lang === "hi" ? "रिपेयर के लिए WhatsApp करें" : "Ask about a repair on WhatsApp",
                } : undefined}
              />
              {showSoundDemo ? (
                <Link
                  href="/contact#shop-sign"
                  className="mt-3 inline-flex min-h-11 items-center rounded-sm border border-brand-cream/50 px-3 text-sm font-semibold text-brand-cream hover:border-brand-amber hover:text-brand-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-amber"
                >
                  {lang === "hi" ? "दुकान का बोर्ड देखें" : "See the shop sign"}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </header>
      {page.image ? (
        <figure className="bg-brand-cream px-4 py-8 sm:px-6">
          <Image
            src={page.image.src}
            alt={page.image.alt}
            width={page.image.width}
            height={page.image.height}
            sizes="(max-width: 1024px) 100vw, 960px"
            className="mx-auto h-auto max-h-[70vh] w-auto max-w-full object-contain"
          />
        </figure>
      ) : null}
      {page.showEmi ? <EmiSection /> : null}
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {page.showOffers !== false ? (
          <>
            <OfferBadges lang={lang} />
            {rateMentions < 2 ? (
              <p className={`mt-4 text-lg leading-8 ${lang === "hi" ? "font-hindi" : ""}`}>{categoryOfferLine(lang)}</p>
            ) : null}
          </>
        ) : null}
        {page.enquiryName ? (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={brand.phoneHref}
              className="inline-flex min-h-12 items-center justify-center bg-brand-ink px-5 py-3 text-sm font-bold text-brand-cream"
            >
              {lang === "hi" ? "कॉल करें" : "Call"} {brand.phone}
            </a>
            <a
              href={brand.phone2Href}
              className="inline-flex min-h-12 items-center justify-center border border-brand-ink px-5 py-3 text-sm font-bold"
            >
              {lang === "hi" ? "कॉल करें" : "Call"} {brand.phone2}
            </a>
            <a
              href={whatsappEnquiryHref(brand.phoneRaw, page.enquiryName)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center bg-[#0E6E62] px-5 py-3 text-sm font-bold text-white hover:bg-[#075E54]"
            >
              WhatsApp {brand.phone}
            </a>
            <a
              href={whatsappEnquiryHref(brand.phone2Raw, page.enquiryName)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center border border-[#075E54] px-5 py-3 text-sm font-bold text-[#075E54] hover:bg-[#0E6E62] hover:text-white"
            >
              WhatsApp {brand.phone2}
            </a>
          </div>
        ) : null}
        {page.products && page.products.length > 0 ? (
          <section className="mt-0">
            <h2 className="font-display text-4xl text-brand-ink">
              {lang === "hi" ? "काउंटर पर ये स्पीकर" : "Speakers on the counter"}
            </h2>
            <ul className="mt-6 space-y-6">
              {page.products.map((product) => (
                <li key={product.sku} className="border border-brand-ink/15 bg-white p-5">
                  <h3 className="text-2xl font-semibold">
                    <Link href={product.href} className="text-brand-copper hover:underline">
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-xl font-semibold text-brand-ink">{product.priceLabel}</p>
                  <p className="mt-2 text-lg leading-8 text-brand-soot">{product.description}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {page.sections.map((section) => (
          <section
            key={section.id ?? section.heading}
            id={section.id}
            className={`mt-10 first:mt-0${section.id ? " scroll-mt-24" : ""}`}
          >
            <h2 className="font-display text-4xl text-brand-ink">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-lg leading-8 text-brand-soot">
                {paragraph}
              </p>
            ))}
            {section.items ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-7 text-brand-soot">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.showVisitActions ? (
              <VisitActions
                lang={lang}
                whatsappEnquiry={section.enquiryName ? {
                  href: whatsappEnquiryHref(brand.phoneRaw, section.enquiryName),
                  label: lang === "hi"
                    ? `${section.heading} के लिए WhatsApp करें`
                    : `Ask about ${section.heading.toLowerCase()} on WhatsApp`,
                } : undefined}
              />
            ) : null}
            {section.link ? (
              <Link
                href={section.link.href}
                className="mt-3 inline-flex min-h-11 items-center font-semibold text-brand-copper underline-offset-4 hover:underline"
              >
                {section.link.label}
              </Link>
            ) : null}
          </section>
        ))}
        {page.links && page.links.length > 0 ? (
          <section className="mt-12">
            <h2 className="font-display text-4xl text-brand-ink">
              {lang === "hi" ? "और पन्ने" : "Related pages"}
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-7">
              {page.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-semibold text-brand-copper hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <FaqList
          faqs={faqs}
          extraSchemaFaqs={hinglish}
          heading={lang === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "FAQ"}
          className="mt-12"
        />
        <HinglishFaq faqs={hinglish} />
        <section className="mt-12">
          <h2 className="font-display text-4xl text-brand-ink">{visitHeading}</h2>
          <address className="mt-4 not-italic text-lg leading-8 text-brand-soot">
            {lang === "hi"
              ? "शॉप नंबर 6, आज़ाद मार्केट, घंटा घर, मड़िया पंगरहा, दमोह, मध्य प्रदेश 470661"
              : brand.nap}
            <br />
            {lang === "hi" ? "फ़ोन" : "Phone"}: <a href={brand.phoneHref}>{brand.phone}</a>,{" "}
            <a href={brand.phone2Href}>{brand.phone2}</a>
            {" · "}
            <a href={brand.emailHref}>{brand.email}</a>
            <br />
            {hoursLine}
          </address>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppGroupButton />
            <a
              href={brand.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center border border-brand-ink px-5 py-3 text-sm font-bold"
            >
              {lang === "hi" ? "दुकान का रास्ता देखें" : "Get directions"}
            </a>
            <ReviewButton />
          </div>
          <iframe
            title={
              lang === "hi"
                ? "जुनेजा ट्रेडिंग कारपोरेशन, घंटा घर, आज़ाद मार्केट, दमोह का नक्शा"
                : "Map of Juneja Trading Corporation, Ghanta Ghar, Azad Market, Damoh"
            }
            src={brand.mapsEmbed}
            className="mt-6 h-72 w-full border border-brand-ink/20"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          {page.trademarkNote ? (
            <p className="mt-6 text-sm leading-6 text-brand-soot/80">{page.trademarkNote}</p>
          ) : null}
        </section>
      </div>
    </article>
  );
};

export default LandingPage;
