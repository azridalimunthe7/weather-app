import "./App.css";
import { useState } from "react";
import clearImg from "./assets/clear.png";
import rainImg from "./assets/rain.png";
import cloudImg from "./assets/cloud.png";
import snowImg from "./assets/snow.png";
import mistImg from "./assets/mist.png";
import errorImg from "./assets/404.png";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(false);

  const handleSearch = async () => {
    if (!city) return;

    setError(false);
    setWeather(null);

    const APIKey = import.meta.env.VITE_API_KEY;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIKey}`,
    );

    const data = await res.json();

    if (data.cod === "404") {
      setError(true);
      setWeather(null);
      return;
    }

    setWeather(data);
    setError(false);
  };

  const getWatherImage = () => {
    if (!weather) return "";

    switch (weather.weather[0].main) {
      case "Clear":
        return clearImg;
      case "Rain":
        return rainImg;
      case "Clouds":
        return cloudImg;
      case "Snow":
        return snowImg;
      case "Haze":
        return mistImg;
      default:
        return "";
    }
  };

  return (
    <div
      className="container"
      style={{ height: error ? "400px" : weather ? "560px" : "105px" }}
    >
      {/* Seacrh */}
      <div className="search-box">
        <i className="fa-solid fa-location-dot"></i>
        <input
          type="text"
          placeholder="Enter Your Location"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />
        <button
          className="fa-solid fa-magnifying-glass"
          onClick={handleSearch}
        ></button>
      </div>

      {/* Error */}
      {error && (
        <div className="not-found fadeIn">
          <img src={errorImg} alt="error" />
          <p>Ooops! Invalid Location</p>
        </div>
      )}

      {/* Weather */}

      {weather && (
        <>
          <div className="weather-box fadeIn">
            <img src={getWatherImage()} alt="weather" />
            <p className="temperature">
              {parseInt(weather.main.temp)}
              <span>°C</span>
            </p>
            <p className="description">{weather.weather[0].description}</p>
          </div>

          <div className="weather-details fadeIn">
            <div className="humidity">
              <i className="fa-solid fa-water"></i>
              <div className="text">
                <span>{weather.main.humidity}%</span>
                <p>Humidity</p>
              </div>
            </div>

            <div className="wind">
              <i className="fa-solid fa-wind"></i>
              <div className="text">
                <span>{parseInt(weather.wind.speed)}km/h</span>
                <p>Wind Speed</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
