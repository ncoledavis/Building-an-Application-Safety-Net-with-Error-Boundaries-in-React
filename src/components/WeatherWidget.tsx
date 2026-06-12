import { useState } from 'react'

// ─────────────────────────────────────────────────────────────────────────────
// WeatherWidget — The "crashable" component
// ─────────────────────────────────────────────────────────────────────────────
// This simulates a widget that fetches data from an external weather server.
// When the server goes down, it sends corrupted data which causes a crash
// during rendering. Without an Error Boundary, this would blank the ENTIRE app.
// ─────────────────────────────────────────────────────────────────────────────

function WeatherWidget() {
  const [shouldCrash, setShouldCrash] = useState(false)

  // Simulate receiving corrupted data from a downed server
  if (shouldCrash) {
    throw new Error(
      'WeatherWidget crashed! The weather server returned corrupted data.'
    )
  }

  return (
    <div className="widget weather-widget">
      <h2>Weather Widget</h2>
      <div className="weather-data">
        <p className="temperature">72°F</p>
        <p className="condition">Partly Cloudy</p>
        <p className="location">San Francisco, CA</p>
      </div>
      <button
        className="crash-button"
        onClick={() => setShouldCrash(true)}
      >
        Simulate Server Crash
      </button>
    </div>
  )
}

export default WeatherWidget
