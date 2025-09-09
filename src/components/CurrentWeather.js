import React, { useState, useEffect } from 'react';

const CurrentWeather = () => {
  const [weatherData, setWeatherData] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        fetchWeather(lat, lon);
      }, error => {
        console.error('Error getting location:', error);
        alert('Error getting location. Please ensure location services are enabled.');
      });
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  }, []);

  const fetchWeather = (lat, lon) => {
    const apiKey = '82005d27a116c2880c8f0fcb866998a0';
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;

    fetch(url)
      .then(response => response.json())
      .then(data => {
        setWeatherData(data);
      })
      .catch(error => {
        console.error('Error fetching weather data:', error);
        alert('Error fetching weather data. Please try again.');
      });
  };

  return (
    <div className="current-weather-container">
      <h1>Current Weather Condition in your location</h1><br></br><br></br>
      {weatherData ? (
        <div>
          <h2>{weatherData.name}</h2>
          <p>Temperature: {(weatherData.main.temp - 273.15).toFixed(2)} °C / {((weatherData.main.temp - 273.15) * 9/5 + 32).toFixed(2)} °F</p>
          <p>Feels like: {(weatherData.main.feels_like - 273.15).toFixed(2)} °C</p>
          <p>Humidity: {weatherData.main.humidity}%</p>
          <p>Wind speed: {weatherData.wind.speed} m/s</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default CurrentWeather;
