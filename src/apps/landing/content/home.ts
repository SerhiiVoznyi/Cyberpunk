import { PROFILE_FACTS, SINCE, yearsLabel, yearsSince } from '@/shared/profile'
import { CLOUD, CREDENTIALS, DOMAINS, TOOLCHAIN } from '@/shared/track-record'
import type { IconName } from '@landing/components/icons/icon-registry'
import { SCENE_WIDTHS } from '@landing/constants/assets'
import { SECTIONS } from '@landing/constants/routes'
import { type SectionArt, sectionArt } from '@landing/lib/media/scene-art'

import { COMMON } from './common'

/** Landing home copy. Facts come from `src/shared/`; only phrasing lives here. */

const { handles, links } = PROFILE_FACTS

export const CONTACT = {
  label: 'Start a conversation',
  href: links.email,
  address: handles.email,
} as const

export const PROFILES = [
  { label: 'LinkedIn', href: links.linkedIn },
  { label: 'GitHub', href: links.gitHub },
] as const

export const TELEGRAM = {
  label: 'Telegram',
  action: 'Message on Telegram',
  href: links.telegram,
  handle: `@${handles.telegram}`,
} as const

export const HOME_META = {
  title: `${PROFILE_FACTS.name} — ${PROFILE_FACTS.role} · AI transformation`,
  description:
    'Serhii Voznyi helps businesses with AI transformation: AI adoption strategy, AI-ready architecture on AWS and Azure, and AI-assisted engineering teams.',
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

type HeroIcon = IconName

/** A row in a hero fact card; `meter` (0 to 1) draws a bar under it. */
type HeroFactItem = { label: string; icon: HeroIcon; detail?: string; meter?: number }

const careerYears = yearsSince(SINCE.career)

/** Labels without an icon of their own get this one. */
const FALLBACK_ICON: HeroIcon = 'sparkle'

const iconFor = (icons: Record<string, HeroIcon>, labels: readonly string[]) =>
  labels.map((label): HeroFactItem => ({ label, icon: icons[label] ?? FALLBACK_ICON }))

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
    after:
      ', delivered: a clear strategy, a platform that holds, and teams that use it well.',
  } satisfies Accented,
  factsLabel: 'At a glance',
  /** Four matching cards: a label and a short headline over a night scene, then icon rows. */
  facts: [
    {
      id: 'experience',
      icon: 'briefcase',
      term: 'Experience',
      art: sectionArt('facts', 'experience', SCENE_WIDTHS.facts),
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
      art: sectionArt('facts', 'cloud', SCENE_WIDTHS.facts),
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
      art: sectionArt('facts', 'toolchain', SCENE_WIDTHS.facts),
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
      art: sectionArt('facts', 'credentials', SCENE_WIDTHS.facts),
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
} as const

export const PROOF = {
  kicker: 'Track record',
  title: 'Architecture and leadership, measured in production',
  art: sectionArt('proof', 'orbit', SCENE_WIDTHS.proof),
} as const

type ServiceIcon = Extract<IconName, 'compass' | 'layers' | 'users'>

type ServiceId = 'strategy' | 'architecture' | 'enablement'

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
      art: sectionArt('services', 'strategy', SCENE_WIDTHS.services),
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
      art: sectionArt('services', 'architecture', SCENE_WIDTHS.services),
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
      art: sectionArt('services', 'enablement', SCENE_WIDTHS.services),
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
    art: SectionArt
  }[],
} as const

const WORK_ART: Readonly<Partial<Record<string, SectionArt>>> = {
  'investment-platform': sectionArt('work', 'investment-platform', SCENE_WIDTHS.work),
  'reporting-engine': sectionArt('work', 'reporting-engine', SCENE_WIDTHS.work),
  'call-tracking': sectionArt('work', 'call-tracking', SCENE_WIDTHS.work),
}

export const WORK = {
  kicker: 'Selected work',
  title: 'Platforms I architected, modernized and led',
  intro:
    'Architecture, modernization and the teams that deliver it, in fintech, banking and beyond. Client names stay under NDA; the work and the results are real.',
  featured: 'Featured case study',
  focus: 'What I led',
  /** The featured study's focus groups, in order: architecture, platform and data, AI delivery. */
  focusIcons: ['layers', 'cloud', 'chip'] satisfies readonly IconName[],
  stack: 'Stack',
  team: 'Team',
  art: WORK_ART,
} as const

export const APPROACH = {
  kicker: 'Approach',
  title: 'From first assessment to AI at scale',
  intro:
    'Every engagement follows the same four steps, sized to your business. Each one ends with something concrete in your hands, so the next decision rests on evidence rather than slides.',
  outcomeLabel: 'You leave with',
  steps: [
    {
      id: 'assess',
      title: 'Assess',
      body: 'Map your goals, systems, data and teams, and find the AI opportunities worth funding and the risks worth naming.',
      outcome: 'A prioritized view of opportunities, risks and readiness.',
      art: sectionArt('approach', 'assess', SCENE_WIDTHS.approach),
    },
    {
      id: 'design',
      title: 'Design',
      body: 'Shape the target architecture, delivery model and guardrails, and agree how success will be measured.',
      outcome: 'A target architecture and roadmap with agreed measures of success.',
      art: sectionArt('approach', 'design', SCENE_WIDTHS.approach),
    },
    {
      id: 'enable',
      title: 'Enable',
      body: 'Build the first slice with your team, set up AI-assisted workflows, and hand over the conventions that make them stick.',
      outcome: 'A working first slice and a team that owns the workflow.',
      art: sectionArt('approach', 'enable', SCENE_WIDTHS.approach),
    },
    {
      id: 'scale',
      title: 'Scale',
      body: 'Extend what works across teams and platforms, track the outcomes, and keep people in the review loop.',
      outcome: 'Proven practices your teams can extend on their own.',
      art: sectionArt('approach', 'scale', SCENE_WIDTHS.approach),
    },
  ],
} as const

export const WRITING = {
  kicker: 'Writing',
} as const

export const CONTACT_BAND = {
  kicker: 'Contact',
  title: 'Let’s talk about your AI transformation',
  statement:
    'Alongside my current role, I take on a small number of AI transformation engagements at a time.',
  invitation:
    'Planning AI adoption, modernizing a platform for AI, or scaling AI-assisted engineering across teams? Send a short outline of your context, and we can discuss where to start.',
  emailLead: 'Or write directly to',
  art: sectionArt('contact', 'signal', SCENE_WIDTHS.contact),
} as const

export const BACK_TO_TOP = {
  label: 'Back to top',
} as const

export const FOOTER = {
  tagline: 'I help businesses take AI from pilot to production.',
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
    label: COMMON.edition,
  },
} as const
