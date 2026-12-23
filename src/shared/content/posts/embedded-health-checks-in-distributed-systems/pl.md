---
title: Wbudowane health checki w systemach rozproszonych
summary: Większość health checków sprawdza zduplikowane klienty zamiast kodu, który naprawdę działa na produkcji. Niech każdy interfejs usługi rozszerza IHealthCheck, a weryfikacja przejdzie przez te same zależności co logika biznesowa.
draft: true
---

> „Szczęście jest wtedy, gdy wydajesz się tym, kim naprawdę jesteś”.

## 1. Wstęp

W ramach pracy programisty współpracowałem z firmą finansową, żeby dostosować jej systemy do najnowszych standardów architektonicznych. Najważniejszym zadaniem było przejście z własnej implementacji health checków na standardowe podejście Microsoftu [1]. Przejrzałem wewnętrzne mechanizmy i biblioteki stworzone przez jednych z najlepszych inżynierów w firmie. W chwili powstania ich rozwiązanie było imponujące i nowatorskie. Z czasem jednak koszty wsparcia, utrzymania, skalowania i użytkowania przeważyły nad początkowymi korzyściami.

![Grupa ludzi w zielonych i czerwonych strojach](/assets/art/journal/embedded-health-checks-in-distributed-systems/image1.webp)

Najbardziej rozczarowało mnie jednak to, że implementacja health checków była w dużej mierze oderwana od rzeczywistego zachowania systemu, które miała weryfikować. Klienty HTTP, usługi i połączenia z bazą danych bywały zduplikowane, a czasem używały nawet innych rozwiązań lub poświadczeń niż kod produkcyjny. W efekcie health checki często dają fałszywe poczucie niezawodności. Programiści mogli zaimplementować jedno, a weryfikować coś zupełnie innego.

Szybko przejrzałem dostępne artykuły o health checkach i w większości zauważyłem ten sam problem. Health checki zwykle weryfikują to, co wprost w nich skonfigurowano, ale niekoniecznie to, czego naprawdę używa kod aplikacji. Ta rozbieżność może tworzyć martwe pola: na powierzchni system wygląda zdrowo, a krytyczne części aplikacji mogą po cichu zawodzić.

To chyba główny powód, dla którego postanowiłem napisać ten artykuł: chcę podzielić się swoim spojrzeniem na to, jak implementować i skutecznie wykorzystywać health checki w systemach rozproszonych.

**Źródła**

1. “Microsoft.Extensions.Diagnostics.HealthChecks” URL: <https://learn.microsoft.com/pl-pl/dotnet/api/microsoft.extensions.diagnostics.healthchecks?view=net-9.0-pp&viewFallbackFrom=net-8.0>

## 2. Czym są wbudowane health checki?

Wbudowane health checki to mechanizmy w aplikacji, które monitorują i raportują jej stan wewnętrzny oraz zależności (bazy danych, API, brokery komunikatów). Pomagają upewnić się, że system działa poprawnie i potrafi właściwie reagować na awarie. Często używa się ich razem z narzędziami do monitoringu lub orkiestratorami takimi jak Kubernetes. Dla różnych języków powstało już wiele bibliotek i narzędzi: Microsoft.AspNetCore.Diagnostics.HealthChecks, terminus dla nodejs [1], Spring Boot Actuator, Micronaut Health i inne [2].

Usługi webowe zwykle udostępniają metodę HTTP `GET: api/healthcheck`, która zwraca kod `200`, gdy wszystko jest w porządku, i `503 Service Unavailable`, gdy coś poszło nie tak.

```http
HTTP/1.1 503 Service Unavailable
Content-Type: application/json
Cache-Control: no-store
Date: Sat, 20 Apr 2025 13:15:00 GMT

{
  "status": "Unhealthy",
  "duration": "00:00:01.732",
  "checks": [
    {
      "name": "self",
      "status": "Healthy",
      "description": "Application is running"
    },
    {
      "name": "sql-database",
      "status": "Healthy",
      "description": "Database connection is active"
    },
    {
      "name": "redis-cache",
      "status": "Unhealthy",
      "description": "Timeout connecting to Redis",
      "data": {
        "duration": "5s",
        "error": "Connection timeout"
      }
    },
    {
      "name": "external-payment-api",
      "status": "Healthy",
      "description": "External API responded within acceptable time"
    }
  ]
}
```

*Przykład odpowiedzi health checka.*

**Źródła**

1. “Terminus”, URL: <https://github.com/godaddy/terminus>
2. “Building a RESTful Web Service with Spring Boot Actuator” URL: <https://spring.io/guides/gs/actuator-service>

## 3. Jak zaleca się to konfigurować?

Na podstawie praktycznych doświadczeń podam przykład w C#. W większości języków i systemów wygląda to bardzo podobnie, więc przyda się każdemu.

Instalujemy w projekcie bibliotekę (w naszym przypadku `Microsoft.Extensions.Diagnostics.HealthChecks`). Potem konfigurujemy ją w `Program.cs` lub `Startup.cs`, zależnie od implementacji.

```csharp
builder.Services.AddHealthChecks()
    .AddSqlServer("YourConnectionStringHere", name: "sql-database")
    .AddRedis("localhost:6379", name: "redis-cache")
    .AddCheck<ExternalApiHealthCheck>("external-payment-api");
```

*Przykład konfiguracji health checka.*

Następnie konfigurujemy endpoint HTTP, zwykle tak:

```csharp
app.MapHealthChecks("/health", new HealthCheckOptions
{
    ResponseWriter = async (context, report) =>
    {
        context.Response.ContentType = "application/json";
        var result = new
        {
            status = report.Status.ToString(),
            checks = report.Entries.Select(entry => new
            {
                name = entry.Key,
                status = entry.Value.Status.ToString(),
                description = entry.Value.Description,
                data = entry.Value.Data,
                exception = entry.Value.Exception?.Message
            }),
            duration = report.TotalDuration.ToString()
        };
        await context.Response.WriteAsync(JsonSerializer.Serialize(result,
            new JsonSerializerOptions
            {
                WriteIndented = true
            }));
    }
});
```

I właśnie tak sami wpadamy w pułapkę: konfiguracja health checka i rzeczywista implementacja repozytorium bazy danych czy usługi mogą używać różnych zasobów. Usługa Redis w konfiguracji też może być inna. Nawet jeśli adres i port są te same, gdzie jest gwarancja, że konfiguracja będzie identyczna?

## 4. Jak polecam zaimplementować naprawdę wbudowany health check?

Zacznij od wspólnego interfejsu `IHealthCheck` z metodą do weryfikacji stanu. W .NET już istnieje i wygląda tak:

```csharp
using System.Threading;
using System.Threading.Tasks;

namespace Microsoft.Extensions.Diagnostics.HealthChecks;

public interface IHealthCheck
{
    Task<HealthCheckResult> CheckHealthAsync(
        HealthCheckContext context,
        CancellationToken cancellationToken = default);
}
```

Dodaj ten interfejs jako bazowy do wszystkich swoich konektorów (interfejsów bazy danych, API, usług itd.).

```csharp
public interface IUserService : IHealthCheck
{
    Task<User?> Find(string id, CancellationToken ct);
    Task<User?> Find(string username, string password, CancellationToken ct);
}
```

Dzięki temu masz pewność, że metoda **`CheckHealthAsync`** zostanie zaimplementowana i użyje tych samych skonfigurowanych dostawców DBContext oraz wszystkiego, czego używa klasa.

```csharp
internal class UserService : IUserService
{
    public async Task<HealthCheckResult> CheckHealthAsync(
        HealthCheckContext context,
        CancellationToken ct = new())
    {
        try
        {
            var canConnect = await DbContext.Database.CanConnectAsync(ct);
            return canConnect
                ? HealthCheckResult.Healthy()
                : HealthCheckResult.Unhealthy();
        }
        catch // This is just an example — do not swallow errors; log them instead.
        {
            return HealthCheckResult.Unhealthy();
        }
    }
}
```

Teraz podczas rejestracji usług możesz razem z zależnościami dodawać weryfikację stanu

```csharp
using Microsoft.Extensions.DependencyInjection;

namespace Authentication.Services
{
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection AddApplicationServices(
            this IServiceCollection services)
        {
            var healthCheckBuilder = services.AddHealthChecks();

            services.AddScoped<IUserService, UserService>();
            healthCheckBuilder.AddCheck<IUserService>(nameof(IUserService));

            services.AddScoped<ITokenService, TokenService>();
            healthCheckBuilder.AddCheck<ITokenService>(nameof(ITokenService));

            return services;
        }
    }
}
```

Do przetwarzania wyników warto też mieć osobną klasę kontrolera: pozwoli ona zarządzać zasadami dostępu i nie tylko.

```csharp
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Diagnostics.HealthChecks;

namespace Authentication.API.Controllers
{
    [Route("api/[controller]")]
    public class HealthCheckController : BaseController
    {
        private readonly HealthCheckService _healthCheckService;

        public HealthCheckController(HealthCheckService healthCheckService)
        {
            _healthCheckService = healthCheckService;
        }

        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> Get(CancellationToken ct)
        {
            var result = await _healthCheckService.CheckHealthAsync(ct);
            return new ObjectResult(result)
            {
                StatusCode = result.Status == HealthStatus.Unhealthy ? 503 : 200
            };
        }
    }
}
```

Z punktu widzenia widoczności taki wynik jest o wiele bardziej informacyjny i konkretny. Na tej weryfikacji można już polegać, bo sprawdza kontener DI i dostępność systemów wewnętrznych.

![Zrzut ekranu komputera](/assets/art/journal/embedded-health-checks-in-distributed-systems/image2.webp)

## 5. Podsumowanie

W tym artykule opisałem wady tradycyjnych health checków i przedstawiłem solidniejsze podejście: wbudowane health checki, które bezpośrednio używają i weryfikują te same usługi i zależności co logika aplikacji. Gdy monitoring stanu odpowiada rzeczywistemu zachowaniu w czasie działania, obserwowalność systemów rozproszonych staje się bardziej wiarygodna i użyteczna.
