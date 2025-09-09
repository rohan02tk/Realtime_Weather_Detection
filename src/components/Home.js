import React, { useState } from 'react';

const Home = () => {
    const [city, setCity] = useState('');
    const [weatherInfo, setWeatherInfo] = useState(null);
    const [error, setError] = useState('');

    const getWeather = async () => {
        if (!city) {
            alert('Please enter a city name.');
            return;
        }

        const apiKey = '82005d27a116c2880c8f0fcb866998a0';
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (response.ok) {
                setWeatherInfo(data);
                setError('');
            } else {
                setError(`Sorry: ${data.message}`);
                setWeatherInfo(null);
            }
        } catch (error) {
            console.error('Error fetching weather data:', error);
            setError('Error fetching weather data. Please try again.');
            setWeatherInfo(null);
        }
    };

    return (
        <div className="container">
            <h1>Welcome to Travel Companion</h1><br></br>
            <input
                type="text"
                placeholder="Enter city name"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            /><br></br><br></br>
            <button onClick={getWeather}>Get Weather</button><br></br><br></br>
            
            {error && <p style={{ color: 'red' }}>{error}</p>}

            {weatherInfo && (
                <div>
                    <h2>{weatherInfo.name}</h2>
                    <p>Temperature: {(weatherInfo.main.temp - 273.15).toFixed(2)} °C</p>
                    <p>Humidity: {weatherInfo.main.humidity}%</p>
                    <p>Wind Speed: {weatherInfo.wind.speed} m/s</p>
                </div>
            )}
        </div>
    );
};

export default Home;
