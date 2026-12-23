import { pluralizer } from '../plural'

const plural = pluralizer('en')

const text = {
  /** "12+ years"; the count is computed from `SINCE`, never typed. */
  years: (count: number) => `${count}+ ${plural(count, { one: 'year', other: 'years' })}`,
  profile: {
    role: 'Principal AI-Driven Engineer',
    title: 'AI transformation for business · AWS, Azure, .NET',
    location: 'Wrocław, Poland',
    summary: (experience: string) =>
      `Principal AI-driven engineer. I help businesses turn AI into working delivery — strategy, architecture and AI-assisted engineering teams on AWS and Azure — backed by ${experience} in fintech and banking.`,
    availability: {
      status: 'Open to AI transformation engagements',
      statement:
        'Alongside my current role, I take on a small number of AI transformation engagements.',
      invitation:
        'If your business is planning an AI adoption initiative, modernizing a platform for AI, or scaling AI-assisted engineering across teams, send a short outline of the context and we can discuss it.',
    },
  },
  trackRecord: {
    impactIntro:
      'Measured on one modernization I led: a global investment platform taken from a legacy .NET monolith to microservices, then to serverless AWS on Node.js and TypeScript.',
    impact: {
      availability: {
        label: 'Availability',
        detail: 'Held with blue-green deployments and data replication.',
      },
      response: {
        label: 'Response time',
        detail: 'From about 800 ms to 300 ms with caching and CQRS.',
      },
      cost: {
        label: 'Lower infrastructure cost',
        detail: 'Always-on compute moved to serverless.',
      },
      lambdas: {
        label: 'Lambda functions',
        detail: 'Designed and shipped across the distributed backend.',
      },
      coverage: {
        label: 'Unit-test coverage',
        detail: 'Held through every migration step.',
      },
      team: {
        label: 'Engineers led',
        detail: 'One cross-functional team: backend, frontend, QA and DevOps.',
      },
    },
    credentials: {
      claude: 'Claude Certified Solution Architect',
      interviewer: 'Certified Technical Interviewer',
      dotnet: 'Lead .NET (L4) assessment passed',
    },
    domains: {
      fintech: 'Fintech',
      banking: 'Banking',
      assets: 'Asset management',
      enterprise: 'Enterprise',
    },
    caseStudies: {
      'investment-platform': {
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
        team: 'Cross-functional team of ~10: backend, frontend, QA and DevOps',
      },
      'reporting-engine': {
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
        team: '',
      },
      'call-tracking': {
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
        team: 'Engineering team of ~9',
      },
    },
  },
  /** Labels for post tags; a tag without one shows as it is. English shows every tag as it is. */
  tags: {} as Readonly<Record<string, string>>,
}

export type SharedMessages = typeof text

export default text
