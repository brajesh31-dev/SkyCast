# Request, response, and state transitions

SkyCast starts without a result. Enter from either input submits the city to the OpenWeather Current Weather endpoint after local validation.

## Event and request sequence

```mermaid
sequenceDiagram
    actor User
    participant UI as Weather component
    participant API as OpenWeather
    User->>UI: Enter on city or key input
    UI->>UI: Trim values and advance request counter
    alt Inputs available
        UI->>API: GET current weather in metric units
        API-->>UI: HTTP status and JSON
        UI->>UI: Check request counter and response shape
        UI-->>User: Show weather or report failure
    else Input missing
        UI-->>User: Announce missing input
    end
```

Other keys and IME composition are ignored. A missing city or key invalidates a pending response, reports the missing input, and issues no new request. A valid submission clears the old status and keeps the previous result until the reply arrives.

## State outcomes

| Event | Result | City field |
| --- | --- | --- |
| Mount | Empty | Empty |
| Editing | Retained | Updated |
| Latest success | Replaced | Clears when unchanged since submission |
| Latest HTTP, shape, or network failure | Cleared | Kept for correction |
| Late reply | Unchanged | Unchanged |
| Reload | Empty | Empty |

## Example and debugging

Submit `London,GB` and immediately submit `Berlin,DE`. If the London response arrives after Berlin, it cannot take over the UI. The earlier HTTP request can still count against the account quota. Inspect status and timing without sharing the full query URL.

JSON parsing is asynchronous, so the latest-request guard runs again after parsing. The error handler also checks whether its request is still current. This is an ordering check within one mounted Weather component. See the [API contract](weather-api.md) and [test matrix](testing.md).
