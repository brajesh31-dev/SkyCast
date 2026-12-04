# Instructions for SkyCast coding agents

## Inspect the workspace

Read [handoff](PROJECT_HANDOFF.md), the relevant technical guide, and the working tree status before editing. Preserve existing user changes and record which inputs have been verified. Treat the project as an ejected React application, with Webpack and Jest under their existing paths.

## Preserve the application

Keep the React entry chain, OpenWeather endpoint, metric request, original photo states and raw 15 °C threshold unless the task explicitly changes them. Avoid replacing the toolchain or adding dependencies for lightweight repository tasks. Make fixes through the existing component and build paths.

## Keep the credential boundary

Use synthetic keys in tests. Do not put working OpenWeather keys in Git, README, test output, issue evidence, browser artifacts, or shared build variables. The public site uses an in-memory visitor credential. A `REACT_APP_*` value enters browser code even if it originated in a GitHub secret.

## Validate and document

| Change | Checks |
| --- | --- |
| Behavior | Jest, production build and relevant browser cases |
| Visual and accessibility | Keyboard, narrow width, zoom, motion preference and weather photo states |
| Pages | `PUBLIC_URL=/SkyCast`, artifact path check and hosted checks if authorized |
| Documentation | Local paths, Markdown fences, diagram render and verified claims |
| Identity | Confirm links against the profile repository or authenticated GitHub identity |

Use SkyCast and Brajesh Kumar in public maintainer metadata, and cite verifiable prior authorship. Keep the MIT grant scoped as stated in [NOTICE.md](NOTICE.md). Preserve documentary evidence for earlier changes and do not invent dates or provenance.

## Git and delivery

Use meaningful conventional messages, one changed file per commit when requested, actual dates and authorized GitHub identity. Check the destination and branch before pushing. Keep generated builds, local environment files and baseline copies out of Git. Do not create releases or tags for Pages deployment. Follow [workflow operations](docs/github-actions.md).
