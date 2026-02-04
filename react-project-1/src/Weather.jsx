import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function fetchWeather(e) {
    e.preventDefault();

    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);
    setCity("");

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`
      )
      .then((res) => {
        setWeather(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("City not found");
        setLoading(false);
      });

  }

  return (
    <div className="weather-container">
      <h2>Weather App 🌦️</h2>

      <form onSubmit={fetchWeather}>
        <input
          type="text"                   
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button type="submit">Get Weather</button>
      </form>

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h3>{weather.name}</h3>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />

          <p className="temp">{weather.main.temp}°C</p>
          <p className="condition">
            {weather.weather[0].main}
          </p>
        </div>
      )}
    </div>
  );
}

export default Weather;