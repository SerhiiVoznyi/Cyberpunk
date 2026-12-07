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

export type HeroIcon =
  'brain' | 'bulb' | 'users' | 'target' | 'briefcase' | 'cloud' | 'chip' | 'shield'

const nightImage = (variant: string, width: number, height: number, extra: number) => {
  const file = (size: number) => `/assets/brand/hero-night-${variant}-${size}.webp`
  return {
    src: file(extra),
    srcSet: `${file(extra)} ${extra}w, ${file(width)} ${width}w`,
    width,
    height,
  }
}

/** Text with one highlighted word, as in the banner's "with AI". */
type Accented = { before: string; accent: string; after: string }

export const HERO = {
  kicker: `${PROFILE_FACTS.name} · ${PROFILE_FACTS.role}`,
  title: { accent: 'AI', rest: 'Champion' },
  label: 'AI Champion',
  tagline: {
    before: 'Driving impactful solutions with ',
    accent: 'AI',
    after: '',
  } satisfies Accented,
  pitch: PROFILE_FACTS.summary,
  status: PROFILE_FACTS.availability.status,
  action: { label: 'See my approach', id: SECTIONS.approach },
  pillars: [
    {
      icon: 'brain',
      title: 'AI strategist',
      body: 'Turning vision into intelligent solutions',
    },
    {
      icon: 'bulb',
      title: 'Innovator',
      body: 'Solving complex problems with AI ingenuity',
    },
    { icon: 'users', title: 'Enabler', body: 'Empowering teams and driving adoption' },
    {
      icon: 'target',
      title: 'Results driven',
      body: 'Delivering measurable business impact',
    },
  ] satisfies readonly { icon: HeroIcon; title: string; body: string }[],
  motto: {
    before: 'Championing responsible ',
    accent: 'AI',
    after: ' to create value, accelerate innovation, and shape the future.',
  } satisfies Accented,
  factsLabel: 'At a glance',
  /** Each value item stays on one line; items wrap between each other. */
  facts: [
    {
      icon: 'briefcase',
      term: 'Experience',
      value: [`${PROFILE_FACTS.experience} in the field`, ...DOMAINS],
    },
    { icon: 'cloud', term: 'Cloud', value: CLOUD },
    { icon: 'chip', term: 'AI toolchain', value: TOOLCHAIN },
    { icon: 'shield', term: 'Credentials', value: CREDENTIALS },
  ] satisfies readonly { icon: HeroIcon; term: string; value: readonly string[] }[],
  /** One composition per breakpoint; files and sizes come from scripts/hero-image.mjs. */
  photo: {
    sizes: '100vw',
    sources: [
      { media: '(min-width: 1920px)', ...nightImage('desktop', 3840, 2160, 2560) },
      { media: '(min-width: 1180px)', ...nightImage('laptop', 2560, 1440, 1600) },
      { media: '(min-width: 768px)', ...nightImage('tablet', 2048, 1536, 1280) },
    ],
    fallback: nightImage('phone', 1440, 2560, 960),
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
    stamps: { year: '2077', city: 'Night City', netrunner: 'Netrunner', edgerunner: 'Edgerunner' },
    label: 'Open the Cyberpunk edition',
  },
} as const
