/**
 * Career proof the landing page shows: real outcomes, credentials and NDA-safe case studies.
 * Values are copied from the artbook's `content/career.ts` and `content/profile.ts` (some lists
 * shortened, wording kept), which keep their own copies; change both together. The words live in
 * `i18n/messages/<locale>.ts`. Case-study phrasing there may differ from the artbook's (no dates or
 * job titles), but every fact must match it. No employer or customer names, aliases included.
 */

import { sharedMessages } from './i18n/shared-messages'
import { SINCE } from './profile-facts'

const TEXT = sharedMessages.get().trackRecord

export type ImpactMetric = {
  value: string
  label: string
  detail: string
}

type CaseFocus = { title: string; points: readonly string[] }

export type CaseStudy = {
  id: keyof typeof TEXT.caseStudies
  title: string
  domain: string
  /** One-line positioning statement. */
  headline: string
  context: string
  /** Grouped responsibilities and results. */
  focus: readonly CaseFocus[]
  stack: readonly string[]
  /** Team scope, never a job title; empty when it is not shown. */
  team: string
}

/** Where the metrics come from; always shown with them so they never read as promises. */
export const IMPACT_INTRO = TEXT.impactIntro

export const IMPACT: readonly ImpactMetric[] = [
  { value: '99.9%+', ...TEXT.impact.availability },
  { value: '−40%', ...TEXT.impact.response },
  { value: '~30%', ...TEXT.impact.cost },
  { value: '50+', ...TEXT.impact.lambdas },
  { value: '80%+', ...TEXT.impact.coverage },
  { value: '~10', ...TEXT.impact.team },
]

/** Label by id, so content can attach an icon to an entry in any language. */
export const CREDENTIALS = TEXT.credentials

export const DOMAINS = TEXT.domains

export const TOOLCHAIN = ['Claude', 'Codex', 'GitHub Copilot', 'Grok Build'] as const

/** Hands-on use since `since`, shown as "N+ years". */
export const CLOUD: readonly { name: string; since: number }[] = [
  { name: 'AWS', since: SINCE.aws },
  { name: 'Azure', since: SINCE.azure },
]

const caseStudy = (id: CaseStudy['id'], stack: readonly string[]): CaseStudy => ({
  id,
  ...TEXT.caseStudies[id],
  stack,
})

export const CASE_STUDIES: readonly CaseStudy[] = [
  caseStudy('investment-platform', [
    'AWS Lambda',
    'API Gateway',
    'DynamoDB',
    'SQS',
    'S3',
    'Node.js',
    'TypeScript',
    '.NET',
    'React',
    'PostgreSQL',
  ]),
  caseStudy('reporting-engine', [
    'C#',
    'VB.NET',
    'ASP.NET Web API 2',
    'OData',
    'WCF',
    'NUnit',
  ]),
  caseStudy('call-tracking', [
    'ASP.NET MVC 5',
    '.NET Core',
    'Web API',
    'React',
    'MSSQL',
  ]),
]
