import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Figtree } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'
import { SmoothScroll } from '@/components/smooth-scroll'
import { SeoJsonLd } from '@/components/marketing/seo-json-ld'
import { DEFAULT_OG_IMAGE, SITE_META_DESCRIPTION, SITE_NAME, SITE_URL, organizationLd, websiteLd } from '@/lib/seo'

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
})

const figtree = Figtree({
  variable: '--font-figtree',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | Tavasya Machines',
    default: 'Grain Cleaning & Grading Machines | Tavasya Machines',
  },
  description: SITE_META_DESCRIPTION,
  applicationName: SITE_NAME,
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_IN',
    url: SITE_URL,
    title: 'Grain Cleaning & Grading Machines | Tavasya Machines',
    description: SITE_META_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1672, height: 941, alt: 'Tavasya grain cleaning and grading machine' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grain Cleaning & Grading Machines | Tavasya Machines',
    description: SITE_META_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  // NOTE: do not set a canonical here. A root-level canonical of '/' is inherited by
  // every page and tells Google that all pages are duplicates of the homepage.
  // Each page sets its own canonical via `alternates`.
}

export const viewport = {
  themeColor: '#324E64',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${figtree.variable}`}>
      <body className="antialiased">
        <SeoJsonLd schema={organizationLd} />
        <SeoJsonLd schema={websiteLd} />
        <SmoothScroll>{children}</SmoothScroll>
        <Toaster />
      </body>
    </html>
  )
}
