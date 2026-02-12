export default function WeatherIcon({
  type = "Clear",
  size = 18,
  className = "",
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className,
  };

  switch (type) {
    case "Clear":
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="12" cy="12" r="4" fill="currentColor" />
        </svg>
      );

    case "Clouds":
      return (
        <svg {...common} aria-hidden="true">
          <path
            d="M18 15H7a4 4 0 010-8 5 5 0 0110 0 4 4 0 011 8z"
            fill="currentColor"
          />
        </svg>
      );

    case "Rain":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M16 13a4 4 0 10-8 0h8z" fill="currentColor" />
          <path
            d="M8 18l1-3M12 18l1-3M16 18l1-3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Snow":
      return (
        <svg {...common} aria-hidden="true">
          <g
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 8v8" />
            <path d="M8 12h8" />
            <path d="M9 9l6 6" />
            <path d="M9 15l6-6" />
          </g>
        </svg>
      );

    case "Thunderstorm":
      return (
        <svg {...common} aria-hidden="true">
          <path
            d="M13 11l-2 4h3l-2 4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M18 13a4 4 0 00-8 0"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      );

    case "Drizzle":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M16 13a4 4 0 00-8 0h8z" fill="currentColor" />
          <path
            d="M9 18l0-.01M15 18l0-.01"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Mist":
    case "Haze":
      return (
        <svg {...common} aria-hidden="true">
          <path
            d="M3 12h18"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="12" cy="12" r="4" fill="currentColor" />
        </svg>
      );
  }
}
