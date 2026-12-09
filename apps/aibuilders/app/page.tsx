import { ArrowUpRight, Mail } from 'lucide-react'
import {
  ChecklistIllustration,
  CommunityIllustration,
  MicIllustration,
} from '@mohdaslam/ui/illustrations'
import { Section, SectionHeader } from '@mohdaslam/ui/section'
import Image from 'next/image'

import { events, workStages } from '@/content/events'
import { contactHref, siteConfig } from '@/content/site-config'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatDate(date: string) {
  const [year, month, day] = date.split('-')
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`
}

const STAGE_ART = [ChecklistIllustration, MicIllustration, CommunityIllustration]

export default function HomePage() {
  // Every figure is counted from the record, never typed in.
  const checkedIn = events.reduce((sum, event) => sum + event.checkedIn, 0)
  const largest = Math.max(...events.map((event) => event.checkedIn))
  const hosted = events.filter((event) => event.role === 'Host / Emcee').length
  const partners = [...new Set(events.flatMap((event) => (event.partner ? [event.partner] : [])))]
  const first = [...events].sort((a, b) => a.date.localeCompare(b.date))[0]

  const stats = [
    { value: String(events.length), label: 'Events' },
    { value: String(hosted), label: 'Hosted on stage' },
    { value: String(largest), label: 'Largest room' },
    { value: `${checkedIn}+`, label: 'Checked in' },
  ]

  return (
    <>
      <div className="relative overflow-hidden">
        <div aria-hidden className="grid-backdrop pointer-events-none absolute inset-0 opacity-60" />
        <Section className="relative pt-10 sm:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="hero-seq">
              <p className="label-mono text-accent">
                {siteConfig.role} · {siteConfig.location}
              </p>
              <h1 className="mt-5 font-display text-display font-semibold text-ink">
                {siteConfig.headline}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
                As a Community Host, I work closely with the founder of AI Builders to plan and
                run its workshops, build nights and hackathons, from the Luma listing to the
                closing announcement.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={contactHref}
                  className="inline-flex items-center gap-2.5 rounded-sm bg-accent px-5 py-3 text-sm font-medium text-accent-contrast transition-opacity hover:opacity-90"
                >
                  <Mail aria-hidden className="size-4" />
                  Partner or speak at an event
                </a>
                <a
                  href="#events"
                  className="inline-flex items-center gap-2.5 rounded-sm border border-border-strong px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-raised"
                >
                  See the events
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse bg-surface p-4">
                    <dt className="label-mono mt-1 text-ink-muted">{stat.label}</dt>
                    <dd className="tnum font-display text-3xl font-semibold text-accent">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-ink-muted">
                Luma check-in counts across AI Builders events since {formatDate(first.date)}.
              </p>
            </div>

            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-sm border border-border bg-surface-raised">
              <Image
                src="/images/on-stage.jpg"
                alt={`${siteConfig.owner} speaking at a technology workshop`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 24rem"
                className="object-cover object-top"
              />
            </div>
          </div>
        </Section>
      </div>

      <Section id="role" aria-labelledby="role-heading" className="scroll-mt-16">
        <SectionHeader
          eyebrow="The role"
          title="Working with the founder, event by event"
          description="The founder sets the direction for AI Builders. My part is making each event happen: the work before the doors open, the programme on stage, and the help builders need in the room."
        />
        <ol className="grid gap-4 md:grid-cols-3">
          {workStages.map((stage, index) => {
            const Art = STAGE_ART[index]
            return (
              <li key={stage.stage} className="panel flex flex-col rounded-sm">
                <div className="flex aspect-[16/9] items-center justify-center border-b border-border bg-surface-raised px-12 py-4">
                  {Art ? <Art className="max-h-full" /> : null}
                </div>
                <div className="p-5">
                  <p className="label-mono text-accent">{stage.stage}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink">{stage.title}</h3>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {stage.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                        <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>
      </Section>

      <Section id="events" aria-labelledby="events-heading" className="scroll-mt-16 pt-0">
        <SectionHeader
          eyebrow="Event record"
          title="AI Builders events I have run"
          description="Newest first, with the role I played and the number of people who checked in."
        />
        <ol className="flex flex-col divide-y divide-border rounded-sm border border-border">
          {events.map((event) => (
            <li
              key={event.slug}
              className="grid gap-3 bg-surface p-5 sm:grid-cols-[8rem_1fr_auto] sm:items-start sm:gap-6"
            >
              <time dateTime={event.date} className="label-mono tnum text-ink-muted">
                {formatDate(event.date)}
              </time>
              <div>
                <h3 className="font-display text-base font-semibold leading-snug text-ink">
                  {event.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{event.summary}</p>
                <p className="label-mono mt-3 text-accent">
                  {event.role}
                  {event.alsoDid ? (
                    <span className="text-ink-muted"> · also {event.alsoDid.join(', ').toLowerCase()}</span>
                  ) : null}
                  {event.partner ? (
                    <span className="text-ink-muted"> · with {event.partner}</span>
                  ) : null}
                </p>
              </div>
              <p className="label-mono tnum w-fit shrink-0 rounded-sm bg-accent px-2 py-1 text-accent-contrast sm:justify-self-end">
                {event.checkedIn} checked in
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="partners" aria-labelledby="partners-heading" className="scroll-mt-16 pt-0">
        <SectionHeader
          eyebrow="Partners"
          title="Companies we have built with"
          description="Co-hosts and sponsors named on the events above."
        />
        <ul className="flex flex-wrap gap-2">
          {partners.map((partner) => (
            <li
              key={partner}
              className="rounded-full border border-border-strong px-4 py-2 text-sm text-ink"
            >
              {partner}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pt-0">
        <div className="panel grid gap-8 rounded-sm p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="max-w-2xl font-display text-headline font-semibold text-ink">
              Want to run a workshop or hackathon with AI Builders?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
              Partners, speakers and venues: send a note with who you are and what you have in
              mind, and I will take it to the founder.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={contactHref}
              className="inline-flex items-center gap-2.5 rounded-sm bg-accent px-5 py-3 text-sm font-medium text-accent-contrast transition-opacity hover:opacity-90"
            >
              <Mail aria-hidden className="size-4" />
              {siteConfig.contact.email}
            </a>
            <a
              href={siteConfig.emceeUrl}
              className="inline-flex items-center gap-2 rounded-sm border border-border-strong px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-raised"
            >
              My hosting site
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </Section>
    </>
  )
}
