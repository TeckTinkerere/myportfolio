import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@mohdaslam/ui/theme-provider'
import { ThemeToggle } from '@mohdaslam/ui/theme-toggle'
import { cn } from '@mohdaslam/ui/cn'
import type { Metadata, Viewport } from 'next'
import { Archivo, Geist, IBM_Plex_Mono } from 'next/font/google'
import Link from 'next/link'

import { contactHref, siteConfig } from '@/content/site-config'

import './globals.css'

// Same three faces as the portfolio and the emcee site. next/font must be
// called from the app itself for the files to be self-hosted.
const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const display = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display',
  display: 'swap',
})
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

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
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f3ec' },
    { media: '(prefers-color-scheme: dark)', color: '#06070a' },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-SG"
      suppressHydrationWarning
      className={cn(sans.variable, mono.variable, display.variable)}
    >
      <body className="min-h-dvh">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-contrast"
          >
            Skip to content
          </a>

          <div className="flex min-h-dvh flex-col">
            <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
              <div className="container flex h-16 items-center justify-between gap-4">
                <Link href="/" className="label-mono truncate text-ink transition-colors hover:text-accent">
                  {siteConfig.name}
                </Link>
                <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
                  {NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="hidden rounded-sm px-2.5 py-1.5 text-sm text-ink-muted transition-colors hover:text-ink md:inline-block"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <a
                    href={contactHref}
                    className="ml-1 whitespace-nowrap rounded-sm bg-accent px-3.5 py-1.5 text-sm font-medium text-accent-contrast transition-opacity hover:opacity-90"
                  >
                    <span className="sm:hidden">Contact</span>
                    <span className="hidden sm:inline">Get in touch</span>
                  </a>
                  <ThemeToggle />
                </nav>
              </div>
            </header>

            <main id="main" className="flex-1">
              {children}
            </main>

            <footer className="border-t border-border">
              <div className="container flex flex-wrap items-center justify-between gap-4 py-8 text-xs text-ink-muted">
                <p>
                  {siteConfig.owner} — {siteConfig.role} · {siteConfig.location}
                </p>
                <div className="flex flex-wrap gap-5">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-accent underline-offset-4 hover:underline"
                  >
                    Email
                  </a>
                  <a
                    href={siteConfig.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline-offset-4 hover:underline"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={siteConfig.portfolioUrl}
                    className="text-accent underline-offset-4 hover:underline"
                  >
                    Portfolio
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
