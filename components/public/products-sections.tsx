'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { RiDatabase2Line } from '@remixicon/react'
import { MaskReveal } from '@/components/motion/reveal-text'
import { buttonVariants } from '@/components/ui/button'
import { HoverArrow } from '@/components/ui/hover-arrow'
import type { Product } from '@/types/product'

const EASE = [0.22, 1, 0.36, 1] as const

export function ProductCard({ product, i }: { product: Product; i: number }) {
  return (
      <motion.li
                className="group relative flex flex-col overflow-hidden rounded-[4px] border border-slate-200 bg-white transition-colors duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] hover:border-[#F3BA43]"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: EASE, delay: (i % 3) * 0.1 }}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-white">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain object-center p-8 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <MaskReveal delay={0.1 + (i % 3) * 0.1}>
            <h3 className="text-xl font-bold leading-snug tracking-tight text-[#324E64]">
              <Link
                href={`/products/${product.slug}`}
                className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3BA43]"
              >
                <span className="absolute inset-0 z-10" aria-hidden="true" />
                {product.name}
              </Link>
            </h3>
          </MaskReveal>
          <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">{product.shortDescription}</p>
          <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#324E64] transition-colors duration-300 group-hover:text-[#F3BA43]">
            View Details <HoverArrow />
          </span>
        </div>
      </motion.li>
  )
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <section id="product-list" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {products.length === 0 ? (
          <div className="rounded-[4px] border border-slate-200 bg-white py-24 text-center">
            <RiDatabase2Line className="mx-auto h-12 w-12 text-slate-400" aria-hidden="true" />
            <h2 className="mt-4 text-sm font-semibold text-slate-900">No products available</h2>
            <p className="mt-2 text-sm text-slate-500">Check back later for new machine releases.</p>
          </div>
        ) : (
          <ul role="list" className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <ProductCard key={product.slug} product={product} i={i} />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export function CustomCta() {
  return (
    <section className="bg-[#1E3448] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-x-16 gap-y-8 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div>
          <MaskReveal>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Need a custom solution?
            </h2>
          </MaskReveal>
          <MaskReveal delay={0.1} className="mt-4">
            <p className="max-w-xl text-base leading-7 text-slate-300">
              Our engineering team can design machines tailored to your specific processing line.
            </p>
          </MaskReveal>
        </div>
        <MaskReveal delay={0.2} className="lg:justify-self-end">
          <Link href="/contact" className={buttonVariants({ variant: 'gold', size: 'lg' })}>
            Contact Engineering <HoverArrow />
          </Link>
        </MaskReveal>
      </div>
    </section>
  )
}
