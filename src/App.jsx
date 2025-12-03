import React from 'react';
import HelloWorld from './components/HelloWorld';

/**
 * Main App component wrapped in a container for consistent layout.
 * No business logic here — keeps it clean and testable.
 */
const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <header className="py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-center text-2xl font-bold text-gray-800">My Secure Starter App</h1>
        </div>
      </header>
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <HelloWorld />
        </div>
      </main>
      <footer className="py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} — Production-Ready React + Tailwind
      </footer>
    </div>
  );
};

export default App;