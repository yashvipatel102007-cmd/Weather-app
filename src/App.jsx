import { useState } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const fetchWeather = async () => {
    setLoading(true)
    setError("")
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_API_KEY}&units=metric`
      )
      const data = await response.json()
      if (data.cod !== 200) {
        setError("City not found!")
        setWeather(null)
      } else {
        setWeather(data)
      }
    } catch (err) {
      setError("Something went wrong!")
    }
    setLoading(false)
  }

  return (
    <div className="container">
      <h1>🌤️ Weather App</h1>
      <div className="search-box">
        <input
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p className="temperature">{Math.round(weather.main.temp)}°C</p>
          <p>☁️ {weather.weather[0].description}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>💨 Wind: {weather.wind.speed} m/s</p>
          <p>🌡️ Feels like: {Math.round(weather.main.feels_like)}°C</p>
        </div>
      )}
    </div>
  )
}

export default App