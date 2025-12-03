import React from 'react';

/**
 * Global error boundary to catch rendering errors in child components.
 * Prevents white-screen-of-death and logs errors for diagnostics.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // In production, send to error tracking service (e.g., Sentry)
    console.error('ErrorBoundary caught an error:', { error, errorInfo });
    this.setState({
      error: error,
      errorInfo: errorInfo,
    });

    // Example: log to external service (uncomment in real app)
    // if (process.env.NODE_ENV === 'production') {
    //   reportErrorToService(error, errorInfo);
    // }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-red-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold text-red-700 mb-2">Oops! Something went wrong.</h2>
            <p className="text-gray-700 mb-4">
              We're sorry, but an unexpected error occurred.
            </p>
            {process.env.NODE_ENV === 'development' && (
              <details className="text-sm bg-gray-100 p-3 rounded mt-3">
                <summary className="cursor-pointer font-mono text-gray-800">Show error details</summary>
                <pre className="mt-2 overflow-x-auto text-gray-600">
                  {this.state.error && this.state.error.toString()}
                  <br />
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;