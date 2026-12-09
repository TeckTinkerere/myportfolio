import { ArrowUpRight, Mail } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactForm } from '@/components/forms/contact-form'
import { Section } from '@/components/layout/section'
import { siteConfig } from '@/content/site-config'
import { ENQUIRY_TYPES, type EnquiryType } from '@/lib/validation/contact'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${siteConfig.name} about developer tooling, automation, a product, an event, or just to connect.`,
  alternates: { canonical: '/contact' },
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>
}) {
  const { type } = await searchParams
  // Capability pages link here with ?type=…, so the form opens on the right
  // enquiry (PRD FR-06).
  const defaultType: EnquiryType =
    type && type in ENQUIRY_TYPES ? (type as EnquiryType) : 'technical'

  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <h1 className="font-display text-headline font-semibold text-ink">Get in touch</h1>
          <p className="prose-measure mt-4 text-base leading-relaxed text-ink-muted">
            Tell me what you are trying to do. The more concrete, the more useful my reply.
          </p>

          <div className="mt-10">
            {/* Keyed so following a link to another ?type= while on this
                page resets the form to it, rather than keeping the old one. */}
            <ContactForm key={defaultType} defaultType={defaultType} />
          </div>
        </div>

        <aside className="flex flex-col gap-6 lg:pt-20">
          <div className="rounded-sm border border-border bg-surface p-6">
            <h2 className="text-sm font-semibold text-ink">Prefer email or LinkedIn?</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              The form is a convenience, not a requirement. If we just met, LinkedIn is the
              quickest way to stay in touch.
            </p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mt-4 flex items-center gap-2 text-sm text-accent underline-offset-4 hover:underline"
            >
              <Mail aria-hidden className="size-4" />
              {siteConfig.contact.email}
            </a>
            <a
              href={siteConfig.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-2 text-sm text-accent underline-offset-4 hover:underline"
            >
              <ArrowUpRight aria-hidden className="size-4" />
              Connect on LinkedIn
            </a>
          </div>

          <div className="rounded-sm border border-border p-6">
            <h2 className="text-sm font-semibold text-ink">What happens next</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              I read everything and usually reply within a day or two. Website and event enquiries get questions before numbers.
            </p>
          </div>

          <div className="rounded-sm border border-border p-6">
            <h2 className="text-sm font-semibold text-ink">Your information</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Used only so I can reply. No mailing list, no sharing, nothing quoted publicly without asking first.
            </p>
            <Link
              href="/privacy"
              className="mt-3 inline-block text-sm text-accent underline-offset-4 hover:underline"
            >
              Privacy notice
            </Link>
          </div>
        </aside>
      </div>
    </Section>
  )
}
