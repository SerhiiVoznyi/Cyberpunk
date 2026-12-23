import type { SharedMessages } from './i18n/messages/en'

// Free of the active language, so the build plugins can describe the site in any of them.

/** Whole calendar years since `year`, computed when the page opens. */
export const yearsSince = (year: number) => new Date().getFullYear() - year

/** Start years; every "N+ years" figure on the site is computed from them. */
export const SINCE = { career: 2014, aws: 2020, azure: 2023 } as const

/** Account names, shown as link text; `links` are built from them. */
const handles = {
  email: 'serhiivoznyi@gmail.com',
  linkedIn: 'serhii-voznyi',
  gitHub: 'SerhiiVoznyi',
  telegram: 'serhii_voznyi',
} as const

export const buildProfileFacts = ({ profile, years }: SharedMessages) => {
  const experience = years(yearsSince(SINCE.career))
  return {
    ...profile,
    name: 'Serhii Voznyi',
    firstName: 'Serhii',
    lastName: 'Voznyi',
    experience,
    summary: profile.summary(experience),
    handles,
    links: {
      linkedIn: `https://www.linkedin.com/in/${handles.linkedIn}/`,
      gitHub: `https://github.com/${handles.gitHub}`,
      email: `mailto:${handles.email}`,
      telegram: `https://t.me/${handles.telegram}`,
    },
  } as const
}
