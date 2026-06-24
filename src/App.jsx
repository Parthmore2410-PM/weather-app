import { useState } from 'react'
function App() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false);
  const fetchWeather = async () => {
  try {

setLoading(true);
    if (city === "") {
      alert("Please enter a city");
      return;
    }

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=cbad38f4d70a3c780a6e45821f38b827&units=metric`
    );

    const data = await response.json();

    if (data.cod === 200) {
      setLoading(false);
      setWeather(data);
    } else {
       setLoading(false);
      setWeather(null);
      alert("City not found");
    }

  } catch (error) {
    setLoading(false);
    console.log(error);
    alert("Something went wrong");
  }
};
  return (
  <>
    <h1>Weather App</h1>

    <input
  type="text"
  placeholder="Enter city"
  value={city}
  onChange={(e) => setCity(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      fetchWeather();
    }
  }}
/>

    <button onClick={fetchWeather}>
  Search
</button>
{
  loading && <h2>Loading...</h2>
}
{
  weather && (
    <div className="card">
      <h2>{weather.name}</h2>

      <h3>
        Temperature: {weather.main.temp}°C
      </h3>

      <h3>
        Weather: {weather.weather[0].main}
      </h3>

      <h3>
        Humidity: {weather.main.humidity}%
      </h3>

      <h3>
        Wind Speed: {weather.wind.speed} m/s
      </h3>
    </div>
  )
}
  </>
  )
}

export default App