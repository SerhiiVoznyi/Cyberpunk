import { pluralizer } from '@/shared/i18n/plural'

import type { LandingMessages } from './en'

const plural = pluralizer('pl')

const text: LandingMessages = {
  common: {
    newTab: '(otwiera się w nowej karcie)',
    tags: 'Tagi',
    homeLink: (name) => `${name}, strona główna`,
    edition: 'Otwórz edycję Cyberpunk',
    readingTime: (minutes) => `${minutes} min czytania`,
  },
  home: {
    metaTitle: 'transformacja AI',
    metaDescription:
      'Serhii Voznyi pomaga firmom w transformacji AI: strategia wdrażania AI, architektura gotowa na AI w AWS i Azure oraz zespoły inżynierskie wspierane przez AI.',
    nav: {
      work: 'Projekty',
      services: 'Usługi',
      approach: 'Podejście',
      contact: 'Kontakt',
    },
    header: {
      motto: 'analiza · projekt · wdrożenie',
      navLabel: 'Główna nawigacja',
      menuOpen: 'Otwórz menu',
      menuTitle: 'Menu',
      menuClose: 'Zamknij menu',
      menuNavLabel: 'Strona',
      blog: 'Blog',
    },
    contact: { label: 'Rozpocznij rozmowę', telegram: 'Napisz na Telegramie' },
    hero: {
      title: { accent: 'AI', rest: 'Champion' },
      tagline: { before: 'Rozwiązania z ', accent: 'AI', after: ', które przynoszą efekty' },
      action: 'Zobacz moje podejście',
      pillars: {
        strategist: {
          title: 'Strateg AI',
          body: 'Zamieniam wizję w inteligentne rozwiązania',
        },
        innovator: {
          title: 'Innowator',
          body: 'Rozwiązuję złożone problemy z pomocą AI',
        },
        enabler: {
          title: 'Mentor',
          body: 'Wzmacniam zespoły i wspieram wdrażanie AI',
        },
        results: {
          title: 'Nastawienie na wynik',
          body: 'Dostarczam mierzalny efekt biznesowy',
        },
      },
      motto: {
        before: 'Odpowiedzialne ',
        accent: 'AI',
        after:
          ' w praktyce: jasna strategia, solidna platforma i zespoły, które dobrze z niego korzystają.',
      },
      factsLabel: 'W skrócie',
      facts: {
        experience: 'Doświadczenie',
        cloud: 'Chmura',
        toolchain: 'Narzędzia AI',
        toolchainHeadline: 'Claude w centrum',
        credentials: 'Kwalifikacje',
        credentialsHeadline: 'Certyfikowany architekt',
      },
    },
    proof: {
      kicker: 'Wyniki',
      title: 'Architektura i przywództwo zmierzone na produkcji',
    },
    services: {
      kicker: 'Jak pomagam',
      title: 'Doświadczone wsparcie tam, gdzie transformacja AI utyka',
      intro:
        'Pracuję z kadrą zarządzającą i zespołami inżynierskimi, wokół systemów, które już u Państwa działają. Większość projektów zaczyna się w jednym z trzech miejsc. Proszę wybrać jedno z nich i sprawdzić, dlaczego ma znaczenie i co zyska firma.',
      labels: {
        cause: 'Skąd się to bierze',
        importance: 'Dlaczego to ważne',
        value: 'Jaką wartość daje to firmie',
        points: 'Co Państwo otrzymują',
      },
      items: {
        strategy: {
          title: 'Strategia i mapa drogowa AI',
          teaser: 'Gdzie AI zwróci się najszybciej',
          body: 'Oceniam, gdzie AI opłaci się w wytwarzaniu oprogramowania i operacjach, wcześnie nazywam ryzyka i zamieniam wnioski w uporządkowaną mapę drogową, którą zespoły mogą prowadzić same.',
          cause:
            'AI zwykle pojawia się jako rozproszone pilotaże: każdy zespół próbuje narzędzia na własną rękę, bez wspólnego spojrzenia na wartość, koszt i ryzyko. Dema robią wrażenie, ale nikt nie odpowiada za drogę od eksperymentu do produkcji, więc na tym etapie wszystko staje.',
          importance:
            'Bez uporządkowanego planu budżet idzie za najgłośniejszym pomysłem, a nie za najcenniejszym. Pytania o ryzyko i zgodność z przepisami wypływają późno, gdy odpowiedzi są już kosztowne. W branżach regulowanych właśnie na tym często kończą się inicjatywy AI.',
          value:
            'Inwestycje trafiają tam, gdzie AI zwróci się najszybciej, każda inicjatywa ma właściciela i miarę sukcesu, a ryzykiem zajmujemy się z góry. Dzięki temu z pilotaży powstają systemy produkcyjne, a nie prezentacje.',
          points: [
            'Ocena możliwości i gotowości',
            'Mapa drogowa z priorytetami, kosztami i właścicielami',
            'Zasady nadzoru i kontrola człowieka',
          ],
        },
        architecture: {
          title: 'Architektura gotowa na AI',
          teaser: 'Platforma, na której AI może polegać',
          body: 'Projektuję platformy w AWS i Azure, na których mogą polegać obciążenia AI, i planuję stopniową modernizację starszych systemów, które stoją na drodze.',
          cause:
            'Funkcje AI potrzebują czystych danych, niezawodnych API i miejsca do skalowania, a wiele firm działa na monolitach i starych bazach danych, których nigdy z tą myślą nie budowano. Wąskim gardłem rzadko jest model. Jest nim platforma pod spodem.',
          importance:
            'AI doczepione do kruchej platformy oznacza więcej awarii, większe opóźnienia i wyższe rachunki za chmurę. Każde nowe zastosowanie staje się jednorazową integracją, aż w końcu to stary system dyktuje tempo całej firmie.',
          value:
            'Nowe zastosowania AI korzystają z gotowej platformy, zamiast zaczynać od zera. Platforma pozostaje dostępna i bezpieczna przy rosnącym obciążeniu, a modernizacja postępuje krok po kroku, podczas gdy firma działa bez przerwy.',
          points: [
            'Docelowa architektura rozproszona, zdarzeniowa i serverless',
            'Etapowa droga od monolitu przez mikroserwisy do serverless',
            'Dostępność, koszty i bezpieczeństwo uwzględnione od początku',
          ],
        },
        enablement: {
          title: 'Inżynieria wspierana przez AI',
          teaser: 'Jeden sposób pracy z AI w zespołach',
          body: 'Wprowadzam Claude, Cursora i GitHub Copilot do codziennej pracy zespołów: ze wspólnymi zasadami i weryfikacją przez człowieka zamiast przypadkowego promptowania.',
          cause:
            'Claude, Cursor czy GitHub Copilot trafiają do zespołów za sprawą pojedynczych programistów. Każdy promptuje inaczej, jakość zmienia się z pull requestu na pull request, a recenzenci nie wiedzą, co napisało AI ani jak to sprawdzono.',
          importance:
            'Doraźne użycie rodzi nowe ryzyka dla jakości i bezpieczeństwa, a przyspieszenie zostaje przy kilku entuzjastach zamiast w całym zespole. Czego kierownictwo nie widzi, tego nie zmierzy ani nie przeskaluje.',
          value:
            'Cały zespół pracuje z AI w ten sam sposób, jakość w code review jest przewidywalna, a kierownictwo widzi, gdzie AI pomaga i gdzie decyzje pozostają po stronie ludzi.',
          points: [
            'Role agentów, zasady projektu i umiejętności',
            'Weryfikacja przez człowieka wbudowana w SDLC',
            'Wdrożenie i coaching zespołów',
          ],
        },
      },
    },
    work: {
      kicker: 'Wybrane projekty',
      title: 'Platformy, które zaprojektowałem, zmodernizowałem i poprowadziłem',
      intro:
        'Architektura, modernizacja i zespoły, które je realizują: w fintechu, bankowości i nie tylko. Nazwy klientów chroni NDA, a praca i wyniki są prawdziwe.',
      featured: 'Główne studium przypadku',
      focus: 'Za co odpowiadałem',
      stack: 'Technologie',
      team: 'Zespół',
    },
    approach: {
      kicker: 'Podejście',
      title: 'Od pierwszej oceny do AI w skali całej firmy',
      intro:
        'Każdy projekt przechodzi te same cztery kroki, dopasowane do firmy. Każdy kończy się czymś konkretnym, więc następna decyzja opiera się na faktach, a nie na slajdach.',
      outcomeLabel: 'Co pozostaje po tym kroku',
      steps: {
        assess: {
          title: 'Ocena',
          body: 'Poznajemy cele, systemy, dane i zespoły. Znajdujemy możliwości AI warte finansowania i ryzyka, które trzeba nazwać.',
          outcome: 'Lista możliwości, ryzyk i ocena gotowości z ustalonymi priorytetami.',
        },
        design: {
          title: 'Projekt',
          body: 'Kształtujemy docelową architekturę, model pracy i zabezpieczenia oraz ustalamy, jak zmierzymy sukces.',
          outcome: 'Docelowa architektura i mapa drogowa z uzgodnionymi miarami sukcesu.',
        },
        enable: {
          title: 'Uruchomienie',
          body: 'Budujemy z zespołem pierwszy działający fragment, wprowadzamy pracę z AI i przekazujemy zasady, dzięki którym się utrwali.',
          outcome: 'Pierwszy działający fragment i zespół, do którego należy cały proces.',
        },
        scale: {
          title: 'Skalowanie',
          body: 'Rozszerzamy to, co działa, na kolejne zespoły i platformy, śledzimy efekty i zostawiamy weryfikację ludziom.',
          outcome: 'Sprawdzone praktyki, które zespoły mogą rozwijać samodzielnie.',
        },
      },
    },
    writing: { kicker: 'Artykuły' },
    contactBand: {
      kicker: 'Kontakt',
      title: 'Porozmawiajmy o transformacji AI w Państwa firmie',
      statement:
        'Równolegle z obecną pracą prowadzę jednocześnie tylko kilka projektów transformacji AI.',
      invitation:
        'Planują Państwo wdrożenie AI, modernizację platformy pod AI albo skalowanie inżynierii wspieranej przez AI na kolejne zespoły? Proszę przesłać krótki opis kontekstu, a wspólnie ustalimy, od czego zacząć.',
      emailLead: 'Można też napisać bezpośrednio na',
    },
    backToTop: 'Do góry',
    footer: {
      tagline: 'Pomagam firmom przeprowadzić AI od pilotażu do wdrożenia produkcyjnego.',
      exploreLabel: 'Na stronie',
      connectLabel: 'Kontakt',
      work: 'Wybrane projekty',
      emailLabel: 'E-mail',
      copy: {
        label: 'Skopiuj adres e-mail',
        done: 'Adres e-mail skopiowany',
        failed: 'Nie udało się skopiować automatycznie. Adres jest zaznaczony.',
      },
      edition: {
        lead: 'A może coś głośniejszego?',
        body: 'Ten sam inżynier i ta sama praca, tym razem jako komiksowy artbook w stylu Cyberpunk 2077.',
      },
    },
  },
  blog: {
    title: 'Blog',
    kicker: 'Blog',
    heading: 'Notatki z praktyki: AI, architektura i dostarczanie',
    intro: (experience) =>
      `Praktyczne lekcje, za którymi stoi ${experience} budowania i utrzymywania systemów produkcyjnych: wdrażanie AI w zespołach inżynierskich, odporne platformy w AWS i Azure oraz ludzka strona tworzenia oprogramowania.`,
    description:
      'Serhii Voznyi o wdrażaniu AI w zespołach inżynierskich, odpornej architekturze chmurowej, analizie incydentów i ludzkiej stronie tworzenia oprogramowania.',
    read: 'Czytaj artykuł',
    status: (shown, total) =>
      `Pokazano ${shown} z ${total} ${plural(total, { one: 'artykułu', other: 'artykułów' })}`,
    loadMore: 'Pokaż więcej artykułów',
    empty: 'Nie ma jeszcze artykułów.',
    emptyTag: 'Nie ma jeszcze artykułów z tym tagiem.',
    showAll: 'Pokaż wszystkie artykuły',
    error: 'Nie udało się wczytać artykułów. Proszę sprawdzić połączenie i spróbować ponownie.',
    retry: 'Spróbuj ponownie',
    latest: { title: 'Najnowsze artykuły', all: 'Wszystkie artykuły' },
    edition: 'Czytaj w edycji Cyberpunk',
    filter: {
      label: 'Filtruj według tagu',
      all: 'Wszystkie',
      count: (count) =>
        plural(count, {
          one: 'artykuł',
          few: 'artykuły',
          many: 'artykułów',
          other: 'artykułu',
        }),
    },
  },
  post: {
    pagerLabel: 'Inne artykuły',
    newer: 'Nowszy artykuł',
    older: 'Starszy artykuł',
    related: 'Powiązane artykuły',
    loading: 'Wczytywanie artykułu',
    error: 'Nie udało się wczytać artykułu. Proszę sprawdzić połączenie i spróbować ponownie.',
    untranslated:
      'Ten artykuł nie ma jeszcze tłumaczenia, więc poniżej jest oryginał po angielsku.',
    missing: {
      title: 'Nie znaleziono artykułu',
      text: 'Pod tym adresem nie ma artykułu. Mógł zostać przeniesiony albo w linku jest błąd.',
    },
  },
  notFound: {
    title: 'Nie znaleziono strony',
    text: 'Szukana strona nie istnieje albo została przeniesiona.',
    home: 'Wróć na stronę główną',
    blog: 'Czytaj blog',
  },
  appearance: {
    buttonLabel: (theme) => `Język i wygląd, obecny motyw: ${theme}`,
    title: 'Język i wygląd',
    close: 'Zamknij ustawienia języka i wyglądu',
    language: 'Język',
    intro: 'Tutaj można zmienić wygląd strony. Gotowy motyw zostanie zapamiętany na tym urządzeniu.',
    legend: 'Motyw',
    themes: {
      system: {
        label: 'Systemowy',
        short: 'Systemowy',
        description: 'Jak na urządzeniu: jasny lub ciemny.',
      },
      light: {
        label: 'Jasny',
        short: 'Jasny',
        description: 'Szarości i spokojny błękit na jasnym tle.',
      },
      dark: {
        label: 'Ciemny',
        short: 'Ciemny',
        description: 'Granat i błękit do pracy przy słabym świetle.',
      },
      cyberpunk: {
        label: 'Cyberpunk 2077',
        short: 'Cyberpunk',
        description: 'Czerń Night City, sygnałowa żółć i cyjan.',
      },
      custom: {
        label: 'Własny',
        short: 'Własny',
        description: 'Trzy dowolnie wybrane kolory.',
      },
    },
    custom: {
      legend: 'Własne kolory',
      roles: {
        background: { label: 'Tło', hint: 'Strona' },
        primary: { label: 'Główny', hint: 'Przyciski i linki' },
        accent: { label: 'Akcent', hint: 'Wyróżnienia i pasy' },
      },
      session: 'Własne kolory są przechowywane tylko do końca sesji przeglądarki.',
      reset: 'Przywróć własne kolory',
    },
    adjustments: {
      text: 'Tekst ustawiono na czystą biel lub czerń, aby był czytelny na tym tle.',
      primary: 'Kolor główny skorygowano, aby przyciski i linki były czytelne.',
      accent: 'Akcent skorygowano, aby wyróżnienia na pasach były czytelne.',
    },
    display: {
      legend: 'Tekst i układ',
      intro: 'Działa z każdym motywem i jest zapamiętywane na tym urządzeniu.',
      reset: 'Przywróć tekst i układ',
      themeDefault: 'Zgodnie z motywem',
      systemFont: 'Czcionka systemowa',
      size: {
        legend: 'Rozmiar tekstu',
        options: { sm: 'Mały', md: 'Domyślny', lg: 'Duży', xl: 'Bardzo duży' },
      },
      heading: 'Czcionka nagłówków',
      body: 'Czcionka tekstu',
      leading: {
        legend: 'Odstępy między wierszami',
        options: { compact: 'Zwarte', normal: 'Domyślne', relaxed: 'Luźne' },
      },
      corners: {
        legend: 'Narożniki',
        options: {
          theme: 'Zgodnie z motywem',
          rounded: 'Zaokrąglone',
          soft: 'Miękkie',
          sharp: 'Ostre',
        },
      },
      motion: {
        legend: 'Animacje',
        options: { system: 'Jak na urządzeniu', reduce: 'Ogranicz ruch' },
      },
    },
    hint: {
      title: 'Można to dopasować.',
      body: 'Motyw Cyberpunk 2077, inne czcionki albo większy tekst.',
      action: 'Wypróbuj',
      dismiss: 'Zamknij',
    },
  },
}

export default text
