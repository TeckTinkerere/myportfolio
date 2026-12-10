import { ArrowRight, ClipboardList, Mail, Mic, Users } from 'lucide-react'
import Image from 'next/image'

import { events, workStages } from '@/content/events'
import { contactHref, siteConfig } from '@/content/site-config'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatDate(date: string) {
  const [year, month, day] = date.split('-')
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`
}

const STAGE_ICONS = [ClipboardList, Mic, Users]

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
      {/* Hero: full-bleed photo under a dark scrim, centred headline. */}
      <section className="relative flex min-h-[92dvh] items-center justify-center overflow-hidden bg-black">
        <Image
          src="/images/on-stage.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-40"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />

        <div className="container relative z-10 pb-16 pt-28 text-center">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-gray-300">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {siteConfig.role} · {siteConfig.location}
          </p>
          <h1 className="mx-auto mt-8 max-w-5xl text-5xl font-bold leading-[1.05] tracking-[-0.025em] text-white sm:text-7xl lg:text-8xl">
            I host AI Builders events
            <span className="block text-accent">in Singapore.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-300">
            As a Community Host, I work closely with the founder of AI Builders to plan and run
            its workshops, build nights and hackathons, from the Luma listing to the closing
            announcement.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={contactHref} className="btn-primary">
              <Mail aria-hidden className="size-4" />
              Partner or speak at an event
            </a>
            <a href="#events" className="btn-ghost">
              See the events
              <ArrowRight aria-hidden className="size-4" />
            </a>
          </div>

          <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse bg-black/70 p-5 backdrop-blur">
                <dt className="mt-1 text-sm text-gray-400">{stat.label}</dt>
                <dd className="tnum text-3xl font-bold text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-gray-500">
            Luma check-in counts across AI Builders events since {formatDate(first.date)}.
          </p>
        </div>
      </section>

      {/* The role: a navy band like "Who We Are", three columns with icon bubbles. */}
      <section id="role" aria-labelledby="role-heading" className="scroll-mt-16 bg-gray-900/50 py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="role-heading" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Working with the founder
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-300">
              The founder sets the direction for AI Builders. My part is making each event happen:
              the work before the doors open, the programme on stage, and the help builders need
              in the room.
            </p>
          </div>

          <ol className="mt-16 grid gap-12 md:grid-cols-3">
            {workStages.map((stage, index) => {
              const Icon = STAGE_ICONS[index] ?? Users
              return (
                <li key={stage.stage} className="flex flex-col items-center text-center">
                  <span className="icon-bubble">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-blue-300">
                    {stage.stage}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">{stage.title}</h3>
                  <ul className="mt-4 flex max-w-xs flex-col gap-2 text-sm leading-relaxed text-gray-300">
                    {stage.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* Events: a card grid in the community's card style. */}
      <section id="events" aria-labelledby="events-heading" className="scroll-mt-16 py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="events-heading" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              AI Builders events I have run
            </h2>
            <p className="mt-4 text-base text-gray-300">
              Hackathons, build nights and workshops, newest first, with the role I played and the
              people who checked in.
            </p>
          </div>

          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <li
                key={event.slug}
                className="flex flex-col rounded-lg border border-gray-700 bg-gray-900 p-6 transition-colors hover:border-gray-500"
              >
                <div className="flex items-center justify-between gap-3">
                  <time dateTime={event.date} className="tnum text-sm text-gray-400">
                    {formatDate(event.date)}
                  </time>
                  <span className="tnum rounded-full bg-blue-600/20 px-2.5 py-0.5 text-xs font-semibold text-blue-300">
                    {event.checkedIn} checked in
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug text-white">{event.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-300">{event.summary}</p>
                <p className="mt-5 border-t border-gray-800 pt-4 text-sm">
                  <span className="font-semibold text-white">{event.role}</span>
                  {event.alsoDid ? (
                    <span className="text-gray-400"> · also {event.alsoDid.join(', ').toLowerCase()}</span>
                  ) : null}
                  {event.partner ? (
                    <span className="text-gray-400"> · with {event.partner}</span>
                  ) : null}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="partners" aria-labelledby="partners-heading" className="scroll-mt-16 pb-24">
        <div className="container text-center">
          <h2 id="partners-heading" className="text-3xl font-bold tracking-tight text-white">
            Partners we have built with
          </h2>
          <p className="mt-4 text-base text-gray-300">Co-hosts and sponsors named on the events above.</p>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {partners.map((partner) => (
              <li
                key={partner}
                className="rounded-full border border-gray-700 bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white"
              >
                {partner}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing call, styled like the community's "Join" band. */}
      <section className="bg-gray-900/30 py-24">
        <div className="container text-center">
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Want to run a workshop or hackathon <span className="text-accent">with AI Builders?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-300">
            Partners, speakers and venues: send a note with who you are and what you have in mind,
            and I will take it to the founder.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={contactHref} className="btn-primary">
              <Mail aria-hidden className="size-4" />
              {siteConfig.contact.email}
            </a>
            <a href={siteConfig.emceeUrl} className="btn-ghost">
              My hosting site
              <ArrowRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
