import { PROFILE_FACTS, SINCE, yearsLabel } from '@/shared/profile'
import { artbookMessages } from '@cyberpunk/i18n/messages'

const TEXT = artbookMessages.get().profile

export type StackGroup = {
  area: string
  items: readonly string[]
}

export const PROFILE = {
  ...PROFILE_FACTS,
  handle: 'SERHII-VOZNYI#1991',
  about: TEXT.about,
  careerSummary: TEXT.careerSummary,
  values: TEXT.values,
  focus: TEXT.focus,
  stack: ['Claude', 'C#', '.NET', 'TypeScript', 'AWS', 'Azure'],
  stackGroups: [
    {
      area: TEXT.stackAreas.ai,
      items: [
        'Claude',
        'Claude Code',
        'Cursor',
        'GitHub Copilot',
        'Agentic workflows',
        'Context engineering',
      ],
    },
    { area: TEXT.stackAreas.languages, items: ['C#', 'TypeScript', 'JavaScript', 'VB.NET'] },
    { area: '.NET', items: ['.NET 5–10', 'ASP.NET Core', 'Web API', 'Entity Framework'] },
    {
      area: `AWS · ${yearsLabel(SINCE.aws)}`,
      items: [
        'Lambda',
        'API Gateway',
        'DynamoDB',
        'S3',
        'SQS / SNS',
        'Aurora / RDS',
        'Fargate',
        'CloudWatch',
      ],
    },
    {
      area: `Azure · ${yearsLabel(SINCE.azure)}`,
      items: ['AKS', 'Container Apps', 'Service Bus', 'Cosmos DB', 'Azure SQL'],
    },
    {
      area: TEXT.stackAreas.frontEnd,
      items: ['React', 'Angular', 'Node.js', 'Sass', 'Mantine'],
    },
    {
      area: TEXT.stackAreas.data,
      items: ['SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
    },
    {
      area: TEXT.stackAreas.practices,
      items: ['CQRS', 'Saga', 'DDD', 'TDD / BDD', 'Scrum / Kanban'],
    },
  ] satisfies readonly StackGroup[],
  glance: [
    { label: TEXT.glance.focus, value: TEXT.glance.focusValue },
    { label: TEXT.glance.toolchain, value: 'Claude · Cursor' },
    { label: TEXT.glance.cloud, value: 'AWS · Azure' },
    { label: TEXT.glance.field, value: PROFILE_FACTS.experience },
  ],
  education: TEXT.education,
  languages: TEXT.languages,
  credentials: TEXT.credentials,
  talkAbout: TEXT.talkAbout,
  topics: TEXT.topics,
} as const
