import { PROFILE_FACTS } from './profile'

/** A page's document title: the page name, then the site owner. */
export const pageTitle = (title: string) => `${title} — ${PROFILE_FACTS.name}`
