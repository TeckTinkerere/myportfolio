import { parseRecognition, type RecognitionInput } from '@/lib/content/schema'

/**
 * Third-party recognition: dated, attributable, verifiable by the issuer.
 *
 * The PRD does not mention certificates, but PRD s3.4 asks every claim to be
 * backed by evidence, and these are among the strongest evidence available —
 * certificates issued by named organisations on known dates. They are kept
 * separate from projects because they prove recognition, not authorship.
 *
 * `placement` holds a competition result exactly as the certificate words it
 * (for example "Finalist"). Leave it out for anything else, so a
 * participation or completion certificate is never presented as an award.
 * Titles and summaries say only what the certificate itself says.
 */
const recognitionList: RecognitionInput[] = [
  {
    slug: 'sp-batey-hackathon-2024',
    title: 'Batey Hackathon 2024',
    issuer: 'Singapore Polytechnic',
    date: '2024-09-10',
    placement: 'Finalist',
    summary: 'Finalist with team AppVentures.',
    image: {
      src: '/images/certificates/Batey.png',
      alt: 'Batey Hackathon 2024 finalist certificate for team AppVentures, from Singapore Polytechnic',
      permissionStatus: 'not-required',
    },
    permissionStatus: 'not-required',
  },
  {
    slug: 'youth-action-challenge-season-6',
    title: 'Youth Action Challenge, Season 6: Society for Everyone',
    issuer: 'National Youth Council',
    date: '2025-03-15',
    summary: 'Took part in and completed the Season 6 sessions, October 2024 to March 2025.',
    image: {
      src: '/images/certificates/YACS.png',
      alt: 'Youth Action Challenge Season 6 certificate of participation from the National Youth Council',
      permissionStatus: 'not-required',
    },
    permissionStatus: 'not-required',
  },
  {
    slug: 'ai-for-good-youth-student-facilitator',
    title: 'AI for Good (Youth) Student Facilitator',
    issuer: 'AI Singapore',
    date: '2025-04-10',
    summary:
      'Completed the train-the-trainer programme and recognised by AI Singapore as a student facilitator.',
    image: {
      src: '/images/certificates/AITrainer.png',
      alt: 'AI for Good (Youth) Student Facilitator certificate issued by AI Singapore',
      permissionStatus: 'not-required',
    },
    permissionStatus: 'not-required',
  },
  {
    slug: 'ai-for-good-youth-train-the-trainer',
    title: 'AI for Good (Youth) Train-the-Trainer Programme',
    issuer: 'AI Singapore',
    date: '2025-04-10',
    summary: 'Took part in the two-day train-the-trainer programme, 9 to 10 April 2025.',
    image: {
      src: '/images/certificates/AIBootcamp.png',
      alt: 'AI for Good (Youth) Train-the-Trainer Programme certificate issued by AI Singapore',
      permissionStatus: 'not-required',
    },
    permissionStatus: 'not-required',
  },
  {
    slug: 'kotlin-essential-training',
    title: 'Kotlin Essential Training: Object-Oriented and Async Code',
    issuer: 'LinkedIn Learning',
    date: '2025-05-15',
    image: {
      src: '/images/certificates/kotlinessential.png',
      alt: 'Kotlin Essential Training certificate from LinkedIn Learning',
      permissionStatus: 'not-required',
    },
    permissionStatus: 'not-required',
  },
  {
    slug: 'leadership-foundations',
    title: 'Leadership Foundations: Leadership Styles and Models',
    issuer: 'LinkedIn Learning',
    date: '2025-05-03',
    image: {
      src: '/images/certificates/leadership1.png',
      alt: 'Leadership Foundations certificate from LinkedIn Learning',
      permissionStatus: 'not-required',
    },
    permissionStatus: 'not-required',
  },
  {
    slug: 'motivating-others-through-meaning',
    title: 'How Leaders Can Motivate Others by Creating Meaning',
    issuer: 'LinkedIn Learning',
    date: '2025-05-26',
    image: {
      src: '/images/certificates/motivateothers.png',
      alt: 'Certificate for How Leaders Can Motivate Others by Creating Meaning, from LinkedIn Learning',
      permissionStatus: 'not-required',
    },
    permissionStatus: 'not-required',
  },
  {
    slug: 'developing-credibility-as-a-leader',
    title: 'Developing Credibility as a Leader',
    issuer: 'LinkedIn Learning',
    date: '2025-06-01',
    image: {
      src: '/images/certificates/developleader.png',
      alt: 'Developing Credibility as a Leader certificate from LinkedIn Learning',
      permissionStatus: 'not-required',
    },
    permissionStatus: 'not-required',
  },
]

export const recognition = parseRecognition(recognitionList)
