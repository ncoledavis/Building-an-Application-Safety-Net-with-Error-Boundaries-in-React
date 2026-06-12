# Error Boundaries in React

A social media dashboard demo that shows how React Error Boundaries prevent a single crashing widget from taking down your entire app.

## What This Does

- Builds a dashboard with three widgets: News Feed, Weather Widget, and Trending Topics
- The Weather Widget can simulate a server crash (corrupted data causing a JS error)
- An **Error Boundary** (class component) wraps each widget individually
- When the Weather Widget crashes, only that widget shows a fallback UI — the rest of the dashboard stays fully functional

## Key Concepts

| Concept | File |
|---------|------|
| Error Boundary (class component) | `src/components/ErrorBoundary.tsx` |
| `getDerivedStateFromError` | Catches the error and flips state to render fallback UI |
| `componentDidCatch` | Logs the error (useful for monitoring services) |
| Fallback UI | Friendly "Out of Order" card instead of a blank screen |

## Install & Run

```bash
# Clone the repo
git clone <your-repo-url>
cd my-react-app

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open the URL shown in your terminal (usually `http://localhost:5173`), then click "Simulate Server Crash" on the Weather Widget to see the Error Boundary in action.

## Tech Stack

- React 19 + TypeScript
- Vite
