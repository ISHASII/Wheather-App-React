import { useState, useEffect } from "react";
import WeatherIcon from "./WeatherIcon";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const INDONESIA_CITIES = [
  "Jakarta",
  "Surabaya",
  "Bandung",
  "Medan",
  "Semarang",
  "Makassar",
  "Palembang",
  "Denpasar",
  "Yogyakarta",
  "Manado",
  "Balikpapan",
  "Pontianak",
  "Padang",
  "Banjarmasin",
  "Malang",
  "Jayapura",
  "Ambon",
  "Kupang",
  "Mataram",
  "Pekanbaru",
];

function labelCuaca(main) {
  const map = {
    Clear: "Cerah",
    Clouds: "Berawan",
    Rain: "Hujan",
    Drizzle: "Gerimis",
    Thunderstorm: "Badai Petir",
    Snow: "Salju",
    Mist: "Berkabut",
    Haze: "Berkabut",
    Fog: "Berkabut",
    Smoke: "Berasap",
  };
  return map[main] || main;
}

const descMap = {
  "clear sky": "Langit cerah",
  "few clouds": "Sedikit berawan",
  "scattered clouds": "Berawan",
  "broken clouds": "Berawan tebal",
  "overcast clouds": "Mendung",
  "light rain": "Hujan ringan",
  "moderate rain": "Hujan sedang",
  "heavy intensity rain": "Hujan lebat",
  "very heavy rain": "Hujan sangat lebat",
  "extreme rain": "Hujan ekstrem",
  "freezing rain": "Hujan beku",
  "light intensity shower rain": "Hujan gerimis ringan",
  "shower rain": "Hujan deras",
  "heavy intensity shower rain": "Hujan deras lebat",
  "ragged shower rain": "Hujan deras sporadis",
  "light intensity drizzle": "Gerimis ringan",
  drizzle: "Gerimis",
  "heavy intensity drizzle": "Gerimis lebat",
  thunderstorm: "Badai petir",
  "thunderstorm with light rain": "Badai petir dengan hujan ringan",
  "thunderstorm with rain": "Badai petir dengan hujan",
  "thunderstorm with heavy rain": "Badai petir dengan hujan lebat",
  "light thunderstorm": "Badai petir ringan",
  "heavy thunderstorm": "Badai petir hebat",
  "ragged thunderstorm": "Badai petir sporadis",
  snow: "Salju",
  "light snow": "Salju ringan",
  "heavy snow": "Salju lebat",
  sleet: "Hujan es",
  mist: "Berkabut",
  haze: "Kabut asap",
  fog: "Kabut tebal",
  smoke: "Berasap",
  dust: "Berdebu",
  sand: "Berpasir",
  tornado: "Tornado",
  squalls: "Angin kencang",
};

function terjemahkanDesc(desc) {
  return descMap[desc] || desc;
}

const GROUP_ORDER = [
  "Cerah",
  "Berawan",
  "Hujan",
  "Gerimis",
  "Badai Petir",
  "Berkabut",
  "Berasap",
];

export default function CityTable() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchAll() {
      setLoading(true);
      const results = [];

      for (let i = 0; i < INDONESIA_CITIES.length; i += 5) {
        const batch = INDONESIA_CITIES.slice(i, i + 5);
        const promises = batch.map(async (name) => {
          try {
            const res = await fetch(
              `https://api.openweathermap.org/data/2.5/weather?q=${name},ID&appid=${API_KEY}&units=metric`,
            );
            if (!res.ok) return null;
            const data = await res.json();
            return {
              name: data.name,
              temp: Math.round(data.main.temp),
              humidity: data.main.humidity,
              wind: data.wind.speed,
              weatherMain: data.weather[0].main,
              desc: data.weather[0].description,
            };
          } catch {
            return null;
          }
        });

        const batchResults = await Promise.all(promises);
        results.push(...batchResults.filter(Boolean));
      }

      if (!cancelled) {
        setCities(results);
        setLoading(false);
      }
    }

    fetchAll();
    return () => {
      cancelled = true;
    };
  }, []);

  const grouped = {};
  cities.forEach((c) => {
    const label = labelCuaca(c.weatherMain);
    if (!grouped[label]) grouped[label] = [];
    grouped[label].push(c);
  });

  const sortedGroups = Object.entries(grouped).sort(([a], [b]) => {
    const ia = GROUP_ORDER.indexOf(a);
    const ib = GROUP_ORDER.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  if (loading) {
    return (
      <section className="city-table-section">
        <h2>Cuaca Kota-Kota di Indonesia</h2>
        <p className="loading-table">
          Memuat data cuaca kota-kota di Indonesia...
        </p>
      </section>
    );
  }

  return (
    <section className="city-table-section">
      <h2>Cuaca Kota-Kota di Indonesia</h2>

      {sortedGroups.map(([label, items]) => (
        <div className="city-group" key={label}>
          <div className="city-group-header">
            <WeatherIcon type={items[0].weatherMain} size={18} />
            <span>
              {label} ({items.length} kota)
            </span>
          </div>

          <table className="city-table">
            <thead>
              <tr>
                <th>Kota</th>
                <th>Suhu</th>
                <th>Kelembapan</th>
                <th>Angin</th>
                <th>Keterangan</th>
              </tr>
            </thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.name}>
                  <td>{c.name}</td>
                  <td className="temp-cell">{c.temp}°C</td>
                  <td className="humidity-cell">{c.humidity}%</td>
                  <td>{c.wind} m/s</td>
                  <td>{terjemahkanDesc(c.desc)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </section>
  );
}
