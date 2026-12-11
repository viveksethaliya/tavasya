import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { RiArrowLeftLine } from "@remixicon/react"
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections"
import { SeoJsonLd } from "@/components/marketing/seo-json-ld"
import { breadcrumbLd } from "@/lib/seo"
import { PageHero } from "@/components/public/page-hero"
import { CollectionProducts } from "@/components/public/collections-sections"
import { CustomCta } from "@/components/public/products-sections"

export async function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params
  const collection = getCollectionBySlug(slug)
  if (!collection) return { title: "Collection Not Found" }
  return {
    title: collection.name,
    description: collection.description,
    alternates: { canonical: `/collections/${collection.slug}` },
  }
}

export default async function CollectionDetailPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const collection = getCollectionBySlug(slug)
  if (!collection) notFound()

  return (
    <div className="bg-white">
      <SeoJsonLd
        schema={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Collections', path: '/collections' },
          { name: collection.name, path: `/collections/${collection.slug}` },
        ])}
      />
      <PageHero
        title={collection.name}
        text={collection.description}
        image="/hero-bg.webp"
        alt="Advanced agro-food cleaning and sorting machine facility"
        nextId="collection-products"
        eyebrow={
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-slate-300 transition-colors hover:text-[#F3BA43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3BA43]"
          >
            <RiArrowLeftLine className="h-4 w-4" aria-hidden="true" /> Back to Collections
          </Link>
        }
      />
      <CollectionProducts collection={collection} others={COLLECTIONS.filter((c) => c.slug !== collection.slug)} />
      <CustomCta />
    </div>
  )
}
