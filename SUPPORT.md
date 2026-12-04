# Supporting SkyCast users

Use the troubleshooting guide for local setup or API errors. File a public repository issue for reproducible application or deployment defects. Report vulnerabilities privately.

## Choose a channel

| Request | Channel |
| --- | --- |
| npm or local server setup | [Installation](INSTALLATION.md) and [troubleshooting](TROUBLESHOOTING.md) |
| Provider key status or quota | [OpenWeather](https://openweathermap.org/) account or support |
| Reproducible SkyCast bug | [Repository issues](https://github.com/brajesh31-dev/SkyCast/issues) |
| Accessibility barrier | Accessibility issue template and [accessibility guidance](ACCESSIBILITY.md) |
| Confidential vulnerability | [Security policy](SECURITY.md) |

## Prepare a report

Include the commit or Pages URL, time and timezone, browser, operating system, viewport when relevant, and exact status message. List the action you took and what you expected. State whether the API was mocked or live. For a deployment problem include the Actions run and failing job or asset path.

Remove `appid`, authorization headers, secrets, full query URLs, and file paths disclosing personal details. Reproduce with a public example city when possible. Do not attach a raw browser network export.

## FAQ

**Does a 401 mean the site is down?** It means the service rejected a credential for that request. Confirm activation and product access.

**Why is the Pages home visible when search fails?** The static site and provider are separate systems. Capture the provider status and the site URL separately.

**Can the maintainer restore an OpenWeather key?** Keys are administered through the visitor's provider account. Never send the key to anyone for support.
