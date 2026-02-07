import { motion } from "framer-motion";

export default function WeatherCard({ data }) {
  const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative w-full max-w-md mt-8 rounded-[2.5rem] 
                 bg-white/70 backdrop-blur-xl shadow-2xl p-8"
    >
      {/* LOCATION */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-800">
          {data.name}
        </h2>
        <p className="text-sm text-slate-500">
          {data.sys.country}
        </p>
      </div>

      {/* ICON + TEMP */}
      <div className="flex flex-col items-center mt-4">
        <img
          src={icon}
          alt="weather"
          className="w-32 h-32 drop-shadow-lg"
        />

        <p className="text-6xl font-extrabold text-indigo-600 leading-none">
          {Math.round(data.main.temp)}°
        </p>

        <p className="mt-2 capitalize text-lg text-slate-600 tracking-wide">
          {data.weather[0].description}
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4 mt-8">
        <div className="rounded-2xl bg-sky-100/70 p-4 text-center">
          <p className="text-xs text-slate-500">Humidity</p>
          <p className="text-lg font-bold text-slate-800">
            {data.main.humidity}%
          </p>
        </div>

        <div className="rounded-2xl bg-indigo-100/70 p-4 text-center">
          <p className="text-xs text-slate-500">Wind</p>
          <p className="text-lg font-bold text-slate-800">
            {data.wind.speed} km/h
          </p>
        </div>

        <div className="rounded-2xl bg-pink-100/70 p-4 text-center">
          <p className="text-xs text-slate-500">Feels Like</p>
          <p className="text-lg font-bold text-slate-800">
            {Math.round(data.main.feels_like)}°
          </p>
        </div>
      </div>
    </motion.div>
  );
}
