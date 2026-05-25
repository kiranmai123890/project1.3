function ForecastCards({ forecast }) {
  if (!forecast) return null;

  return (
    <div className="forecastGrid">
      {forecast.list.slice(0, 6).map((item, index) => (
        <div className="forecastCard" key={index}>
          <p>
            {new Date(item.dt_txt)
              .toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
              })}
          </p>

          <h3>{Math.round(item.main.temp)}°C</h3>

          <p>{item.weather[0].main}</p>
        </div>
      ))}
    </div>
  );
}

export default ForecastCards;