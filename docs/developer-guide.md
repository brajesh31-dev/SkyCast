# Developing and maintaining SkyCast

Start with the existing app entry chain and reproduce the current behavior before changing code. SkyCast uses an ejected JavaScript configuration and a single weather component.

## Daily workflow

1. Run `npm ci` using Node 22.
2. Follow [installation](../INSTALLATION.md) and reproduce the issue on localhost.
3. Identify whether the symptom originates in React state, provider response, dev server, or Pages configuration.
4. Make the smallest change that fixes the behavior while retaining the original search and layout.
5. Run Jest, Webpack build and repository validation. Add manual evidence for visual or provider changes.
6. Review the diff for environment files, generated output, and unrelated asset changes before committing.

## Debugging by boundary

| Boundary | Initial inspection |
| --- | --- |
| Template to React root | Verify mount element and bundle load |
| Search input to handler | Confirm Enter and composition behavior |
| Browser to provider | Inspect status and decoded city without copying `appid` |
| Response to card | Check required fields and latest-request behavior |
| Webpack to Pages | Inspect built asset prefix and upload root |
| Documentation to automation | Confirm README markers and local links |

The mocked `Weather.test.jsx` fixtures avoid live provider variability. When adding a regression fixture use synthetic JSON with the minimum fields consumed. Follow [testing](testing.md) for running the suite and keyboard or viewport checks.

## Maintenance intervals

Review failing workflows after each application change. Review audit reports and action updates when new advisories appear. Revisit the city lookup contract when OpenWeather changes product availability. Keep [handoff](../PROJECT_HANDOFF.md), [notice](../NOTICE.md) and [roadmap](../ROADMAP.md) current when evidence changes.

Avoid changing React, Webpack configuration, photo layouts, and provider integration in the same contribution. Keeping each concern small makes it easier to identify the source of a regression and revert the affected commit.
