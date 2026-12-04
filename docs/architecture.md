# SkyCast architecture

SkyCast divides responsibilities among a static host, a React browser application, and the OpenWeather data service. The host supplies the application files. The OpenWeather origin independently serves current weather.

## Contents

- [System boundary](#system-boundary)
- [Source responsibilities](#source-responsibilities)
- [State and rendering](#state-and-rendering)

## System boundary

![Static host, browser, and provider](assets/system.svg)

```mermaid
flowchart TD
    Host[Static Pages artifact] --> Root[Browser React root]
    Root --> App[App]
    App --> Weather[Weather]
    Weather --> Inputs[City and credential inputs]
    Weather --> Status[Status and results]
    Weather <-->|HTTPS and JSON| Provider[OpenWeather]
```

A working application shell proves the static files loaded. A usable lookup requires the provider, a valid key, and an allowed browser origin. No server-side SkyCast process handles the lookup.

## Source responsibilities

| Source | Responsibility | Verification |
| --- | --- | --- |
| `src/index.js` | Calls `createRoot` on the template's root element | Render the application in a browser |
| `src/App.js` | Wraps the weather component | Confirm component mount path |
| `src/Weather.jsx` | City input, request ordering, validation and results | Run mocked weather tests |
| `src/Weather.css` | Three backgrounds, layout, focus and motion | Inspect at narrow and wide viewports |
| `config/webpack.config.js` | Resolves modules, assets and environment | Check production artifact |
| `config/jest/` | Transforms JSX, styles and assets in tests | Run Jest before updating toolchain |
| `public/index.html` | Document metadata and application mount | Inspect built HTML under the base path |

The original `App.css` and `index.css` are retained but have no import in the entry chain. Three photos are referenced by Weather CSS. The remaining original photograph is retained in source.

## State and rendering

The result starts as an empty object. A validated success updates the current weather and conditionally clears the city input. A disclosure-safe status region presents errors. A ref carries the request counter without causing re-renders. React state holds the key and response until the page reloads.

The app has no route manager, database, provider proxy, job queue, or geolocation. See [application workflow](application-workflow.md) for the async lifecycle and [configuration](configuration.md) for Webpack inputs.

## Application invariants

| Invariant | Enforcement | Why it matters |
| --- | --- | --- |
| Keep one app mount | HTML root and `ReactDOM.createRoot` | Local and static builds enter the same component |
| Preserve metric lookup | `units: 'metric'` in search | °C label matches the requested data |
| Render after validation | Guard in the latest-request branch | Malformed replies do not reach object chains in JSX |
| Prioritize newer requests | Ref checked after Fetch and JSON | Variable request timing does not overwrite newer results |
| Keep no credential in the published bundle | Empty workflow configuration | Visitors use their own key and quota |
| Attribute displayed provider data | Logo and credit in result block | Results remain connected to their source |

### Implementation tradeoffs

A browser-only lookup lets Pages publish without runtime infrastructure. It puts the request and credential in the browser, which is appropriate only for a credential the visitor is authorized to submit. A provider proxy would create a separate service and a different security model. No proxy exists in the current system.

A short local state model fits a single search screen. Adding historic views, cross-page sharing, or cached provider data would change ownership of that state and require explicit review of privacy, data terms, and deployment.

The inherited photos use CSS imports. The public favicon and preview are served directly because metadata must resolve before JS renders. Retain those placement assumptions when moving assets.
