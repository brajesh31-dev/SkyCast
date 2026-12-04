import React, { useRef, useState } from 'react'
import './Weather.css'
import openWeatherLogo from './assets/openweather-logo.png'

const api ={

    base: "https://api.openweathermap.org/data/2.5/"
}


const Weather = () => {

    const[query,setQuery] = useState('');
    const [weather,setWeather] = useState({});

    const proxyUrl = process.env.REACT_APP_WEATHER_PROXY_URL;
    const configuredKey = process.env.REACT_APP_OPENWEATHER_API_KEY;
    const [personalKey, setPersonalKey] = useState('');
    const [error, setError] = useState('');
    const request = useRef(0);

    const search = async evt => {
        if (evt.key !== 'Enter' || evt.nativeEvent.isComposing) return;

        const city = query.trim();
        const key = (configuredKey || personalKey).trim();
        const currentRequest = ++request.current;

        if (!city || (!proxyUrl && !key)) {
            setError(city ? 'Enter an OpenWeather API key.' : 'Enter a city name.');
            return;
        }

        setError('');
        const params = new URLSearchParams({ q: city });
        const endpoint = proxyUrl || api.base + 'weather';
        if (!proxyUrl) {
            params.set('units', 'metric');
            params.set('appid', key);
        }
        try {
            const response = await fetch(endpoint + '?' + params);
            if (currentRequest !== request.current) return;
            if (!response.ok) {
                const messages = {
                    401: 'OpenWeather rejected the API key.',
                    404: 'City not found. Check the spelling or add a country code.',
                    429: 'OpenWeather request limit reached. Try again later.'
                };
                setError(messages[response.status] || 'Weather is temporarily unavailable.');
                setWeather({});
                return;
            }
            const result = await response.json();
            if (currentRequest !== request.current) return;
            if (!Number.isFinite(result?.main?.temp) || !result?.name ||
                !result?.sys?.country || !result?.weather?.[0]?.main) {
                setError('OpenWeather returned incomplete weather data.');
                setWeather({});
                return;
            }

            setWeather(result);
            setQuery(previous => previous.trim() === city ? '' : previous);
        } catch {
            if (currentRequest !== request.current) return;
            setError('Could not load weather. Check your connection and try again.');
            setWeather({});
        }
    };

    const dateBuilder = (d) => {
        let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];


        let day = days[d.getDay()];
        let date = d.getDate();
        let month = months[d.getMonth()];
        let year = d.getFullYear();

        return `${day} ${date} ${month} ${year}`
    }



  return (
    <div className={(typeof weather.main != "undefined") ? ((weather.main.temp<15) ? 'app cold' : 'app warm') : 'app'}>
        
        <main>
            <div className='search-box'>
                <input type='text'
                className='search-bar'
                aria-label='City name'
                placeholder='Search Weather Of Your City..'
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={search}/>
                {!proxyUrl && !configuredKey && (
                    <label className='api-key'>
                        OpenWeather API key
                        <input type='password' autoComplete='off' value={personalKey}
                            onChange={event => setPersonalKey(event.target.value)}
                            onKeyDown={search} />
                    </label>
                )}
                <div role='status'>{error}</div>
            </div>

            {(typeof weather.main != "undefined")?(
                <div>
                    <div className='location-box'>
                        <div className='location'>
                          {weather.name},{weather.sys.country}
                        </div>
                       
                       <div className='date'>
                          {dateBuilder(new Date())}
                       </div>
                    
                    </div>

                    <div className='weather-box'>
                      <div className='temp'>
                          {Math.round(weather.main.temp)}°C
                      </div>

                      <div className='weather'>
                        {weather.weather[0].main}
                      </div>
                      <a className='weather-attribution' href='https://openweathermap.org/'>
                          <img src={openWeatherLogo} alt='' width='72' height='31' />
                          <span>Weather data provided by OpenWeather</span>
                      </a>
                    </div>
                </div>
            ): (' ')}
            
        </main>
    </div>
  )
}

export default Weather