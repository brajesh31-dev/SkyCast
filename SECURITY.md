# SkyCast security policy

SkyCast issues browser requests to OpenWeather. Static hosting serves code and assets, while the provider processes city and key values. The supported repository configuration uses the main branch, HTTPS Pages, and a public build with no embedded weather key.

## Contents

- [Report confidentially](#report-confidentially)
- [Threat model](#threat-model)
- [Credential exposure response](#credential-exposure-response)
- [Maintenance checks](#maintenance-checks)

## Report confidentially

Use GitHub's private vulnerability reporting if available. Otherwise contact the maintainer through a private channel listed in [MAINTAINERS.md](MAINTAINERS.md). Give the affected commit or URL, impact, minimal description, environment, and safe reproduction conditions. Remove credentials, private search terms and browser exports. Public issues are appropriate for ordinary failures without sensitive evidence.

The maintainer should acknowledge receipt when able, confirm the affected configuration, coordinate mitigation and disclosure, and record the fix once disclosure is safe. No fixed response time is promised.

## Threat model

| Risk | Existing control | Residual exposure |
| --- | --- | --- |
| Key in published bundle | Credential-free Pages build | Browser-supplied values are inspectable in the request |
| Query manipulation | URLSearchParams encodes the submitted city | Provider still sees the city and can reject it |
| Untrusted returned text | React text rendering and field checks | Service availability and data authenticity depend on provider and HTTPS |
| Stale asynchronous results | Latest-request guard | Earlier requests can use quota |
| Dependency or action compromise | Lockfile, SHA pins, audit and scoped workflow permissions | Inherited advisories and transitive components require maintenance |
| Key in evidence | Redaction guidance and removed response console logging | Browser and network tools can retain detailed requests |

## Credential exposure response

1. Revoke or rotate the exposed key in the provider account.
2. Check usage and alerts. Record the affected time range and artifact or commit without the value.
3. Remove the source of the key from the live configuration.
4. Rebuild and verify served artifacts and browser behavior without the key.
5. Review repository history and artifacts for continued exposure. Any history changes require separate coordination.

The original snapshot contained a literal key. Any retained private snapshot containing it is sensitive. Keep those copies out of Git and public artifacts.

## Maintenance checks

Run the [test matrix](docs/testing.md), inspect the dependency audit and confirm the Pages artifact prompts for the visitor key. Never use a GitHub secret to embed a shared key in browser JavaScript. HTTPS protects transport and CORS controls response access. Both leave the key visible to the authorized browser and service.

See [privacy](PRIVACY.md), [API details](docs/weather-api.md), and [deployment](docs/deployment.md).

## Evidence and traceability

| Evidence item | Safe to share | Remove before sharing |
| --- | --- | --- |
| Provider response | Status, response time, city example and presence of expected fields | Full query URL, key and private city |
| Build log | Workflow run, commit, failed step and artifact name | Environment dumps, authorization headers |
| Browser screenshot | Status region and public example | Password autofill or DevTools request details |
| Dependency report | Package name, advisory identifier and dependency chain | Unrelated machine or account identifiers |

### Evaluate dependency findings

1. Identify the affected version in the lockfile and the direct package that brings it into the tree.
2. Determine where the package runs. Separate tooling that runs at build time from code shipped to browsers.
3. Check the upstream advisory and candidate update.
4. Run the baseline and candidate through CI, local preview and representative browser tests.
5. Publish a focused update with the affected scope and evidence.

An audit finding does not by itself establish that the deployed static site exhibits the affected behavior. A successful deploy does not resolve inherited audit findings. Dependency maintenance removes tooling only after validating that the checked-in site does not use it. For example, the legacy service-worker bundler had no worker source or registration, and the build statistics command uses the existing JSON utility instead of a dedicated serializer. The npm audit gate stops on high and critical results; lower-severity tooling findings remain reviewable in the audit output.
