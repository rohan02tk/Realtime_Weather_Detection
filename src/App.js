import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import CurrentWeather from './components/CurrentWeather';
import WeatherAlerts from './components/WeatherAlerts';
import Your_Plans from './components/Yourplans';
import Login from './components/Login'; // Import your login component
import './styles/styles.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Authentication state

  const handleLogin = (credentials) => {
    // Replace this with your actual login logic
    if (credentials.username === "react" && credentials.password === "weather") {
      setIsAuthenticated(true);
      return true; // Login successful
    }
    return false; // Invalid credentials
  };

  return (
    <div className="welcome">
    <h1>Welcome to the Weather App</h1>
    <p>Get weather updates for your location!</p>
    <Router>
      <div className="App">
        <Header />
        <Routes>

          <Route path="/Home" element={<Home />} />
          <Route path="/current-weather" element={<CurrentWeather />} />
          <Route path="/weather-alerts" element={<WeatherAlerts />} />

          {/* Check authentication only when accessing Your_Plans */}
          <Route
            path="/Your_Plans"
            element={
              isAuthenticated ? (
                <Your_Plans />
              ) : (
                <Login onLogin={handleLogin} />
              )}
          />
        </Routes>
      </div>
    </Router>
    </div>
  );
}

export default App;
