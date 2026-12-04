# OpenWeather API contract

SkyCast uses the built-in OpenWeather city lookup at the HTTPS Current Weather endpoint. The provider documents the built-in city-name geocoder as deprecated and still available. This matters when planning future lookup work. [Current Weather documentation](https://openweathermap.org/api/current)

## Request

```http
GET /data/2.5/weather?q=New+Delhi%2CIN&units=metric&appid=DEMO_PLACEHOLDER HTTP/1.1
Host: api.openweathermap.org
```

| Parameter | Contract |
| --- | --- |
| `q` | Trimmed city or city and country, encoded with URLSearchParams |
| `units` | Always metric |
| `appid` | Personal browser key or optional embedded local development key |

The example value is illustrative. A real request URL exposes its key to the browser and service. Redact it before sharing evidence.

## Processing

```mermaid
flowchart TD
    A[HTTP response] --> B{Current request}
    B -->|No| C[Ignore reply]
    B -->|Yes| D{HTTP success}
    D -->|No| E[Map status]
    D -->|Yes| F[Parse JSON]
    F --> G{Required fields available}
    G -->|Yes| H[Render results]
    G -->|No| I[Report incomplete response]
    F -->|Error| J[Report load failure]
```

The component consumes `name`, `sys.country`, a finite `main.temp`, and `weather[0].main`. The provider timestamp, humidity, wind and icons are outside current display scope. The browser computes the date separately.

## Failure matrix

| Observation | Application behavior |
| --- | --- |
| 401 | Reports that the key was rejected |
| 404 | Reports an unknown city and suggests spelling or country code |
| 429 | Reports the OpenWeather request limit |
| Other unsuccessful status | Reports temporary unavailability |
| Incomplete successful JSON | Reports incomplete data |
| Invalid JSON or network rejection | Reports a load failure |

## Cross-origin verification

A credential-free request sent with the proposed Pages origin returned HTTP 401 and `Access-Control-Allow-Origin: *`. This checks the unauthenticated response path. To check success and production CORS behavior, supply a valid personal key in a browser on the published origin and inspect the result. For automated cases see [testing](testing.md).
