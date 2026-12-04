# Installing SkyCast

SkyCast runs from an existing checkout with Node and npm. Use Node 22 to match the hosted workflows. A modern browser and an OpenWeather account are needed to verify successful lookups. Build and mocked tests work without a provider credential.

## Contents

- [Install and start](#install-and-start)
- [Configure local access](#configure-local-access)
- [Verify and troubleshoot](#verify-and-troubleshoot)

## Install and start

```sh
node --version
npm --version
npm ci
npm start
```

Open the URL printed by the dev server, normally `http://localhost:3000/`. On Windows, use `npm.cmd` if PowerShell blocks `npm.ps1`. The repository's `.npmrc` enables legacy peer resolution for the inherited dependency tree. Verify that setting with `npm config get legacy-peer-deps` if installation fails with a peer conflict. Avoid regenerating the lockfile just to reproduce the baseline.

## Configure local access

Enter a personal key in the masked browser field or create `.env.local`. In PowerShell run `Copy-Item .env.example .env.local`. In a POSIX shell run `cp .env.example .env.local`. Set `REACT_APP_OPENWEATHER_API_KEY` and restart the dev server. The configured key becomes visible to the local browser. Use an empty value for an artifact you plan to share publicly.

After launching, submit `London,GB` and confirm the provider returns a city and country, a Celsius value and a condition. Then submit an implausible name to verify the error UI. If you lack a valid key, an authorization error verifies the HTTP failure path only.

## Verify and troubleshoot

```sh
npm test -- --watchAll=false --runInBand
npm run build
node scripts/check-repository.js
```

A default build serves at a web root. The Pages workflow sets `PUBLIC_URL=/SkyCast`. Use HTTP to serve the build at the appropriate prefix. Opening `build/index.html` directly with a file URL has different asset and origin behavior.

| Symptom | Check |
| --- | --- |
| npm command missing | Confirm Node and npm use the same installation and PATH |
| Port in use | Stop the server you own or set a different `PORT` |
| Key field missing unexpectedly | Inspect the process environment and dotenv files |
| Bundle starts but the API fails | Check key activation and Current Weather access |
| Build warns about Babel or Browserslist | Capture the message and compare it with the inherited toolchain baseline |

See [configuration](docs/configuration.md), [deployment](docs/deployment.md), and [troubleshooting](TROUBLESHOOTING.md).
