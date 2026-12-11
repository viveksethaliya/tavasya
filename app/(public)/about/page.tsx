import type { Metadata } from "next"
import { PageHero } from "@/components/public/page-hero"
import { SplitFeatures, AboutFinale } from "@/components/public/about-sections"

export const metadata: Metadata = {
  title: "About Us",
  description: "Tavasya Machine Solutions is a Gujarat-based engineering company building advanced cleaning, grading and sorting machines for the agro-food industry.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <div className="bg-white">
      <PageHero
        title="Powering the Next Generation of Agro-Food Cleaning & Grading"
        text="Modern food processors rely on intelligent technology to meet global quality standards and that’s where our machines make the difference. Designed to clean and grade diverse agro-produce including cereals, pulses, oilseeds, spices, and peanuts, Tavasya systems ensure consistent quality output and higher operational efficiency across every batch."
        image="/images/heroes/about-hero.webp"
        alt="Stainless-steel grading machine pouring groundnuts and grain inside a modern processing plant"
        imageClassName="opacity-80"
        nextId="solutions"
      />
      <SplitFeatures />
      <AboutFinale />
    </div>
  )
}
