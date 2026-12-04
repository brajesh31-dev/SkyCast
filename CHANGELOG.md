# SkyCast changelog

## Unreleased

This section records the repository enhancement against the supplied pre-Git snapshot. It does not assign an earlier release date or version to inherited code.

### Application fixes

- Removed the literal OpenWeather credential from source and stopped logging response objects.
- Added a masked visitor key field for credential-free builds and local environment configuration.
- Encoded city queries and handled unsuccessful HTTP responses, rejected Fetch and incomplete data.
- Preserved the latest submitted result when overlapping searches complete out of order.
- Corrected the weekday mapping and added named inputs, focus indication and reduced-motion support.

### Repository and delivery

- Added SkyCast metadata, JSON-LD, project sitemap, icon, social image and custom Pages 404.
- Added CI validation, GitHub Pages delivery and twice-daily README status refresh.
- Added weather regression fixtures, a local reference checker and operational documentation.
- Recorded the known limits of inherited code, asset and history provenance.

See the [contribution report](CONTRIBUTION_REPORT.md) for evidence and the [roadmap](ROADMAP.md) for proposals.
