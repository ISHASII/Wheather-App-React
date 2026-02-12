import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import ForecastChart from "./components/ForecastChart";
import ForecastSummary from "./components/ForecastSummary";
import CityTable from "./components/CityTable";
import "./index.css";
import WeatherIcon from "./components/WeatherIcon";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function getDominantWeather(forecast) {
  const count = {};

  forecast.forEach((item) => {
    const main = item.weather[0].main;
    count[main] = (count[main] || 0) + 1;
  });

  return Object.entries(count).sort((a, b) => b[1] - a[1])[0]?.[0];
}

function formatWeather(main) {
  const map = {
    Clear: "☀️ CERAH",
    Clouds: "☁ BERAWAN",
    Rain: "🌧 HUJAN",
    Thunderstorm: "⛈ BADAI",
    Drizzle: "🌦 GERIMIS",
    Snow: "❄️ SALJU",
    Mist: "🌫 BERKABUT",
    Haze: "🌫 BERKABUT",
  };

  return map[main] || "🌤 NORMAL";
}

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const dominantWeather = getDominantWeather(forecast) || "";
  const dominantText = formatWeather(dominantWeather);
  const dominantLabel = dominantText.replace(/^\S+\s*/, "");

  const handleReset = () => {
    setCity("");
    setWeather(null);
    setForecast([]);
    setError("");
  };

  const getWeather = async () => {
    if (!city) return;

    try {
      setLoading(true);
      setError("");

      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`,
      );

      if (!currentRes.ok) throw new Error("Kota tidak ditemukan");

      const currentData = await currentRes.json();
      const forecastData = await forecastRes.json();

      setWeather(currentData);

      const daily = forecastData.list.filter((item) =>
        item.dt_txt.includes("12:00:00"),
      );

      setForecast(daily);
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="app-header">
        <h1>Cuaca Lokal</h1>
        <p className="subtitle">Informasi cuaca cepat dan mudah dipahami</p>
      </header>

      <div className="search-box">
        <input
          aria-label="Nama kota"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && getWeather()}
          placeholder="Masukkan nama kota..."
        />
        <button onClick={getWeather} className="btn-primary">
          Cari
        </button>
        {weather && (
          <button onClick={handleReset} className="btn-reset">
            Reset
          </button>
        )}
      </div>

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-layout">
          <WeatherCard weather={weather} />

          {forecast.length > 0 && (
            <div className="forecast-area">
              <ForecastChart forecast={forecast} />
              <ForecastSummary forecast={forecast} />

              <p className="dominant-weather">
                <strong>Ringkasan cuaca:</strong> 5 hari ke depan didominasi
                oleh{" "}
                <span className="dominant-icon" aria-hidden>
                  <WeatherIcon type={dominantWeather} size={20} />
                </span>{" "}
                <span className="dominant-label">{dominantLabel}</span>
              </p>
            </div>
          )}
        </div>
      )}

      <CityTable />
    </div>
  );
}
