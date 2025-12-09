'use client'

import { useState } from "react";
import { LoaderOne } from "./ui/loader";

interface WeatherData {
    name: string;
    sys: {
        country: string;
    };
    weather: {
        description: string;
    }[];
    main: {
        temp: number;
        humidity: number;
    };
    wind: {
        speed: number;
    };
}

const Card = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHERMAP_API_KEY;
    const BASE_URL = "http://api.openweathermap.org/data/2.5";

    const fetchWeather = async () => {
        if (!searchTerm) return;
        setLoading(true);
        setError('');
        setWeatherData(null);
        try {
            const endpoint = `${BASE_URL}/weather?q=${encodeURIComponent(searchTerm)}&appid=${API_KEY}&units=metric`;
            const response = await fetch(endpoint);
            if (!response.ok) {
                throw new Error('City not found');
            }
            const data = await response.json();
            setWeatherData(data);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="bg-gray-900 max-w-3xl min-h-128 w-full mt-32 p-5 border border-amber-50 rounded-4xl">
            <div className="flex justify-center gap-2 mb-4">
                <input
                    type="text"
                    value={searchTerm}
                    placeholder="Search for a city"
                    className="p-4 border rounded-3xl"
                    onChange={(event) => setSearchTerm(event.target.value)}
                />
                <button
                    className="p-4 bg-amber-500 text-white rounded-3xl"
                    onClick={fetchWeather}
                    disabled={loading}
                >
                    {loading ? 'Searching...' : 'Search'}
                </button>
            </div>
            {error && (
                <div className="text-red-500 text-center mb-4">{error}</div>
            )}
            <div className="flex justify-center mt-10">
                { loading && <LoaderOne/> }
            </div>
            {weatherData && (
                <div className="text-center mt-4">
                    <h2 className="text-2xl font-bold mb-2">{weatherData.name}, {weatherData.sys.country}</h2>
                    <div className="text-lg">{weatherData.weather[0].description}</div>
                    <div className="text-4xl font-bold">{Math.round(weatherData.main.temp)}°C</div>
                    <div className="mt-2">Humidity: {weatherData.main.humidity}%</div>
                    <div>Wind: {Math.round(weatherData.wind.speed)} m/s</div>
                </div>
            )}
        </div>
    )
}

export default Card