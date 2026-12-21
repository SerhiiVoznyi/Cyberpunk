/** Whole calendar years since `year`, computed when the page opens. */
export const yearsSince = (year: number) => new Date().getFullYear() - year

/** "N+ years" since `year`. */
export const yearsLabel = (year: number) => `${yearsSince(year)}+ years`

/** Start years; every "N+ years" figure on the site is computed from them. */
export const SINCE = { career: 2014, aws: 2020, azure: 2023 } as const

const experience = yearsLabel(SINCE.career)

/** Account names, shown as link text; `links` are built from them. */
const handles = {
  email: 'serhiivoznyi@gmail.com',
  linkedIn: 'serhii-voznyi',
  gitHub: 'SerhiiVoznyi',
  telegram: 'serhii_voznyi',
} as const

/** Profile facts every app shares. App-specific flavour stays in the app's own content. */
export const PROFILE_FACTS = {
  name: 'Serhii Voznyi',
  firstName: 'Serhii',
  lastName: 'Voznyi',
  role: 'Principal AI-Driven Engineer',
  title: 'AI transformation for business · AWS, Azure, .NET',
  location: 'Wrocław, Poland',
  experience,
  summary: `Principal AI-driven engineer. I help businesses turn AI into working delivery — strategy, architecture and AI-assisted engineering teams on AWS and Azure — backed by ${experience} in fintech and banking.`,
  availability: {
    status: 'Open to AI transformation engagements',
    statement:
      'Alongside my current role, I take on a small number of AI transformation engagements.',
    invitation:
      'If your business is planning an AI adoption initiative, modernizing a platform for AI, or scaling AI-assisted engineering across teams, send a short outline of the context and we can discuss it.',
  },
  handles,
  links: {
    linkedIn: `https://www.linkedin.com/in/${handles.linkedIn}/`,
    gitHub: `https://github.com/${handles.gitHub}`,
    email: `mailto:${handles.email}`,
    telegram: `https://t.me/${handles.telegram}`,
  },
} as const
