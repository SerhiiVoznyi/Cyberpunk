import { PROFILE_FACTS, SINCE, yearsLabel, yearsSince } from '@/shared/profile'
import { CLOUD, CREDENTIALS, DOMAINS, TOOLCHAIN } from '@/shared/track-record'
import type { IconName } from '@landing/components/icons/icon-registry'
import { SCENE_WIDTHS } from '@landing/constants/assets'
import { SECTIONS } from '@landing/constants/routes'
import { landingMessages } from '@landing/i18n/messages'
import { type SectionArt, sectionArt } from '@landing/lib/media/scene-art'

import { COMMON } from './common'

/**
 * Landing home content: the active language's phrasing (`i18n/<locale>.ts`) with its icons, ids and
 * art. Facts come from `src/shared/`.
 */
const TEXT = landingMessages.get().home

const { handles, links } = PROFILE_FACTS

export const CONTACT = {
  label: TEXT.contact.label,
  href: links.email,
  address: handles.email,
} as const

export const PROFILES = [
  { label: 'LinkedIn', href: links.linkedIn },
  { label: 'GitHub', href: links.gitHub },
] as const

export const TELEGRAM = {
  label: 'Telegram',
  action: TEXT.contact.telegram,
  href: links.telegram,
  handle: `@${handles.telegram}`,
} as const

export const HOME_META = {
  title: `${PROFILE_FACTS.name} — ${PROFILE_FACTS.role} · ${TEXT.metaTitle}`,
  description: TEXT.metaDescription,
} as const

export const NAV = [
  { label: TEXT.nav.work, id: SECTIONS.work },
  { label: TEXT.nav.services, id: SECTIONS.services },
  { label: TEXT.nav.approach, id: SECTIONS.approach },
] as const

/** Site header phrasing: the wordmark, landmark names, the phone menu and the primary Blog button. */
export const HEADER = TEXT.header

type HeroIcon = IconName

/** A row in a hero fact card; `meter` (0 to 1) draws a bar under it. */
type HeroFactItem = { label: string; icon: HeroIcon; detail?: string; meter?: number }

const careerYears = yearsSince(SINCE.career)

const DOMAIN_ICONS: Record<keyof typeof DOMAINS, HeroIcon> = {
  fintech: 'trend',
  banking: 'bank',
  assets: 'pie',
  enterprise: 'building',
}

const TOOL_ICONS: Record<(typeof TOOLCHAIN)[number], HeroIcon> = {
  Claude: 'sparkle',
  Codex: 'terminal',
  'GitHub Copilot': 'code',
  'Grok Build': 'cursor',
}

const CREDENTIAL_ICONS: Record<keyof typeof CREDENTIALS, HeroIcon> = {
  claude: 'award',
  interviewer: 'userCheck',
  dotnet: 'badge',
}

/** Labels with the icon their id names, in the icons' order. */
const withIcons = <K extends string>(
  labels: Record<K, string>,
  icons: Record<K, HeroIcon>,
): HeroFactItem[] =>
  (Object.keys(icons) as K[]).map((id) => ({ label: labels[id], icon: icons[id] }))

export const HERO = {
  kicker: `${PROFILE_FACTS.name} · ${PROFILE_FACTS.role}`,
  title: TEXT.hero.title,
  label: `${TEXT.hero.title.accent} ${TEXT.hero.title.rest}`,
  tagline: TEXT.hero.tagline,
  pitch: PROFILE_FACTS.summary,
  action: { label: TEXT.hero.action, id: SECTIONS.approach },
  pillars: [
    { icon: 'brain', ...TEXT.hero.pillars.strategist },
    { icon: 'bulb', ...TEXT.hero.pillars.innovator },
    { icon: 'users', ...TEXT.hero.pillars.enabler },
    { icon: 'target', ...TEXT.hero.pillars.results },
  ] satisfies readonly { icon: HeroIcon; title: string; body: string }[],
  motto: TEXT.hero.motto,
  factsLabel: TEXT.hero.factsLabel,
  /** Four matching cards: a label and a short headline over a night scene, then icon rows. */
  facts: [
    {
      id: 'experience',
      icon: 'briefcase',
      term: TEXT.hero.facts.experience,
      art: sectionArt('facts', 'experience', SCENE_WIDTHS.facts),
      headline: PROFILE_FACTS.experience,
      items: withIcons(DOMAINS, DOMAIN_ICONS),
    },
    {
      id: 'cloud',
      icon: 'cloud',
      term: TEXT.hero.facts.cloud,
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
      term: TEXT.hero.facts.toolchain,
      art: sectionArt('facts', 'toolchain', SCENE_WIDTHS.facts),
      headline: TEXT.hero.facts.toolchainHeadline,
      items: TOOLCHAIN.map((label): HeroFactItem => ({ label, icon: TOOL_ICONS[label] })),
    },
    {
      id: 'credentials',
      icon: 'shield',
      term: TEXT.hero.facts.credentials,
      art: sectionArt('facts', 'credentials', SCENE_WIDTHS.facts),
      headline: TEXT.hero.facts.credentialsHeadline,
      items: withIcons(CREDENTIALS, CREDENTIAL_ICONS),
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
  ...TEXT.proof,
  art: sectionArt('proof', 'orbit', SCENE_WIDTHS.proof),
} as const

type ServiceIcon = Extract<IconName, 'compass' | 'layers' | 'users'>

type ServiceId = keyof typeof TEXT.services.items

const service = (id: ServiceId, icon: ServiceIcon) => ({
  id,
  icon,
  ...TEXT.services.items[id],
  art: sectionArt('services', id, SCENE_WIDTHS.services),
})

export const SERVICES = {
  ...TEXT.services,
  items: [
    service('strategy', 'compass'),
    service('architecture', 'layers'),
    service('enablement', 'users'),
  ],
} as const

const WORK_ART: Readonly<Partial<Record<string, SectionArt>>> = {
  'investment-platform': sectionArt('work', 'investment-platform', SCENE_WIDTHS.work),
  'reporting-engine': sectionArt('work', 'reporting-engine', SCENE_WIDTHS.work),
  'call-tracking': sectionArt('work', 'call-tracking', SCENE_WIDTHS.work),
}

export const WORK = {
  ...TEXT.work,
  /** The featured study's focus groups, in order: architecture, platform and data, AI delivery. */
  focusIcons: ['layers', 'cloud', 'chip'] satisfies readonly IconName[],
  art: WORK_ART,
} as const

const step = (id: keyof typeof TEXT.approach.steps) => ({
  id,
  ...TEXT.approach.steps[id],
  art: sectionArt('approach', id, SCENE_WIDTHS.approach),
})

export const APPROACH = {
  ...TEXT.approach,
  steps: [step('assess'), step('design'), step('enable'), step('scale')],
} as const

export const WRITING = TEXT.writing

export const CONTACT_BAND = {
  ...TEXT.contactBand,
  art: sectionArt('contact', 'signal', SCENE_WIDTHS.contact),
} as const

export const BACK_TO_TOP = { label: TEXT.backToTop } as const

export const FOOTER = {
  ...TEXT.footer,
  explore: [
    { label: TEXT.footer.work, id: SECTIONS.work },
    { label: TEXT.nav.services, id: SECTIONS.services },
    { label: TEXT.nav.approach, id: SECTIONS.approach },
    { label: TEXT.nav.contact, id: SECTIONS.contact },
  ],
  blog: HEADER.blog,
  edition: {
    ...TEXT.footer.edition,
    tag: '/// night_city.edition',
    /** Decorative background lettering, the same in every language. */
    stamps: {
      year: '2077',
      city: 'Night City',
      netrunner: 'Netrunner',
      edgerunner: 'Edgerunner',
    },
    label: COMMON.edition,
  },
} as const
