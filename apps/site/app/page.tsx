import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { PersonSchema } from '@/components/seo/person-schema'
import { experience } from '@/content/profile'
import { siteConfig } from '@/content/site-config'
import { getFeaturedProjects, getPublicEvidence } from '@/lib/content/queries'
import { STATUS_LABELS } from '@/lib/content/public-view'
import type { PortfolioProject } from '@/lib/content/schema'

/**
 * The homepage is deliberately short and plain: who I am, what I do at work,
 * three things I built, how to reach me. Everything else (awards, capability
 * lenses, events, principles) lives on its own page, one click away.
 */
export default function HomePage() {
  const projects = getFeaturedProjects('general', 3)

  return (
    <>
      <PersonSchema />
      <Intro />
      <CurrentRole />
      <Projects projects={projects} />
      <Contact />
    </>
  )
}

function Intro() {
  return (
    <section className="container pb-16 pt-12 sm:pb-24 sm:pt-20">
      <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <h1 className="max-w-3xl font-display text-display font-semibold text-ink">
            I’m Mohamed Aslam. I make automation that tells you when it breaks.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl">
            I’m an IT student at Singapore Polytechnic, interning at OCBC. Outside work I
            build developer tools and small web products, and I help run AI build
            workshops and hackathons in Singapore.
          </p>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-base">
            <TextLink href="/work">See my work</TextLink>
            <TextLink href="/events">Events I’ve hosted</TextLink>
            <TextLink href={`mailto:${siteConfig.contact.email}`}>Email me</TextLink>
          </p>
        </div>

        <figure className="w-full max-w-sm lg:justify-self-end">
          <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-surface-raised">
            <Image
              src="/images/events/facilitating.jpg"
              alt={`${siteConfig.name} speaking at an AI build workshop`}
              fill
              priority
              sizes="(max-width: 1024px) 24rem, 24rem"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 text-sm text-ink-muted">
            Facilitating at an AI build workshop.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function CurrentRole() {
  const current = experience[0]
  if (!current) return null

  return (
    <section aria-labelledby="role-heading" className="border-t border-border">
      <div className="container grid gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 id="role-heading" className="font-display text-title font-semibold text-ink">
            Right now
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            {current.role}, {current.organisation}
            <br />
            {current.timeframe}
          </p>
        </div>

        <div className="max-w-2xl">
          <p className="text-lg leading-relaxed text-ink">{current.summary}</p>
          {current.highlights.length > 0 ? (
            <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed text-ink-muted marker:text-accent">
              {current.highlights.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          <p className="mt-8">
            <TextLink href="/resume">Full résumé</TextLink>
          </p>
        </div>
      </div>
    </section>
  )
}

function Projects({ projects }: { projects: PortfolioProject[] }) {
  return (
    <section aria-labelledby="projects-heading" className="border-t border-border">
      <div className="container py-16 sm:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="projects-heading" className="font-display text-title font-semibold text-ink">
            Things I’ve built
          </h2>
          <TextLink href="/work">All work</TextLink>
        </div>

        <ul className="mt-8 divide-y divide-border border-y border-border">
          {projects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProjectRow({ project }: { project: PortfolioProject }) {
  // The first public link that is not the case study itself: source or live site.
  const external = getPublicEvidence(project).find((link) => /^https?:\/\//.test(link.href))

  return (
    <li className="grid gap-3 py-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <div>
        <h3 className="font-display text-2xl font-semibold text-ink">
          <Link
            href={`/work/${project.slug}`}
            className="underline-offset-4 hover:text-accent hover:underline"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-ink-muted">
          {STATUS_LABELS[project.status]} · {project.timeframeLabel}
        </p>
      </div>

      <div className="max-w-2xl">
        <p className="text-lg leading-relaxed text-ink">{project.oneLiner}</p>
        <p className="mt-2 text-sm text-ink-muted">{project.role}</p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <TextLink href={`/work/${project.slug}`}>How I built it</TextLink>
          {external ? (
            <TextLink href={external.href}>
              {external.type === 'repository' ? 'Source' : 'Live site'}
            </TextLink>
          ) : null}
        </p>
      </div>
    </li>
  )
}

function Contact() {
  return (
    <section aria-labelledby="contact-heading" className="border-t border-border">
      <div className="container py-20 sm:py-28">
        <h2 id="contact-heading" className="max-w-2xl font-display text-headline font-semibold text-ink">
          Working on tooling, automation or AI systems? I’d like to hear about it.
        </h2>
        <p className="mt-8">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="break-all font-display text-xl text-accent underline decoration-accent/40 underline-offset-8 hover:decoration-accent sm:text-3xl"
          >
            {siteConfig.contact.email}
          </a>
        </p>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-base">
          <TextLink href={siteConfig.contact.linkedin}>LinkedIn</TextLink>
          <TextLink href={siteConfig.contact.github}>GitHub</TextLink>
          <TextLink href="/contact">Contact form</TextLink>
        </p>
      </div>
    </section>
  )
}

/** Plain underlined link. External targets open in a new tab and say so. */
function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className =
    'inline-flex items-center gap-1 font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent'

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        <ArrowUpRight aria-hidden className="size-3.5" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    )
  }

  if (href.startsWith('mailto:')) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={className}>
      {children}
      <ArrowRight aria-hidden className="size-3.5" />
    </Link>
  )
}
