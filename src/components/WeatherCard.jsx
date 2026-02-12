const weatherMap = {
  "clear sky": "Cerah",
  "few clouds": "Sedikit berawan",
  "scattered clouds": "Berawan",
  "broken clouds": "Berawan tebal",
  "overcast clouds": "Mendung",
  "light rain": "Hujan ringan",
  "moderate rain": "Hujan sedang",
  "heavy intensity rain": "Hujan lebat",
  "shower rain": "Hujan deras",
  thunderstorm: "Badai petir",
  snow: "Salju",
  mist: "Berkabut",
};

export default function WeatherCard({ weather }) {
  const descEn = weather.weather[0].description;
  const descId = weatherMap[descEn] || descEn;

  const iconCode = weather?.weather?.[0]?.icon;
  const iconSrc = iconCode
    ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
    : "";

  return (
    <article
      className="card weather-card"
      aria-label={`Cuaca di ${weather.name}`}
    >
      <div className="card-header">
        <h2>{weather.name}</h2>
        <small className="updated">
          Terakhir:{" "}
          {new Date(weather.dt * 1000).toLocaleString("id-ID", {
            dateStyle: "short",
            timeStyle: "short",
          })}
        </small>
      </div>

      <div className="card-body">
        <img
          src={iconSrc}
          alt={`ikon cuaca ${descId}`}
          className="weather-icon"
          onError={(e) => {
            e.currentTarget.onerror = null;
            
            e.currentTarget.src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='100%' height='100%' fill='%23e6eef6'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='36' fill='%230f172a'>☁️</text></svg>`;
          }}
        />

        <div className="main-temp">
          <h3>{Math.round(weather.main.temp)}°C</h3>
          <p className="desc">{descId}</p>
        </div>
      </div>

      <div className="card-details">
        <div className="detail-item">
          <strong>Kelembapan</strong>
          <span>{weather.main.humidity}%</span>
        </div>

        <div className="detail-item">
          <strong>Angin</strong>
          <span>{weather.wind.speed} m/s</span>
        </div>

        <div className="detail-item">
          <strong>Suhu</strong>
          <span>{Math.round(weather.main.feels_like)}°C</span>
        </div>

        <div className="detail-item">
          <strong>Tekanan</strong>
          <span>{weather.main.pressure} hPa</span>
        </div>
      </div>
    </article>
  );
}
