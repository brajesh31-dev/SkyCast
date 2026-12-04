# Contributing to SkyCast

SkyCast accepts focused fixes to weather handling, accessibility, documentation, and repository delivery. Preserve the current React application, the photography and temperature threshold, and the established OpenWeather endpoint unless an approved change explicitly revises them.

## Contents

- [Prepare a change](#prepare-a-change)
- [Write and verify](#write-and-verify)
- [Submit evidence](#submit-evidence)
- [Contributor FAQ](#contributor-faq)

## Prepare a change

1. Follow [installation](INSTALLATION.md) and reproduce the baseline.
2. Use the intake template appropriate to the observed issue. Security issues go through the [security policy](SECURITY.md).
3. Identify the affected layer and the expected visible behavior.
4. Record Node, browser, and commit. Never attach raw provider URLs or screenshots showing credentials.

## Write and verify

| Change | Review evidence |
| --- | --- |
| City search | Fixture with a city containing a space and country code |
| Response handling | Success and matching failure test |
| Styling | Narrow and desktop screenshots, keyboard and reduced-motion notes |
| Build | Clean `npm ci`, compilation, asset path check |
| Documentation | Valid internal links and steps tested where possible |
| Workflow | Trigger, permissions, action pins, and expected logs |

Keep the lockfile stable for fixes without dependency changes. Format code in the style of the file you touch. Use meaningful conventional commits, such as `fix: guard incomplete weather results` or `docs: document Pages preview steps`. When maintaining the main branch under this repository's one-file convention, avoid empty commits.

## Submit evidence

Describe what changed, why, and how it was checked. Include the exact test command and whether the weather response was mocked or real. For contributions through pull requests, include code ownership, whether Pages needs manual setup, and rollback implications. Keep authorization and licensing claims tied to evidence.

## Contributor FAQ

**Can I add a forecast panel?** Discuss scope in a feature issue first. The current data contract is Current Weather, which does not supply a forecast series.

**Can I submit a provider URL as evidence?** Share status, timing and a sanitized summary. A raw query can contain the API key and personal location.

**Which checks should run for a docs-only edit?** Validate local links, render Markdown and Mermaid, and verify commands or source files used as evidence.

See [developer guide](docs/developer-guide.md), [testing](docs/testing.md), and [code of conduct](CODE_OF_CONDUCT.md).
