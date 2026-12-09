import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { LENS_ART } from '@/components/illustrations/art'
import { getProjectLinks } from '@/components/projects/project-links'
import { StatusBadge } from '@/components/projects/status-badge'
import type { PortfolioProject } from '@/lib/content/schema'
import { cn } from '@/lib/utils'

/**
 * Everything essential is visible without hovering: proof verb, title,
 * one-line result, role and status. Hover only lifts the frame and reveals
 * the affordance — it never carries information that exists nowhere else.
 */
export function ProjectCard({
  project,
  featured = false,
  action,
}: {
  project: PortfolioProject
  featured?: boolean
  /**
   * A control for the footer rail — today, /work's share button.
   *
   * Passed in rather than imported, and the distinction is not stylistic. A
   * server component that imports a client component opens a client boundary
   * on every route that renders it, whether or not the thing is displayed:
   * importing ShareLauncher here and hiding it behind a boolean still put
   * ~9 kB of first load on the homepage and all four capability routes. As a
   * slot, the cost follows the caller that actually wants it.
   */
  action?: React.ReactNode
}) {
  // No screenshot (a pilot, a community initiative) still gets a picture:
  // the illustration for the first lens that has one ('general' has none).
  const fallbackLens = project.lenses.find((lens) => LENS_ART[lens])
  const FallbackArt =
    project.coverImage || !fallbackLens ? undefined : LENS_ART[fallbackLens]

  // The card itself links to the case study; the running site gets its own
  // control so nobody has to open the case study just to find it.
  const { live: liveSite } = getProjectLinks(
    (project.evidence ?? []).filter((link) => link.public),
  )

  return (
    <article
      className={cn(
        'panel group relative flex h-full flex-col rounded-sm transition-colors hover:border-border-strong',
        featured && 'sm:flex-row',
      )}
    >
      {project.coverImage ? (
        <div
          className={cn(
            'relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-border bg-surface-raised',
            featured && 'sm:aspect-[4/3] sm:w-2/5 sm:border-b-0 sm:border-r',
          )}
        >
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            fill
            sizes={featured ? '(max-width: 640px) 100vw, 40vw' : '(max-width: 768px) 100vw, 33vw'}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : FallbackArt ? (
        <div
          className={cn(
            'flex aspect-[16/9] w-full shrink-0 items-center justify-center overflow-hidden border-b border-border bg-surface-raised px-12 py-4',
            featured && 'sm:aspect-[4/3] sm:w-2/5 sm:border-b-0 sm:border-r',
          )}
        >
          <FallbackArt className="max-h-full transition-transform duration-500 group-hover:scale-[1.04]" />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="label-mono text-accent">{project.proofVerb}</span>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold text-ink">
          {/* Stretched link keeps the whole card clickable without nesting
              interactive elements inside one another. */}
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.oneLiner}</p>

        <div className="mt-auto flex items-end gap-3 border-t border-border pt-3">
          <dl className="flex flex-1 flex-wrap gap-x-5 gap-y-1 text-xs text-ink-muted">
            <div className="flex gap-1.5">
              <dt className="sr-only">Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="sr-only">Timeframe</dt>
              <dd className="tnum">{project.timeframeLabel}</dd>
            </div>
          </dl>

          {/*
            Sits above the stretched link rather than inside it — the card is
            one big link to the case study, so a second control has to be
            lifted out of that overlay to stay clickable. That is the only
            reason this row has a z-index.
          */}
          {liveSite || action ? (
            <div className="relative z-10 -mb-1 -mr-1 flex shrink-0 items-center gap-1">
              {liveSite ? (
                <a
                  href={liveSite.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 rounded-sm px-2 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-surface-raised"
                >
                  {liveSite.type === 'demo' ? 'Demo' : 'Live site'}
                  <ArrowUpRight aria-hidden className="size-3.5" />
                  <span className="sr-only">
                    : {liveSite.label} (opens in a new tab)
                  </span>
                </a>
              ) : null}
              {action}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  )
}
