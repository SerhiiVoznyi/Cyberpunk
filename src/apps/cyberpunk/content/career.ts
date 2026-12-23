import { artbookMessages } from '@cyberpunk/i18n/messages'

import type { CorpId } from './corps'

/** Career facts: ids, corps, titles and stacks here; the words in `i18n/<locale>.ts`. */
const TEXT = artbookMessages.get().career

export type Employer = {
  corp: CorpId
  location: string
  period: string
  /** Most recent first; job titles stay in English in every language. */
  roles: readonly string[]
  highlights: readonly string[]
}

type ProjectId = keyof typeof TEXT.projects

export type Project = {
  /** Also names the emblem at `/assets/art/projects/{id}.webp`. */
  id: ProjectId
  customer: CorpId
  title: string
  domain: string
  /** Empty when it is not shown, like `role` and `team`. */
  period: string
  role: string
  context: string
  highlights: readonly string[]
  stack: readonly string[]
  team: string
}

export type Metric = {
  value: string
  label: string
  detail: string
}

export type RecordGroup = {
  title: string
  items: readonly string[]
}

export const EMPLOYERS: readonly Employer[] = [
  {
    corp: 'arasaka',
    roles: ['Lead Software Engineer', 'Senior Software Engineer'],
    ...TEXT.employers.lead,
  },
  { corp: 'militech', roles: ['Senior Software Developer'], ...TEXT.employers.banking },
  {
    corp: 'arasaka',
    roles: ['Senior Software Engineer · Key Developer'],
    ...TEXT.employers.loans,
  },
]

const project = (
  id: ProjectId,
  customer: CorpId,
  stack: readonly string[],
): Project => ({ id, customer, ...TEXT.projects[id], stack })

export const PROJECTS: readonly Project[] = [
  project('investment-platform', 'nightCorp', [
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
  project('website-builder', 'kangTao', ['React', 'Redux', 'Jest', 'SCSS', 'Java', 'AEM']),
  project('call-tracking', 'ziggurat', [
    'ASP.NET MVC 5',
    '.NET Core',
    'Web API',
    'WCF',
    'WPF',
    'React',
    'Sass',
    'MSSQL',
  ]),
  project('accounts-web', 'zetatech', [
    'ASP.NET Core 2.1',
    'Angular 6+',
    'TypeScript',
    'CQRS',
    'DDD',
    'AS/400',
  ]),
  project('accounts-automation', 'zetatech', [
    'ASP.NET Core 2.1',
    'Entity Framework',
    'Rebus',
    'xUnit',
    'Moq',
    'Serilog',
  ]),
  project('reporting-engine', 'kangTao', [
    'C#',
    'VB.NET',
    'ASP.NET Web API 2',
    'OData',
    'WCF',
    'NUnit',
  ]),
  project('fx-trading', 'kangTao', ['C#', 'VB.NET', '.NET Framework']),
  project('learning-suite', 'arasaka', [
    'ASP.NET MVC',
    'C#',
    'Entity Framework',
    'React',
    'Sass',
  ]),
  project('assessment', 'arasaka', ['.NET', 'C#', 'Apache Kafka']),
  project('payments', 'petrochem', [
    'ASP.NET Web API',
    'Node.js',
    'Express',
    'AngularJS',
    'MySQL',
    'NHibernate',
    'xUnit',
  ]),
]

export const IMPACT_HEADLINE = TEXT.impactHeadline

export const IMPACT_INTRO = TEXT.impactIntro

export const IMPACT: readonly Metric[] = [
  { value: '99.9%+', ...TEXT.impact.availability },
  { value: '−40%', ...TEXT.impact.response },
  { value: '~30%', ...TEXT.impact.cost },
  { value: '50+', ...TEXT.impact.lambdas },
  { value: '80%+', ...TEXT.impact.coverage },
  { value: '~10', ...TEXT.impact.team },
]

export const IMPACT_RECORD: readonly RecordGroup[] = TEXT.impactRecord
