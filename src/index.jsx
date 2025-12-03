import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import ErrorBoundary from './ErrorBoundary';

// Validate environment early
if (!React || !ReactDOM) {
  console.error('React or ReactDOM is not available. Check your build.');
  throw new Error('Critical dependency missing');
}

// Create root with concurrent mode enabled
const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error('Failed to find root DOM element (#root). Ensure index.html is correct.');
  throw new Error('Missing #root element in DOM');
}

const root = ReactDOM.createRoot(rootElement);

// Wrap entire app in error boundary
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);