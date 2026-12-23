---
title: Architektura systemów, które leczą się same
summary: Praktyczny plan systemów, które same wykrywają, diagnozują i naprawiają swoje problemy: health checki, logi z trace’ami, logowanie na żądanie, ponawianie z backoffem i obsługa kolejek dead-letter. Żeby można było spokojnie przespać burzę.
draft: true
---

_(Kropla mądrości w oceanie szaleństwa)_

> **ZASTRZEŻENIE**
>
> „Tak jak nie ma lekarstwa na każdą chorobę, tak nie ma jednego rozwiązania na wszystkie problemy. Czytaj ten artykuł tak, żeby jak najlepiej odpowiadał na twoje własne wyzwania”.

## 1. Wstęp

W dzisiejszym pędzącym i zawsze włączonym cyfrowym świecie awarie i przestoje są kosztowne: i dla portfela, i dla reputacji. Tradycyjnie inżynierowie polegali na ręcznych interwencjach, często wymagających natychmiastowej reakcji przez narzędzia takie jak PagerDuty. Stało się to powszechną, ale coraz bardziej wyczerpującą praktyką w zespołach technicznych. A gdyby systemy potrafiły same wykrywać, diagnozować i naprawiać swoje problemy, bez udziału człowieka i bez alertów w środku nocy? Poznaj systemy, które leczą się same: podejście architektoniczne, które ma szansę zmienić sposób projektowania i utrzymywania oprogramowania odpornego na awarie.

Dla seniorów budujących skalowalne systemy wiedza o tym, jak zaprojektować system samonaprawiający się (SHS), to już nie miły dodatek, lecz konieczność. Systemy stają się coraz bardziej złożone, więc automatyzacja reagująca na awarie z wyprzedzeniem jest kluczowa. W tym artykule przyjrzymy się architekturze takich systemów: głównym komponentom i technikom, dzięki którym działają, oraz temu, jak budować z nimi bardziej niezawodne oprogramowanie. I może przespać burzę\*.

![Osoba śpiąca pod kocem obok komputera](/assets/art/journal/architecture-of-self-healed-systems/image1.webp)

_(\* „Przespać burzę” (sleep through a storm) to idiom o kimś, kto pozostaje spokojny i niewzruszony pośród chaosu, wyzwań lub trudnych sytuacji.)_

## 2. Czym są systemy, które leczą się same (SHS)?

To systemy, które potrafią automatycznie wykrywać problemy lub awarie i naprawiać je bez udziału człowieka. Taki system monitoruje sam siebie, rozpoznaje problem i podejmuje działania, żeby przywrócić normalną pracę [1].

Celem jest ograniczenie przestojów do minimum i zapewnienie ciągłości działania. Najczęściej spotyka się je w oprogramowaniu, sieciach i środowiskach chmurowych.

Przykładów z życia nie brakuje. Choćby **Kubernetes**: popularna platforma orkiestracji kontenerów z funkcjami samonaprawy. Automatycznie restartuje kontenery, które padły, wymienia je, przenosi zadania i zatrzymuje kontenery nieodpowiadające na health checki, co zapewnia wysoką dostępność aplikacji chmurowych [2].

Innym przykładem jest **Netflix Chaos Monkey**. Netflix stworzył narzędzie **Chaos Monkey** w ramach szerszego pakietu „Simian Army”. Losowo wyłącza ono maszyny wirtualne i kontenery na produkcji, żeby upewnić się, że systemy same wykryją awarię i wrócą do działania bez udziału człowieka [3].

**Inicjatywa autonomic computing firmy IBM**: IBM rozwija technologie samonaprawy w ramach inicjatywy **autonomic computing**, w której systemy potrafią same się konfigurować, optymalizować i leczyć. Na przykład oprogramowanie IBM **Tivoli Monitoring** pomaga zarządzać wydajnością i automatycznie naprawia problemy z konfiguracją, żeby utrzymać system w zdrowiu.

Te wdrożenia pokazują, jak samonaprawa zapewnia odporność, ogranicza przestoje i zmniejsza potrzebę ręcznych interwencji we współczesnej infrastrukturze i aplikacjach. Pytanie brzmi, jak zbudować taki system samodzielnie, i właśnie w tym chcę ci pomóc.

![Rysunek osoby patrzącej na ekran komputera](/assets/art/journal/architecture-of-self-healed-systems/image2.webp)

**Źródła**

1. Shaan Ray, “What Is A Self Healing System?”, URL: <https://hackernoon.com/self-healing-system-concept-explained-ot6r3w8w>
2. Why you need Kubernetes and what it can do. URL: <https://kubernetes.io/docs/concepts/overview/#why-you-need-kubernetes-and-what-can-it-do>
3. Netflix Chaos Monkey GitHub Repository: URL: <https://github.com/Netflix/chaosmonkey>

## 3. Kluczowe koncepcje architektoniczne

Żeby wyzdrowieć, najpierw trzeba przyznać, że coś jest nie tak. Ta sama zasada dotyczy systemów komputerowych: muszą umieć analizować siebie i monitorować swój stan. Zdolność do samoanalizy to podstawowy wymóg każdego systemu, który ma leczyć się sam.

### 3.1. Samoanaliza i monitorowanie stanu

Koncepcje „Health Check” i „Heartbeat” są dobrze znane, a wiele frameworków oferuje gotowe implementacje, na przykład health checki w ASP.NET Core [1]. Wbudowując mechanizmy samoweryfikacji, zyskujesz pewność, że system jest poprawnie skonfigurowany, ma potrzebne uprawnienia i dostępy oraz może działać bez błędów.

Zależnie od wymagań warto zaimplementować zarówno prostą, jak i rozszerzoną wersję health checka. Prostą i szybką można uruchomić tuż przed główną logiką, żeby potwierdzić podstawową gotowość. Rozszerzona trwa dłużej, ale dokładnie ocenia stan systemu wraz ze wszystkimi połączeniami i zależnościami.

Weźmy na przykład funkcję AWS Lambda, która wykonuje obliczenia na danych z zewnętrznego systemu. Aktualizuje rekord w bazie danych, a potem publikuje zdarzenie w brokerze komunikatów. Żeby działała bez zakłóceń, potrzebne są obie weryfikacje: szybka przed uruchomieniem i głębsza, obejmująca wszystkie zależności.

Wszystkie moje funkcje mają jakąś implementację sprawdzania konfiguracji, taką jak ta.

```typescript
function checkConfiguration(
  requiredVariableNames: string[],
  shouldThrow: boolean = true,
): boolean {
  const missingVars: string[] = []
  for (const variable of requiredVariableNames) {
    if (process.env[variable] == null) {
      missingVars.push(variable)
    }
  }
  if (missingVars.length > 0) {
    if (shouldThrow) {
      throw new Error(
        `Missing required environment variables: [${missingVars.join(', ')}]`,
      )
    }
    return false
  }
  return true
}
```

_Przykład funkcji sprawdzającej konfigurację. (TypeScript)_

Należy ją wykonać wewnątrz obsługi błędów, przed wywołaniem głównej logiki. Nie uwierzysz, ile razy już na wczesnym etapie ujawniła brakującą konfigurację albo zepsute skrypty terraform.

**Źródła**

1. “Health checks in ASP.NET Core”, URL: <https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/health-checks?view=aspnetcore-8.0>

Bardziej rozbudowana wersja wymaga takiego projektu systemu, w którym każdy moduł ma własną samoweryfikację. Można też przygotować listę funkcji sprawdzających komponenty i przekazać je jako parametry do głównej funkcji health checka, tak jak tutaj.

```typescript
function healthCheck(functions: HealthCheckFunction[]): {
  healthState: { [key: string]: string }
  state: string
} {
  const healthState: { [key: string]: string } = {}
  let overallHealthy = true
  functions.forEach((func, index) => {
    const isHealthy = func() // Execute the health check function
    const funcName = func.name || `Function[${index + 1}]` // Use the function name or fallback to a default name
    healthState[funcName] = isHealthy ? 'healthy' : 'unhealthy'
    if (!isHealthy) {
      overallHealthy = false
    }
  })
  return {
    healthState,
    state: overallHealthy ? 'healthy' : 'unhealthy',
  }
}
```

_Przykład funkcji sprawdzającej konfigurację. (TypeScript)_

Te metody można udostępnić przez HTTP API. Zadbaj jednak, żeby nie było ono publicznie dostępne, bo mogłoby ujawnić wrażliwe informacje i podatności.

### 3.2. Logowanie i śledzenie

Zdolność do samoanalizy niewiele znaczy bez porządnego logowania, a logowanie niewiele daje bez możliwości śledzenia. Bez tego trudno zrozumieć przebieg wykonania i wykryć problem. Załóżmy, że twój system zaczyna zawodzić. `NullReferenceException` w logach na niewiele się zda, jeśli nie da się prześledzić przebiegu wykonania albo logi z wielu procesów są wymieszane [1]. Dlatego dane śledzenia są niezbędne. Dodawaj ID żądania, ID użytkownika i nazwę procesu, bo dają cenne wskazówki. Pamiętaj jednak o PII (danych osobowych) i danych wrażliwych: tych nie wolno logować nigdy.

Cennym dodatkiem jest odniesienie do kodu źródłowego, bo wskazuje dokładny plik i metodę, z której pochodzi wpis. Ten szczegół może też pomóc automatycznym systemom w naprawianiu problemów. Używaj odpowiednich poziomów logowania: pomogą odróżnić wagę problemów, zwłaszcza w procesach z ponawianiem.

Gdy śledzenie jest już skonfigurowane, prześledzisz wykonanie przez wszystkie systemy, procesy, funkcje i co tylko zechcesz, po prostu przeszukując logi.

```json
{
  "trace_id": "abc123-xyz789",
  "timestamp": "2024-11-20T14:30:45.123Z",
  "service": "user-authentication-service",
  "log_level": "INFO",
  "event": {
    "name": "UserLogin",
    "status": "success",
    "message": "User successfully logged in."
  },
  "context": {
    "user_id": "user456",
    "session_id": "sess789",
    "ip_address": "192.168.1.1"
  },
  "on_demand_triggers": {
    "error": false,
    "performance_issue": false,
    "custom_condition": "n/a"
  }
}
```

_Przykład struktury logu ze śledzeniem. (JSON)_

#### 3.2.1. Logowanie na żądanie

Duże systemy często zmagają się z przepełnionym magazynem logów, a to dla firm znaczące koszty przechowywania, przetwarzania i zarządzania. Stąd pomysł „logowania na żądanie”: prostego podejścia, w którym logi trafiają do magazynu tylko wtedy, gdy są potrzebne.

W normalnych warunkach, gdy operacje kończą się powodzeniem, rutynowe wpisy o starcie funkcji czy zakończeniu żądania są zbędne. Te szczegóły nabierają wartości głównie przy szukaniu usterek i analizie awarii lub anomalii.

Od tradycyjnego filtrowania według poziomu metoda ta różni się tym, że logów nie odsiewa się po ich utworzeniu. Zbędne wpisy w ogóle nie powstają i nie są przechowywane, więc system działa wydajniej i taniej.

Większość bibliotek do logowania nie ma „logowania na żądanie” jako wbudowanej funkcji, ale można je osiągnąć istniejącymi narzędziami i własną logiką:

- Utwórz middleware lub klasę pomocniczą, która opakowuje wywołania logowania.
- Przechowuj flagę lub stan mówiący, czy szczegółowe logi są potrzebne.
- Zapisuj logi warunkowo, zależnie od stanu w czasie działania, na przykład po wykryciu błędu lub konkretnym zdarzeniu.

**Źródła**

1. “Logs vs Metrics vs Traces”, URL: <https://microsoft.github.io/code-with-engineering-playbook/observability/log-vs-metric-vs-trace/>

### 3.3. Ponawianie z wykładniczym backoffem

Procesy i operacje często zawodzą przez niedostępność zasobów, zwłaszcza w systemach rozproszonych, mikroserwisach i architekturach serverless. Utrata połączenia z bazą podczas wydania backendu czy niedostępny klaster z powodu regionalnych prac serwisowych to codzienność. Ileż razy znajdowałem w logach błędy spowodowane niedostępnością indeksu ElasticSearch: a to reindeksacja, a to duże obciążenie, a to coś innego. Czy wszystkie te drobiazgi powinny wywoływać błędy krytyczne i zasypywać PagerDuty alertami? Nie sądzę. Prosta logika ponawiania może oszczędzić ci godzin śledztwa i dyskusji po incydencie.

```typescript
export const executeWithRetry = async (
  func: () => Promise<any>,
  retries: number = 3,
  baseDelayMs: number = 1000,
  maxDelayMs: number = 10000,
): Promise<any> => {
  let attempt = 1
  let currentRetries = retries
  let exception: Error | null = null
  do {
    try {
      return await func()
    } catch (ex) {
      exception = ex as Error
      if (ex instanceof NonRetryableException) {
        throw ex
      }
    }
    if (--currentRetries > 0) {
      const delay = Math.min(baseDelayMs * 2 ** (attempt - 1), maxDelayMs)
      await new Promise((resolve) => setTimeout(resolve, delay))
      attempt++
    }
  } while (currentRetries > 0)
  if (exception != null) {
    throw exception
  }
}
```

_Przykład funkcji z wykładniczym ponawianiem. (TypeScript)_

To mój wariant funkcji z wykładniczym ponawianiem. Odpowiednią implementację znajdziesz w istniejących bibliotekach albo napiszesz własną.

Uważaj na liczbę ponowień i bazowe opóźnienie, żeby czas oczekiwania nie spowodował timeoutu funkcji.

**Źródła**

1. “Implement retries with exponential backoff”, URL: <https://learn.microsoft.com/en-us/dotnet/architecture/microservices/implement-resilient-applications/implement-retries-exponential-backoff>

### 3.4. Obsługa kolejek dead-letter

Asynchroniczne wykonanie to fundament architektury systemów rozproszonych. Zamiast zarządzać połączeniami między podsystemami, wystarczy zapewnić dostęp między brokerem komunikatów a subskrybentem. Zdarzenie zostaje opublikowane, a wszyscy subskrybenci na nie reagują. Jak w każdym systemie, zdarzają się jednak problemy: komunikaty nie do przetworzenia, uszkodzone lub „zatrute” trafiają w końcu do kolejki dead-letter (DLQ) [1]. I to już koniec historii? Niezupełnie. Podejścia są różne. Jedni ignorują takie komunikaty i zostawiają je tam na zawsze. Inni wyzwalają zdarzenia kompensujące, żeby odwrócić ewentualne negatywne skutki.

Może to echa dawnych wpadek każą mi sięgać po kontrolę i oswajać chaos wpleciony w ten niedoskonały świat tworzenia oprogramowania. Nieustanny taniec porządku i nieładu, w którym każda linia kodu próbuje wnieść harmonię w nieuniknioną turbulencję. Krótko mówiąc: wolę przetwarzać komunikaty z DLQ.

Procesy rozproszone wymagają pewnego nadzoru, którym często zajmują się Sagi [2], choć nie zawsze da się je zastosować. Na przykład do luźno powiązanych lub zewnętrznych podsystemów możesz nie mieć dostępu, więc bez zdarzeń kompensujących nie da się bezpośrednio sterować ich zachowaniem.

Oto jak AWS zaleca pracę z kolejkami:

1. Aplikacja producenta wysyła komunikat do kolejki SQS
2. Aplikacja konsumenta nie potrafi przetworzyć komunikatu z tej samej kolejki SQS
3. Komunikat zostaje przeniesiony z głównej kolejki SQS do domyślnej kolejki dead-letter zgodnie z ustawieniami komponentu.
4. Funkcja Lambda ma skonfigurowaną główną kolejkę dead-letter SQS jako źródło zdarzeń. Odbiera komunikat i odsyła go do pierwotnej kolejki, dodając licznik czasu.
5. Licznik czasu komunikatu wyznacza algorytm wykładniczego backoffu z jitterem.
6. Liczbę ponowień można ograniczyć. Jeśli komunikat przekroczy limit, trafia do drugiej DLQ, gdzie operator przetwarza go ręcznie.

![Diagram architektury chmurowej](/assets/art/journal/architecture-of-self-healed-systems/image3.webp)

**Źródła**

1. “What is a Dead-Letter Queue (DLQ)?”, URL: <https://aws.amazon.com/what-is/dead-letter-queue/>
2. “Saga distributed transactions pattern”, URL: <https://learn.microsoft.com/en-us/azure/architecture/reference-architectures/saga/saga>

## 4. Zautomatyzowana pomoc AI

AI, a zwłaszcza duże modele językowe (LLM), oferuje nowe podejście do zarządzania incydentami w tworzeniu oprogramowania. Coraz więcej firm włącza AI do swoich strategii zarządzania incydentami, a Meta jest tu ważnym przykładem [1]. Integracja AI może unowocześnić procesy, szczególnie dzięki automatycznemu tworzeniu szkiców pull requestów. Ostateczna odpowiedzialność za weryfikację i wdrożenie poprawek pozostaje po stronie programistów, ale AI jest bezcennym narzędziem, które zwiększa wydajność i skraca przestoje.

### 4.1. Automatyczna analiza incydentów

- **Ustalanie pierwotnej przyczyny**: AI analizuje logi, metryki i inne źródła danych i ze sporą dokładnością wskazuje pierwotne przyczyny incydentów.
- **Rozpoznawanie wzorców**: modele uczenia maszynowego wykrywają powtarzające się problemy i trendy, pomagając zespołom zrozumieć, co się za nimi kryje.

### 4.2. Tworzenie szkiców pull requestów

- **Rekomendacje zmian w kodzie**: narzędzia AI mogą zaproponować lub utworzyć szkic pull requestu z możliwymi poprawkami. Szkice opierają się na historii rozwiązań i kontekście kodu.
- **Gotowe do przeglądu**: szkic to punkt wyjścia. Programiści skupiają się na przeglądzie i dopracowaniu poprawki, zamiast zaczynać od zera.
- **Szybkość i wydajność**: reakcja na incydenty trwa krócej, a rozwiązania szybciej trafiają na produkcję.

### 4.3. Lepsza współpraca programistów

- **Konkretne sugestie**: zamiast mglistych alertów AI daje programistom użyteczne wnioski i rekomendacje.
- **Zintegrowane procesy**: narzędzia można włączyć w pipeline’y CI/CD i płynnie połączyć wykrywanie incydentów z code review.

### 4.4. Korzyści

- **Krótszy MTTR**: średni czas rozwiązania wyraźnie spada, bo AI pomaga i w rozpoznaniu problemu, i w naszkicowaniu rozwiązania.
- **Produktywność programistów**: automatyzacja pierwszych kroków daje ludziom czas na zadania o większej wartości, takie jak optymalizacja i innowacje.
- **Większa dokładność**: dzięki uczeniu maszynowemu rekomendacje opierają się na dobrze przeanalizowanych danych, co ogranicza ludzkie błędy.

**Źródła**

1. “How Meta Uses LLMs to Improve Incident Response (and how you can too)”, url: <https://www.tryparity.com/blog/how-meta-uses-llms-to-improve-incident-response>
