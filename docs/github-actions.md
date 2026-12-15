# GitHub Actions and maintenance automation

SkyCast uses three workflows. Each workflow has a distinct trigger and trust boundary. Action versions are pinned to commit SHAs with major version comments.

## Contents

- [Workflow map](#workflow-map)
- [README status refresh](#readme-status-refresh)
- [Permissions and concurrency](#permissions-and-concurrency)
- [Recovery](#recovery)

## Workflow map

| Workflow | Trigger | Evidence |
| --- | --- | --- |
| `ci.yml` | Push to main except README-only changes, PR, manual | Jest, build-time ESLint, local Markdown link/fence checks, asset checks, high/critical dependency audit |
| `deploy-pages.yml` | Main push affecting shipped files or build scripts, manual | Tests, production build, Pages artifact, deployment and HTTP health checks |
| `readme-update.yml` | 03:30 UTC, 15:30 UTC, manual on main | Snapshot of repository counts, technical doc count, latest completed CI and Pages runs |

The dependency audit fails CI on high or critical npm findings. Inspect its full output for lower-severity findings rather than treating a green gate as an advisory-free lockfile. The Pages workflow runs tests itself so that manually dispatched deployments still validate the commit they ship.

## README status refresh

03:30 and 15:30 UTC correspond to 09:00 and 21:00 IST. GitHub schedules can start late. The updater uses GitHub CLI and the job token to read repository fields and latest completed workflow runs. It changes only the two-marker region and reports no completed run when an endpoint returns an empty list.

```mermaid
flowchart TD
    T[Schedule or dispatch] --> R[Read repository and workflow results]
    R --> M[Validate README markers]
    M --> D{Status content changed}
    D -->|Yes| C[Commit README alone]
    D -->|No| X[Exit without commit]
```

The latest CI conclusion is linked to its run and SHA. It is not a count of individual tests and may refer to an earlier commit. Pages status represents the workflow's conclusion, including its health check, and does not measure continuous uptime.

## Permissions and concurrency

CI reads contents. The build job reads source and creates the artifact. The deployment job gets Pages and OIDC permissions. The README job needs Actions read and contents write. Concurrency prevents overlapping deployment and README writes. Scheduled workflow pushes use the default Actions token and the validation and deployment workflow filters avoid README-only loops.

## Recovery

| Failure | Action |
| --- | --- |
| Invalid README markers | Restore exactly one start and end marker in order |
| Read-only token or protected branch | Inspect Actions policy and main branch rules. Do not bypass required checks |
| Concurrent human push | Rerun on updated main so the bot calculates from the latest base |
| Page metadata checks fail | Check final URL, build prefix and artifact contents |
| Audit advisories appear | Record identifiers and affected paths, then plan targeted upgrades |

See [deployment](deployment.md), [testing](testing.md), and [handoff](../PROJECT_HANDOFF.md).
