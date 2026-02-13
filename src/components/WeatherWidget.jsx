import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Wind, Thermometer } from 'lucide-react';

const WeatherWidget = ({ lat, long, districtName, onWeatherCondition }) => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!lat || !long) return;

        const fetchWeather = async () => {
            setLoading(true);
            setError(null);
            try {
                // Using Open-Meteo Free API
                const response = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&timezone=auto`
                );

                if (!response.ok) throw new Error('Weather data fetch failed');

                const data = await response.json();
                setWeather(data.current);

                // Determine condition for farming advice
                let condition = "Neutral";
                // WMO Weather interpretation codes (simplified)
                // 0: Clear, 1-3: Cloudy, 51-67: Drizzle/Rain, 80-82: Showers, 95+: Thunderstorm
                const code = data.current.weather_code;

                if (code >= 51 || data.current.precipitation > 0) {
                    condition = "Rainy";
                } else if (code <= 3) {
                    condition = "Clear";
                }

                if (onWeatherCondition) {
                    onWeatherCondition({
                        code: code,
                        condition: condition,
                        temp: data.current.temperature_2m,
                        rain: data.current.precipitation
                    });
                }

            } catch (err) {
                console.error("Weather fetch error:", err);
                setError("Could not load weather");
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();
    }, [lat, long, districtName]); // Re-fetch if district changes

    if (!lat || !long) return null;

    if (loading) return (
        <div className="bg-blue-50 p-4 rounded-lg animate-pulse flex items-center justify-center">
            <span className="text-blue-600 text-sm">Loading weather for {districtName}...</span>
        </div>
    );

    if (error) return (
        <div className="bg-red-50 p-4 rounded-lg text-red-500 text-sm">
            {error}
        </div>
    );

    if (!weather) return null;

    const getWeatherIcon = (code) => {
        if (code <= 1) return <Sun className="h-8 w-8 text-yellow-500" />;
        if (code <= 3) return <Cloud className="h-8 w-8 text-gray-500" />;
        if (code >= 51) return <CloudRain className="h-8 w-8 text-blue-500" />;
        return <Sun className="h-8 w-8 text-yellow-500" />;
    };

    return (
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-5 shadow-sm border border-blue-200">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-lg font-semibold text-blue-900">Live Weather</h3>
                    <p className="text-sm text-blue-600">{districtName}</p>
                </div>
                {getWeatherIcon(weather.weather_code)}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="flex items-center">
                    <Thermometer className="h-5 w-5 text-blue-500 mr-2" />
                    <div>
                        <p className="text-xs text-blue-500">Temp</p>
                        <p className="font-bold text-gray-800">{weather.temperature_2m}°C</p>
                    </div>
                </div>
                <div className="flex items-center">
                    <Wind className="h-5 w-5 text-blue-500 mr-2" />
                    <div>
                        <p className="text-xs text-blue-500">Wind</p>
                        <p className="font-bold text-gray-800">{weather.wind_speed_10m} km/h</p>
                    </div>
                </div>
                <div className="flex items-center">
                    <CloudRain className="h-5 w-5 text-blue-500 mr-2" />
                    <div>
                        <p className="text-xs text-blue-500">Rain (Now)</p>
                        <p className="font-bold text-gray-800">{weather.precipitation} mm</p>
                    </div>
                </div>
                <div className="flex items-center">
                    <Cloud className="h-5 w-5 text-blue-500 mr-2" />
                    <div>
                        <p className="text-xs text-blue-500">Humid</p>
                        <p className="font-bold text-gray-800">{weather.relative_humidity_2m}%</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeatherWidget;
