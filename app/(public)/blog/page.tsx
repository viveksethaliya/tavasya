import type { Metadata } from "next"
import { BLOG_POSTS } from "@/data/blog"
import { PageHero } from "@/components/public/page-hero"
import { BlogIndex } from "@/components/public/blog-sections"

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical guides on grain cleaning, grading and sorting machines, from the engineers at Tavasya. Learn how destoners and separators work.",
  alternates: { canonical: "/blog" },
}

export default function BlogPage() {
  return (
    <div className="bg-white">
      <PageHero
        title="Insights & News"
        text="Stay updated with the latest trends in agro-food processing, engineering innovations, and company news."
        image="/images/heroes/blog-hero.webp"
        alt="Harvested groundnuts in a field at sunset with a processing plant in the distance"
        imageClassName="opacity-80"
        nextId="articles"
      />
      <BlogIndex posts={BLOG_POSTS} />
    </div>
  )
}
