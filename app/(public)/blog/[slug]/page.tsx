import Image from "next/image"
import { notFound } from "next/navigation"
import { BLOG_POSTS, getBlogBySlug } from "@/data/blog"
import { Metadata } from "next"
import { ArticleBody } from "@/components/marketing/article-body"
import { SeoJsonLd } from "@/components/marketing/seo-json-ld"
import { ArticleFaq } from "@/components/public/article-faq"
import { ArticleHeader, PostCard } from "@/components/public/blog-sections"
import { CustomCta } from "@/components/public/products-sections"
import { SITE_URL, abs, breadcrumbLd, metaDesc } from "@/lib/seo"

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params
  const post = getBlogBySlug(slug)
  if (!post) return { title: 'Blog Not Found' }
  return {
    title: post.seoTitle ?? post.title,
    description: metaDesc(post.excerpt),
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.seoTitle ?? post.title,
      description: metaDesc(post.excerpt),
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: post.imageUrl ? [post.imageUrl] : undefined,
    },
  }
}

export default async function BlogDetailPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const post = getBlogBySlug(slug)
  if (!post) notFound()

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3)
  const words = post.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.round(words / 200))

  return (
    <div className="bg-white">
      <SeoJsonLd
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          image: post.imageUrl ? abs(post.imageUrl) : undefined,
          author: { '@type': 'Organization', name: post.author },
          publisher: { '@id': `${SITE_URL}/#organization` },
          mainEntityOfPage: abs(`/blog/${post.slug}`),
        }}
      />
      <SeoJsonLd
        schema={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      {post.faqs && post.faqs.length > 0 && (
        <SeoJsonLd
          schema={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: post.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }}
        />
      )}
      <ArticleHeader post={post} minutes={minutes} />

      <article className="mx-auto max-w-3xl px-6 pb-16 pt-10 sm:pb-24 sm:pt-14 lg:px-8">
        {post.imageUrl && (
          <figure className="mb-12">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[4px] bg-slate-100">
              <Image src={post.imageUrl} alt={post.title} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" priority />
            </div>
          </figure>
        )}
        <ArticleBody
          html={post.content}
          className="mx-auto max-w-none prose-slate lg:prose-lg prose-headings:tracking-tight prose-headings:text-[#324E64] prose-a:text-[#324E64] prose-a:underline prose-a:decoration-[#F3BA43] prose-a:underline-offset-4 hover:prose-a:text-[#F3BA43] prose-th:text-[#324E64] prose-table:text-base"
        />
      </article>

      {post.faqs && post.faqs.length > 0 && <ArticleFaq faqs={post.faqs} />}

      {related.length > 0 && (
        <section className="bg-slate-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-[#324E64] sm:text-4xl">More articles</h2>
            <ul role="list" className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-3">
              {related.map((rel, i) => (
                <PostCard key={rel.slug} post={rel} i={i} />
              ))}
            </ul>
          </div>
        </section>
      )}
      <CustomCta />
    </div>
  )
}
