import { Analytics } from '@vercel/analytics/next'
import { cn } from '@mohdaslam/ui/cn'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'

import { contactHref, siteConfig } from '@/content/site-config'

import './globals.css'

// Inter, the face theaibuilders.dev uses. Mapped to both the sans and the
// display variables so the shared utilities resolve to it.
const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

const NAV = [
  { href: '/#role', label: 'Role' },
  { href: '/#events', label: 'Events' },
  { href: '/#partners', label: 'Partners' },
] as const

const title = `${siteConfig.owner} — ${siteConfig.role}`

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  authors: [{ name: siteConfig.owner, url: siteConfig.portfolioUrl }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    locale: 'en_SG',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-SG" className={cn('dark', inter.variable)}>
      <body className="min-h-dvh bg-black font-sans text-white antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to content
        </a>

        <div className="flex min-h-dvh flex-col">
          <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px]">
            <div className="container flex h-16 items-center justify-between gap-4">
              <Link href="/" className="truncate text-base font-bold tracking-tight text-white">
                Mohamed Aslam <span className="font-medium text-white/50">· AI Builders</span>
              </Link>
              <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="hidden rounded-md px-3 py-1.5 text-sm font-medium text-white/80 transition-colors hover:text-white md:inline-block"
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href={contactHref}
                  className="ml-2 whitespace-nowrap rounded-md bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-white/90"
                >
                  Get in touch
                </a>
              </nav>
            </div>
          </header>

          <main id="main" className="flex-1">
            {children}
          </main>

          <footer className="border-t border-white/10">
            <div className="container flex flex-col gap-4 py-10 text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-white">
                  {siteConfig.owner} — {siteConfig.role}
                </p>
                {/* Personal page in the community's colours — say so plainly. */}
                <p className="mt-1">
                  Personal page, not the official AI Builders site. For events and membership,
                  visit{' '}
                  <a
                    href="https://www.theaibuilders.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-300 underline-offset-4 hover:underline"
                  >
                    theaibuilders.dev
                  </a>
                  .
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href={`mailto:${siteConfig.contact.email}`} className="rounded-full bg-neutral-900 px-4 py-2 text-white transition-colors hover:bg-neutral-800">
                  Email
                </a>
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-neutral-900 px-4 py-2 text-white transition-colors hover:bg-neutral-800"
                >
                  LinkedIn
                </a>
                <a href={siteConfig.portfolioUrl} className="rounded-full bg-neutral-900 px-4 py-2 text-white transition-colors hover:bg-neutral-800">
                  Portfolio
                </a>
              </div>
            </div>
          </footer>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
