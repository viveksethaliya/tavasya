import type { Metadata } from "next"

// Placeholder page: kept out of search results until the real policy text is added.
export const metadata: Metadata = {
  title: "Terms and Conditions",
  alternates: { canonical: "/terms-and-conditions" },
  robots: { index: false, follow: true },
}

export default function TermsAndConditionsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-[#324E64]">Terms and Conditions</h1>
      <p className="mt-6 text-slate-600">This page is being prepared. For any questions, please contact us at info@tavasyamachines.com.</p>
    </div>
  )
}
