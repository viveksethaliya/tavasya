'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { RiFolder3Line } from '@remixicon/react'
import { MaskReveal } from '@/components/motion/reveal-text'
import { HoverArrow } from '@/components/ui/hover-arrow'
import { ProductCard } from '@/components/public/products-sections'
import type { Collection } from '@/data/collections'

const EASE = [0.22, 1, 0.36, 1] as const

function Rule({ delay = 0 }: { delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className="absolute left-0 top-0 h-px w-full origin-left bg-slate-300"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1, ease: EASE, delay }}
    />
  )
}

export function CollectionList({ collections }: { collections: Collection[] }) {
  return (
    <section id="collection-list" className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {collections.length === 0 ? (
          <div className="rounded-[4px] border border-slate-200 bg-slate-50 py-24 text-center">
            <RiFolder3Line className="mx-auto h-12 w-12 text-slate-400" aria-hidden="true" />
            <h2 className="mt-4 text-sm font-semibold text-slate-900">No collections available</h2>
            <p className="mt-2 text-sm text-slate-500">Check back later for curated machine sets.</p>
          </div>
        ) : (
          <ul role="list">
            {collections.map((c, i) => (
              <li key={c.slug} className="group relative">
                <Rule delay={0.05} />
                <Link
                  href={`/collections/${c.slug}`}
                  className="grid grid-cols-1 items-center gap-x-12 gap-y-6 py-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3BA43] lg:grid-cols-[1.1fr_0.9fr]"
                >
                  <div>
                    <MaskReveal delay={0.05}>
                      <p className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">
                        {c.products.length} {c.products.length === 1 ? 'machine' : 'machines'}
                      </p>
                    </MaskReveal>
                    <MaskReveal delay={0.12} className="mt-2">
                      <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#324E64] transition-colors duration-300 group-hover:text-[#F3BA43] sm:text-4xl">
                        {c.name}
                      </h2>
                    </MaskReveal>
                    <MaskReveal delay={0.2} className="mt-4">
                      <p className="max-w-xl text-base leading-7 text-slate-600">{c.description}</p>
                    </MaskReveal>
                    <MaskReveal delay={0.28} className="mt-6">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#324E64] transition-colors duration-300 group-hover:text-[#F3BA43]">
                        Browse collection <HoverArrow />
                      </span>
                    </MaskReveal>
                  </div>
                  <motion.div
                    className="grid grid-cols-3 gap-3"
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.1 + (i % 2) * 0.05 }}
                  >
                    {c.products.slice(0, 3).map((p) => (
                      <div
                        key={p.slug}
                        className="relative aspect-square overflow-hidden rounded-[4px] border border-slate-200 bg-white transition-colors duration-300 group-hover:border-[#F3BA43]"
                      >
                        <Image
                          src={p.image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 160px, 30vw"
                          className="object-contain p-3 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                        />
                      </div>
                    ))}
                  </motion.div>
                </Link>
              </li>
            ))}
            <li aria-hidden="true" className="relative h-px">
              <Rule delay={0.1} />
            </li>
          </ul>
        )}
      </div>
    </section>
  )
}

export function CollectionProducts({ collection, others }: { collection: Collection; others: Collection[] }) {
  return (
    <section id="collection-products" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <MaskReveal>
            <h2 className="text-3xl font-bold tracking-tight text-[#324E64] sm:text-4xl">Machines in this collection</h2>
          </MaskReveal>
          <MaskReveal delay={0.1}>
            <span className="text-sm font-semibold text-slate-500">
              {collection.products.length} {collection.products.length === 1 ? 'item' : 'items'}
            </span>
          </MaskReveal>
        </div>

        {collection.products.length === 0 ? (
          <div className="mt-10 rounded-[4px] border border-slate-200 bg-white py-24 text-center">
            <h3 className="text-sm font-semibold text-slate-900">No products found</h3>
            <p className="mt-2 text-sm text-slate-500">There are no machines currently assigned to this collection.</p>
          </div>
        ) : (
          <ul role="list" className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {collection.products.map((p, i) => (
              <ProductCard key={p.slug} product={p} i={i} />
            ))}
          </ul>
        )}

        {others.length > 0 && (
          <div className="mt-16">
            <MaskReveal>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">Other collections</h3>
            </MaskReveal>
            <ul role="list" className="mt-4 flex flex-wrap gap-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/collections/${o.slug}`}
                    className="group inline-flex items-center gap-2 rounded-[4px] border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#324E64] transition-colors duration-300 hover:border-[#F3BA43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3BA43]"
                  >
                    {o.name} <HoverArrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
