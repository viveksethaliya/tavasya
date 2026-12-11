/**
 * Renders article HTML that is authored in this repo (data/blog.ts).
 *
 * Deliberately not sanitised here: the content is trusted, and DOMPurify's jsdom dependency
 * does not run on Cloudflare Workers (it caused a 500 on /blog/[slug]). If blog content ever
 * comes from user input or an external CMS, sanitise it on the server with a Workers-safe
 * sanitiser before it reaches this component.
 */
export function ArticleBody({ html, className = '' }: { html: string; className?: string }) {
  return <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
}
