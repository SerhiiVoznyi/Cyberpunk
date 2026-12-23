---
title: Integracja AI z analizą incydentów w czasie rzeczywistym
summary: Wzorzec wzbogacania AIOps: mała Lambda między Grafaną a PagerDuty zbiera potrzebne logi i metryki, dzięki czemu agent AI zamienia „Usługa X nie działa” w pierwszą diagnozę.
draft: true
---

![Osoba w fotelu prowadzi prezentację dla grupy ludzi](/assets/art/journal/integrating-ai-into-real-time-incident-analysis/image1.webp)

> „AI nie zastępuje inżynierów. To zestaw narzędzi”.

## Wstęp

Znaczna część inżynierii oprogramowania to zarządzanie incydentami i wsparcie w czasie rzeczywistym. Każdy, kogo w środku nocy obudził incydent P3, dokładnie wie, o czym mówię. Mnie po takiej brutalnej pobudce niezwykle trudno przeprowadzić sensowną analizę logów i wykresów, a zrobić to szybko jest jeszcze trudniej. Na szczęście pracuję w środowisku, w którym jakość oprogramowania jest priorytetem. Mój zespół, tak jak cała firma, tworzy wyjątkowo solidne produkty. Dlatego większość naszych incydentów (około 87%) wiąże się z infrastrukturą lub chwilowymi problemami z połączeniem. Zwykle ustępują same albo wymagają minimalnej interwencji: ponownego uruchomienia pipeline’u czy ponownej publikacji zdarzeń z kolejek dead-letter lub poison. Ale nie każdy projekt ma tyle szczęścia co mój. Wielu inżynierów wciąż mierzy się z bardziej zagmatwanymi i uporczywymi problemami.

Według **SolarWinds 2025 State of ITSM Report** i **IBM 2025 Cost of a Data Breach Report** średni czas rozwiązywania incydentów pozostaje niepokojąco długi. Dla zwykłych incydentów usług IT światowa średnia wynosi **32,46** godziny. W przypadku incydentów cyberbezpieczeństwa średni „cykl życia naruszenia” to **241 dni**, z czego **181 dni** zajmuje wykrycie zagrożenia, a 60 dni jego opanowanie. Organizacje, które same wykrywają naruszenie, zwykle radzą sobie z nim w około 172 dni. Jeśli jednak informacja przychodzi od atakującego, na przykład w żądaniu okupu, średni czas rośnie do **245 dni** [1][2].

Generatywna AI skróciła go do około 22,55 godziny. W bardziej złożonych naruszeniach bezpieczeństwa pełny cykl wykrycia i opanowania zagrożenia wynosi teraz 241 dni: faza wykrywania trwa mniej więcej 181 dni, a faza opanowywania średnio **60 dni** [2][3].

Problem jest więc jasny. Pora porozmawiać o rozwiązaniach. Zbudowałem takie, które działa, przynajmniej w moim świecie. Zobaczmy, jak sprawdzi się w twoim.

_[Lista źródeł z potwierdzeniami znajduje się na końcu.]_

## Narzędzia śledcze z AI dla inżynierów

Popularny zestaw do monitoringu to Prometheus i Grafana, często nazywane „złotym standardem” obserwowalności w chmurze. Prometheus zbiera dane (metryki i stan), a Grafana odpowiada za wizualizację i alerty. Razem działają w wielu środowiskach chmurowych i nie ograniczają się do jednego dostawcy. Często stanowią dodatkową warstwę obserwowalności ponad natywnymi narzędziami, takimi jak Amazon CloudWatch czy Azure Monitor. Natywne narzędzia wybierają zwykle zespoły mocno osadzone w ekosystemie konkretnej chmury, bo dostają gotowy monitoring bez dodatkowej pracy.

Swoje rozwiązanie testowałem na połączeniu Grafany i usług AWS. W tym układzie Grafana monitoruje stan aplikacji w AWS jako scentralizowana warstwa wizualizacji i alertów. Łączy się z różnymi źródłami danych AWS, zamiast odpytywać aplikację bezpośrednio. Zazwyczaj korzysta z danych zebranych przez CloudWatch, X-Ray lub Prometheusa.

![Diagram architektury: Grafana monitoruje aplikację w AWS](/assets/art/journal/integrating-ai-into-real-time-incident-analysis/image2.webp)

Żeby skutecznie monitorować aplikację w AWS, Grafana korzysta z trzech kluczowych źródeł danych: metryk, logów i trace’ów. Na podstawie skonfigurowanych reguł może uruchamiać różne akcje, na przykład wysyłać zdarzenia albo wywoływać webhooki powiadamiające usługi takie jak PagerDuty. I tu na scenę wchodzi AI.

Między Grafaną a PagerDuty możemy dodać jeszcze jedną warstwę: lekką aplikację (na przykład AWS Lambda lub Azure Function), która przechwytuje webhook z Grafany. W tej usłudze działa agent AI (np. GitHub Copilot lub własny model), który przez API AWS pobiera potrzebne logi i metryki. Następnie agent wykonuje wstępną analizę danych incydentu, jeszcze przed eskalacją.

To podejście często nazywa się „wzbogacaniem AIOps” albo „analizą incydentów sterowaną zdarzeniami”. Warstwa wzbogacania między monitoringiem (Grafana) a alertami (PagerDuty) zamienia proste „Usługa X nie działa” w konkretny raport: „Usługa X nie działa z powodu skoku błędów 500 z Checkout API; oto pięć najważniejszych wpisów z logów błędów”. [4]

### Skonfiguruj webhook „wzbogacający”

Pierwszy krok to skonfigurowanie Grafany tak, żeby kierowała alerty do usługi wzbogacającej, a nie wprost do PagerDuty. W tym celu ustawia się w Grafanie webhook jako punkt kontaktowy. Przejdź do **Alerting > Contact Points** i kliknij **+ Add contact point**. Nadaj nazwę, na przykład “Incident-Enrichment-Lambda”, i wybierz typ integracji **Webhook**. W polu URL wpisz adres swojej funkcji Lambda: bezpośredni URL albo adres API Gateway. Ustaw metodę HTTP na `POST`. Jeśli Lambda jest zabezpieczona kluczem API, dodaj go do nagłówków HTTP (np. w nagłówku `x-api-key`). Po zapisaniu alerty o incydentach będą najpierw przechodzić przez warstwę wzbogacania z AI, a dopiero potem trafią do kolejnych narzędzi, takich jak PagerDuty. [5]

### Zdefiniuj regułę alertu (wyzwalacz)

Następnie zdefiniuj regułę alertu, która uruchomi wzbogacanie. Ten krok mówi Grafanie, co dla twojej aplikacji znaczy „niezdrowa”. Przejdź do **Alerting > Alert rules** i kliknij **+ Create alert rule**. Zacznij od zapytania: na przykład wybierz źródło danych CloudWatch i metrykę `CPUUtilization` z przestrzeni nazw `AWS/EC2`. Potem ustaw warunek, choćby “IS ABOVE 80”, czyli wysokie użycie CPU. W sekcji **Annotations** dodaj własne pole, takie jak `service_name` lub `app_id`. Ta adnotacja jest kluczowa, bo na jej podstawie Lambda ustali, które logi pobrać z AWS. Na koniec w sekcji **Notifications** połącz regułę z utworzonym wcześniej punktem kontaktowym Incident-Enrichment-Lambda. Dzięki temu alert wywoła webhook do warstwy wzbogacania, zamiast trafić prosto do PagerDuty.

### Ustaw politykę powiadomień

Żeby domknąć integrację, skonfiguruj w Grafanie politykę powiadomień, która poprawnie skieruje alerty do warstwy wzbogacania. Przejdź do **Alerting > Notification policies** i utwórz nową politykę albo zmień domyślną. Jako punkt kontaktowy ustaw swój webhook, czyli skonfigurowaną wcześniej funkcję Lambda. Żeby usprawnić przetwarzanie, ustaw reguły grupowania. Zwykle najlepiej grupować alerty według nazwy lub instancji: agent AI dostanie wtedy jedną paczkę powiązanych błędów, a nie wiele rozproszonych wywołań webhooka dotyczących w zasadzie tego samego incydentu. To poprawia kontekst i ogranicza zbędne przetwarzanie.

> **🧠 Wskazówka:**
>
> W adnotacjach możesz używać zmiennych szablonowych Grafany, takich jak `{{ .Labels.alertname }}` lub `{{ .StartsAt }}`, żeby wypełniać je dynamicznie na podstawie kontekstu alertu. [5]

### Lista kontrolna konfiguracji dla Lambdy

Webhook Grafany wysyła obiekt JSON. Żeby agent AI działał, dopilnuj, by alert zawierał te trzy rzeczy:

- **`starts_at`**: pozwala AI pobrać logi i metryki _od faktycznego początku incydentu_, a nie „jakoś od teraz”. Bo kontekst ma znaczenie.
- **`resource_id` / `cluster`**: daje AI coś, o co można _zapytać_, żeby nie zgadywała w próżni jak nawiedzony gremlin z logów.
- **`source_url`**: zapewnia identyfikowalność i widoczność dzięki linkowi do konkretnego dashboardu lub panelu w Grafanie. PagerDuty może dołączyć go do wiadomości o incydencie, a ludzie jednym kliknięciem dotrą do prawdziwych danych, zamiast urządzać polowanie na czarownice na Slacku.

Tworząc lub edytując regułę alertu w Grafanie (przez **Alerting > Alert Rules**), w sekcji **Annotations** możesz zdefiniować własne pola. Trafią one do treści webhooka i to właśnie tam warto umieścić metadane przyjazne dla AI.

```json
{
  "receiver": "Incident-Enrichment-Lambda",
  "status": "firing",
  "orgId": 1,
  "alerts": [
    {
      "labels": {
        "alert_name": "HighCPUUtilization",
        "instance": "i-1234567890abcdef0",
        "severity": "critical",
        "resource_id": "i-1234567890abcdef0",
        "cluster": "prod-api-cluster"
      },
      "annotations": {
        "summary": "CPU usage is above 80%",
        "description": "High CPU usage for 5 minutes.",
        "service_name": "checkout-api",
        "starts_at": "2025-12-20T10:15:00Z",
        "source_url": "https://grafana.example.com/d/abc123/checkout-dashboard?viewPanel=5"
      },
      "starts_at": "2025-12-20T10:15:00Z",
      "ends_at": "0001-01-01T00:00:00Z",
      "generator_url": "https://grafana.example.com/alerting/rules/1/view"
    }
  ],
  "external_url": "https://grafana.example.com",
  "title": "[FIRING:1] HighCPUUtilization",
  "message": "CPU usage is above 80%"
}
```

## Wnioski

Współczesne systemy są coraz bardziej złożone, a poleganie wyłącznie na ludziach przy reagowaniu na incydenty ani się nie skaluje, ani nie da się utrzymać na dłuższą metę. Włączenie AI w proces zarządzania incydentami dodaje kluczową warstwę szybkości, spójności i analizy kontekstu. Dzięki warstwie wzbogacania między Grafaną a PagerDuty organizacja przechodzi od prostych alertów do użytecznych wniosków: od „coś się zepsuło” do „oto co się zepsuło, dlaczego i od czego zacząć”.

To podejście nie ma zastąpić inżynierów, tylko ich wzmocnić. AI działa jak niestrudzony ratownik, który pierwszy jest na miejscu: w kilka chwil analizuje logi i metryki i wydobywa to, co istotne. Efekt to krótszy czas rozwiązania, mniej stresu i sprawniejsza selekcja incydentów. To nie zamiennik ludzkiej wiedzy, ale ewolucja sposobu, w jaki z niej korzystamy.

## Źródła

**[1]** [**SolarWinds 2025 State of ITSM Report**](https://www.solarwinds.com/campaign/state-of-itsm): punkty odniesienia dla zarządzania usługami IT na podstawie ponad 60 000 zanonimizowanych zapisów incydentów.

**[2]** [**IBM Cost of a Data Breach Report 2025**](https://www.ibm.com/reports/data-breach): główne źródło metryk cyberbezpieczeństwa, w tym czasu wykrycia i opanowania.

**[3]** [**ITSM.tools Summary**](https://itsm.tools/2025-state-of-itsm-report/): szczegółowa analiza różnic w czasie rozwiązania i światowych średnich na podstawie danych SolarWinds.

**[4] Podstawowy monitoring: integracja Grafany i AWS**

Te linki wyjaśniają, jak Grafana pobiera początkowe dane z twojego środowiska AWS.

- [**Grafana CloudWatch Data Source Official Docs**](https://grafana.com/docs/grafana/latest/datasources/aws-cloudwatch/): szczegółowy przewodnik po konfiguracji metryk i zapytań do logów dla AWS.
- [**Amazon Managed Grafana User Guide**](https://docs.aws.amazon.com/grafana/latest/userguide/what-is-Amazon-Managed-Service-Grafana.html): dokumentacja AWS dla tych, którzy wolą usługę zarządzaną od własnego hostingu.
- [**CloudWatch Metric Streams**](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Metric-Streams.html): opis konfiguracji szybkiego „pushowania” metryk do Grafany przez Kinesis Data Firehose.

**[5] Warstwa webhooka: z Grafany do Lambdy**

To dokumentacja „wyzwalacza”, który uruchamia proces wzbogacania.

- [**Grafana Webhook Notifier Configuration**](https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/): wyjaśnia strukturę JSON-a, który Grafana wysyła na twój adres.
- [**AWS Lambda Function URLs**](https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html): prosty sposób na nadanie Lambdzie publicznego adresu HTTPS dla Grafany bez API Gateway.

**[6] Agent AI: Amazon Bedrock**

Jeśli działasz w AWS, Amazon Bedrock to najbezpieczniejszy i najbardziej natywny sposób integracji modeli LLM (takich jak Claude czy Llama) z analizą incydentów.

- [**Amazon Bedrock Python SDK (Boto3) Examples**](https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started-api-ex-python.html): fragmenty kodu do wywoływania modeli z Lambdy w Pythonie.
- [**Building AIOps with Bedrock Agents**](https://aws.amazon.com/blogs/machine-learning/automate-it-operations-with-amazon-bedrock-agents/): wpis na blogu AWS o podobnej architekturze automatycznej diagnozy incydentów.
