import { useState } from 'react'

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
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 flex items-center justify-center">
      <div className="text-center text-white p-10">
        <h1 className="text-5xl font-bold mb-8">🌤️ Weather App</h1>

        <div className="flex gap-3 justify-center mb-8">
          <input
            className="px-5 py-3 rounded-full bg-white/20 text-white placeholder-white/60 outline-none w-64"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button
            className="px-6 py-3 rounded-full bg-red-500 hover:bg-red-600 font-semibold transition"
            onClick={fetchWeather}
          >
            Search
          </button>
        </div>

        {loading && <p className="text-xl">Loading...</p>}
        {error && <p className="text-red-400 text-xl">{error}</p>}

        {weather && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 mt-4">
            <h2 className="text-3xl font-bold mb-2">{weather.name}, {weather.sys.country}</h2>
            <p className="text-6xl font-bold my-4">{Math.round(weather.main.temp)}°C</p>
            <p className="text-xl mb-4 capitalize">{weather.weather[0].description}</p>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-sm text-white/60">Humidity</p>
                <p className="text-xl font-bold">{weather.main.humidity}%</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-sm text-white/60">Wind</p>
                <p className="text-xl font-bold">{weather.wind.speed} m/s</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-sm text-white/60">Feels Like</p>
                <p className="text-xl font-bold">{Math.round(weather.main.feels_like)}°C</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App