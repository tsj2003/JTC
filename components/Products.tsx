import React from "react";
import Link from "next/link";
import ProductItem from "./ProductItem";
import VisitActions from "./VisitActions";
import { catalogByCategory } from "@/lib/catalog";

const Products = async ({ params }: { params: { slug?: string[] }, searchParams: { [key: string]: string | string[] | undefined } }) => {
  const products = catalogByCategory(params?.slug);

  if (params?.slug?.[0] === "cables" && products.length === 0) {
    return (
      <section className="border border-brand-ink/10 bg-brand-paper p-5 sm:p-6">
        <h2 className="text-xl font-semibold text-brand-ink">Ask about wire and cable stock</h2>
        <p className="mt-2 text-brand-soot">
          Call before you visit to check the brand, wire size and length you need.
        </p>
        <VisitActions lang="en" />
        <div className="mt-3 flex flex-wrap gap-x-5">
          <Link
            href="/electricals-damoh#wires-switches-mcbs"
            className="inline-flex min-h-11 items-center font-semibold text-brand-copper hover:underline"
          >
            Wire and cable buying guide
          </Link>
          <Link
            href="/hi/electricals-damoh#wires-switches-mcbs"
            lang="hi"
            className="inline-flex min-h-11 items-center font-semibold text-brand-copper hover:underline"
          >
            वायर और केबल की जानकारी
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.length > 0 ? (
        products.map((product) => (
          <ProductItem key={product.id} product={product} color="black" />
        ))
      ) : (
        <h3 className="col-span-full py-10 text-center text-xl text-brand-ink">
          No products found for this filter. Call the shop for stock.
        </h3>
      )}
    </div>
  );
};

export default Products;
