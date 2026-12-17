import { ProductItem, SectionTitle } from "@/components";
import VisitActions from "@/components/VisitActions";
import { searchCatalog } from "@/lib/catalog";
import React from "react";
import { sanitize } from "@/lib/sanitize";
import { brand } from "@/lib/brand";
import { searchLandingPages } from "@/lib/search-landings";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

interface Props {
  searchParams: Promise<{ search?: string | string[] }>;
}

function firstSearchQuery(search: string | string[] | undefined) {
  return (Array.isArray(search) ? search[0] : search)?.trim() ?? "";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { search } = await searchParams;
  const rawQuery = firstSearchQuery(search);
  const query = sanitize(rawQuery);
  const title = query
    ? `Search results for ${query} | Juneja Trading Corporation`
    : "Search the Damoh electronics shop | Juneja Trading Corporation";
  const description = query
    ? `Results for ${query} at ${brand.nap}. Call ${brand.phone} for today's price.`
    : `Search products and repair services at ${brand.nap}.`;
  const path = rawQuery ? `/search?search=${encodeURIComponent(rawQuery)}` : "/search";
  return {
    ...pageMetadata({ title, description, path }),
    robots: { index: false, follow: true },
  };
}

const SearchPage = async ({ searchParams }: Props) => {
  const { search } = await searchParams;
  const query = firstSearchQuery(search);
  const lang = /\p{Script=Devanagari}/u.test(query) ? "hi" : "en";
  const products = searchCatalog(query);
  const pages = searchLandingPages(query, lang);

  return (
    <div>
      <SectionTitle title="Search" path={`${brand.name} | Search`} />
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-8">
        <h2 className="py-8 text-center text-2xl max-sm:text-xl">
          {query ? `Showing results for ${query}` : "Search for products and repair services"}
        </h2>
        {pages.length > 0 && (
          <ul className="mx-auto mb-8 flex max-w-4xl flex-wrap justify-center gap-3">
            {pages.map(({ href, label, lang }) => (
              <li key={href}>
                <Link
                  href={href}
                  lang={lang}
                  className="inline-flex min-h-12 items-center rounded-sm border border-brand-ink px-5 py-3 text-brand-ink underline-offset-4 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        )}
        {products.length > 0 && (
          <div className="grid grid-cols-1 justify-items-center gap-6 pb-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductItem key={product.id} product={product} color="black" />
            ))}
          </div>
        )}
        {products.length === 0 && pages.length === 0 && (
          <div lang={lang} className="pb-12 text-center">
            <h3 className="text-xl">{lang === "hi" ? "कोई नतीजा नहीं मिला" : "No results found"}</h3>
            <p className="mt-2 text-brand-soot">
              {lang === "hi"
                ? "सामान की उपलब्धता या रिपेयर के लिए दुकान से पूछें।"
                : "Ask the shop about product availability or repairs."}
            </p>
            <div className="flex justify-center">
              <VisitActions lang={lang} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
