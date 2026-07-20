import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[ErrorBoundary] Caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center p-8">
          <div className="max-w-lg w-full bg-zinc-800/50 border border-red-500/30 rounded-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-red-400 text-2xl">⚠</span>
              <h2 className="text-red-400 text-xl font-bold font-mono">Runtime Error</h2>
            </div>
            <div className="bg-gray-950 rounded p-4 mb-4 overflow-auto">
              <code className="text-red-300 text-sm">
                {this.state.error?.message || 'An unexpected error occurred'}
              </code>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded hover:bg-emerald-500/30 transition-colors font-mono text-sm"
            >
              $ systemctl restart --force
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}