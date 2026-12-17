import { brand } from "@/lib/brand";

const actionClass =
  "inline-flex min-h-12 items-center justify-center rounded-sm border px-5 py-3 text-base font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-amber";

export default function VisitActions({
  lang,
  darkBackground = false,
}: {
  lang: "en" | "hi";
  darkBackground?: boolean;
}) {
  const directionsClass = darkBackground
    ? "border-brand-cream text-brand-cream hover:bg-brand-cream hover:text-brand-ink"
    : "border-brand-ink text-brand-ink hover:bg-brand-ink hover:text-white";

  return (
    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a
        href={brand.phoneHref}
        className={`${actionClass} border-brand-amber bg-brand-amber text-brand-ink hover:border-brand-copper hover:bg-brand-cream`}
      >
        {lang === "hi" ? "कॉल करें" : "Call"} {brand.phone}
      </a>
      <a href={brand.directionsUrl} className={`${actionClass} ${directionsClass}`}>
        {lang === "hi" ? "दुकान का रास्ता देखें" : "Get directions"}
      </a>
    </div>
  );
}
