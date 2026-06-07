import { useState, useCallback } from "react";
import { fetchWeatherData } from "../api/weatherApi";

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getWeather = useCallback(async (city) => {
    if (!city) return;
    setLoading(true);
    setError(null);
    setWeather(null);
    try {
      const data = await fetchWeatherData(city);
      setWeather(data);
    } catch (err) {
      setError("Could not fetch weather. Try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { weather, loading, error, getWeather };
};
