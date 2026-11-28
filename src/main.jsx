import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Website Render Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-rose-50 flex items-center justify-center p-6 text-center font-sans">
          <div className="max-w-md bg-white p-8 rounded-3xl shadow-xl border border-rose-200">
            <div className="text-4xl mb-4">💖</div>
            <h2 className="text-2xl font-serif font-bold text-rose-900 mb-2">
              Something went wrong loading the page
            </h2>
            <p className="text-sm text-rose-700/80 mb-4">
              {this.state.error?.message || "An unexpected error occurred while rendering."}
            </p>
            <p className="text-xs text-stone-500 mb-6">
              Check your browser Developer Console (Press F12) for detailed logs.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-rose-600 text-white font-medium shadow-md hover:bg-rose-700 transition"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>,
  );
} else {
  console.error("Root element not found in DOM");
}
