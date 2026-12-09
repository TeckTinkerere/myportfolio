/**
 * The AI Builders part of the event record.
 *
 * Restated from apps/site/content/data/events (the portfolio's verified
 * record), not invented: every name, date, role and check-in count here
 * matches an entry there whose organiser is AI Builders or an AI Builders
 * co-host. test/events.test.ts fails if the two drift apart.
 *
 * Audience figures are Luma check-in counts.
 */

export type EventRole = 'Host / Emcee' | 'Facilitator / Teaching Assistant'

export type AiBuildersEvent = {
  /** Slug of the matching record in apps/site/content/data/events. */
  slug: string
  name: string
  date: string
  role: EventRole
  /** Other hats worn at the same event, if any. */
  alsoDid?: string[]
  checkedIn: number
  /** Co-host or sponsor named in the record, when there was one. */
  partner?: string
  summary: string
}

export const events: AiBuildersEvent[] = [
  {
    slug: 'daytona-hacksprint-singapore-switch',
    name: 'Daytona HackSprint Singapore: SWITCH Edition',
    date: '2026-10-31',
    role: 'Host / Emcee',
    checkedIn: 77,
    partner: 'Daytona',
    summary: 'Hosted a production-AI hackathon at SMU with Daytona, Neo4j and Nosana.',
  },
  {
    slug: 'vibe-coders-jam-base44-oct',
    name: 'Vibe Coders Jam Session feat. Base44',
    date: '2026-10-01',
    role: 'Host / Emcee',
    checkedIn: 43,
    partner: 'Base44',
    summary: 'Ran a hands-on build night that filled to capacity, with a waitlist of 52.',
  },
  {
    slug: 'daytona-hacksprint-singapore-august',
    name: 'Daytona HackSprint Singapore: August',
    date: '2026-08-29',
    role: 'Host / Emcee',
    checkedIn: 86,
    partner: 'Daytona',
    summary: 'Hosted the August edition at SGInnovate, filled to venue capacity.',
  },
  {
    slug: 'vibe-coders-jam-base44-aug',
    name: 'Vibe Coders Jam Session feat. Base44',
    date: '2026-08-11',
    role: 'Host / Emcee',
    checkedIn: 41,
    partner: 'Base44',
    summary: 'Hosted the first Base44 build night, pairing people up to ship apps in an evening.',
  },
  {
    slug: 'ai-for-everyday-work',
    name: 'AI For Everyday Work',
    date: '2026-07-21',
    role: 'Host / Emcee',
    checkedIn: 57,
    summary: 'Owned registration and floor support for a public AI-in-the-workplace session.',
  },
  {
    slug: 'agent-forge-production-ai-systems',
    name: 'Agent Forge: Build Production AI Systems',
    date: '2026-06-13',
    role: 'Host / Emcee',
    checkedIn: 159,
    summary: 'Hosted the programme for 159 checked-in attendees at venue capacity, my largest room to date.',
  },
  {
    slug: 'agent-forge-openclaw-ai-assistant',
    name: 'Agent Forge: Build OpenClaw AI Assistant',
    date: '2026-03-28',
    role: 'Host / Emcee',
    alsoDid: ['Co-organiser', 'Technical support', 'Event operations'],
    checkedIn: 88,
    summary:
      'Emceed and co-organised the session — from venue setup and materials through to hosting and technical support on the day.',
  },
  {
    slug: 'agentfield-day-autonomous-backend-hackathon',
    name: 'agentfield Day: Autonomous Backend AI Hackathon',
    date: '2026-02-07',
    role: 'Facilitator / Teaching Assistant',
    checkedIn: 34,
    partner: 'agentfield',
    summary: 'Supported participants through a backend-focused autonomous-agent hackathon.',
  },
  {
    slug: 'deep-research-ai-agent-workshop',
    name: 'Build and Deploy a Deep Research AI Agent',
    date: '2026-01-15',
    role: 'Facilitator / Teaching Assistant',
    alsoDid: ['Event operations'],
    checkedIn: 5,
    summary:
      'Coordinated participant logistics end to end and supported the technical instructor on the day.',
  },
  {
    slug: 'agent-forge-agentic-ai-apps-with-momen',
    name: 'Agent Forge: Build Agentic AI Apps with Momen',
    date: '2026-01-11',
    role: 'Facilitator / Teaching Assistant',
    checkedIn: 37,
    partner: 'Momen',
    summary: 'Supported participants during a hands-on agentic AI build session.',
  },
]

/**
 * What hosting with the founder actually involves, grouped by when it
 * happens. Each line is a responsibility written down in at least one of
 * the records above — nothing here is a general claim about community work.
 */
export const workStages = [
  {
    stage: 'Before',
    title: 'Getting the room ready',
    items: [
      'Writing the Luma listing and setting up the participant WhatsApp group',
      'Preparing technical setup material for build sessions',
      'Buying and transporting banners, and setting up the venue',
      'Arranging food for attendees',
    ],
  },
  {
    stage: 'On the night',
    title: 'Running it',
    items: [
      'Hosting the programme from the stage, up to 159 checked-in attendees',
      'Handling registration and access checks at the door',
      'Managing participant communications and the event chat',
      'Pairing participants up at build nights to ship apps in an evening',
    ],
  },
  {
    stage: 'In the room',
    title: 'Keeping builders unblocked',
    items: [
      'Helping participants who fall behind the instructor',
      'Giving technical assistance during hackathons',
      'Supporting panel setup and audience questions',
      'Closing the venue at the end of the night',
    ],
  },
] as const
