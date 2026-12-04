# SkyCast project handoff

SkyCast is a small static React application maintained by Brajesh Kumar. The browser uses OpenWeather to show a single city result. Repo work adds controls around the inherited app and makes the build reproducible at the GitHub Pages project path.

## Where to continue

| Need | Start here |
| --- | --- |
| Run the app | [Installation](INSTALLATION.md) |
| Debug request failures | [Weather API](docs/weather-api.md) |
| Understand React state | [Architecture](docs/architecture.md) and [workflow](docs/application-workflow.md) |
| Verify regression fixes | [Testing](docs/testing.md) |
| Operate Pages | [Deployment](docs/deployment.md) and [Actions](docs/github-actions.md) |
| Audit claims and license scope | [Contribution report](CONTRIBUTION_REPORT.md) and [notice](NOTICE.md) |

## Operational checklist

- Keep Node 22 and lockfile install working.
- For Pages, confirm the Actions source and environment restrictions.
- Ensure the Pages artifact uses `/SkyCast/` and includes no embedded OpenWeather key.
- Verify a real lookup and relevant errors with a personal key.
- Capture desktop, mobile and keyboard evidence for UI changes.
- Visit the README status workflow at 09:00 or 21:00 IST or run it manually from main.
- Keep provider credentials and private baseline copies outside the repo.

## Outstanding maintenance

Review inherited audit findings and update packages with tests and explicit scope. Retain the existing React app during upgrades. Seek evidence for original application and image ownership before expanding license scope or changing attributions. Assess the deprecated city lookup before committing to its long-term availability.

If a future owner needs to change the publication target, align the workflow `PUBLIC_URL`, metadata, sitemap, 404 target, repository URL and README updater repository guard. Verify the target environment and canonical URL before enabling the new deployment.
