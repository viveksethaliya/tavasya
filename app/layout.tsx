import type { Metadata } from 'next'
import { Hanken_Grotesk } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'

const hanken = Hanken_Grotesk({
  variable: '--font-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tavasyamachines.com'),
  title: {
    template: '%s | Tavasya Machines',
    default: 'Tavasya Machines',
  },
  description: 'Premium industrial machinery, precision machining solutions, and automated systems for modern manufacturing.',
  robots: 'index, follow',
  // NOTE: do not set a canonical here. A root-level canonical of '/' is inherited by
  // every page and tells Google that all pages are duplicates of the homepage.
  // Each page sets its own canonical via `alternates`.
}

export const viewport = {
  themeColor: '#324E64',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${hanken.variable} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
