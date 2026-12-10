
import './App.css'
import { useState, useEffect } from 'react';
import Weather from './Weather';

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getWeather() {
      try {
        const r = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?zip=10001,us&appid=MY_WEATHER_API&units=metric&lang=he`
        );

        const data = await r.json();

        if (!r.ok) {
          throw new Error(data.message);
        }

        setWeather(data);
      } catch (e) {
  console.error('Oops:', e);
  setError(e.message);
}
    }

    getWeather();
  }, []);

  return (
    <>
      <h1>Weather App!</h1>

       {error && <p style={{ color: 'red' }}>{error}</p>}
      {weather && <Weather weather={weather} />}
    </>
  )
}

export default App
