import fs from 'node:fs'
import path from 'node:path'

import { events } from '@/content/events'

/**
 * Every event on this site must match the portfolio's verified record, so the
 * two sites can never disagree about a date, a role or a check-in count.
 */
const recordDir = path.join(__dirname, '../../site/content/data/events')

type SourceEvent = {
  name: string
  date: string
  organiser: string
  role: string
  verifiedAudienceSize?: string
  visibility: string
  permissionStatus: string
}

const read = (slug: string): SourceEvent =>
  JSON.parse(fs.readFileSync(path.join(recordDir, `${slug}.json`), 'utf8'))

const ROLE_LABELS: Record<string, string> = {
  'host-emcee': 'Host / Emcee',
  'facilitator-teaching-assistant': 'Facilitator / Teaching Assistant',
}

describe('AI Builders event list', () => {
  it.each(events.map((event) => [event.slug, event]))('%s matches the record', (slug, event) => {
    const source = read(slug)
    expect(source.organiser).toMatch(/AI Builders/)
    expect(source.visibility).toBe('public')
    expect(source.permissionStatus).toBe('not-required')
    expect(event.name).toBe(source.name)
    expect(event.date).toBe(source.date)
    expect(event.role).toBe(ROLE_LABELS[source.role])
    expect(String(event.checkedIn)).toBe(source.verifiedAudienceSize)
  })

  it('includes every published AI Builders event in the record', () => {
    const published = fs
      .readdirSync(recordDir)
      .filter((file) => file.endsWith('.json'))
      .map((file) => ({ slug: file.replace(/\.json$/, ''), ...read(file.replace(/\.json$/, '')) }))
      .filter(
        (event) =>
          /AI Builders/.test(event.organiser) &&
          event.visibility === 'public' &&
          event.permissionStatus === 'not-required',
      )
      .map((event) => event.slug)
      .sort()
    expect(events.map((event) => event.slug).sort()).toEqual(published)
  })

  it('is newest first', () => {
    const dates = events.map((event) => event.date)
    expect(dates).toEqual([...dates].sort().reverse())
  })
})
