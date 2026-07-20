import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, AlertCircle, ArrowRight, Code2, Check, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { signUp } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signUp(email, password, { full_name: name });
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-8 page-enter">
        <div className="max-w-md w-full text-center animate-scale-in">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mx-auto mb-8 shadow-lg shadow-emerald-500/20">
            <Sparkles className="w-12 h-12 text-gray-950" />
          </div>
          <h2 className="text-4xl font-bold text-gray-100 mb-4">Welcome Aboard!</h2>
          <p className="text-zinc-400 text-lg mb-2">Account created successfully.</p>
          <p className="text-emerald-400 font-mono text-sm animate-pulse">Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex relative overflow-hidden page-enter">
      {/* Animated gradient orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 text-center animate-fade-in">
            <h1 className="text-3xl font-bold text-gray-100">
              Start Building,
              <span className="text-emerald-400 block mt-1">Legend</span>
            </h1>
            <p className="text-zinc-400 mt-2 font-mono text-sm">Create your account to book a session</p>
          </div>

          <div className="bg-zinc-800/20 border border-zinc-700/30 rounded-2xl p-8 backdrop-blur-sm animate-slide-up">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-mono mb-4 animate-fade-in">
                <Code2 className="w-3 h-3" /> new_user --register
              </div>
              <h2 className="text-2xl font-bold text-gray-100">Create Account</h2>
              <p className="text-zinc-500 mt-1 font-mono text-sm">
                <span className="text-emerald-400">{'>'}</span> Book a 1-on-1 consultation
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/5 border border-red-500/20 rounded-xl flex items-center gap-3 animate-slide-up">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <label className="text-sm text-zinc-400 mb-2 block font-mono">full_name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Your name"
                    className="w-full bg-gray-950/50 border border-zinc-700/30 rounded-xl pl-11 pr-4 py-3.5 text-gray-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all font-mono text-sm"
                  />
                </div>
              </div>

              <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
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

              <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <label className="text-sm text-zinc-400 mb-2 block font-mono">password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    placeholder="Min. 6 characters"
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
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-gray-950 rounded-xl hover:from-emerald-400 hover:to-emerald-500 transition-all font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed group animate-fade-in"
                style={{ animationDelay: '0.4s' }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    creating account...
                  </span>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-zinc-800/50 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <p className="text-zinc-500 text-sm text-center font-mono">
                Already have an account?{' '}
                <Link to="/login" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                  Sign in <ArrowRight className="w-3 h-3 inline" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right brand side */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-bl from-emerald-900/20 via-gray-950 to-emerald-950/20 items-center justify-center p-12 relative">
        <div className="max-w-md animate-fade-in">
          <h2 className="text-4xl font-bold text-gray-100 mb-6">
            Why create an account?
          </h2>
          <div className="space-y-6">
            {[
              { title: 'Book a Consultation', desc: 'Schedule a 1-on-1 session to discuss your project requirements in detail.' },
              { title: 'Track Your Projects', desc: 'Monitor the status of your appointments and project milestones.' },
              { title: 'Direct Communication', desc: 'Get personalized advice and solutions from a senior full-stack architect.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 group cursor-default" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all duration-300">
                  <span className="text-emerald-400 text-sm font-bold">{i + 1}</span>
                </div>
                <div className="group-hover:translate-x-1 transition-transform duration-300">
                  <p className="text-gray-100 font-semibold">{item.title}</p>
                  <p className="text-zinc-500 text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-zinc-800/20 border border-zinc-700/30 rounded-xl hover:border-emerald-500/20 transition-all duration-500">
            <p className="text-zinc-400 text-sm italic">
              "The best way to predict the future is to build it. Let's architect your next big idea together."
            </p>
            <div className="mt-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                <span className="text-gray-950 text-xs font-bold">D</span>
              </div>
              <div>
                <p className="text-gray-100 text-sm font-semibold">Dad</p>
                <p className="text-zinc-500 text-xs font-mono">Senior Full-Stack Architect</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}