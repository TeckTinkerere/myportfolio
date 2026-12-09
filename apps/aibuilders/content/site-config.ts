/**
 * Identity for aibuilders.mohdaslam.dev.
 *
 * Deploys on its own, like the emcee site, so values that match the
 * portfolio (name, email, LinkedIn) are restated here on purpose: this site
 * should not fail to build because a value moved in another app.
 */
export const siteConfig = {
  owner: 'Mohamed Aslam',
  name: 'Mohamed Aslam · AI Builders',
  role: 'Community Host, AI Builders',
  headline: 'I host AI Builders events in Singapore.',
  description:
    'Mohamed Aslam is a Community Host for AI Builders in Singapore, working closely with the founder to plan and run its workshops, build nights and hackathons.',

  /** Vercel sets NEXT_PUBLIC_SITE_URL on this project; this is the local fallback. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aibuilders.mohdaslam.dev',
  portfolioUrl: process.env.NEXT_PUBLIC_PORTFOLIO_URL ?? 'https://mohdaslam.dev',
  emceeUrl: process.env.NEXT_PUBLIC_EMCEE_URL ?? 'https://emcee.mohdaslam.dev',

  location: 'Singapore',

  contact: {
    email: 'mohamedaslam.of@gmail.com',
    linkedin: 'https://www.linkedin.com/in/mohamed-aslam-abdul',
  },
} as const

/** Arrives with what is needed to reply to a partner or speaker. */
export const contactHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
  'AI Builders enquiry',
)}&body=${encodeURIComponent('Who you are:\nWhat you would like to do with AI Builders:\nRough dates:\n')}`
