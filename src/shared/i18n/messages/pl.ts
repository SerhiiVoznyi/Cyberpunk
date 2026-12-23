import { pluralizer } from '../plural'
import type { SharedMessages } from './en'

const plural = pluralizer('pl')

const text: SharedMessages = {
  years: (count) =>
    `${count}+ ${plural(count, { one: 'rok', few: 'lata', many: 'lat', other: 'roku' })}`,
  profile: {
    role: 'Principal AI-Driven Engineer',
    title: 'Transformacja AI dla biznesu · AWS, Azure, .NET',
    location: 'Wrocław, Polska',
    summary: (experience) =>
      `Pomagam firmom zamienić AI w działające rozwiązania: strategia, architektura i zespoły inżynierskie wspierane przez AI w AWS i Azure. Za mną ${experience} w fintechu i bankowości.`,
    availability: {
      status: 'Otwarty na projekty transformacji AI',
      statement:
        'Równolegle z obecną pracą przyjmuję niewielką liczbę projektów transformacji AI.',
      invitation:
        'Jeśli Państwa firma planuje wdrożenie AI, modernizację platformy pod AI albo skalowanie inżynierii wspieranej przez AI na kolejne zespoły, proszę przesłać krótki opis kontekstu. Chętnie o tym porozmawiam.',
    },
  },
  trackRecord: {
    impactIntro:
      'Wyniki jednej modernizacji, którą prowadziłem: globalna platforma inwestycyjna przeszła z przestarzałego monolitu .NET na mikroserwisy, a potem na serverless w AWS z Node.js i TypeScriptem.',
    impact: {
      availability: {
        label: 'Dostępność',
        detail: 'Utrzymana dzięki wdrożeniom blue-green i replikacji danych.',
      },
      response: {
        label: 'Czas odpowiedzi',
        detail: 'Z około 800 ms do 300 ms dzięki cache’owaniu i CQRS.',
      },
      cost: {
        label: 'Niższy koszt infrastruktury',
        detail: 'Stale działające zasoby obliczeniowe przeszły na serverless.',
      },
      lambdas: {
        label: 'Funkcji Lambda',
        detail: 'Zaprojektowanych i wdrożonych w rozproszonym backendzie.',
      },
      coverage: {
        label: 'Pokrycie testami jednostkowymi',
        detail: 'Utrzymane na każdym etapie migracji.',
      },
      team: {
        label: 'Inżynierów w zespole',
        detail: 'Jeden zespół interdyscyplinarny: backend, frontend, QA i DevOps.',
      },
    },
    credentials: {
      claude: 'Claude Certified Solution Architect',
      interviewer: 'Certyfikowany rekruter techniczny',
      dotnet: 'Zaliczony assessment Lead .NET (L4)',
    },
    domains: {
      fintech: 'Fintech',
      banking: 'Bankowość',
      assets: 'Zarządzanie aktywami',
      enterprise: 'Enterprise',
    },
    caseStudies: {
      'investment-platform': {
        title: 'Platforma dla Limited Partners',
        domain: 'Globalne inwestycje · zarządzanie aktywami',
        headline:
          'Przeprowadziłem globalną platformę inwestycyjną z monolitu .NET na serverless w AWS i sprawiłem, że zespół na co dzień dostarcza oprogramowanie z pomocą AI.',
        context:
          'Platforma chmurowa, która daje Limited Partners bezpieczny dostęp do danych finansowych, dokumentów i raportów. Z jednego portalu wyrosła rodzina niezależnych aplikacji (portale Documents, Investor Opportunities i Data Rooms) oraz wewnętrzna platforma dla finansów i operacji z usługą publikacji dokumentów i kontrolowaną dystrybucją danych.',
        focus: [
          {
            title: 'Architektura i modernizacja',
            points: [
              'Poprowadziłem przejście z monolitu .NET na mikroserwisy, a następnie na architekturę serverless w AWS.',
              'Przeniosłem backend z .NET na Node.js i TypeScript, bazę danych z MSSQL na PostgreSQL oraz wyznaczyłem strategię migracji danych.',
              'Przyspieszyłem platformę i obniżyłem koszt jej działania: cache, CQRS i serverless zamiast stale działających zasobów.',
            ],
          },
          {
            title: 'Platforma i dane',
            points: [
              'Zaprojektowałem i wdrożyłem 50+ funkcji Lambda oraz otaczające je rozproszone usługi backendowe.',
              'Zaprojektowałem architekturę Data Rooms do bezpiecznego udostępniania dokumentów.',
              'Zapewniłem wysoką dostępność platformy dzięki wdrożeniom blue-green i replikacji danych.',
            ],
          },
          {
            title: 'Praca z AI i przywództwo',
            points: [
              'Wprowadziłem do SDLC praktyki pracy z AI oparte na Claude, Cursorze i GitHub Copilot, co poprawiło tempo, jakość kodu i produktywność.',
              'Zdobyłem wewnętrzne wyróżnienie jako AI Advocate.',
              'Prowadziłem interdyscyplinarny zespół, który tworzy i utrzymuje platformę, z pokryciem testami jednostkowymi powyżej 80% przez wszystkie migracje.',
            ],
          },
        ],
        team: 'Zespół interdyscyplinarny, ~10 osób: backend, frontend, QA i DevOps',
      },
      'reporting-engine': {
        title: 'Silnik raportowania bankowego',
        domain: 'Bankowość · raporty i powiadomienia',
        headline:
          'Odpowiadałem za warstwę raportową bezpiecznej platformy bankowej: od przetwarzania danych po dostarczanie raportów.',
        context:
          'Duża, bezpieczna platforma raportowa złożona z 40+ połączonych usług. Zbiera i przetwarza dane finansowe z wielu wewnętrznych systemów bankowych dla zespołów biznesowych i analitycznych.',
        focus: [
          {
            title: 'Potoki raportowe',
            points: [
              'Zaprojektowałem procesy raportowe w Microsoft Workflow Foundation.',
              'Zbudowałem potoki przetwarzania danych i generowania raportów dla wewnętrznych systemów bankowych.',
              'Uruchomiłem dostarczanie raportów przez FTP/FTPS, SharePoint, e-mail i udziały plikowe.',
            ],
          },
          {
            title: 'Rozwój i niezawodność',
            points: [
              'Kierowałem rozwojem i utrzymaniem komponentów oraz usług raportowych.',
              'Zwiększyłem niezawodność starszych komponentów dzięki refaktoryzacji i testom.',
            ],
          },
        ],
        team: '',
      },
      'call-tracking': {
        title: 'Śledzenie połączeń i raporty',
        domain: 'Reklama nieruchomości · analityka',
        headline:
          'Zaprojektowałem analitykę połączeń dla reklamodawców nieruchomości, od proof of concept po plan dostarczenia MVP, i poprowadziłem zespół, który ją zbudował.',
        context:
          'Analityka połączeń z ogłoszeń nieruchomości: reklamodawcy widzą połączenia odebrane, nieodebrane i przekierowane na pocztę głosową. Platforma jest zintegrowana z zewnętrznym dostawcą śledzenia połączeń.',
        focus: [
          {
            title: 'Architektura i realizacja',
            points: [
              'Zaprojektowałem architekturę proof of concept i plan dostarczenia MVP.',
              'Prowadziłem zespół inżynierów i koordynowałem prace z pozostałymi zespołami.',
              'Dostarczyłem narzędzia do migracji danych i ułatwiłem utrzymanie starszego kodu.',
            ],
          },
          {
            title: 'Raporty i integracja',
            points: [
              'W całości zrefaktoryzowałem silnik raportów i zbudowałem nowe raporty z danych o połączeniach.',
              'Dodałem usługę REST do zestawiania połączeń, zarządzania nimi i pobierania ich danych oraz przebudowałem proces tworzenia ogłoszeń.',
            ],
          },
        ],
        team: 'Zespół ~9 inżynierów',
      },
    },
  },
  tags: {
    ai: 'ai',
    agents: 'agenci',
    aiops: 'aiops',
    architecture: 'architektura',
    burnout: 'wypalenie',
    career: 'kariera',
    'cost-optimization': 'optymalizacja kosztów',
    'distributed-systems': 'systemy rozproszone',
    hiring: 'rekrutacja',
    'incident-management': 'zarządzanie incydentami',
    observability: 'obserwowalność',
    opinion: 'opinia',
    privacy: 'prywatność',
    research: 'badania',
    resilience: 'odporność',
  },
}

export default text
