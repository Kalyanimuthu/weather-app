import { useState } from "react";
import WeatherCard from "./components/WeatherCard";

export default function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${
          import.meta.env.VITE_WEATHER_API_KEY
        }&units=metric`
      );

      if (!res.ok) throw new Error("City not found");

      const result = await res.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-extrabold text-white mb-8">
        🌦 Weather App
      </h1>

      <div className="flex gap-3 mb-6 w-full max-w-md">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          className="flex-1 px-4 py-3 rounded-xl outline-none"
        />
        <button
          onClick={fetchWeather}
          className="bg-indigo-600 text-white px-5 rounded-xl hover:bg-indigo-700 transition"
        >
          Search
        </button>
      </div>

      {loading && (
        <p className="text-white text-lg animate-pulse">
          Fetching weather...
        </p>
      )}

      {error && (
        <p className="text-red-500 font-semibold">{error}</p>
      )}

      {data && <WeatherCard data={data} />}
    </div>
  );
}
