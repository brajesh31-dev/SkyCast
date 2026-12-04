# SkyCast contribution report

This report records the inherited app separately from current repository work and describes the evidence available for the project's history.

## Inherited and added work

| Area | Inherited | Current enhancement |
| --- | --- | --- |
| React app | One weather component and city search | Validation, status messages, race guard and weekday correction |
| OpenWeather | Current Weather endpoint, metric units | Encoded query and personal-key path without bundled credentials |
| Visual design | Original photographs and temperature threshold | Focus and reduced motion, credential control and status region |
| Toolchain | Ejected CRA scripts, React, Webpack, Babel, Jest | Reproducible peer-resolution setting and regression fixtures |
| Repository | Starter README and ignore rules | SkyCast identity, metadata, design assets, workflow checks and project guides |

## Historical evidence

The supplied workspace had no Git metadata, and the target repository was empty before publication work. Adjacent filenames and VS Code local-history indexes were checked for project-specific material. No recoverable dated project version with substantiated authorship was identified. The profile repository establishes current maintainer identity, separate from the history of this app.

Current changes use actual timestamps. The local pre-change snapshot contains a SHA-256 inventory of the supplied files. The original source's embedded credential stays confined to the private baseline and is excluded from published history.

## Verification boundaries

The baseline build compiled successfully. Its Jest invocation reported no tests. Current weather regression tests use synthetic fixtures. A live OpenWeather request returned HTTP 200 for London with a metric temperature and a wildcard CORS header. The npm audit reported 66 advisory entries across packages, including five critical and 35 high. The original dependency versions were retained. See [testing](docs/testing.md) for distinctions and [notice](NOTICE.md) for attribution scope.
