# SkyCast interface, compatibility, and performance

The existing screen uses a full-height weather photograph, a gradient overlay, a wide search input, and a centered conditions card. The credential field appears only without a build-time key. Error text is announced through a status region.

## Visual structure

| Selector | Role |
| --- | --- |
| `.app` | Initial tree image and background transition |
| `.app.cold` | Photograph for raw temperatures below 15 °C |
| `.app.warm` | Photograph for raw temperatures at or above 15 °C |
| `main` | Viewport-height overlay and content spacing |
| `.search-box` | City input, conditional key field, and status |
| `.location-box` | Matched city/country and viewer date |
| `.weather-box` | Rounded temperature and primary condition |

CSS imports three photos so Webpack resolves their deployment paths. The photographs are decoration. Location, temperature, and weather condition remain visible as text.

## Accessibility and compatibility

Test keyboard focus on both inputs, password labeling, status announcements and the reduced-motion media query. The city input has an accessible name. The credential field wraps using flexbox. The card updates without moving focus. A manual screen-reader pass is still needed for successful result discovery and reading order.

Use browsers with Fetch, URLSearchParams and the modern React runtime. Production transpilation and CSS processing are driven by the existing Browserslist configuration. Treat the list as a build target, with actual browser results recorded separately.

## Performance investigation

Open DevTools Network, disable cache, and reload once. Group resources by type. The first load includes JavaScript, CSS, and at least the photograph needed for the initial selector. Trigger both temperature states using controlled responses and observe which photo requests follow. Use throttling to distinguish asset load from provider delay.

Check that the browser has no repeating weather requests when idle. Each eligible Enter creates one request. SkyCast has no built-in debounce, provider cache, or progress indicator. Changes to the photographs, preloading, or request semantics need their own measurement and visual verification.

See the [accessibility statement](../ACCESSIBILITY.md), [test matrix](testing.md) and [workflow](application-workflow.md).
