# SkyCast privacy notice

SkyCast processes city lookups inside a browser. It uses GitHub Pages for static hosting and OpenWeather for data. This notice describes the application code and identifies third-party processing boundaries.

## Data inventory

| Data | Destination or location | Lifetime in app |
| --- | --- | --- |
| City input | React component, then OpenWeather when submitted | Until successful submission clears the unchanged input, or reload |
| Personal key | Masked field memory and provider query | Until changed or page reload |
| Weather JSON | React state | Until replaced, cleared or reload |
| Browser date | Local Date object | Computed during render |
| Hosting request metadata | GitHub Pages infrastructure | Governed by hosting provider |
| API request metadata | OpenWeather infrastructure | Governed by provider |

The app has no analytics instrument, account database, cookies set by its own code, geolocation permission prompts, local storage, or server-side application logs. Unsubmitted city input stays in the page. Search sends the city and API key, which are visible in browser tooling. OpenWeather and hosting infrastructure may process network metadata and keep their own logs. [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) · [OpenWeather Privacy Policy](https://openweather.co.uk/privacy-policy)

## Practical controls

- Use a general city rather than an address or personal identifier.
- Reload to clear mounted state when leaving a shared device.
- Avoid recording the network URL or exporting an unsanitized HAR.
- Manage the key and limits through your OpenWeather account.
- Review browser password manager and extension settings separately.

See [security](SECURITY.md) and [the API contract](docs/weather-api.md) for the credential and data flow.

When shared-key mode is enabled, SkyCast sends the submitted city through its Cloudflare Worker to OpenWeather. The Worker keeps the provider key on the server and uses the connecting IP for rate limiting.
