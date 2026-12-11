import type { Metadata } from "next"

// Note: ISR revalidation writes (e.g., revalidate = 3600) require a configured KV/R2 incrementalCache backend.
// Since we are using the default read-only StaticAssetsIncrementalCache, we set this to false
// to serve the build-time HTML indefinitely via Edge cache interception.
export const revalidate = false;

import { PRODUCTS } from "@/data/products"
import { PageHero } from "@/components/public/page-hero"
import { ProductGrid, CustomCta } from "@/components/public/products-sections"

export const metadata: Metadata = {
  title: "Products",
  description: "Vibro destoners, pre-cleaners, specific gravity separators, graders, sorters and elevators for groundnuts, grains, pulses, oilseeds and spices.",
  alternates: { canonical: "/products" },
}

export default function ProductsPage() {
  return (
    <div className="bg-white">
      <PageHero
        title="Our Products"
        text="Discover our high-performance agro-food cleaning and sorting machines, engineered for precision and reliability."
        image="/images/heroes/products-hero.webp"
        alt="Row of stainless-steel agro-processing machines and elevators inside a dark processing plant"
        imageClassName="opacity-80"
        nextId="product-list"
      />
      <ProductGrid products={PRODUCTS} />
      <CustomCta />
    </div>
  )
}
