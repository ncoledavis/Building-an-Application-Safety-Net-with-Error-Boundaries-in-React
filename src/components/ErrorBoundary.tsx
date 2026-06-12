import React from 'react'

// ─────────────────────────────────────────────────────────────────────────────
// WHY A CLASS COMPONENT?
// ─────────────────────────────────────────────────────────────────────────────
// React does NOT provide hook equivalents for the two lifecycle methods that
// catch rendering errors:
//   1. static getDerivedStateFromError(error)
//   2. componentDidCatch(error, errorInfo)
//
// Because of this, Error Boundaries MUST be class components — even in a
// modern React codebase that otherwise uses functional components and hooks.
// ─────────────────────────────────────────────────────────────────────────────

interface Props {
  children: React.ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  // ───────────────────────────────────────────────────────────────────────────
  // getDerivedStateFromError
  // ───────────────────────────────────────────────────────────────────────────
  // Called during the "render" phase when a child component throws.
  // It receives the thrown error and returns an object to update state.
  // This triggers a re-render with the fallback UI instead of a blank screen.
  // ───────────────────────────────────────────────────────────────────────────
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  // ───────────────────────────────────────────────────────────────────────────
  // componentDidCatch (optional but useful)
  // ───────────────────────────────────────────────────────────────────────────
  // Called during the "commit" phase after the fallback has been rendered.
  // Use it for side effects like logging the error to a monitoring service.
  // ───────────────────────────────────────────────────────────────────────────
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      // ─── FALLBACK UI ────────────────────────────────────────────────────
      // Instead of a blank page, we show a friendly message.
      // Think of this as the "Out of Order" sign on a flooded room's door.
      // ────────────────────────────────────────────────────────────────────
      return (
        <div className="error-fallback" role="alert">
          <span className="error-icon" aria-hidden="true">X</span>
          <h2>Something went wrong</h2>
          <p className="error-message">
            {this.state.error?.message || 'An unexpected error occurred.'}
          </p>
          <p className="error-hint">
            This widget is temporarily out of order. The rest of the dashboard
            is still fully functional!
          </p>
        </div>
      )
    }

    // If no error, render children normally
    return this.props.children
  }
}

export default ErrorBoundary
