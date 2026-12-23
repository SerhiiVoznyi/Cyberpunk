import { type Locale, LOCALE_META } from './locale'

/** Word forms by CLDR category. English needs `one` and `other`; Ukrainian and Polish add `few` and `many`. */
export type PluralForms = { other: string } & Partial<Record<Intl.LDMLPluralRule, string>>

/** Picks the form of a word that goes with a count, by the language's own rules. */
export const pluralizer = (locale: Locale) => {
  const rules = new Intl.PluralRules(LOCALE_META[locale].intl)
  return (count: number, forms: PluralForms) => forms[rules.select(count)] ?? forms.other
}
