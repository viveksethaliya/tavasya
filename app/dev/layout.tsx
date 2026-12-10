import { notFound } from 'next/navigation'

// Component showcase for local development only. Return 404 in production so
// it is never served to (or indexed by) Google.
export default function DevLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === 'production') notFound()
  return children
}
