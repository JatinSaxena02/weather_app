import axios from "axios";
const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;
const BASE_URL = "https://api.weatherstack.com";

export const fetchWeatherData = async (city) => {
  if (!API_KEY) {
    throw new Error(
      "Failed to load API key. Please set EXPO_PUBLIC_WEATHER_API_KEY in your .env file.",
    );
  }
  try {
    const res = await axios.get(`${BASE_URL}/current`, {
      params: {
        query: city,
        access_key: API_KEY,
        units: "m",
      },
    });
    if (!res.data?.current || !res.data?.location) {
      throw new Error(res.data?.error?.info || "Invalid weather response");
    }
    return res.data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
};
