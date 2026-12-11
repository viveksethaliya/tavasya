import { notFound } from "next/navigation"
import { PRODUCTS, getProductBySlug } from "@/data/products"
import { SeoJsonLd } from "@/components/marketing/seo-json-ld"
import { SITE_URL, abs, breadcrumbLd, metaDesc } from "@/lib/seo"
import { ProductDetail } from "@/components/public/product-detail"
import { CustomCta } from "@/components/public/products-sections"
import { Metadata } from "next"

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

// Very short card blurbs make weak search snippets, so fall back to the start of the long description.
function productMeta(p: { shortDescription: string; longDescription: string }) {
  return p.shortDescription.length >= 110 ? p.shortDescription : p.longDescription
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    }
  }

  return {
    title: product.name,
    description: metaDesc(productMeta(product)),
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, description: metaDesc(productMeta(product)), images: [product.image] },
  }
}

export default async function ProductDetailPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const product = getProductBySlug(slug)

  if (!product) notFound()

  // Next three machines in the catalogue (wraps around), so every page links onward.
  const index = PRODUCTS.findIndex((p) => p.slug === product.slug)
  const related = [1, 2, 3].map((n) => PRODUCTS[(index + n) % PRODUCTS.length])

  return (
    <div className="bg-white">
      <SeoJsonLd
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.shortDescription,
          image: abs(product.image),
          url: abs(`/products/${product.slug}`),
          brand: { '@type': 'Brand', name: 'Tavasya' },
          manufacturer: { '@id': `${SITE_URL}/#organization` },
        }}
      />
      <SeoJsonLd
        schema={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
      <ProductDetail product={product} related={related} />
      <CustomCta />
    </div>
  )
}
