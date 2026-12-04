# Build and runtime configuration

SkyCast uses the environment loader and Webpack configuration inherited from the ejected build. The runtime browser key and compile-time convenience key have different delivery paths.

## Contents

- [Inputs and priority](#inputs-and-priority)
- [Public artifact](#public-artifact)
- [Diagnose configuration](#diagnose-configuration)

## Inputs and priority

| Input | Reader | Effect |
| --- | --- | --- |
| `REACT_APP_OPENWEATHER_API_KEY` | Webpack and `Weather` | Optional embedded local development key |
| Personal key field | React state | Credential entered on a page without a configured key |
| `PUBLIC_URL` | `config/paths.js` and HTML interpolation | Base path for assets and public links |
| `PORT`, `HOST` | `scripts/start.js` | Development server binding |
| `CI` | Build and test scripts | Script behavior for automated checks |

The loader reads mode-specific local, local, mode-specific, and base dotenv files. Plain `.env.local` is skipped in test mode. Existing environment values take precedence. Webpack exposes `REACT_APP_*` through its environment replacement. An ignored environment file can still feed a public bundle.

## Public artifact

The Pages workflow sets `PUBLIC_URL=/SkyCast` and an empty weather key. The manifest links and icon use `%PUBLIC_URL%`. CSS-imported assets are rewritten by Webpack. The canonical, social card and sitemap URLs identify the intended publication location and are absolute.

## Diagnose configuration

1. Restart the dev server after editing a dotenv file.
2. Confirm the key field appears when no value is embedded.
3. Check served HTML for unresolved asset placeholders.
4. Confirm referenced bundle files are served under the project prefix.
5. Check the Actions artifact for unexpected dotenv files, then verify the public app still requests a personal key.

A missing key field in a credential-free build indicates an unexpected process or file value. Treat the resulting credential as exposed and follow the [security procedure](../SECURITY.md). See [installation](../INSTALLATION.md) and [deployment](deployment.md).
