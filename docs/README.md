# SkyCast documentation

Use this index to follow the application from entering a city to deploying a verified static artifact. Each guide lists concrete paths or observable behavior so readers can verify details against the implementation.

## Start here

| Reader | Start with | Expected result |
| --- | --- | --- |
| Visitor | [User guide](user-guide.md) | Submit a city and interpret the displayed result |
| Local developer | [Installation](../INSTALLATION.md) and [developer guide](developer-guide.md) | Run the inherited build and reproduce a change |
| Maintainer | [Project handoff](../PROJECT_HANDOFF.md) | Find the operating constraints and publication steps |
| Reviewer | [Testing](testing.md) and [security policy](../SECURITY.md) | Review evidence, limits, and reporting channels |
| Student | [Project report](project-report.md) and [viva guide](viva-questions.md) | Explain the implementation with a reproducible demo |

## Technical reference

| Guide | Scope |
| --- | --- |
| [Architecture](architecture.md) | System boundaries, components, rendering, and source map |
| [Application workflow](application-workflow.md) | Event, request, response, state transitions, and failure paths |
| [Weather API](weather-api.md) | Endpoints, parameters, examples, consumed fields, and statuses |
| [Configuration](configuration.md) | Environment files, build-time interpolation, and runtime inputs |
| [Interface design](ui-design.md) | CSS layout, accessibility, compatibility, and performance |
| [Testing](testing.md) | Test fixture, browser checks, documentation checks, and evidence |
| [Deployment](deployment.md) | Pages subpath, artifact contents, verification, and rollback |
| [Glossary](glossary.md) | Project-specific terminology |
| [GitHub Actions](github-actions.md) | CI, trust boundary, audit, README automation, and troubleshooting |

## Policies and evidence

- [Privacy](../PRIVACY.md) explains what the browser sends and retains.
- [Security](../SECURITY.md) describes the credential boundary and disclosure process.
- [Contribution guide](../CONTRIBUTING.md) covers code, documentation, and deployment reviews.
- [Contribution report](../CONTRIBUTION_REPORT.md) records inherited behavior, additions, and evidence limits.
- [Roadmap](../ROADMAP.md) distinguishes existing capabilities from proposed work.
- [Notice](../NOTICE.md) and [third-party notices](../THIRD_PARTY_LICENSES.md) explain licensing and provenance.

## Reading the diagrams

Solid arrows in Mermaid diagrams represent calls or data available in the current code. The delivery diagrams describe configured workflows and depend on GitHub actually enabling and running them. An asset illustrating the architecture is available as [SVG](assets/system.svg).
