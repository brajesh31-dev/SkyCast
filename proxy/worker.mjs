export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const headers = { Vary: 'Origin', 'Cache-Control': 'no-store' };
    if (origin === env.SITE_ORIGIN) headers['Access-Control-Allow-Origin'] = origin;
    const reply = (status, body) => Response.json(body, { status, headers });
    const url = new URL(request.url);

    if (url.pathname !== '/weather') return reply(404, { error: 'Not found' });
    if (request.method !== 'GET') return reply(405, { error: 'GET required' });
    if (origin !== env.SITE_ORIGIN) return reply(403, { error: 'Origin not allowed' });

    if (origin !== env.SITE_ORIGIN) return reply(403, { error: 'Origin not allowed' });

    const city = url.searchParams.get('q')?.trim();
    if (!city || city.length > 120) return reply(400, { error: 'Enter a city name' });
    if (!env.OPENWEATHER_API_KEY) return reply(503, { error: 'Weather is unavailable' });

    const client = request.headers.get('CF-Connecting-IP') || 'unknown';
    const { success } = await env.WEATHER_LIMIT.limit({ key: client });
    if (!success) return reply(429, { error: 'Request limit reached' });

    const upstream = new URL('https://api.openweathermap.org/data/2.5/weather');
    upstream.search = new URLSearchParams({ q: city, units: 'metric', appid: env.OPENWEATHER_API_KEY });
    try {
      const response = await fetch(upstream, {
        redirect: 'error',
        signal: AbortSignal.timeout(8000)
      });
      if (response.status === 404) return reply(404, { error: 'City not found' });
      if (response.status === 429) return reply(429, { error: 'Provider request limit reached' });
      if (!response.ok) return reply(502, { error: 'Weather provider unavailable' });

      const data = await response.json();
      if (typeof data?.name !== 'string' || typeof data.sys?.country !== 'string' ||
          !Number.isFinite(data.main?.temp) || typeof data.weather?.[0]?.main !== 'string') {
        return reply(502, { error: 'Incomplete weather data' });
      }
      return reply(200, {
        name: data.name,
        sys: { country: data.sys.country },
        main: { temp: data.main.temp },
        weather: [{ main: data.weather[0].main }]
      });
    } catch {
      return reply(502, { error: 'Weather provider unavailable' });
    }
  }
};
