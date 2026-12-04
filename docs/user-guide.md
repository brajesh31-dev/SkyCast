# SkyCast user guide

SkyCast retrieves current city weather from OpenWeather. Start with a city and an active personal weather key.

## Search

1. Open the published site or the localhost URL printed by the development server.
2. Enter the key in the masked field if the page shows it.
3. Enter a city, optionally with a country code. Try `London,GB`.
4. Press Enter. Confirm the matched city and country when the response appears.
5. Reload after use to clear the mounted page's key and weather state.

## Interpret a result

| Label | Meaning |
| --- | --- |
| Location | Provider's matched city and country |
| Date | Browser-local calendar date |
| Temperature | Rounded Celsius value |
| Condition | Provider's first summary condition |
| Background | Cold below 15 °C and warm at or above 15 °C before rounding |

A temperature of 14.6 °C rounds to 15 °C while the cold photograph remains. The app keeps the preceding result visible while a request is pending. No spinner is shown. A failed request clears the card and displays a status message.

## Resolve an error

A missing input is announced before any request. A city-not-found message suggests checking spelling or using a country code. A key rejection requires checking the OpenWeather account and API product access. A limit message calls for waiting and checking usage. Connection failures may stem from offline browsing, filtering or provider availability.

For keyboard use, Tab between the available fields and submit with Enter. Keep full request URLs out of shared browser evidence, as they expose the key. See the [accessibility statement](../ACCESSIBILITY.md), [privacy notice](../PRIVACY.md), and [troubleshooting guide](../TROUBLESHOOTING.md).
