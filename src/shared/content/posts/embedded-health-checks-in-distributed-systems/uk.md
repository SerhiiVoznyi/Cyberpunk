---
title: Вбудовані health check у розподілених системах
summary: Більшість перевірок стану тестує продубльовані клієнти, а не код, який справді працює в продакшені. Нехай кожен інтерфейс сервісу розширює IHealthCheck, і перевірка пройде крізь ті самі залежності, що й бізнес-логіка.
draft: true
---

> «Щастя — це коли ти здаєшся тим, ким є насправді».

## 1. Вступ

У межах своєї роботи розробника я співпрацював із фінансовою компанією, щоб її системи відповідали сучасним архітектурним стандартам. Головним завданням був перехід від власної реалізації перевірок стану до стандартного підходу Microsoft [1]. Я проаналізував внутрішні механізми та бібліотеки, які створили одні з найкращих інженерів компанії. На момент створення їхнє рішення було вражаючим і новаторським. Але з часом витрати на підтримку, супровід, масштабування та зручність використання переважили початкові переваги.

![Група людей у зелених і червоних костюмах](/assets/art/journal/embedded-health-checks-in-distributed-systems/image1.webp)

Та найбільше розчарувало інше: реалізація перевірок стану була майже не пов’язана з реальною поведінкою системи, яку мала перевіряти. HTTP-клієнти, сервіси та з’єднання з базою часто дублювалися, а інколи навіть використовували інші підходи чи облікові дані, ніж продакшен-код. Тому такі перевірки часто дають хибне відчуття надійності. Розробники могли реалізувати одне, а перевіряти зовсім інше.

Я швидко переглянув доступні статті про health check і в більшості помітив ту саму проблему. Перевірки зазвичай валідують те, що в них явно налаштовано, але не обов’язково те, що справді використовує код застосунку. Через цей розрив з’являються сліпі зони: зовні система здається здоровою, а критичні частини застосунку можуть тихо падати.

Мабуть, саме тому я й вирішив написати цю статтю: поділитися своїм поглядом на те, як реалізовувати й ефективно використовувати перевірки стану в розподілених системах.

**Джерела**

1. “Microsoft.Extensions.Diagnostics.HealthChecks” URL: <https://learn.microsoft.com/pl-pl/dotnet/api/microsoft.extensions.diagnostics.healthchecks?view=net-9.0-pp&viewFallbackFrom=net-8.0>

## 2. Що таке вбудовані health check?

Вбудовані health check — це механізми всередині застосунку, які стежать за його внутрішнім станом і залежностями (базами даних, API, брокерами повідомлень) та звітують про них. Вони допомагають переконатися, що система працює правильно й може належно реагувати на збої. Часто їх використовують разом з інструментами моніторингу чи оркестраторами на кшталт Kubernetes. Для різних мов уже створено багато бібліотек та інструментів: Microsoft.AspNetCore.Diagnostics.HealthChecks, terminus для nodejs [1], Spring Boot Actuator, Micronaut Health тощо [2].

У вебсервісах зазвичай є HTTP-метод `GET: api/healthcheck`, який повертає код `200`, коли все здорово, і `503 Service Unavailable`, коли щось пішло не так.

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

*Приклад відповіді health check.*

**Джерела**

1. “Terminus”, URL: <https://github.com/godaddy/terminus>
2. “Building a RESTful Web Service with Spring Boot Actuator” URL: <https://spring.io/guides/gs/actuator-service>

## 3. Як це радять налаштовувати?

Спираючись на реальний досвід, наведу приклад на C#. Але в більшості мов і систем усе дуже схоже, тож він буде актуальним для кожного.

Встановлюємо в проєкт бібліотеку (у нашому випадку `Microsoft.Extensions.Diagnostics.HealthChecks`). Потім налаштовуємо її в `Program.cs` або `Startup.cs`, залежно від реалізації.

```csharp
builder.Services.AddHealthChecks()
    .AddSqlServer("YourConnectionStringHere", name: "sql-database")
    .AddRedis("localhost:6379", name: "redis-cache")
    .AddCheck<ExternalApiHealthCheck>("external-payment-api");
```

*Приклад конфігурації health check.*

Далі налаштовуємо HTTP-ендпоінт, зазвичай так:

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

І ось так ми заганяємо себе в пастку: конфігурація health check і реальна реалізація репозиторію БД чи сервісу можуть використовувати різні ресурси. Сервіс Redis у конфігурації теж може бути іншим. Навіть якщо адреса й порт ті самі, де гарантія, що конфігурація збігатиметься?

## 4. Як я раджу реалізувати справді вбудований health check?

Почніть зі спільного інтерфейсу `IHealthCheck` з методом для перевірки стану. У .NET він уже є і має такий вигляд:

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

Додайте цей інтерфейс як базовий до всіх своїх конекторів (інтерфейсів для БД, API, сервісів тощо).

```csharp
public interface IUserService : IHealthCheck
{
    Task<User?> Find(string id, CancellationToken ct);
    Task<User?> Find(string username, string password, CancellationToken ct);
}
```

Так ви гарантуєте, що метод **`CheckHealthAsync`** буде реалізовано і він використовуватиме ті самі налаштовані провайдери DBContext та все інше, що є в класі.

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

Тепер під час реєстрації сервісів разом із залежностями можна додавати й перевірки стану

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

Крім того, для обробки результатів краще мати окремий клас контролера: так ви зможете керувати політиками доступу тощо.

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

З погляду прозорості такий результат значно інформативніший і конкретніший. Тепер на перевірку можна покластися: вона проходить через DI-контейнер і доступність внутрішніх систем.

![Знімок екрана комп’ютера](/assets/art/journal/embedded-health-checks-in-distributed-systems/image2.webp)

## 5. Підсумок

У цій статті я описав недоліки традиційних перевірок стану й запропонував надійніший підхід: вбудовані health check, які напряму використовують і перевіряють ті самі сервіси та залежності, що й логіка застосунку. Коли моніторинг стану збігається з реальною поведінкою під час виконання, спостережуваність розподілених систем стає надійнішою й змістовнішою.
