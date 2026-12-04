# Shared weather key

SkyCast can send city searches to a Cloudflare Worker. The Worker uses a runtime secret to call OpenWeather. GitHub Pages receives only the public Worker URL. Visitors use the existing search without a key field when that URL is configured.

1. Set the GitHub Actions repository variable `CLOUDFLARE_ACCOUNT_ID`. The Cloudflare account needs a `workers.dev` subdomain or a separately configured Worker route.
2. Set the GitHub Actions secrets `CLOUDFLARE_API_TOKEN` with permission to deploy a Worker and `OPENWEATHER_API_KEY` with a fresh provider key.
3. Run **Deploy weather proxy** from `main`. Copy the deployed Worker's HTTPS URL with `/weather` appended.
4. Set the GitHub Actions repository variable `SKYCAST_WEATHER_PROXY_URL` to that endpoint. Run **Deploy Pages** from `main`.
5. Open SkyCast, verify the key field is gone, and submit a city. The browser request should contain the city query only.

To fall back to visitor-entered keys, clear the proxy URL variable and rerun Pages. To rotate the shared key, update the GitHub secret and rerun the proxy workflow. The Worker uses a per-IP rate limit. Origin checks restrict ordinary browser access, but callers outside a browser can supply an Origin header, so monitor the OpenWeather account's usage and quota.

[Cloudflare Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/)
