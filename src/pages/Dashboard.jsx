import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LogOut, Calendar, Plus, Briefcase,
  Check, X, User, Mail, Phone
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase, TABLES } from '../lib/supabase';

function AppointmentsTab() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => { fetchAppointments(); }, []);

  async function fetchAppointments() {
    try {
      const { data, error } = await supabase
        .from(TABLES.APPOINTMENTS)
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      if (data) setAppointments(data);
    } catch (err) {
      console.error('Failed to fetch appointments:', err.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id, status) {
    try {
      const { error } = await supabase
        .from(TABLES.APPOINTMENTS)
        .update({ status })
        .eq('id', id);
      if (error) throw error;
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    } catch (err) {
      console.error('Failed to update:', err.message);
    }
  }

  const filtered = filter === 'all'
    ? appointments
    : appointments.filter(a => a.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'confirmed': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'completed': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'cancelled': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    }
  };

  if (loading) return <div className="text-zinc-500 text-center py-8 font-mono">Loading appointments...</div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-bold text-gray-100 font-mono">Consultation Bookings</h3>
          <span className="text-zinc-500 text-sm">({appointments.length})</span>
        </div>
        <div className="flex gap-1">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                filter === s
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-zinc-500 text-center py-12 font-mono">
          <Calendar className="w-12 h-12 mx-auto mb-4 text-zinc-700" />
          No {filter === 'all' ? '' : filter} bookings yet.
        </div>
      ) : (
        filtered.map(appt => (
          <div key={appt.id} className="bg-zinc-800/30 border border-zinc-700/50 rounded-xl p-6 hover:border-emerald-500/20 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-700/50 flex items-center justify-center">
                  <User className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-gray-100 font-bold">{appt.name}</p>
                  <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                    <Mail className="w-3 h-3" /> {appt.email}
                    {appt.phone && <><span className="text-zinc-700">|</span><Phone className="w-3 h-3" /> {appt.phone}</>}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-mono border ${getStatusColor(appt.status)}`}>
                  {appt.status}
                </span>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mb-4">
              <div className="bg-zinc-800/50 rounded-lg p-3">
                <p className="text-zinc-500 text-xs font-mono mb-1">project_type</p>
                <p className="text-gray-100 text-sm font-semibold capitalize">{appt.project_type?.replace('-', ' ')}</p>
              </div>
              {appt.budget_range && (
                <div className="bg-zinc-800/50 rounded-lg p-3">
                  <p className="text-zinc-500 text-xs font-mono mb-1">budget</p>
                  <p className="text-gray-100 text-sm font-semibold">{appt.budget_range}</p>
                </div>
              )}
              {appt.preferred_date && (
                <div className="bg-zinc-800/50 rounded-lg p-3">
                  <p className="text-zinc-500 text-xs font-mono mb-1">preferred_date</p>
                  <p className="text-gray-100 text-sm font-semibold">
                    {new Date(appt.preferred_date).toLocaleDateString()}
                  </p>
                </div>
              )}
            </div>

            <div className="bg-gray-950 rounded-lg p-4 mb-4 border border-zinc-800/50">
              <p className="text-zinc-500 text-xs font-mono mb-2">project_description</p>
              <p className="text-zinc-300 text-sm leading-relaxed">{appt.description}</p>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-zinc-600 text-xs font-mono">
                Submitted {new Date(appt.created_at).toLocaleString()}
              </p>
              <div className="flex gap-2">
                {appt.status === 'pending' && (
                  <>
                    <button onClick={() => updateStatus(appt.id, 'confirmed')}
                      className="px-3 py-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-mono hover:bg-emerald-500/30 transition-all">
                      <Check className="w-3 h-3 inline mr-1" /> Confirm
                    </button>
                    <button onClick={() => updateStatus(appt.id, 'cancelled')}
                      className="px-3 py-1.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg text-xs font-mono hover:bg-red-500/20 transition-all">
                      <X className="w-3 h-3 inline mr-1" /> Decline
                    </button>
                  </>
                )}
                {appt.status === 'confirmed' && (
                  <button onClick={() => updateStatus(appt.id, 'completed')}
                    className="px-3 py-1.5 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-lg text-xs font-mono hover:bg-blue-500/30 transition-all">
                    Mark Completed
                  </button>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

function CMSTab() {
  const [milestones, setMilestones] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ year_range: '', company_name: '', role_title: '', logo_url: '', tech_tags: '', commit_log_message: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchMilestones(); }, []);

  async function fetchMilestones() {
    try {
      const { data, error } = await supabase.from(TABLES.CAREER_MILESTONES).select('*').order('year_range', { ascending: false });
      if (error) throw error;
      if (data) setMilestones(data);
    } catch (err) {
      console.error('Failed to fetch milestones:', err.message);
    } finally { setLoading(false); }
  }

  async function handleAdd(e) {
    e.preventDefault();
    try {
      const tags = form.tech_tags.split(',').map(t => t.trim()).filter(Boolean);
      const { error } = await supabase.from(TABLES.CAREER_MILESTONES).insert([{ ...form, tech_tags: tags }]);
      if (error) throw error;
      setShowForm(false);
      setForm({ year_range: '', company_name: '', role_title: '', logo_url: '', tech_tags: '', commit_log_message: '' });
      fetchMilestones();
    } catch (err) {
      console.error('Failed to add milestone:', err.message);
    }
  }

  if (loading) return <div className="text-zinc-500 text-center py-8 font-mono">Loading CMS...</div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-bold text-gray-100 font-mono">Career CMS</h3>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1 px-3 py-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded text-sm hover:bg-emerald-500/30 font-mono">
          <Plus className="w-3 h-3" /> Add Milestone
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="bg-zinc-800/30 border border-emerald-500/30 rounded-lg p-5 space-y-3 mb-4">
          <input value={form.year_range} onChange={e => setForm(f => ({ ...f, year_range: e.target.value }))}
            placeholder="Year Range (e.g. 2020 - Present)" required className="w-full bg-gray-950 border border-zinc-700/50 rounded px-3 py-2 text-sm text-gray-100 font-mono" />
          <input value={form.company_name} onChange={e => setForm(f => ({ ...f, company_name: e.target.value }))}
            placeholder="Company Name" required className="w-full bg-gray-950 border border-zinc-700/50 rounded px-3 py-2 text-sm text-gray-100 font-mono" />
          <input value={form.role_title} onChange={e => setForm(f => ({ ...f, role_title: e.target.value }))}
            placeholder="Role Title" required className="w-full bg-gray-950 border border-zinc-700/50 rounded px-3 py-2 text-sm text-gray-100 font-mono" />
          <input value={form.tech_tags} onChange={e => setForm(f => ({ ...f, tech_tags: e.target.value }))}
            placeholder="Tech Tags (comma separated: PHP, Java, React)" className="w-full bg-gray-950 border border-zinc-700/50 rounded px-3 py-2 text-sm text-gray-100 font-mono" />
          <textarea value={form.commit_log_message} onChange={e => setForm(f => ({ ...f, commit_log_message: e.target.value }))}
            placeholder="Commit log message..." rows={3} className="w-full bg-gray-950 border border-zinc-700/50 rounded px-3 py-2 text-sm text-gray-100 font-mono resize-none" />
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded text-sm hover:bg-emerald-500/30 font-mono">
              <Plus className="w-3 h-3 inline mr-1" /> Create
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 bg-zinc-700/50 text-zinc-400 border border-zinc-600/50 rounded text-sm hover:bg-zinc-700 font-mono">Cancel</button>
          </div>
        </form>
      )}

      {milestones.map(m => (
        <div key={m.id} className="bg-zinc-800/30 border border-zinc-700/50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-emerald-400 font-bold text-sm">{m.role_title}</span>
            <span className="text-zinc-600">@</span>
            <span className="text-zinc-400 text-sm">{m.company_name}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
            <Calendar className="w-3 h-3" />
            <span>{m.year_range}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {m.tech_tags?.map(tag => (
              <span key={tag} className="px-2 py-0.5 rounded text-[11px] font-mono border border-zinc-600/50 text-zinc-400">{tag}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('appointments');

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (err) {
      console.error('Sign out failed:', err);
    }
  };

  const tabs = [
    { id: 'appointments', label: 'Bookings', icon: Calendar },
    { id: 'cms', label: 'Career CMS', icon: Briefcase },
  ];

  return (
    <div className="min-h-screen bg-gray-950">
      <header className="border-b border-zinc-700/50 bg-zinc-800/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <User className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <p className="text-gray-100 font-bold text-sm font-mono">Admin Dashboard</p>
              <p className="text-zinc-500 text-xs font-mono">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/book"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg hover:bg-emerald-500/30 transition-all font-mono text-xs">
              <Calendar className="w-3 h-3" /> New Booking
            </Link>
            <button onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/20 transition-all font-mono text-sm">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6">
        <div className="flex gap-1 mb-8 border-b border-zinc-700/50 pb-1">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-t text-sm font-mono transition-all ${
                activeTab === tab.id
                  ? 'text-emerald-400 border-b-2 border-emerald-400 bg-emerald-500/5'
                  : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/30'
              }`}>
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'appointments' && <AppointmentsTab />}
        {activeTab === 'cms' && <CMSTab />}
      </div>
    </div>
  );
}