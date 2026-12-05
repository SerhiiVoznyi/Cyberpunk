import { PROFILE_FACTS } from '@/shared/profile'
import { CLOUD, CREDENTIALS, DOMAINS, TOOLCHAIN } from '@/shared/track-record'

/** Landing home copy. Facts come from `src/shared/`; only phrasing lives here. */

const email = PROFILE_FACTS.links.email

export const CONTACT = {
  label: 'Start a conversation',
  href: email,
  address: email.replace(/^mailto:/, ''),
} as const

export const PROFILES = [
  { label: 'LinkedIn', href: PROFILE_FACTS.links.linkedIn },
  { label: 'GitHub', href: PROFILE_FACTS.links.gitHub },
] as const

const telegram = PROFILE_FACTS.links.telegram

export const TELEGRAM = {
  label: 'Telegram',
  action: 'Message on Telegram',
  href: telegram,
  handle: `@${telegram.replace(/^https:\/\/t\.me\//, '')}`,
} as const

export const HOME_META = {
  title: `${PROFILE_FACTS.name} — ${PROFILE_FACTS.role} · AI transformation`,
  description:
    'Serhii Voznyi helps businesses with AI transformation: AI adoption strategy, AI-ready architecture on AWS and Azure, and AI-assisted engineering teams.',
} as const

/** Section anchors on the home page, shared by the header and in-page links. */
export const SECTIONS = {
  services: 'services',
  work: 'work',
  approach: 'approach',
  contact: 'contact',
} as const

export const NAV = [
  { label: 'Services', id: SECTIONS.services },
  { label: 'Work', id: SECTIONS.work },
  { label: 'Approach', id: SECTIONS.approach },
] as const

export const HERO = {
  kicker: `${PROFILE_FACTS.name} · ${PROFILE_FACTS.role}`,
  headline: 'AI transformation that ships to production',
  pitch: PROFILE_FACTS.summary,
  secondary: { label: 'See selected work', id: SECTIONS.work },
  panel: {
    label: 'At a glance',
    status: PROFILE_FACTS.availability.status,
    /** Each value item stays on one line; items wrap between each other. */
    rows: [
      { term: 'Experience', value: [`${PROFILE_FACTS.experience} in the field`] },
      { term: 'AI toolchain', value: TOOLCHAIN },
      { term: 'Cloud', value: CLOUD },
      { term: 'Industries', value: DOMAINS },
      { term: 'Based in', value: [PROFILE_FACTS.location] },
    ],
    credentialsLabel: 'Credentials',
    credentials: CREDENTIALS,
  },
} as const

export const PROOF = {
  kicker: 'Track record',
  title: 'Results from a platform modernization I led',
} as const

export type ServiceIcon = 'compass' | 'layers' | 'users'

export const SERVICES = {
  kicker: 'How I help',
  title: 'Three ways to move AI from pilots to production',
  intro:
    'Every engagement is shaped around your systems and your teams. These are the three places I usually start.',
  items: [
    {
      icon: 'compass',
      title: 'AI adoption strategy and roadmap',
      body: 'Find where AI pays off in your delivery and operations, name the risks, and turn it into a sequenced roadmap your teams can execute.',
      points: [
        'Opportunity and readiness assessment',
        'Prioritized, costed roadmap',
        'Governance and human-review guardrails',
      ],
    },
    {
      icon: 'layers',
      title: 'AI-ready architecture and modernization',
      body: 'Design cloud platforms on AWS and Azure that AI workloads can rely on, and modernize the legacy systems standing in the way.',
      points: [
        'Distributed, event-driven and serverless design',
        'Monolith to microservices to serverless',
        'Availability, cost and security built in',
      ],
    },
    {
      icon: 'users',
      title: 'AI-assisted engineering enablement',
      body: 'Make Claude, Cursor and GitHub Copilot part of how your teams build software, with shared conventions and human review instead of ad-hoc prompting.',
      points: [
        'Agent roles, project rules and skills',
        'Review loops built into the SDLC',
        'Team rollout and coaching',
      ],
    },
  ] satisfies readonly {
    icon: ServiceIcon
    title: string
    body: string
    points: readonly string[]
  }[],
} as const

export const WORK = {
  kicker: 'Selected work',
  title: 'Built and led in regulated industries',
  intro: 'Client names stay under NDA; the work, the roles and the results are real.',
  featured: 'Featured case study',
  highlights: 'What I did',
  stack: 'Stack',
  role: 'Role',
  period: 'Period',
  team: 'Team',
} as const

export const APPROACH = {
  kicker: 'Approach',
  title: 'How an engagement runs',
  steps: [
    {
      title: 'Assess',
      body: 'Map your goals, systems, data and teams; find the AI opportunities worth funding and the risks worth naming.',
    },
    {
      title: 'Design',
      body: 'Shape the target architecture, delivery model and guardrails, and agree how success will be measured.',
    },
    {
      title: 'Enable',
      body: 'Build the first slice with your team, set up AI-assisted workflows, and hand over the conventions that make them stick.',
    },
    {
      title: 'Scale',
      body: 'Extend what works across teams and platforms, track the outcomes, and keep people in the review loop.',
    },
  ],
} as const

export const WRITING = {
  kicker: 'Writing',
} as const

export const CONTACT_BAND = {
  kicker: 'Contact',
  title: 'Planning an AI transformation?',
  status: PROFILE_FACTS.availability.status,
  statement: PROFILE_FACTS.availability.statement,
  invitation: PROFILE_FACTS.availability.invitation,
  emailLead: 'Or write directly to',
} as const

export const BACK_TO_TOP = {
  label: 'Back to top',
} as const

export const FOOTER = {
  tagline: 'AI transformation that ships to production, from strategy to working teams.',
  status: PROFILE_FACTS.availability.status,
  exploreLabel: 'Explore',
  connectLabel: 'Connect',
  explore: [...NAV, { label: 'Contact', id: SECTIONS.contact }],
  copy: {
    label: 'Copy email address',
    done: 'Email copied',
    failed: 'Copy failed, the address is selected',
  },
  edition: {
    tag: '/// night_city.edition',
    lead: 'Prefer something louder?',
    body: 'Same engineer, same work, retold as a Cyberpunk 2077 comic artbook.',
    stamp: '2077',
    label: 'Open the Cyberpunk edition',
  },
} as const
