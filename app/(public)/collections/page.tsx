import type { Metadata } from "next"
import { COLLECTIONS } from "@/data/collections"
import { PageHero } from "@/components/public/page-hero"
import { CollectionList } from "@/components/public/collections-sections"
import { CustomCta } from "@/components/public/products-sections"

export const metadata: Metadata = {
  title: "Machine Collections",
  description: "Browse Tavasya machines by application: cereal and grain cleaning, grading and sorting, elevators and conveyors, and groundnut processing.",
  alternates: { canonical: "/collections" },
}

export default function CollectionsPage() {
  return (
    <div className="bg-white">
      <PageHero
        title="Machine Collections"
        text="Browse our processing solutions categorized by application and industry needs."
        image="/hero-bg.webp"
        alt="Advanced agro-food cleaning and sorting machine facility"
        nextId="collection-list"
      />
      <CollectionList collections={COLLECTIONS} />
      <CustomCta />
    </div>
  )
}
