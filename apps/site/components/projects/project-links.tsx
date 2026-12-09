import { ArrowUpRight } from 'lucide-react'

import type { PortfolioProject } from '@/lib/content/schema'
import { cn } from '@/lib/utils'

type Evidence = NonNullable<PortfolioProject['evidence']>[number]

/**
 * The project's own running site and its source, as buttons.
 *
 * Takes evidence already filtered to public links (getPublicEvidence), so a
 * private link can never become a button. The first live-site or demo link
 * is the primary action; the first repository is the secondary one. A
 * project with neither renders nothing.
 */
export function getProjectLinks(evidence: Evidence[]) {
  return {
    live: evidence.find((link) => link.type === 'live-site' || link.type === 'demo'),
    source: evidence.find((link) => link.type === 'repository'),
  }
}

export function ProjectLinks({
  evidence,
  className,
}: {
  evidence: Evidence[]
  className?: string
}) {
  const { live, source } = getProjectLinks(evidence)
  if (!live && !source) return null

  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {live ? (
        <ExternalButton href={live.href} label={live.label} variant="primary">
          {live.type === 'demo' ? 'Try the demo' : 'Visit live site'}
        </ExternalButton>
      ) : null}
      {source ? (
        <ExternalButton
          href={source.href}
          label={source.label}
          variant={live ? 'secondary' : 'primary'}
        >
          View source
        </ExternalButton>
      ) : null}
    </div>
  )
}

function ExternalButton({
  href,
  label,
  variant,
  children,
}: {
  href: string
  label: string
  variant: 'primary' | 'secondary'
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={cn(
        'group inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-sm font-medium transition-colors',
        variant === 'primary'
          ? 'bg-accent text-accent-contrast hover:bg-accent/90'
          : 'border border-border-strong text-ink hover:bg-surface-raised',
      )}
    >
      {children}
      <ArrowUpRight
        aria-hidden
        className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
      <span className="sr-only">: {label} (opens in a new tab)</span>
    </a>
  )
}
