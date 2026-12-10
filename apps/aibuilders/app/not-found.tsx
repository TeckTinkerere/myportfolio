import { Section } from '@mohdaslam/ui/section'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <Section className="max-w-2xl pt-28">
      <p className="label-mono text-accent">404</p>
      <h1 className="mt-4 font-display text-headline font-semibold text-ink">
        Nothing on this page.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink-muted">
        The link may have a typo in it.
      </p>
      <p className="mt-8">
        <Link href="/" className="text-base text-blue-300 underline-offset-4 hover:underline">
          Back to the start
        </Link>
      </p>
    </Section>
  )
}
