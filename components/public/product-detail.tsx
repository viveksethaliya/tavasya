'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { RiArrowLeftLine, RiCheckDoubleLine, RiFocus2Line } from '@remixicon/react'
import { MaskReveal, RevealText } from '@/components/motion/reveal-text'
import { buttonVariants } from '@/components/ui/button'
import { HoverArrow } from '@/components/ui/hover-arrow'
import { ProductCard } from '@/components/public/products-sections'
import type { Product } from '@/types/product'

const EASE = [0.22, 1, 0.36, 1] as const

function Rule({ delay = 0 }: { delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className="absolute left-0 top-0 h-px w-full origin-left bg-slate-300"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    />
  )
}

function Group({
  title,
  items,
  Icon,
}: {
  title: string
  items: string[]
  Icon: typeof RiCheckDoubleLine
}) {
  return (
    <div className="mt-10">
      <MaskReveal>
        <h2 className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">{title}</h2>
      </MaskReveal>
      <ul role="list" className="mt-4">
        {items.map((item, i) => (
          <li key={item} className="relative flex gap-x-3 py-3.5">
            <Rule delay={i * 0.06} />
            <Icon className="mt-0.5 h-5 w-5 flex-none text-[#F3BA43]" aria-hidden="true" />
            <MaskReveal delay={0.05 + i * 0.06}>
              <span className="text-base leading-7 text-slate-700">{item}</span>
            </MaskReveal>
          </li>
        ))}
        <li aria-hidden="true" className="relative h-px">
          <Rule delay={items.length * 0.06} />
        </li>
      </ul>
    </div>
  )
}

export function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const notes = product.notes ? Object.entries(product.notes) : []
  return (
    <>
      <section className="bg-white pb-16 pt-8 sm:pb-24 sm:pt-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/products"
            className="mb-8 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-slate-500 transition-colors hover:text-[#324E64] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3BA43]"
          >
            <RiArrowLeftLine className="h-4 w-4" aria-hidden="true" /> Back to Products
          </Link>

          <div className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-2 lg:items-start">
            <motion.div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-slate-200 bg-white lg:sticky lg:top-28"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-center p-10"
                priority
              />
            </motion.div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">Tavasya machine</p>
              <RevealText
                as="h1"
                text={product.name}
                delay={0.1}
                className="mt-3 block text-3xl font-bold leading-tight tracking-tight text-[#324E64] sm:text-5xl"
              />
              <MaskReveal delay={0.3} className="mt-6">
                <p className="text-base leading-8 text-slate-600">{product.longDescription}</p>
              </MaskReveal>

              {product.keyFeatures?.length > 0 && (
                <Group title="Key features" items={product.keyFeatures} Icon={RiCheckDoubleLine} />
              )}
              {product.applications?.length > 0 && (
                <Group title="Applications" items={product.applications} Icon={RiFocus2Line} />
              )}

              {notes.length > 0 && (
                <div className="mt-10">
                  <MaskReveal>
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">Good to know</h2>
                  </MaskReveal>
                  <dl className="mt-4">
                    {notes.map(([key, value], i) => (
                      <div key={key} className="relative grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[11rem_1fr]">
                        <Rule delay={i * 0.06} />
                        <dt className="text-sm font-semibold capitalize text-[#324E64]">{key.replace(/_/g, ' ')}</dt>
                        <dd className="text-base leading-7 text-slate-600">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className={buttonVariants({ variant: 'gold', size: 'lg' })}>
                  Request a Quote <HoverArrow />
                </Link>
                <a href="tel:+917567585555" className={buttonVariants({ variant: 'outline-dark', size: 'lg' })}>
                  Call +91 75675 85555
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-slate-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <MaskReveal>
              <h2 className="text-3xl font-bold tracking-tight text-[#324E64] sm:text-4xl">More machines</h2>
            </MaskReveal>
            <ul role="list" className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <ProductCard key={p.slug} product={p} i={i} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
