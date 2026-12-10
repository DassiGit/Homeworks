function Weather({ weather }) {
    return (
        <>
            <div>The weather in {weather.name}</div>

            <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="Weather icon"
            />

            <div>
                {weather.main.temp} degrees C and {weather.weather[0].description}
            </div>
        </>
    );
}

export default Weather;