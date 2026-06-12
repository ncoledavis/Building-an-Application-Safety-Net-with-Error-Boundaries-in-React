import ErrorBoundary from './components/ErrorBoundary'
import NewsFeed from './components/NewsFeed'
import WeatherWidget from './components/WeatherWidget'
import TrendingTopics from './components/TrendingTopics'

function App() {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Social Media Dashboard</h1>
        <p className="subtitle">Demonstrating Error Boundaries in React</p>
      </header>

      <div className="dashboard-grid">
        {/* 
          Each widget is wrapped in its own ErrorBoundary.
          If one crashes, the others stay alive!
        */}
        <ErrorBoundary>
          <NewsFeed />
        </ErrorBoundary>

        <ErrorBoundary>
          <WeatherWidget />
        </ErrorBoundary>

        <ErrorBoundary>
          <TrendingTopics />
        </ErrorBoundary>
      </div>

      <footer className="dashboard-footer">
        <p>
          <strong>Try it:</strong> Click the "Simulate Server Crash" button
          on the Weather Widget. Notice how only that widget shows the fallback
          UI while the rest of the dashboard keeps working!
        </p>
      </footer>
    </div>
  )
}

export default App
