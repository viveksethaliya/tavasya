'use client'

import Image from 'next/image'
import Link from 'next/link'
import { format } from 'date-fns'
import { motion } from 'motion/react'
import { RiArrowLeftLine, RiArticleLine } from '@remixicon/react'
import { MaskReveal, RevealText, FadeUp } from '@/components/motion/reveal-text'
import { HoverArrow } from '@/components/ui/hover-arrow'
import type { BlogPost } from '@/data/blog'

const EASE = [0.22, 1, 0.36, 1] as const

function PostImage({ post, sizes, priority = false }: { post: BlogPost; sizes: string; priority?: boolean }) {
  return post.imageUrl ? (
    <Image
      src={post.imageUrl}
      alt={post.title}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
    />
  ) : (
    <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
      <RiArticleLine className="h-12 w-12 text-slate-300" aria-hidden="true" />
    </div>
  )
}

export function PostCard({ post, i = 0, featured = false }: { post: BlogPost; i?: number; featured?: boolean }) {
  return (
    <motion.li
      className={`group relative overflow-hidden rounded-[4px] border border-slate-200 bg-white transition-colors duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] hover:border-[#F3BA43] ${
        featured ? 'grid grid-cols-1 lg:col-span-3 lg:grid-cols-2' : 'flex flex-col'
      }`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE, delay: (i % 3) * 0.1 }}
    >
      <div className={`relative w-full overflow-hidden bg-slate-100 ${featured ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]' : 'aspect-[16/10]'}`}>
        <PostImage post={post} sizes={featured ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'} priority={featured} />
      </div>
      <div className={`flex flex-col ${featured ? 'justify-center p-8 lg:p-12' : 'flex-1 p-6'}`}>
        <time dateTime={post.publishedAt} className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">
          {format(new Date(post.publishedAt), 'MMM d, yyyy')}
        </time>
        <MaskReveal delay={0.1} className="mt-3">
          <h2 className={`font-bold leading-snug tracking-tight text-[#324E64] ${featured ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>
            <Link
              href={`/blog/${post.slug}`}
              className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3BA43]"
            >
              <span className="absolute inset-0 z-10" aria-hidden="true" />
              {post.title}
            </Link>
          </h2>
        </MaskReveal>
        <p className={`mt-4 flex-1 leading-7 text-slate-600 ${featured ? 'text-base' : 'line-clamp-3 text-sm leading-6'}`}>
          {post.excerpt}
        </p>
        <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#324E64] transition-colors duration-300 group-hover:text-[#F3BA43]">
          Read article <HoverArrow />
        </span>
      </div>
    </motion.li>
  )
}

export function BlogIndex({ posts }: { posts: BlogPost[] }) {
  return (
    <section id="articles" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {posts.length === 0 ? (
          <div className="rounded-[4px] border border-slate-200 bg-white py-24 text-center">
            <RiArticleLine className="mx-auto h-12 w-12 text-slate-400" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-semibold text-slate-900">No articles published yet</h2>
            <p className="mt-2 text-slate-500">Check back soon for the latest industry insights and company news.</p>
          </div>
        ) : (
          <ul role="list" className="grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-3">
            {posts.map((post, i) => (
              <PostCard key={post.slug} post={post} i={i} featured={i === 0} />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export function ArticleHeader({ post, minutes }: { post: BlogPost; minutes: number }) {
  return (
    <section className="bg-[#1E3448] pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-slate-300 transition-colors hover:text-[#F3BA43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3BA43]"
        >
          <RiArrowLeftLine className="h-4 w-4" aria-hidden="true" /> Back to Blog
        </Link>
        <FadeUp>
          <p className="text-sm font-semibold uppercase tracking-widest text-[#F3BA43]">
            <time dateTime={post.publishedAt}>{format(new Date(post.publishedAt), 'MMMM d, yyyy')}</time>
            <span aria-hidden="true"> · </span>
            {minutes} min read
          </p>
        </FadeUp>
        <RevealText
          as="h1"
          text={post.title}
          delay={0.1}
          className="mt-4 block text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl"
        />
        <FadeUp delay={0.5}>
          <p className="mt-6 text-base text-slate-300">
            By <span className="font-semibold text-white">{post.author}</span>
          </p>
        </FadeUp>
      </div>
    </section>
  )
}
