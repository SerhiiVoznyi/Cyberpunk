/**
 * Career proof the landing page shows: real outcomes, credentials and NDA-safe case studies.
 * Values are copied from the artbook's `content/career.ts` and `content/profile.ts` (some lists
 * shortened, wording kept), which keep their own copies; change both together. Case-study phrasing
 * here may differ from `career.ts` (no dates or job titles), but every fact must match it. No
 * employer or customer names, aliases included.
 */

import { SINCE } from './profile'

export type ImpactMetric = {
  value: string
  label: string
  detail: string
}

export type CaseFocus = { title: string; points: readonly string[] }

export type CaseStudy = {
  id: string
  title: string
  domain: string
  /** One-line positioning statement. */
  headline: string
  context: string
  /** Grouped responsibilities and results. */
  focus: readonly CaseFocus[]
  stack: readonly string[]
  /** Team scope, never a job title. */
  team?: string
}

/**
 * Where the metrics come from; always shown with them so they never read as promises. Landing
 * phrasing of the intro, labels and details may differ from `career.ts`; values and facts may not.
 */
export const IMPACT_INTRO =
  'Measured on one modernization I led: a global investment platform taken from a legacy .NET monolith to microservices, then to serverless AWS on Node.js and TypeScript.'

export const IMPACT: readonly ImpactMetric[] = [
  {
    value: '99.9%+',
    label: 'Availability',
    detail: 'Held with blue-green deployments and data replication.',
  },
  {
    value: '−40%',
    label: 'Response time',
    detail: 'From about 800 ms to 300 ms with caching and CQRS.',
  },
  {
    value: '~30%',
    label: 'Lower infrastructure cost',
    detail: 'Always-on compute moved to serverless.',
  },
  {
    value: '50+',
    label: 'Lambda functions',
    detail: 'Designed and shipped across the distributed backend.',
  },
  {
    value: '80%+',
    label: 'Unit-test coverage',
    detail: 'Held through every migration step.',
  },
  {
    value: '~10',
    label: 'Engineers led',
    detail: 'One cross-functional team: backend, frontend, QA and DevOps.',
  },
]

export const FOCUS: readonly string[] = [
  'Claude-native engineering: agent roles, project rules, skills and review loops built into the SDLC',
  'AI-assisted delivery at team scale with Claude, Cursor and GitHub Copilot',
  'Solution architecture for distributed, event-driven and serverless systems on AWS and Azure',
  'Legacy modernization — monolith to microservices to serverless — and leading the teams that do it',
]

export const CREDENTIALS: readonly string[] = [
  'Claude Certified Solution Architect',
  'Certified Technical Interviewer',
  'Lead .NET (L4) assessment passed',
]

export const TOOLCHAIN: readonly string[] = [
  'Claude',
  'Codex',
  'GitHub Copilot',
  'Grok Build',
]

/** Hands-on use since `since`, shown as "N+ years". */
export const CLOUD: readonly { name: string; since: number }[] = [
  { name: 'AWS', since: SINCE.aws },
  { name: 'Azure', since: SINCE.azure },
]

export const DOMAINS: readonly string[] = [
  'Fintech',
  'Banking',
  'Asset management',
  'Enterprise',
]

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: 'investment-platform',
    title: 'Limited Partners platform',
    domain: 'Global investment · asset management',
    headline:
      'Took a global investment platform from a .NET monolith to serverless AWS, and made AI-assisted delivery how the team ships.',
    context:
      'A cloud-native platform giving Limited Partners secure access to financial data, documents and reporting. It grew from a single web portal into a family of independent applications — Documents, Investor Opportunities and Data Rooms portals — plus an internal platform for finance and operations, with a document posting service and controlled data distribution.',
    focus: [
      {
        title: 'Architecture and modernization',
        points: [
          'Led the move from a .NET monolith to microservices, then to a serverless architecture on AWS.',
          'Migrated the backend from .NET to Node.js and TypeScript and the database from MSSQL to PostgreSQL, and set the data-migration strategy.',
          'Made the platform faster and cheaper to run with caching, CQRS and serverless in place of always-on compute.',
        ],
      },
      {
        title: 'Platform and data',
        points: [
          'Designed and implemented 50+ Lambda functions and the distributed backend services around them.',
          'Designed the Data Rooms architecture for secure document sharing.',
          'Kept the platform highly available with blue-green deployments and data replication.',
        ],
      },
      {
        title: 'AI-native delivery and leadership',
        points: [
          'Introduced AI-assisted SDLC practices with Claude, Cursor and GitHub Copilot, improving delivery speed, code quality and productivity.',
          'Earned internal recognition as an AI Advocate.',
          'Led the cross-functional team that builds and runs the platform, holding unit-test coverage above 80% through every migration.',
        ],
      },
    ],
    stack: [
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
    ],
    team: 'Cross-functional team of ~10: backend, frontend, QA and DevOps',
  },
  {
    id: 'reporting-engine',
    title: 'Banking reporting engine',
    domain: 'Banking · reporting & notifications',
    headline:
      'Led the reporting layer of a secure banking platform, from data processing to report delivery.',
    context:
      'A large, secure reporting platform of 40+ interconnected services, aggregating and processing financial data from multiple internal banking systems for business and analytics teams.',
    focus: [
      {
        title: 'Reporting pipelines',
        points: [
          'Designed reporting workflows on Microsoft Workflow Foundation.',
          'Built data-processing and report-generation pipelines across internal banking systems.',
          'Delivered reports over FTP/FTPS, SharePoint, email and file shares.',
        ],
      },
      {
        title: 'Delivery and reliability',
        points: [
          'Led development and support of the reporting components and services.',
          'Raised the reliability of legacy components through refactoring and tests.',
        ],
      },
    ],
    stack: ['C#', 'VB.NET', 'ASP.NET Web API 2', 'OData', 'WCF', 'NUnit'],
  },
  {
    id: 'call-tracking',
    title: 'Call tracking & reporting',
    domain: 'Property advertising · analytics',
    headline:
      'Architected call analytics for property advertisers, from proof of concept to the MVP delivery plan, and led the team that built it.',
    context:
      'Call analytics for property advertisements: answered, missed and voicemail-redirected calls reported back to advertisers, with the platform integrated into an external call-tracking vendor.',
    focus: [
      {
        title: 'Architecture and delivery',
        points: [
          'Designed the architecture for the proof of concept and the MVP delivery plan.',
          'Led the engineering team and coordinated work across the other teams involved.',
          'Delivered data-migration tools and improved the maintainability of legacy code.',
        ],
      },
      {
        title: 'Reporting and integration',
        points: [
          'Fully refactored the reporting engine and built new call-data reports.',
          'Added a REST service to manage, establish and retrieve phone-call data, and reworked the ad-creation flow.',
        ],
      },
    ],
    stack: ['ASP.NET MVC 5', '.NET Core', 'Web API', 'React', 'MSSQL'],
    team: 'Engineering team of ~9',
  },
]
