# SkyCast academic project report

## Abstract

SkyCast demonstrates a client-side city weather application integrating a third-party current-conditions API. The React interface displays a matched location, browser-local date, rounded Celsius temperature and primary condition. The repository enhancement improves credential handling, error visibility and repeatable delivery while retaining the existing implementation.

## Contents

- [Problem and objectives](#problem-and-objectives)
- [Methodology](#methodology)
- [System design and implementation](#system-design-and-implementation)
- [Testing and results](#testing-and-results)
- [Contribution and limitations](#contribution-and-limitations)
- [Conclusion](#conclusion)

## Problem and objectives

Current weather is useful when a person can specify a city quickly and interpret the result. For an educational client, the technical problem is retrieving provider data with minimal infrastructure and using the response reliably. Results should distinguish a matched city from an ambiguous input and report typical failures clearly.

The implementation scope is one current snapshot, metric units and an existing photographic presentation. Key objectives are reproducing the build, retaining search behavior, separating normal and unsuccessful responses, and providing enough evidence to explain delivery.

## Methodology

Inspect the entry point, component, CSS and provider endpoint. Identify state and trust boundaries. Compare inherited behavior with controlled test outcomes. Use a real provider request for transport and a synthetic fixture for deterministic component tests. Verify static file paths separately from API behavior.

## System design and implementation

| Layer | Implementation | Responsibility |
| --- | --- | --- |
| Presentation | React JSX and CSS | Render search, status and weather fields |
| Transformation | URLSearchParams and numeric display rounding | Encode lookup and format results |
| Request | Browser Fetch and HTTPS | Receive provider response |
| Data validation | HTTP status and required JSON fields | Gate result rendering |
| Build | Ejected CRA, Webpack and Babel | Package application resources |
| Verification | Jest and repository scripts | Capture deterministic readiness evidence |
| Delivery | GitHub Actions and Pages | Publish the static artifact at the intended prefix |

```mermaid
flowchart LR
    U[Enter city] --> V[Validate input]
    V --> R[Fetch current conditions]
    R --> P[Check HTTP and JSON]
    P --> O[Render weather or report failure]
```

The ref-based request counter addresses responses completing out of order. A test fixture with 14.6 °C illustrates the difference between numeric decisions and presentation. The media state remains cold while the displayed label rounds to 15 °C.

## Testing and results

| Question | Method | Evidence |
| --- | --- | --- |
| Did the original source compile? | Baseline npm build | Compiled successfully |
| Did it provide a test baseline? | Baseline Jest invocation | Reported no test files |
| Are provider failures handled? | Jest response and rejection mocks | Distinct outcomes for 401, 404, 429 and server failure |
| Can a valid current response reach the client origin? | HTTPS provider call with Origin | Provider returned London, a metric temperature and wildcard CORS |
| What risks are inherited? | npm audit | 66 entries reported, including five critical and 35 high. The inherited dependency tree requires separate remediation |

A real provider response demonstrates availability for one request at verification time. The architecture cannot guarantee future quota, accuracy, or product behavior.

## Contribution and limitations

The original app supplied the search, provider, temperature logic and photos. Current work adds a safe public key path, validation, branding, SEO, verification and deployment infrastructure. The scoped license and earlier-history limits are documented in [contribution evidence](../CONTRIBUTION_REPORT.md).

The app has no forecast series, persisted searches, weather alerts, geolocation, backend, explicit busy state, or timezone conversion for searched cities. The current city lookup depends on a provider path documented as deprecated. See [roadmap](../ROADMAP.md) for possible improvements.

## Conclusion

The project demonstrates a small React-to-API application, with observable outcomes for success, authorization errors, missing cities, and invalid payloads. Evidence from the build, tests and live provider call covers different boundaries. See [viva guide](viva-questions.md) for a presentation sequence and follow-up questions.
