# SkyCast presentation and viva guide

Present SkyCast as a current-conditions application. Begin with the original city workflow, explain one technical decision, and finish with measured limitations.

## Practical presentation sequence

| Time | Demonstration | Point to explain |
| --- | --- | --- |
| 1 minute | Open the application and enter a city | User need and current-conditions scope |
| 1 minute | Show matched city, condition and temperature | Provider fields and metric units |
| 2 minutes | Show `Weather.jsx` and the architecture diagram | Browser, static host and API boundaries |
| 1 minute | Reproduce a 404 or show a mocked test | Evidence for failure handling |
| 1 minute | Explain Pages, credentials and limitations | Repeatable delivery and future work |

Enter a personal key before screen sharing. Keep Network request URLs off the presentation. If the provider is unavailable, show the mocked suite and describe it as a simulation.

## Fundamentals

**What is the problem?** Retrieve and display current city weather through a simple interface.

**What technologies are in the request path?** React, browser Fetch and URLSearchParams, HTTPS, and OpenWeather. Webpack prepares the browser assets before serving.

**Which fields are shown?** City name, country, browser day/date, rounded Celsius temperature, and first provider condition.

**Why could the date differ from the searched city?** It uses the viewer's browser clock and timezone.

**Why does the app display 15 °C on a cold background?** It compares the raw number for styling and rounds independently for presentation.

## Intermediate

**Why encode the request?** City input may contain spaces, punctuation and non-ASCII letters. URLSearchParams encodes the parameter value.

**Why check response status?** Fetch can resolve for HTTP error statuses. Checking response status lets the app distinguish common provider failures.

**Why validate a success payload?** A parsed JSON object may lack required data. Field guards prevent access to nonexistent properties and report incomplete results.

**What state is retained while the request is pending?** The previous card remains visible when present. Status is cleared at the start of a valid request.

**Why user-provided keys?** Static deployment cannot hold a shared server-side credential. A visitor key lets the original provider path work without publishing a shared value in source or bundles.

## Advanced

**How do you prevent out-of-order responses?** A ref increases for each eligible submission. Handlers check it after the HTTP response and JSON parsing, and before changing state after a failure.

**What does the race guard leave open?** Earlier requests may still complete, use quota, or be visible in the Network panel.

**How are CORS and HTTPS different?** HTTPS protects transport. CORS controls cross-origin browser access to responses.

**Why use both simulated and real tests?** Mocks are deterministic and cover precise return shapes. A real request checks protocol, provider behavior and credentials for that run.

**What must change for long-term city geocoding?** Evaluate the provider's supported geocoder and request economics, then preserve the existing city UX while testing ambiguity and error paths.

**What can cause Pages asset failures?** A build assembled for root URLs when the application is served under `/SkyCast/`. Review the artifact and deployment base path.

## Follow-up exercise

Predict how a 401, 404 and 429 differ in the UI. Check each in the test suite. Draw the request sequence from the [workflow guide](application-workflow.md) and describe which parts a local static-host preview can verify. Read the [project report](project-report.md) for contribution boundaries.
