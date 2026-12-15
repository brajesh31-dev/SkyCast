# Testing and release evidence

SkyCast combines mocked API regressions, production compilation, repository checks, and a browser checklist. Treat each as evidence for the boundary it actually exercises.

## Contents

- [Automated checks](#automated-checks)
- [Browser matrix](#browser-matrix)
- [API and deployment evidence](#api-and-deployment-evidence)
- [Audit results](#audit-results)

## Automated checks

```sh
npm test -- --watchAll=false --runInBand
npm run build
node scripts/check-repository.js
npm audit --audit-level=high
```

The Weather test fixture mocks Fetch with New Delhi weather at 14.6 °C. Expect metric parameters, a cold class and the label `15°C`. Mock cases cover missing keys, invalid credentials, unknown city, throttling, service failure, network rejection, and incomplete JSON. The fixture uses synthetic key values and no external endpoint traffic.

The build runs the existing ESLint integration. The repository script checks local Markdown paths and simple anchors, fenced block balance, and expected Pages files when invoked with `--build`. External links, complex Markdown, and diagram rendering need their own validation.

## Browser matrix

| Scenario | Evidence to record |
| --- | --- |
| Desktop, empty state | App and initial photo render, title is correct |
| Narrow width and 200% zoom | Both inputs fit, focus remains visible, long text wraps |
| Keyboard | Tab order follows visible controls, Enter sends a single search |
| Screen reader | City and key have names, status messages are announced |
| Reduced motion | Background transition is disabled under the preference |
| Concurrent searches | A late first search cannot overwrite the second |
| Offline or blocked API | Status message appears, no stale weather card remains |
| Browser local midnight | Date uses viewer timezone and correct weekday |

## API and deployment evidence

Use a personal OpenWeather key on the browser origin being tested. Record the status, origin, and displayed fields. Redact the query URL and request exports. A successful mocked result verifies client logic. A successful service call verifies provider availability and credentials for that specific run.

For Pages, capture the hosted commit, health-check outcome, canonical location, JS/CSS asset status, sitemap, social preview, and 404 response. Follow [deployment](deployment.md). A static HTML health probe alone cannot establish mobile layout or successful provider calls.

## Audit results

A dependency audit reports the installed lockfile tree, including build and test tooling. Jest, its browser-like test environment, and its asset transforms are development dependencies; the served Pages artifact does not carry a Jest runtime. Review severity, dependency chain, and whether a vulnerable component is shipped to the browser or runs in CI. Avoid blanket auto-fixes that change the preserved toolchain without a tested upgrade plan. The CI high/critical threshold does not certify that lower-severity or GitHub-native alerts are clear. When changing the Webpack statistics path, run `PUBLIC_URL=/SkyCast npm run build -- --stats` and parse the generated `build/bundle-stats.json` separately. Do not publish the diagnostic statistics file.
