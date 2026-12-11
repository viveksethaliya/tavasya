import type { Metadata } from "next"

// Note: ISR revalidation writes (e.g., revalidate = 3600) require a configured KV/R2 incrementalCache backend.
// Since we are using the default read-only StaticAssetsIncrementalCache, we set this to false
// to serve the build-time HTML indefinitely via Edge cache interception.
export const revalidate = false;

import { Hero } from "@/components/public/hero"
import { Features } from "@/components/public/features"
import { Excellence } from "@/components/public/excellence"
import { CompanyFeatures } from "@/components/public/company-features"
import { Faq } from "@/components/public/faq"

import { SITE_META_DESCRIPTION } from "@/lib/seo"

export const metadata: Metadata = {
  description: SITE_META_DESCRIPTION,
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <div className="bg-white">
      <Hero />
      <Features />
      <Excellence />
      <CompanyFeatures />
      <Faq />
    </div>
  )
}
