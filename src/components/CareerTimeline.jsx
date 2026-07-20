import { useState, useEffect } from 'react';
import { Briefcase, ChevronDown, ChevronRight, GitCommit, Calendar } from 'lucide-react';
import { supabase, TABLES } from '../lib/supabase';

const INITIAL_MILESTONES = [
  {
    id: 1,
    company_name: 'ameex technologies',
    logo_url: '',
    tech_tags: ['Java', '.NET', 'React', 'PHP', 'AWS'],
  },
  {
    id: 2,
    company_name: 'majesic software solutions',
    logo_url: '',
    tech_tags: ['PHP', 'Java', 'React', 'PostgreSQL'],
  },
  {
    id: 3,
    company_name: 'innopl inc',
    logo_url: '',
    tech_tags: ['PHP', '.NET', 'JavaScript', 'MySQL'],
  },
];

export default function CareerTimeline({ filterSkill }) {
  const [milestones, setMilestones] = useState(INITIAL_MILESTONES);
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMilestones();
  }, []);

  async function fetchMilestones() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from(TABLES.CAREER_MILESTONES)
        .select('*')
        .order('year_range', { ascending: false });

      if (error) throw error;
      if (data && data.length > 0) setMilestones(data);
    } catch (err) {
      console.warn('Using fallback milestones:', err.message);
    } finally {
      setLoading(false);
    }
  }

  const filteredMilestones = filterSkill
    ? milestones.filter(m => m.tech_tags?.some(tag =>
        tag.toLowerCase().includes(filterSkill) ||
        (filterSkill === 'dotnet' && tag.toLowerCase() === '.net')
      ))
    : milestones;

  const getTagColor = (tag) => {
    const t = tag.toLowerCase();
    if (t.includes('php')) return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
    if (t.includes('java')) return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
    if (t === '.net' || t.includes('.net')) return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
    if (t.includes('react')) return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
    return 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20';
  };

  return (
    <section className="px-4 sm:px-8 lg:px-16 py-12" id="career">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-8">
          <Briefcase className="w-5 h-5 text-emerald-400" />
          <h2 className="text-lg font-bold text-gray-100 font-mono">
            <span className="text-emerald-400">$</span> cat career.log
          </h2>
          <span className="text-zinc-500 text-sm">| wc -l</span>
          <span className="text-emerald-400 text-sm">{filteredMilestones.length}</span>
        </div>

        <div className="space-y-4">
          {filteredMilestones.map((milestone, index) => (
            <div key={milestone.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="bg-zinc-800/30 border border-zinc-700/50 rounded-lg overflow-hidden hover:border-emerald-500/20 transition-all duration-300">
                <button
                  onClick={() => setExpandedId(expandedId === milestone.id ? null : milestone.id)}
                  className="w-full text-left p-5 flex items-start gap-4 hover:bg-zinc-800/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-zinc-700/50 flex items-center justify-center shrink-0 border border-zinc-600/50">
                    <Briefcase className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-emerald-400 font-bold">{milestone.role_title}</span>
                      <span className="text-zinc-600">//</span>
                      <span className="text-zinc-400">{milestone.company_name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                      <Calendar className="w-3 h-3" />
                      <span>{milestone.year_range}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {milestone.tech_tags?.map(tag => (
                        <span key={tag} className={`px-2 py-0.5 rounded text-[11px] font-mono border ${getTagColor(tag)}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 mt-1">
                    {expandedId === milestone.id
                      ? <ChevronDown className="w-4 h-4 text-emerald-400" />
                      : <ChevronRight className="w-4 h-4 text-zinc-500" />
                    }
                  </div>
                </button>
                {expandedId === milestone.id && (
                  <div className="px-5 pb-5 border-t border-zinc-700/50 pt-4">
                    <div className="flex items-center gap-2 mb-3">
                      <GitCommit className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs text-emerald-400 font-mono">git log --verbose</span>
                    </div>
                    <div className="bg-gray-950 rounded p-4 border border-zinc-700/30">
                      <pre className="text-sm text-zinc-300 font-mono whitespace-pre-wrap">
                        {milestone.commit_log_message}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}