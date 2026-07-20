import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Calendar, Clock, DollarSign, FileText, User, Mail, Phone, ArrowRight, CheckCircle, AlertCircle, Code2, Monitor, ShoppingBag, Globe, Smartphone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase, TABLES } from '../lib/supabase';
import NavBar from '../components/NavBar';

const PROJECT_TYPES = [
  { id: 'web-app', label: 'Web Application', icon: Monitor, desc: 'Full-stack web apps' },
  { id: 'ecommerce', label: 'E-Commerce', icon: ShoppingBag, desc: 'Online stores & marketplaces' },
  { id: 'api', label: 'API Development', icon: Globe, desc: 'RESTful & GraphQL APIs' },
  { id: 'mobile', label: 'Mobile Backend', icon: Smartphone, desc: 'Mobile app backend' },
  { id: 'legacy', label: 'Legacy Migration', icon: Code2, desc: 'Modernize old systems' },
  { id: 'consulting', label: 'Consulting', icon: FileText, desc: 'Technical architecture advice' },
];

const BUDGET_RANGES = [
  'Under $5,000',
  '$5,000 - $15,000',
  '$15,000 - $50,000',
  '$50,000 - $100,000',
  '$100,000+',
  'Not sure yet',
];

export default function Booking() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    project_type: '',
    budget_range: '',
    description: '',
    preferred_date: '',
  });

  const update = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const { error: err } = await supabase
        .from(TABLES.APPOINTMENTS)
        .insert([{
          user_id: user.id,
          name: form.name,
          email: form.email,
          phone: form.phone,
          project_type: form.project_type,
          budget_range: form.budget_range,
          description: form.description,
          preferred_date: form.preferred_date || null,
          status: 'pending'
        }]);
      if (err) throw err;
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Failed to book appointment.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-8">
        <div className="max-w-lg w-full text-center">
          <div className="w-24 h-24 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-8 border border-emerald-500/20">
            <CheckCircle className="w-12 h-12 text-emerald-400" />
          </div>
          <h2 className="text-4xl font-bold text-gray-100 mb-4">Booking Confirmed!</h2>
          <p className="text-zinc-400 text-lg mb-2">Your consultation request has been submitted.</p>
          <p className="text-zinc-500 mb-8 font-mono text-sm">
            Dad will review your project details and get back to you within 24-48 hours.
          </p>
          <div className="bg-zinc-800/20 border border-zinc-700/30 rounded-2xl p-6 mb-8 text-left">
            <h3 className="text-gray-100 font-bold mb-4 font-mono text-sm">
              <span className="text-emerald-400">{'>'}</span> booking_summary
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-500">Project Type</span>
                <span className="text-gray-100">{PROJECT_TYPES.find(t => t.id === form.project_type)?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Budget</span>
                <span className="text-gray-100">{form.budget_range || 'TBD'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Status</span>
                <span className="text-emerald-400 font-mono">pending_review</span>
              </div>
            </div>
          </div>
          <div className="flex gap-4 justify-center">
            <Link to="/" className="px-6 py-3 bg-zinc-800/50 text-zinc-300 border border-zinc-700/30 rounded-xl hover:bg-zinc-800 transition-all font-mono text-sm">
              Back to Portfolio
            </Link>
            <Link to="/dashboard" className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-gray-950 rounded-xl hover:from-emerald-400 hover:to-emerald-500 transition-all font-semibold text-sm">
              View My Bookings
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 py-16 px-4">
      <NavBar />
      <div className="max-w-3xl mx-auto pt-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-sm font-mono mb-4">
            <Calendar className="w-4 h-4" />
            book_consultation --expert="Dad"
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-100 mb-4">
            Let's Build Something
            <span className="text-emerald-400 block mt-2">Extraordinary</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Tell me about your project and I'll help you architect the perfect solution.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                step >= s ? 'bg-emerald-500 text-gray-950' : 'bg-zinc-800 text-zinc-500'
              }`}>
                {s}
              </div>
              <span className={`text-sm font-mono hidden sm:block ${step >= s ? 'text-gray-100' : 'text-zinc-600'}`}>
                {s === 1 ? 'Project Type' : s === 2 ? 'Details' : 'Review'}
              </span>
              {s < 3 && <div className={`w-12 h-0.5 ${step > s ? 'bg-emerald-500' : 'bg-zinc-800'}`} />}
            </div>
          ))}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/5 border border-red-500/20 rounded-xl flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Step 1: Project Type */}
          {step === 1 && (
            <div className="bg-zinc-800/20 border border-zinc-700/30 rounded-2xl p-8 backdrop-blur-sm">
              <h2 className="text-2xl font-bold text-gray-100 mb-2">What are you building?</h2>
              <p className="text-zinc-500 mb-8 font-mono text-sm">
                <span className="text-emerald-400">{'>'}</span> Select the type of project
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {PROJECT_TYPES.map(pt => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => { update('project_type', pt.id); setStep(2); }}
                    className={`p-6 rounded-xl border text-left transition-all ${
                      form.project_type === pt.id
                        ? 'bg-emerald-500/5 border-emerald-500/30'
                        : 'bg-zinc-800/30 border-zinc-700/30 hover:border-zinc-600'
                    }`}
                  >
                    <pt.icon className={`w-8 h-8 mb-3 ${form.project_type === pt.id ? 'text-emerald-400' : 'text-zinc-400'}`} />
                    <p className="text-gray-100 font-semibold">{pt.label}</p>
                    <p className="text-zinc-500 text-sm mt-1">{pt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <div className="bg-zinc-800/20 border border-zinc-700/30 rounded-2xl p-8 backdrop-blur-sm">
              <h2 className="text-2xl font-bold text-gray-100 mb-2">Project Details</h2>
              <p className="text-zinc-500 mb-8 font-mono text-sm">
                <span className="text-emerald-400">{'>'}</span> Tell me more about your needs
              </p>

              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-zinc-400 mb-2 block font-mono">name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input
                        type="text"
                        value={form.name}
                        onChange={e => update('name', e.target.value)}
                        required
                        className="w-full bg-gray-950/50 border border-zinc-700/30 rounded-xl pl-11 pr-4 py-3.5 text-gray-100 focus:outline-none focus:border-emerald-500/50 font-mono text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-zinc-400 mb-2 block font-mono">email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => update('email', e.target.value)}
                        required
                        className="w-full bg-gray-950/50 border border-zinc-700/30 rounded-xl pl-11 pr-4 py-3.5 text-gray-100 focus:outline-none focus:border-emerald-500/50 font-mono text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-zinc-400 mb-2 block font-mono">phone (optional)</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={e => update('phone', e.target.value)}
                        className="w-full bg-gray-950/50 border border-zinc-700/30 rounded-xl pl-11 pr-4 py-3.5 text-gray-100 focus:outline-none focus:border-emerald-500/50 font-mono text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-zinc-400 mb-2 block font-mono">budget_range</label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <select
                        value={form.budget_range}
                        onChange={e => update('budget_range', e.target.value)}
                        className="w-full bg-gray-950/50 border border-zinc-700/30 rounded-xl pl-11 pr-4 py-3.5 text-gray-100 focus:outline-none focus:border-emerald-500/50 font-mono text-sm appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-gray-950">Select budget range</option>
                        {BUDGET_RANGES.map(b => (
                          <option key={b} value={b} className="bg-gray-950">{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-zinc-400 mb-2 block font-mono">project_description</label>
                  <textarea
                    value={form.description}
                    onChange={e => update('description', e.target.value)}
                    required
                    rows={5}
                    placeholder="Describe your project: goals, features, timeline, tech preferences..."
                    className="w-full bg-gray-950/50 border border-zinc-700/30 rounded-xl px-4 py-3.5 text-gray-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 font-mono text-sm resize-none"
                  />
                </div>

                <div>
                  <label className="text-sm text-zinc-400 mb-2 block font-mono">preferred_date (optional)</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                      type="date"
                      value={form.preferred_date}
                      onChange={e => update('preferred_date', e.target.value)}
                      className="w-full bg-gray-950/50 border border-zinc-700/30 rounded-xl pl-11 pr-4 py-3.5 text-gray-100 focus:outline-none focus:border-emerald-500/50 font-mono text-sm [color-scheme:dark]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button type="button" onClick={() => setStep(1)}
                  className="px-6 py-3 bg-zinc-800/50 text-zinc-300 border border-zinc-700/30 rounded-xl hover:bg-zinc-800 transition-all font-mono text-sm">
                  Back
                </button>
                <button type="button" onClick={() => setStep(3)}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-gray-950 rounded-xl hover:from-emerald-400 hover:to-emerald-500 transition-all font-semibold text-sm">
                  Review Booking
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="bg-zinc-800/20 border border-zinc-700/30 rounded-2xl p-8 backdrop-blur-sm">
              <h2 className="text-2xl font-bold text-gray-100 mb-2">Review Your Booking</h2>
              <p className="text-zinc-500 mb-8 font-mono text-sm">
                <span className="text-emerald-400">{'>'}</span> Confirm everything looks good
              </p>

              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-zinc-800/30 border border-zinc-700/30 rounded-xl p-5">
                    <p className="text-zinc-500 text-xs font-mono mb-1">project_type</p>
                    <p className="text-gray-100 font-semibold">
                      {PROJECT_TYPES.find(t => t.id === form.project_type)?.label}
                    </p>
                  </div>
                  <div className="bg-zinc-800/30 border border-zinc-700/30 rounded-xl p-5">
                    <p className="text-zinc-500 text-xs font-mono mb-1">budget_range</p>
                    <p className="text-gray-100 font-semibold">{form.budget_range || 'TBD'}</p>
                  </div>
                </div>

                <div className="bg-zinc-800/30 border border-zinc-700/30 rounded-xl p-5">
                  <p className="text-zinc-500 text-xs font-mono mb-2">contact</p>
                  <div className="space-y-1">
                    <p className="text-gray-100">{form.name}</p>
                    <p className="text-zinc-400 text-sm">{form.email}</p>
                    {form.phone && <p className="text-zinc-400 text-sm">{form.phone}</p>}
                  </div>
                </div>

                <div className="bg-zinc-800/30 border border-zinc-700/30 rounded-xl p-5">
                  <p className="text-zinc-500 text-xs font-mono mb-2">project_description</p>
                  <p className="text-gray-100 text-sm leading-relaxed">{form.description}</p>
                </div>

                {form.preferred_date && (
                  <div className="bg-zinc-800/30 border border-zinc-700/30 rounded-xl p-5">
                    <p className="text-zinc-500 text-xs font-mono mb-1">preferred_date</p>
                    <p className="text-gray-100">{new Date(form.preferred_date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-4 mt-8">
                <button type="button" onClick={() => setStep(2)}
                  className="px-6 py-3 bg-zinc-800/50 text-zinc-300 border border-zinc-700/30 rounded-xl hover:bg-zinc-800 transition-all font-mono text-sm">
                  Edit Details
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-gray-950 rounded-xl hover:from-emerald-400 hover:to-emerald-500 transition-all font-semibold text-sm disabled:opacity-50 group"
                >
                  {loading ? (
                    'submitting...'
                  ) : (
                    <>
                      Confirm Booking
                      <ArrowRight className="w-4 h-4 inline ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

        {!user && (
          <div className="mt-8 text-center">
            <p className="text-zinc-500 font-mono text-sm">
              <Link to="/login" className="text-emerald-400 hover:text-emerald-300">Sign in</Link> or{' '}
              <Link to="/signup" className="text-emerald-400 hover:text-emerald-300">create an account</Link> to book a consultation
            </p>
          </div>
        )}
      </div>
    </div>
  );
}