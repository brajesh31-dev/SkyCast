# Troubleshooting SkyCast

Start with the earliest failing boundary. Installation, static assets, and weather calls have separate dependencies.

## Diagnostic flow

```mermaid
flowchart TD
    A{Browser renders inputs} -->|No| B[Check build assets and mount]
    A -->|Yes| C{Enter sends a request}
    C -->|No| D[Check city key and focus]
    C -->|Yes| E{Successful response}
    E -->|No| F[Read sanitized status and origin]
    E -->|Yes| G[Check expected response fields]
```

## Installation and serving

| Symptom | Recovery |
| --- | --- |
| npm not available | Verify Node 22 and npm on PATH, or use npm.cmd on Windows |
| ERESOLVE | Confirm repository `.npmrc` and use `npm ci` |
| Dev server port collision | Select a free port or stop your earlier server |
| CSS/JS 404 | Rebuild with the intended `PUBLIC_URL` and serve at that prefix |
| Pages landing 404 | Check Actions source, initial run, environment and deployed URL |
| Deep link 404 | Return to project root. SkyCast has a single lookup page |

## Provider and browser

1. Open DevTools Network and enable request preservation only while diagnosing.
2. Submit a public test city, such as `London,GB`.
3. Check whether the browser issued an HTTPS GET to OpenWeather.
4. Inspect the status and response shape without copying the URL.
5. For 401 check key activation. For 404 verify the city spelling. For 429 check account usage.
6. If Fetch rejects, inspect disconnected or filtered networks, certificate errors and CORS diagnostics. Verify the browser origin and provider response headers.

A command-line request does not reproduce browser cross-origin enforcement. A simulated browser response does verify most application behavior. See [API contract](docs/weather-api.md) and [testing](docs/testing.md).

## Workflow failures

Check the first failing step, commit, actor and job permissions. If a README push races a newer main update, rerun from the current branch. If an npm audit step fails, inspect the dependency paths and use the advisory details during maintenance. For asset errors compare the uploaded archive with the output of `node scripts/check-repository.js --build`.
