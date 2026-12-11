import { PROFILE_FACTS, SINCE, yearsLabel, yearsSince } from '@/shared/profile'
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
  hero: 'hero',
  trackRecord: 'track-record',
  work: 'work',
  services: 'services',
  approach: 'approach',
  writing: 'writing',
  contact: 'contact',
} as const

export const NAV = [
  { label: 'Work', id: SECTIONS.work },
  { label: 'Services', id: SECTIONS.services },
  { label: 'Approach', id: SECTIONS.approach },
] as const

/** Site header phrasing: the wordmark, landmark names, the phone menu and the primary Blog button. */
export const HEADER = {
  motto: 'analyze · design · deliver',
  navLabel: 'Main',
  menuOpen: 'Open menu',
  menuTitle: 'Menu',
  menuClose: 'Close menu',
  menuNavLabel: 'Site',
  blog: 'Blog',
} as const

export type HeroIcon =
  | 'brain'
  | 'bulb'
  | 'users'
  | 'target'
  | 'briefcase'
  | 'cloud'
  | 'chip'
  | 'shield'
  | 'trend'
  | 'bank'
  | 'pie'
  | 'building'
  | 'sparkle'
  | 'terminal'
  | 'code'
  | 'cursor'
  | 'award'
  | 'userCheck'
  | 'badge'

/** A row in a hero fact card; `meter` (0 to 1) draws a bar under it. */
export type HeroFactItem = { label: string; icon: HeroIcon; detail?: string; meter?: number }

const careerYears = yearsSince(SINCE.career)

const iconFor = (icons: Record<string, HeroIcon>, labels: readonly string[]) =>
  labels.map((label): HeroFactItem => ({ label, icon: icons[label] ?? 'sparkle' }))

const nightImage = (variant: string, width: number, height: number, extra: number) => {
  const file = (size: number) => `/assets/brand/hero-night-${variant}-${size}.webp`
  return {
    src: file(extra),
    srcSet: `${file(extra)} ${extra}w, ${file(width)} ${width}w`,
    width,
    height,
  }
}

/**
 * A home section's 16:9 night scene; files and widths come from scripts/section-art.mjs. `src` is the
 * largest width up to 1280.
 */
const sectionArt = (group: string, id: string, widths: readonly number[]) => {
  const file = (size: number) => `/assets/brand/${group}-${id}-${size}.webp`
  const sorted = [...widths].sort((a, b) => a - b)
  return {
    src: file(sorted.filter((width) => width <= 1280).at(-1) ?? sorted[0]),
    srcSet: sorted.map((width) => `${file(width)} ${width}w`).join(', '),
    width: 1920,
    height: 1080,
  }
}

export type SectionArt = ReturnType<typeof sectionArt>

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
    before: 'Responsible ',
    accent: 'AI',
    after: ', delivered: a clear strategy, a platform that holds, and teams that use it well.',
  } satisfies Accented,
  factsLabel: 'At a glance',
  /** Four matching cards: a label and a short headline over a night scene, then icon rows. */
  facts: [
    {
      id: 'experience',
      icon: 'briefcase',
      term: 'Experience',
      art: sectionArt('facts', 'experience', [960, 640]),
      headline: PROFILE_FACTS.experience,
      items: iconFor(
        {
          Fintech: 'trend',
          Banking: 'bank',
          'Asset management': 'pie',
          Enterprise: 'building',
        },
        DOMAINS,
      ),
    },
    {
      id: 'cloud',
      icon: 'cloud',
      term: 'Cloud',
      art: sectionArt('facts', 'cloud', [960, 640]),
      headline: 'AWS & Azure',
      items: CLOUD.map(({ name, since }): HeroFactItem => ({
        label: name,
        icon: 'cloud',
        detail: yearsLabel(since),
        meter: yearsSince(since) / careerYears,
      })),
    },
    {
      id: 'toolchain',
      icon: 'chip',
      term: 'AI toolchain',
      art: sectionArt('facts', 'toolchain', [960, 640]),
      headline: 'Claude-native',
      items: iconFor(
        {
          Claude: 'sparkle',
          Codex: 'terminal',
          'GitHub Copilot': 'code',
          'Grok Build': 'cursor',
        },
        TOOLCHAIN,
      ),
    },
    {
      id: 'credentials',
      icon: 'shield',
      term: 'Credentials',
      art: sectionArt('facts', 'credentials', [960, 640]),
      headline: 'Certified architect',
      items: iconFor(
        {
          'Claude Certified Solution Architect': 'award',
          'Certified Technical Interviewer': 'userCheck',
          'Lead .NET (L4) assessment passed': 'badge',
        },
        CREDENTIALS,
      ),
    },
  ] satisfies readonly {
    id: string
    icon: HeroIcon
    term: string
    art: SectionArt
    headline: string
    items: readonly HeroFactItem[]
  }[],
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
  title: 'Architecture and leadership, measured in production',
  art: sectionArt('proof', 'orbit', [960, 1280, 1920]),
  artSizes: '100vw',
} as const

export type ServiceIcon = 'compass' | 'layers' | 'users'

export type ServiceId = 'strategy' | 'architecture' | 'enablement'

/** A service's night scene; files and sizes come from scripts/services-art.mjs. */
const serviceArt = (id: ServiceId) => {
  const file = (size: number) => `/assets/brand/services-${id}-${size}.webp`
  return {
    src: file(1280),
    srcSet: `${file(960)} 960w, ${file(1280)} 1280w, ${file(1920)} 1920w`,
    width: 1920,
    height: 1080,
  }
}

export const SERVICES = {
  kicker: 'How I help',
  title: 'Senior guidance where AI transformations stall',
  intro:
    'I work with your leadership and engineering teams, around the systems you already run. Most engagements start in one of three places; choose one to see why it matters and what your business gets.',
  labels: {
    cause: 'Why it is like this',
    importance: 'Why it is important',
    value: 'What value it brings to your business',
    points: 'What you get',
  },
  /** The panel is at most the 72rem column; below that it spans the viewport less the gutters. */
  artSizes: '(min-width: 1248px) 72rem, 94vw',
  items: [
    {
      id: 'strategy',
      icon: 'compass',
      title: 'AI strategy and roadmap',
      teaser: 'Decide where AI pays off first',
      body: 'I assess where AI pays off in your delivery and operations, name the risks early, and turn the findings into a sequenced roadmap your teams can own.',
      cause:
        'AI usually arrives as scattered pilots: each team tries a tool on its own, with no shared view of value, cost or risk. The demos impress, but nobody owns the path from experiment to production, so they stall there.',
      importance:
        'Without a sequenced plan, budget follows the loudest idea instead of the most valuable one, and risk and compliance questions surface late, when they are expensive to answer. In regulated industries, that is often where AI initiatives stop.',
      value:
        'Investment goes where AI pays back first, every initiative has an owner and a measure of success, and risk is handled up front, so pilots become production systems instead of slide decks.',
      points: [
        'Opportunity and readiness assessment',
        'Prioritized, costed roadmap with clear owners',
        'Governance and human-review guardrails',
      ],
      art: serviceArt('strategy'),
    },
    {
      id: 'architecture',
      icon: 'layers',
      title: 'AI-ready architecture',
      teaser: 'A platform AI workloads can rely on',
      body: 'I design AWS and Azure platforms that AI workloads can rely on, and plan a step-by-step modernization of the legacy systems standing in the way.',
      cause:
        'AI features need clean data, reliable APIs and room to scale, but many businesses run on monoliths and legacy databases that were never built for that. The model is rarely the bottleneck; the platform underneath it is.',
      importance:
        'Bolting AI onto a fragile platform multiplies outages, latency and cloud spend. Every new use case becomes a one-off integration, and the legacy system ends up setting the pace for the whole business.',
      value:
        'New AI use cases build on the platform instead of starting from scratch, the platform stays available and secure as load grows, and modernization happens step by step while the business keeps running.',
      points: [
        'Distributed, event-driven and serverless target architecture',
        'Phased path from monolith to microservices to serverless',
        'Availability, cost and security designed in',
      ],
      art: serviceArt('architecture'),
    },
    {
      id: 'enablement',
      icon: 'users',
      title: 'AI-assisted engineering',
      teaser: 'One AI workflow across your teams',
      body: 'I make Claude, Cursor and GitHub Copilot part of how your teams build software, with shared conventions and human review in place of ad-hoc prompting.',
      cause:
        'Teams adopt Claude, Cursor or GitHub Copilot one developer at a time. Everyone prompts differently, quality varies from one pull request to the next, and reviewers cannot tell what the AI wrote or how it was checked.',
      importance:
        'Ad-hoc use brings new quality and security risks, and the speed-up stays with a few enthusiasts instead of the whole team. What leaders cannot see, they cannot measure or scale.',
      value:
        'The whole team ships with the same AI workflow, quality stays predictable in review, and leaders can see where AI helps and where people stay in the loop.',
      points: [
        'Agent roles, project rules and skills',
        'Human review loops built into the SDLC',
        'Rollout and coaching across teams',
      ],
      art: serviceArt('enablement'),
    },
  ] satisfies readonly {
    id: ServiceId
    icon: ServiceIcon
    title: string
    teaser: string
    body: string
    cause: string
    importance: string
    value: string
    points: readonly string[]
    art: ReturnType<typeof serviceArt>
  }[],
} as const

export type WorkArt = SectionArt

const WORK_WIDTHS = [640, 960, 1280, 1920]

const WORK_ART: Readonly<Partial<Record<string, WorkArt>>> = {
  'investment-platform': sectionArt('work', 'investment-platform', WORK_WIDTHS),
  'reporting-engine': sectionArt('work', 'reporting-engine', WORK_WIDTHS),
  'call-tracking': sectionArt('work', 'call-tracking', WORK_WIDTHS),
}

export const WORK = {
  kicker: 'Selected work',
  title: 'Platforms I architected, modernized and led',
  intro:
    'Architecture, modernization and the teams that deliver it, in fintech, banking and beyond. Client names stay under NDA; the work and the results are real.',
  featured: 'Featured case study',
  focus: 'What I led',
  stack: 'Stack',
  team: 'Team',
  art: WORK_ART,
  /** The featured card spans the 72rem column; compact cards take half of it from 768px. */
  artSizes: {
    featured: '(min-width: 1248px) 72rem, 94vw',
    compact: '(min-width: 1248px) 36rem, (min-width: 768px) 47vw, 94vw',
  },
} as const

const APPROACH_WIDTHS = [640, 960]

export const APPROACH = {
  kicker: 'Approach',
  title: 'From first assessment to AI at scale',
  intro:
    'Every engagement follows the same four steps, sized to your business. Each one ends with something concrete in your hands, so the next decision rests on evidence rather than slides.',
  outcomeLabel: 'You leave with',
  /** Four cards in a row from 1024px (each about a quarter of the 72rem column), two from 768px. */
  artSizes:
    '(min-width: 1248px) 18rem, (min-width: 1024px) 24vw, (min-width: 768px) 47vw, 94vw',
  steps: [
    {
      id: 'assess',
      title: 'Assess',
      body: 'Map your goals, systems, data and teams, and find the AI opportunities worth funding and the risks worth naming.',
      outcome: 'A prioritized view of opportunities, risks and readiness.',
      art: sectionArt('approach', 'assess', APPROACH_WIDTHS),
    },
    {
      id: 'design',
      title: 'Design',
      body: 'Shape the target architecture, delivery model and guardrails, and agree how success will be measured.',
      outcome: 'A target architecture and roadmap with agreed measures of success.',
      art: sectionArt('approach', 'design', APPROACH_WIDTHS),
    },
    {
      id: 'enable',
      title: 'Enable',
      body: 'Build the first slice with your team, set up AI-assisted workflows, and hand over the conventions that make them stick.',
      outcome: 'A working first slice and a team that owns the workflow.',
      art: sectionArt('approach', 'enable', APPROACH_WIDTHS),
    },
    {
      id: 'scale',
      title: 'Scale',
      body: 'Extend what works across teams and platforms, track the outcomes, and keep people in the review loop.',
      outcome: 'Proven practices your teams can extend on their own.',
      art: sectionArt('approach', 'scale', APPROACH_WIDTHS),
    },
  ],
} as const

export const WRITING = {
  kicker: 'Writing',
} as const

export const CONTACT_BAND = {
  kicker: 'Contact',
  title: 'Let’s talk about your AI transformation',
  status: PROFILE_FACTS.availability.status,
  statement:
    'Alongside my current role, I take on a small number of AI transformation engagements at a time.',
  invitation:
    'Planning AI adoption, modernizing a platform for AI, or scaling AI-assisted engineering across teams? Send a short outline of your context, and we can discuss where to start.',
  emailLead: 'Or write directly to',
  art: sectionArt('contact', 'signal', [960, 1280, 1920]),
  artSizes: '100vw',
} as const

export const BACK_TO_TOP = {
  label: 'Back to top',
} as const

export const FOOTER = {
  tagline: 'I help businesses take AI from pilot to production.',
  status: PROFILE_FACTS.availability.status,
  exploreLabel: 'Explore',
  connectLabel: 'Connect',
  explore: [
    { label: 'Selected work', id: SECTIONS.work },
    { label: 'Services', id: SECTIONS.services },
    { label: 'Approach', id: SECTIONS.approach },
    { label: 'Contact', id: SECTIONS.contact },
  ],
  blog: HEADER.blog,
  emailLabel: 'Email',
  copy: {
    label: 'Copy email address',
    done: 'Email address copied',
    failed: 'Could not copy automatically. The address is selected.',
  },
  edition: {
    tag: '/// night_city.edition',
    lead: 'Prefer something louder?',
    body: 'Same engineer, same work, retold as a Cyberpunk 2077 comic artbook.',
    stamps: {
      year: '2077',
      city: 'Night City',
      netrunner: 'Netrunner',
      edgerunner: 'Edgerunner',
    },
    label: 'Open the Cyberpunk edition',
  },
} as const
