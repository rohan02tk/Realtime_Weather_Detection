import React, { useState } from 'react';

const WeatherAlerts = () => {
    const [city, setCity] = useState('');
    const [alerts, setAlerts] = useState([]);

    const fetchWeatherAlerts = async () => {
        const apiKey = '82005d27a116c2880c8f0fcb866998a0';
        const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`;

        try {
            // Get latitude and longitude for the city
            const geoResponse = await fetch(geoUrl);
            const geoData = await geoResponse.json();

            if (geoData.length === 0) {
                alert('City not found.');
                return;
            }

            const { lat, lon } = geoData[0];

            // Fetch weather alerts using One Call API
            const oneCallUrl = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&appid=${apiKey}`;
            const response = await fetch(oneCallUrl);
            const data = await response.json();

            console.log(data);  // Debugging: Logs the fetched data to console

            if (data.alerts && data.alerts.length > 0) {
                setAlerts(data.alerts);
            } else {
                alert('No alerts for this location.');
                setAlerts([]);
            }
        } catch (error) {
            console.error('Error fetching weather alerts:', error);
            alert('Error fetching weather alerts. Please try again.');
        }
    };

    return (
        <div className="container">
            <h1>Weather Alerts</h1><br></br>
            <input
                type="text"
                placeholder="Enter city name"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            /><br></br><br></br>
            <button onClick={fetchWeatherAlerts}>Get Alerts</button><br></br>

            {alerts.length > 0 ? (
                <div>
                    {alerts.map((alert, index) => (
                        <div key={index}>
                            <h3>{alert.event}</h3>
                            <p>{alert.description}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <p>{/* No alerts available. */}</p>
            )}
        </div>
    );
};

export default WeatherAlerts;
