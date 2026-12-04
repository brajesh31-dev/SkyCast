# GitHub Pages deployment

SkyCast deploys as static HTML, JavaScript, CSS and images at the project prefix `/SkyCast/`. The workflow publishes `build/` using the GitHub Pages artifact and environment. A Page with working static assets can serve visitors before they supply their individual OpenWeather credentials.

## Contents

- [Configure repository](#configure-repository)
- [Reproduce the artifact](#reproduce-the-artifact)
- [Verify production](#verify-production)
- [Recovery](#recovery)

## Configure repository

1. Open repository Settings, then Pages, and select **GitHub Actions** under Build and deployment.
2. Confirm Actions permissions are enabled and the `github-pages` environment allows `main`.
3. Dispatch **Deploy Pages** from `main` or push a change covered by its path filters.
4. Record the deployment run, deployed commit and URL.

```mermaid
flowchart LR
    Main[main commit] --> Build[Install test and build]
    Build --> Audit[Check artifact references]
    Audit --> Artifact[Upload build directory]
    Artifact --> Deploy[Pages deployment]
    Deploy --> Verify[HTTPS health checks]
```

## Reproduce the artifact

PowerShell:

```powershell
$env:PUBLIC_URL='/SkyCast'
$env:REACT_APP_OPENWEATHER_API_KEY=''
npm.cmd ci
npm.cmd test -- --watchAll=false --runInBand
npm.cmd run build
node scripts/check-repository.js --build
```

On POSIX, build with `PUBLIC_URL=/SkyCast REACT_APP_OPENWEATHER_API_KEY= npm run build`. Serve the build files from a `SkyCast` directory under a local server root to reproduce the production subpath. Keep source maps and browser assets free of credentials. The project-level `robots.txt` is available as an asset, and hostname-level directives come from the origin root.

## Verify production

| Check | Expected |
| --- | --- |
| Application HTML | HTTP 200 and SkyCast title |
| Static assets | URLs begin with the configured project prefix and return expected file types |
| Sitemap and preview | HTTP 200 over HTTPS |
| Missing URL | Pages returns a 404 with a link back to the app |
| Keyboard and mobile | Inputs fit, preserve focus, and can be submitted |
| Valid weather lookup | Displays conditions for the matched city |
| Invalid city or credential | Announces a distinct recovery message |

Health checks in the workflow cover HTML and two metadata assets. Browser validation covers the credential field, static dependencies, request result, and layout. See [testing](testing.md) for a manual pass.

## Recovery

If Pages remains 404 at the root, confirm the source, default branch, deployment environment and path. A broken child asset often indicates a missing project prefix. For a production regression, revert the relevant commit on `main` and rerun the workflow. Keep the artifact tied to a known Git SHA. Check [workflow operations](github-actions.md) before editing workflow permissions.
