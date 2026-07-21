import React, { useState } from "react";
import { Sun, Cloud, CloudRain, CloudSnow, Wind, Search, Navigation } from "lucide-react";

interface WeatherData {
  city: string;
  temp: number;
  condition: string;
  icon: "sun" | "cloud" | "rain" | "snow" | "wind";
}

export default function WeatherWidget() {
  const [activeCityIdx, setActiveCityIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  const globalBureaus: WeatherData[] = [
    { city: "New York", temp: 82, condition: "Mostly Sunny", icon: "sun" },
    { city: "London", temp: 64, condition: "Overcast Drizzle", icon: "rain" },
    { city: "Tokyo", temp: 78, condition: "High Humidity", icon: "cloud" },
    { city: "Paris", temp: 72, condition: "Mild Clear", icon: "sun" },
    { city: "Azraq, Jordan", temp: 98, condition: "Harsh Sun", icon: "wind" },
  ];

  const current = globalBureaus[activeCityIdx];

  const handleNextCity = () => {
    setActiveCityIdx((activeCityIdx + 1) % globalBureaus.length);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchVal.trim()) return;

    // Simulate weather generation
    const randomTemp = Math.floor(Math.random() * (105 - 15) + 15);
    const conditions = ["Clear Sky", "Scattered Clouds", "Blustering Winds", "Heavy Rain", "Sudden Flurries"];
    const icons: ("sun" | "cloud" | "wind" | "rain" | "snow")[] = ["sun", "cloud", "wind", "rain", "snow"];
    const randomIdx = Math.floor(Math.random() * conditions.length);

    const customCity: WeatherData = {
      city: searchVal.trim().toUpperCase(),
      temp: randomTemp,
      condition: conditions[randomIdx],
      icon: icons[randomIdx]
    };

    // Insert at front
    globalBureaus.unshift(customCity);
    setActiveCityIdx(0);
    setSearchVal("");
    setSearchOpen(false);
  };

  const getWeatherIcon = (iconName: string) => {
    switch (iconName) {
      case "sun":
        return <Sun size={32} className="text-black" />;
      case "cloud":
        return <Cloud size={32} className="text-black" />;
      case "rain":
        return <CloudRain size={32} className="text-black" />;
      case "snow":
        return <CloudSnow size={32} className="text-black" />;
      case "wind":
        return <Wind size={32} className="text-black" />;
      default:
        return <Sun size={32} className="text-black" />;
    }
  };

  return (
    <div className="border border-black p-4 mt-4 bg-white flex flex-col justify-between select-none">
      <div className="flex justify-between items-center border-b border-gray-100 pb-2 mb-2">
        <h4 className="font-sans text-[10px] font-extrabold uppercase tracking-wider text-black flex items-center space-x-1">
          <Navigation size={10} />
          <span>Bureau Weather: {current.city}</span>
        </h4>
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="font-sans text-[9px] text-gray-500 uppercase font-bold hover:text-black hover:underline"
        >
          {searchOpen ? "Close" : "Change"}
        </button>
      </div>

      {searchOpen ? (
        <form onSubmit={handleSearchSubmit} className="flex space-x-2 py-1">
          <input
            type="text"
            required
            value={searchVal}
            placeholder="Search City..."
            className="border border-black text-[11px] font-sans px-2 py-1 flex-grow uppercase focus:outline-none"
            id="weather-search-input"
          />
          <button
            type="submit"
            className="bg-black text-white px-2 py-1 hover:bg-gray-800"
            id="weather-search-btn"
          >
            <Search size={11} />
          </button>
        </form>
      ) : (
        <div 
          onClick={handleNextCity}
          className="flex items-center justify-between cursor-pointer group active:scale-[0.98] transition-transform py-1"
          title="Click to cycle global news bureaus"
        >
          <div>
            <p className="font-serif text-3xl font-extrabold tracking-tight text-black group-hover:opacity-80">
              {current.temp}°F
            </p>
            <p className="font-sans text-[11px] font-bold uppercase text-gray-600 tracking-wider">
              {current.condition}
            </p>
          </div>
          <div className="group-hover:rotate-12 transition-transform duration-300">
            {getWeatherIcon(current.icon)}
          </div>
        </div>
      )}

      {!searchOpen && (
        <div className="text-[9px] font-sans text-gray-400 text-center uppercase tracking-wider mt-1.5 pt-1.5 border-t border-gray-100">
          Click values to rotate newsrooms
        </div>
      )}
    </div>
  );
}
