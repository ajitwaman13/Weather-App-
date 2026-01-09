import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchCoords = async (city) => {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    const geoData = await geoRes.json();
    if (geoData.results && geoData.results.length > 0) {
      return {
        lat: geoData.results[0].latitude,
        lon: geoData.results[0].longitude,
      };
    }
    return null;
  };

  const getWeather = async () => {
    const coords = await fetchCoords(city);
    if (!coords) return;

    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`
    );
    const data = await res.json();
    setWeather(data.current_weather);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f2f2f2",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "8px",
          width: "300px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          fontFamily: "Arial",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Weather App</h2>

        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={getWeather}
          style={{
            width: "100%",
            padding: "8px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Search
        </button>

        {weather && (
          <div style={{ marginTop: "20px" }}>
            <h3 style={{ marginBottom: "10px" }}>{city}</h3>
            <p style={{ margin: "5px 0" }}>
              Temperature: {weather.temperature} °C
            </p>
            <p style={{ margin: "5px 0" }}>
              Wind Speed: {weather.windspeed} m/s
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
