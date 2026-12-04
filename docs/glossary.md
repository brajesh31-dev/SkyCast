# SkyCast glossary

This reference defines terms as they are used in the application and gives a file or observable example for each concept.

| Term | Meaning in SkyCast | Example or reference |
| --- | --- | --- |
| API key | OpenWeather credential carried in the `appid` query field | The public page collects it in a masked field |
| Artifact | Static files uploaded from `build/` | HTML, hashed bundles, favicon, manifest and sitemap |
| Browser-local date | User device calendar date computed during render | A viewer may see a different date than the city |
| Canonical URL | Preferred published address of the page | Project root below the repository subpath |
| Condition | The first OpenWeather `weather` object's summary field | `Clouds` or `Clear` |
| CORS | Browser policy for reading responses across origins | An HTTP success can still be inaccessible if the origin is disallowed |
| Current weather | One snapshot of provider conditions | The current endpoint returns no daily forecast series |
| Deployment environment | GitHub environment applying to the Pages deploy job | `github-pages` |
| Dotenv | Configuration files read by `config/env.js` | `.env.local` for optional local key |
| Fixture | Controlled data used for a deterministic test | A response with `main.temp` of 14.6 |
| Metric units | Provider unit convention used by SkyCast | Temperature is interpreted as Celsius |
| OIDC | Federated identity permission used by Pages deployment | The deploy job has `id-token: write` |
| Provider | Service answering the browser request | OpenWeather |
| Request counter | Ref identifying which submitted search may update the UI | A late response from an earlier search is ignored |
| Run conclusion | Result of a completed Actions workflow | README links the latest conclusion and commit |
| Search draft | Text currently entered in the city field | Draft can differ from a city request already in flight |
| Source map | Build metadata linking generated output to source | Browser-visible when published, so configuration still needs review |
| Subpath | URL prefix for the project site | `/SkyCast/` on the account's Pages domain |

## Terms to disambiguate

Use **Current Weather** for the endpoint and **conditions** for the result. The project was originally described as a forecast application, but the shipped API lookup displays current results. Use **embedded local key** for the compile-time developer option and **personal key** for a visitor-entered credential. Use **Pages health check** for the actual workflow probe and **live weather test** for a successful provider lookup.

See [architecture](architecture.md), [API reference](weather-api.md), and [workflow operations](github-actions.md).
