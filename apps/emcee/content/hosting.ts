/**
 * The hosting record, as this site tells it.
 *
 * A subset of Mohamed's own event log — only the events where he was at the
 * front of the room (hosting, emceeing, instructing, facilitating). Pure
 * operations support is left out: it is real work, but it is not what
 * someone booking a host is asking about.
 *
 * Kept as its own copy rather than imported from the portfolio. The two
 * sites deploy separately, and each fact here was taken from the same log,
 * so nothing is stated that the log does not support.
 */

export type ArtKey = 'mic' | 'hackathon' | 'network' | 'workshop' | 'community'

export type HostedRoom = {
  name: string
  organiser: string
  date: string
  role: string
  line: string
  audience?: string
  art: ArtKey
}

// audience = people checked in on the day (Luma check-in count), never sign-ups.
export const hostedRooms: HostedRoom[] = [
  { name: 'Agent Forge: Build Production AI Systems', organiser: 'AI Builders', date: '2026-06-13', role: 'Host / Emcee', line: 'Hosted the whole programme. My largest room so far, at venue capacity.', audience: '159', art: 'mic' },
  { name: 'Daytona HackSprint Singapore: SWITCH Edition', organiser: 'AI Builders × Daytona', date: '2026-10-31', role: 'Host', line: 'Hosted a production-AI hackathon at SMU with Daytona, Neo4j and Nosana.', audience: '77', art: 'hackathon' },
  { name: 'Vibe Coders Jam Session feat. Base44', organiser: 'AI Builders × Base44', date: '2026-10-01', role: 'Host', line: 'Ran a hands-on build night. Filled to capacity with a waitlist of 52.', audience: '43', art: 'workshop' },
  { name: 'Daytona HackSprint Singapore: August', organiser: 'AI Builders × Daytona', date: '2026-08-29', role: 'Host', line: 'Hosted the August edition at SGInnovate, filled to capacity.', audience: '86', art: 'hackathon' },
  { name: 'Vibe Coders Jam Session feat. Base44', organiser: 'AI Builders × Base44', date: '2026-08-11', role: 'Host', line: 'First Base44 build night: pairing people up to ship apps in an evening.', audience: '41', art: 'workshop' },
  { name: 'AI For Everyday Work', organiser: 'AI Builders × Qoder', date: '2026-07-21', role: 'Host', line: 'Hosted an evening on the AI-native workplace at Lazada One, with partners including Alibaba Cloud, Slack and Zoom.', audience: '57', art: 'network' },
  { name: 'Daytona HackSprint Singapore: July', organiser: 'NUS StartIT × AI Builders', date: '2026-07-18', role: 'Host, co-organiser', line: 'Ran it from the first lesson to the winners. Improvised an elevator-pitch round while the results were being prepared.', audience: '117', art: 'hackathon' },
  { name: 'MeDo Singapore Vibe Coding Hackathon', organiser: 'AI Builders × MeDo × NUS StartIT', date: '2026-04-18', role: 'Co-host', line: 'Co-hosted a one-day build-and-launch hackathon open to all backgrounds.', audience: '159', art: 'hackathon' },
  { name: 'Builders Challenge Singapore Workshop', organiser: 'Nosana', date: '2026-04-02', role: 'Sole instructor', line: 'Two hours at the front, including a live AI-assisted agent build.', audience: '18', art: 'workshop' },
  { name: 'Agent Forge: Build OpenClaw AI Assistant', organiser: 'AI Builders', date: '2026-03-28', role: 'Emcee, co-organiser', line: 'Emceed and co-ran the day: venue setup, event chat, and helping people with the tech.', audience: '88', art: 'network' },
  {
    name: 'AI for Good (Youth)',
    organiser: 'AI Singapore',
    date: '2025-04-15',
    role: 'Student facilitator',
    line: 'Guided youth teams through AI projects. Placed 3rd for leadership and facilitation.',
    art: 'community',
  },
]

/** How a booking runs, start to finish. Four steps, each one a picture. */
export const approach = [
  { title: 'Brief', body: 'Audience, tone, must-says, and whose names are hard to pronounce.', art: 'conversation' },
  { title: 'Run sheet', body: 'Every segment timed. Every handoff scripted.', art: 'runsheet' },
  { title: 'Live', body: 'Keep the energy up and the clock honest.', art: 'mic' },
  { title: 'Recover', body: 'When something slips, the room shouldn’t notice.', art: 'hackathon' },
] as const

/** Formats with a hosted event behind them, not a wish list. */
export const formats = [
  { title: 'Tech meetups', art: 'mic' },
  { title: 'Hackathons', art: 'hackathon' },
  { title: 'Workshops', art: 'workshop' },
] as const
