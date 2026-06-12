# Error Boundaries in React

A social media dashboard demo that shows how React Error Boundaries prevent a single crashing widget from taking down your entire app. Building an Application Safety Net with Error Boundaries in React
https://youtu.be/GjlmF6BpWpQ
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
