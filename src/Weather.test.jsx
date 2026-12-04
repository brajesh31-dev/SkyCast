import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import Weather from './Weather';

let root;
let container;
const originalFetch = global.fetch;
const originalKey = process.env.REACT_APP_OPENWEATHER_API_KEY;
const report = {
    name: 'New Delhi',
    sys: { country: 'IN' },
    main: { temp: 14.6 },
    weather: [{ main: 'Clouds' }]
};

function enter(input, value) {
    act(() => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value);
        input.dispatchEvent(new Event('input', { bubbles: true }));
    });
}

async function search(value) {
    const input = container.querySelector('.search-bar');
    enter(input, value);
    await act(async () => {
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    });
}

beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    delete process.env.REACT_APP_OPENWEATHER_API_KEY;
    global.fetch = jest.fn();
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    act(() => root.render(<Weather />));
});

afterEach(() => {
    act(() => root.unmount());
    container.remove();
    global.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.REACT_APP_OPENWEATHER_API_KEY;
    else process.env.REACT_APP_OPENWEATHER_API_KEY = originalKey;
    delete global.IS_REACT_ACT_ENVIRONMENT;
});

test('encodes city, uses metric units, and styles using the raw temperature', async () => {
    enter(container.querySelector('input[type=password]'), 'test-key');
    global.fetch.mockResolvedValue({ ok: true, json: async () => report });
    await search(' New Delhi,IN ');
    const url = new URL(global.fetch.mock.calls[0][0]);
    expect(url.origin).toBe('https://api.openweathermap.org');
    expect(url.searchParams.get('q')).toBe('New Delhi,IN');
    expect(url.searchParams.get('units')).toBe('metric');
    expect(container.querySelector('.app').classList.contains('cold')).toBe(true);
    expect(container.querySelector('.temp').textContent).toBe('15°C');
});

test('keeps the provider credential out of requests until the visitor enters it', async () => {
    await search('London');
    expect(global.fetch).not.toHaveBeenCalled();
    expect(container.querySelector('[role=status]').textContent).toMatch(/API key/);
});

test.each([
    [401, /rejected/],
    [404, /City not found/],
    [429, /limit reached/],
    [503, /temporarily unavailable/]
])('handles HTTP %s', async (status, message) => {
    enter(container.querySelector('input[type=password]'), 'test-key');
    global.fetch.mockResolvedValue({ ok: false, status });
    await search('Unknown City');
    expect(container.querySelector('[role=status]').textContent).toMatch(message);
    expect(container.querySelector('.temp')).toBeNull();
});

test('handles rejected fetch and incomplete JSON', async () => {
    enter(container.querySelector('input[type=password]'), 'test-key');
    global.fetch.mockRejectedValueOnce(new TypeError('Offline'));
    await search('London');
    expect(container.querySelector('[role=status]').textContent).toMatch(/connection/);
    global.fetch.mockResolvedValue({ ok: true, json: async () => ({ main: { temp: 12 } }) });
    await search('London');
    expect(container.querySelector('[role=status]').textContent).toMatch(/incomplete/);
});

test('an older reply cannot replace a newer result', async () => {
    enter(container.querySelector('input[type=password]'), 'test-key');
    let resolveEarlier;
    global.fetch.mockImplementationOnce(() => new Promise(resolve => {
        resolveEarlier = resolve;
    }));
    global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ...report, name: 'Berlin', sys: { country: 'DE' } })
    });
    await search('London,GB');
    await search('Berlin,DE');
    await act(async () => resolveEarlier({ ok: true, json: async () => report }));
    expect(container.querySelector('.location').textContent).toMatch(/Berlin,DE/);
});

test('uses Sunday as day zero when rendering the browser date', async () => {
    jest.useFakeTimers('modern');
    jest.setSystemTime(new Date(2026, 11, 6, 12));
    try {
        enter(container.querySelector('input[type=password]'), 'test-key');
        global.fetch.mockResolvedValue({ ok: true, json: async () => report });
        await search('New Delhi,IN');
        expect(container.querySelector('.date').textContent).toBe('Sunday 6 December 2026');
    } finally {
        jest.useRealTimers();
    }
});

test('shared-key lookups send only the city to the configured proxy', async () => {
    const previous = process.env.REACT_APP_WEATHER_PROXY_URL;
    process.env.REACT_APP_WEATHER_PROXY_URL = 'https://proxy.example/weather';
    try {
        act(() => root.render(<Weather />));
        expect(container.querySelector('input[type=password]')).toBeNull();
        global.fetch.mockResolvedValue({ ok: true, json: async () => report });
        await search('New Delhi,IN');
        expect(global.fetch).toHaveBeenCalledWith('https://proxy.example/weather?q=New+Delhi%2CIN');
        expect(container.querySelector('.temp').textContent).toBe('15°C');
    } finally {
        if (previous === undefined) delete process.env.REACT_APP_WEATHER_PROXY_URL;
        else process.env.REACT_APP_WEATHER_PROXY_URL = previous;
    }
});
