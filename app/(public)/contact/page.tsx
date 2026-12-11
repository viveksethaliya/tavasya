import type { Metadata } from "next"
import { PageHero } from "@/components/public/page-hero"
import { ContactSection } from "@/components/public/contact-sections"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to Tavasya engineers about your plant. Call +91 75675 85555 or send an enquiry for a quote on grain cleaning and grading machines.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PageHero
        title="Have a question? We’re here to help."
        text="Tell us about your plant and what you process. Our engineers will help you choose the right machine."
        image="/hero-bg.webp"
        alt="Advanced agro-food cleaning and sorting machine facility"
        nextId="contact-details"
      />
      <ContactSection />
    </div>
  )
}
