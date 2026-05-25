import { useState } from "react";
import axios from "axios";

import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import ForecastCards from "./components/ForecastCards";
import WeatherChart from "./components/WeatherChart";

function App() {

  const [city, setCity] = useState("Hyderabad");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);

  const API_KEY = "f5f9f80ea622024a5004be4142288b53";

  const getWeather = async () => {
    try {

      const current = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      const forecastData = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      );

      setWeather(current.data);
      setForecast(forecastData.data);

    } catch (error) {
      alert("City not found");
    }
  };

  return (
    <div className="container">

      <h1 className="title">
        Weather Dashboard
      </h1>

      <SearchBar
        city={city}
        setCity={setCity}
        getWeather={getWeather}
      />

      <CurrentWeather weather={weather} />

      <ForecastCards forecast={forecast} />

      <WeatherChart forecast={forecast} />

    </div>
  );
}

export default App;