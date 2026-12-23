import type { Locale } from '../src/shared/i18n/locale'

export type TranslatedLocale = Exclude<Locale, 'en'>

/**
 * The visible text of `index.html` by language. `en` must match the file word for word (line breaks
 * aside); a build fails when it does not. Longer phrases come before shorter ones they contain.
 */
export const HTML_TEXT: readonly Record<Locale, string>[] = [
  {
    en: 'Serhii Voznyi — principal AI-driven engineer helping businesses with AI transformation: strategy, AI-ready architecture on AWS and Azure, and AI-assisted engineering teams.',
    uk: 'Serhii Voznyi, Principal AI-Driven Engineer. Допомагаю бізнесу з ШІ-трансформацією: стратегія, готова до ШІ архітектура на AWS та Azure і команди, що розробляють разом зі ШІ.',
    pl: 'Serhii Voznyi, Principal AI-Driven Engineer. Pomagam firmom w transformacji AI: strategia, architektura gotowa na AI w AWS i Azure oraz zespoły inżynierskie wspierane przez AI.',
  },
  {
    en: 'AI transformation that ships to production: strategy, AI-ready architecture on AWS and Azure, and AI-assisted engineering teams.',
    uk: 'ШІ-трансформація, що доходить до продакшену: стратегія, готова до ШІ архітектура на AWS та Azure і команди, що розробляють разом зі ШІ.',
    pl: 'Transformacja AI, która trafia na produkcję: strategia, architektura gotowa na AI w AWS i Azure oraz zespoły inżynierskie wspierane przez AI.',
  },
  {
    en: 'AI Champion: driving impactful solutions with AI. A Claude Certified Solution Architect badge beside a climber on a summit above the clouds.',
    uk: 'AI Champion: рішення зі ШІ, що дають результат. Значок Claude Certified Solution Architect поруч з альпіністом на вершині над хмарами.',
    pl: 'AI Champion: rozwiązania z AI, które przynoszą efekty. Odznaka Claude Certified Solution Architect obok wspinacza na szczycie ponad chmurami.',
  },
  {
    en: 'I help businesses turn AI into working delivery: AI adoption strategy, AI-ready architecture on AWS and Azure, and AI-assisted engineering teams, backed by 12+ years in fintech and banking. Based in Wrocław, Poland.',
    uk: 'Допомагаю бізнесу перетворити ШІ на робочий результат: стратегія впровадження ШІ, готова до ШІ архітектура на AWS та Azure і команди, що розробляють разом зі ШІ. За плечима 12+ років у фінтеху та банкінгу. Живу у Вроцлаві, Польща.',
    pl: 'Pomagam firmom zamienić AI w działające rozwiązania: strategia wdrażania AI, architektura gotowa na AI w AWS i Azure oraz zespoły inżynierskie wspierane przez AI. Za mną 12+ lat w fintechu i bankowości. Mieszkam we Wrocławiu.',
  },
  {
    en: 'This site needs JavaScript to render. Without it, read the',
    uk: 'Цьому сайту потрібен JavaScript. Без нього читайте',
    pl: 'Ta strona wymaga JavaScriptu. Bez niego można przeczytać',
  },
  {
    en: 'plain-text site guide</a>, which links every blog post as markdown, or browse the',
    uk: 'текстовий путівник сайтом</a> (англійською) з усіма статтями у форматі markdown або перегляньте',
    pl: 'tekstowy przewodnik po stronie</a> (po angielsku) ze wszystkimi artykułami w formacie markdown albo przejrzeć',
  },
  { en: '>sitemap</a>', uk: '>мапу сайту</a>', pl: '>mapę strony</a>' },
  { en: 'Contact: <a', uk: 'Контакти: <a', pl: 'Kontakt: <a' },
  { en: '"AI transformation",', uk: '"ШІ-трансформація",', pl: '"Transformacja AI",' },
  {
    en: '"AI adoption strategy",',
    uk: '"Стратегія впровадження ШІ",',
    pl: '"Strategia wdrażania AI",',
  },
  {
    en: '"AI-assisted software engineering",',
    uk: '"Розробка ПЗ за допомогою ШІ",',
    pl: '"Inżynieria oprogramowania wspierana przez AI",',
  },
  {
    en: '"Software architecture",',
    uk: '"Архітектура програмного забезпечення",',
    pl: '"Architektura oprogramowania",',
  },
  { en: '"Fintech and banking"', uk: '"Фінтех і банкінг"', pl: '"Fintech i bankowość"' },
]
