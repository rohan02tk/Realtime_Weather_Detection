import axios from 'axios';

const API_KEY = '82005d27a116c2880c8f0fcb866998a0';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`;

export const fetchCurrentWeather = async (location) => {
    try {
        const response = await axios.get(`${BASE_URL}/weather`, {
            params: {
                q: location,
                units: 'metric', // or 'imperial' for Fahrenheit
                appid: API_KEY,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching current weather:', error);
        throw error;
    }
};

export const fetchWeatherAlerts = async (location) => {
    try {
        const response = await axios.get(`${BASE_URL}/alerts`, {
            params: {
                q: location,
                appid: API_KEY,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching weather alerts:', error);
        throw error;
    }
};

export const Home = async (location) => {
    try {
        const response = await axios.get(`${BASE_URL}/Home`, {
            params: {
                q: location,
                units: 'metric',
                appid: API_KEY,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching weather data', error);
        throw error;
    }
};
