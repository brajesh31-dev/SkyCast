# SkyCast roadmap

SkyCast currently provides browser-based city lookup, current conditions in Celsius, temperature-dependent photos and actionable failure messages. The repository includes reproducible build, CI and Pages configuration. Work below is proposed and depends on maintainer prioritization.

## Priorities

| Priority | Proposal | Acceptance evidence |
| --- | --- | --- |
| First | Review inherited audit findings | Advisory inventory, targeted upgrades and working baseline tests |
| First | Resolve image provenance and grant scope | Source records, license terms and attribution where required |
| Next | Assess supported city geocoding | Document migration options, request costs and preserved city behavior |
| Next | Add an accessible submission and pending state | Keyboard, mobile and screen-reader tests |
| Later | Evaluate observation timestamp and unit preferences | Field semantics, user tests and minimal scope |
| Later | Evaluate forecasts as a product decision | Provider contract, rate budget and interface design |

## Maintenance constraints

Keep the existing OpenWeather integration unless a separately approved change requires another service. Preserve the original three states and search behavior during toolchain upgrades. Test provider changes against valid cities, ambiguous matches, rate limits and a failed request. Prefer work that improves correctness and verifiability over added dependencies.

## Reviewed limitations

The date is browser-local, only one result is shown, personal keys are required for public lookups, and the app has no offline weather or server-side broker. The Pages checks cover delivery while browser tests cover behavior. See [architecture](docs/architecture.md) and [testing](docs/testing.md).
