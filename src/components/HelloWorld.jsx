import React, { useEffect, useState } from 'react';

/**
 * A robust HelloWorld component with async-safe state and error handling.
 * Simulates a data-fetching scenario to demonstrate proper loading/error states.
 */
const HelloWorld = () => {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('');
  const [error, setError] = useState(null);

  // Simulate async data loading (e.g., from an API or config)
  useEffect(() => {
    const fetchData = async () => {
      try {
        setStatus('loading');
        setError(null);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 300));

        // Simulate potential failure (for demo purposes)
        const shouldFail = Math.random() < 0.1; // 10% failure rate
        if (shouldFail) {
          throw new Error('Simulated data fetch failed');
        }

        // SUCCESS
        setMessage('Hello, Tailwind + React!');
        setStatus('success');
      } catch (err) {
        console.error('Failed to initialize HelloWorld:', err);
        setError(err.message || 'Unknown error');
        setStatus('error');
      }
    };

    fetchData();
  }, []);

  // Render logic based on status
  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
        <span className="ml-3 text-gray-600">Initializing...</span>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded">
        <p className="font-bold">Initialization Failed</p>
        <p>{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-2 text-sm underline hover:text-red-900"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="text-center">
      <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl md:text-5xl">
        {message}
      </h1>
      <p className="mt-4 text-lg text-gray-600">
        Built with React, Tailwind CSS, and robust error handling.
      </p>
      <div className="mt-6 flex justify-center">
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
      </div>
    </div>
  );
};

export default HelloWorld;