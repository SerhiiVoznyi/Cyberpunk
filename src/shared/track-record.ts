/**
 * Career proof the landing page shows: real outcomes, credentials and NDA-safe case studies.
 * Values are copied from the artbook's `content/career.ts` and `content/profile.ts` (some lists
 * shortened, wording kept), which keep their own copies; change both together. No employer or
 * customer names, aliases included.
 */

export type ImpactMetric = {
  value: string
  label: string
  detail: string
}

export type CaseStudy = {
  id: string
  title: string
  domain: string
  period: string
  role: string
  context: string
  highlights: readonly string[]
  stack: readonly string[]
  team?: string
}

/** Where the metrics come from; always shown with them so they never read as promises. */
export const IMPACT_INTRO =
  'Measured outcomes from leading the modernization of a global investment platform — a legacy .NET Framework monolith taken to microservices and then to a serverless AWS architecture on Node.js and TypeScript.'

export const IMPACT: readonly ImpactMetric[] = [
  {
    value: '99.9%+',
    label: 'Availability',
    detail: 'Blue-green deployments and data replication.',
  },
  {
    value: '−40%',
    label: 'Response time',
    detail: 'From ~800 ms to ~300 ms through caching and CQRS.',
  },
  {
    value: '~30%',
    label: 'Lower infra cost',
    detail: 'Moving always-on compute to serverless.',
  },
  {
    value: '50+',
    label: 'Lambda functions',
    detail: 'Designed and shipped across distributed services.',
  },
  {
    value: '80%+',
    label: 'Test coverage',
    detail: 'Unit-test bar held through every migration.',
  },
  {
    value: '~10',
    label: 'Engineers led',
    detail: 'Backend, frontend, QA and DevOps in one team.',
  },
]

export const FOCUS: readonly string[] = [
  'Claude-native engineering: agent roles, project rules, skills and review loops built into the SDLC',
  'AI-assisted delivery at team scale with Claude, Cursor and GitHub Copilot',
  'Solution architecture for distributed, event-driven and serverless systems on AWS and Azure',
  'Legacy modernization — monolith to microservices to serverless — and leading the teams that do it',
]

export const CREDENTIALS: readonly string[] = [
  'Certified Technical Interviewer',
  'Lead .NET (L4) assessment passed',
  'Senior .NET (L3) assessment passed',
  'AI Advocate · AI-assisted SDLC',
]

export const TOOLCHAIN: readonly string[] = [
  'Claude',
  'Claude Code',
  'Cursor',
  'GitHub Copilot',
]

export const CLOUD: readonly string[] = ['AWS · 6+ years', 'Azure · 3+ years']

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
    period: 'Nov 2020 — Present',
    role: 'Full-stack Engineer, then Development Team Lead (Feb 2022)',
    context:
      'A cloud-native platform giving Limited Partners secure access to financial data, documents and reporting. Over six years it grew from a single web portal into a family of independent applications — Documents, Investor Opportunities and Data Rooms portals — plus an internal platform for finance and operations, including a document posting service and controlled data distribution.',
    highlights: [
      'Led the transformation from a .NET monolith to microservices, then to serverless on AWS.',
      'Designed and implemented 50+ Lambda functions and the distributed backend services around them.',
      'Designed the Data Rooms architecture for secure document sharing.',
      'Migrated the backend from .NET to Node.js / TypeScript and the database from MSSQL to PostgreSQL, including the data-migration strategy.',
      'Cut response times by up to 40% and infrastructure cost by about 30%; kept unit-test coverage above 80%.',
      'Introduced AI-assisted SDLC practices with Claude, Cursor and GitHub Copilot across the team.',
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
    team: '~10 · backend, frontend, QA, DevOps',
  },
  {
    id: 'reporting-engine',
    title: 'Banking reporting engine',
    domain: 'Banking · reporting & notifications',
    period: '2017',
    role: 'Senior Software Engineer · Team Lead',
    context:
      'A large, secure reporting platform of 40+ interconnected services, aggregating and processing financial data from multiple internal banking systems for business and analytics teams.',
    highlights: [
      'Led development and support of reporting components and services.',
      'Built data-processing and report-generation pipelines across internal systems.',
      'Raised reliability of legacy components through refactoring and tests.',
    ],
    stack: ['C#', 'VB.NET', 'ASP.NET Web API 2', 'OData', 'WCF', 'NUnit'],
  },
  {
    id: 'call-tracking',
    title: 'Call tracking & reporting',
    domain: 'Property advertising · analytics',
    period: 'Jun 2019 — Jun 2020',
    role: 'Development Team Leader · Key Developer',
    context:
      'Call analytics for property advertisements: answered, missed and voicemail-redirected calls reported back to advertisers, with the platform integrated into an external call-tracking vendor.',
    highlights: [
      'Designed the architecture for the proof of concept and the MVP delivery plan.',
      'Led a team of ~9 engineers and coordinated cross-team work.',
      'Fully refactored the reporting engine and built new call-data reports.',
    ],
    stack: ['ASP.NET MVC 5', '.NET Core', 'Web API', 'React', 'MSSQL'],
    team: '~9 engineers',
  },
]
