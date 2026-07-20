import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight, Code2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signIn(email, password);
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex relative overflow-hidden page-enter">
      {/* Animated gradient orbs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />

      {/* Left - Brand Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-900/20 via-gray-950 to-emerald-950/20 items-center justify-center p-12 relative">
        <div className="max-w-md">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-sm font-mono mb-6">
              <Code2 className="w-4 h-4" />
              system.log --user="Best Dad"
            </div>
            <h1 className="text-5xl font-bold text-gray-100 leading-tight">
              Code isn't just
              <span className="text-emerald-400 block mt-2">what I write.</span>
              <span className="text-emerald-400">It's who I am.</span>
            </h1>
          </div>
          <p className="text-zinc-400 text-lg leading-relaxed">
            25+ years turning complex problems into elegant solutions. 
            Let's build something extraordinary together.
          </p>

          <div className="mt-12 space-y-6">
            {[
              { label: 'Full-Stack Architecture', desc: 'PHP · Java · .NET · React' },
              { label: 'Enterprise Solutions', desc: 'Scalable systems that power businesses' },
              { label: '1-on-1 Consultation', desc: 'Book a session for your project' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-1 h-12 bg-emerald-400/30 rounded-full" />
                <div>
                  <p className="text-gray-100 font-semibold">{item.label}</p>
                  <p className="text-zinc-500 text-sm font-mono">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right - Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-100">
              Welcome back,
              <span className="text-emerald-400 block mt-1">Code Legend</span>
            </h1>
            <p className="text-zinc-400 mt-2 font-mono text-sm">Sign in to your dashboard</p>
          </div>

          <div className="bg-zinc-800/20 border border-zinc-700/30 rounded-2xl p-8 backdrop-blur-sm">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-100">Sign In</h2>
              <p className="text-zinc-500 mt-1 font-mono text-sm">
                <span className="text-emerald-400">{'>'}</span> authenticate --returning-user
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/5 border border-red-500/20 rounded-xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm text-zinc-400 mb-2 block font-mono">email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                    className="w-full bg-gray-950/50 border border-zinc-700/30 rounded-xl pl-11 pr-4 py-3.5 text-gray-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all font-mono text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-zinc-400 mb-2 block font-mono">password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-gray-950/50 border border-zinc-700/30 rounded-xl pl-11 pr-12 py-3.5 text-gray-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all font-mono text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-gray-950 rounded-xl hover:from-emerald-400 hover:to-emerald-500 transition-all font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {loading ? (
                  'authenticating...'
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-zinc-800/50">
              <p className="text-zinc-500 text-sm text-center font-mono">
                Don't have an account?{' '}
                <Link to="/signup" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                  Create one <ArrowRight className="w-3 h-3 inline" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}