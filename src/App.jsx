import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import Hero from './components/Hero';
import SkillFilter from './components/SkillFilter';
import CareerTimeline from './components/CareerTimeline';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Booking from './pages/Booking';
import Dashboard from './pages/Dashboard';
import { useState, useEffect } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

function PublicView() {
  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <div className="min-h-screen bg-gray-950">
      <Hero />

      {/* Book a consultation CTA */}
      <section className="px-4 sm:px-8 lg:px-16 py-16">
        <div className="max-w-4xl mx-auto">
          <Link to="/book"
            className="group block bg-gradient-to-r from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 rounded-2xl p-8 hover:from-emerald-500/20 hover:to-emerald-600/10 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <Calendar className="w-7 h-7 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-100">Book a 1-on-1 Consultation</h3>
                  <p className="text-zinc-400 text-sm font-mono mt-1">
                    <span className="text-emerald-400">{'>'}</span> Get expert advice on your next project
                  </p>
                </div>
              </div>
              <ArrowRight className="w-6 h-6 text-emerald-400 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      <SkillFilter activeSkill={activeSkill} onSkillChange={setActiveSkill} />
      <CareerTimeline filterSkill={activeSkill} />

      <footer className="border-t border-zinc-700/50 py-8 px-4 sm:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-zinc-600 text-xs font-mono">
            © {new Date().getFullYear()} // PHPScientist
          </p>
        </div>
      </footer>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-emerald-400 font-mono text-lg animate-pulse">
          <span className="text-zinc-500">$</span> authenticating...
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PublicView />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/book" element={<Booking />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}