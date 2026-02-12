import WeatherIcon from "./WeatherIcon";

function getWeatherLabel(main) {
  switch (main) {
    case "Clear":
      return "Cerah";
    case "Clouds":
      return "Berawan";
    case "Rain":
      return "Hujan";
    case "Thunderstorm":
      return "Badai";
    case "Drizzle":
      return "Gerimis";
    case "Snow":
      return "Salju";
    case "Mist":
    case "Haze":
      return "Berkabut";
    default:
      return "Normal";
  }
}

export default function ForecastSummary({ forecast }) {
  return (
    <div className="forecast-summary">
      {forecast.map((item, i) => {
        const d = new Date(item.dt_txt);
        return (
          <div className="summary-card" key={i} aria-label={`Prakiraan ${i}`}>
            <p>
              {d.toLocaleDateString("id-ID", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </p>

            <div className="summary-row">
              <WeatherIcon
                type={item.weather[0].main}
                size={20}
                className="summary-icon"
              />
              <strong>{getWeatherLabel(item.weather[0].main)}</strong>
            </div>

            <div className="small-temp">{Math.round(item.main.temp)}°C</div>
          </div>
        );
      })}
    </div>
  );
}
