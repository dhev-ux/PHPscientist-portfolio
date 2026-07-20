import { Code2 } from 'lucide-react';

const SKILLS = [
  { id: 'php', label: 'PHP', color: 'text-indigo-400', border: 'border-indigo-500/30' },
  { id: 'java', label: 'Java', color: 'text-orange-400', border: 'border-orange-500/30' },
  { id: 'dotnet', label: '.NET', color: 'text-purple-400', border: 'border-purple-500/30' },
  { id: 'react', label: 'React', color: 'text-cyan-400', border: 'border-cyan-500/30' },
];

export default function SkillFilter({ activeSkill, onSkillChange }) {
  return (
    <section className="px-4 sm:px-8 lg:px-16 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <Code2 className="w-5 h-5 text-emerald-400" />
          <h2 className="text-lg font-bold text-gray-100 font-mono">
            <span className="text-emerald-400">$</span> filter_tech_stack
          </h2>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onSkillChange(null)}
            className={`px-4 py-2 rounded border text-sm font-mono transition-all duration-200 ${
              activeSkill === null
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 shadow-[0_0_10px_rgba(52,211,153,0.1)]'
                : 'bg-zinc-800/50 text-zinc-400 border-zinc-700/50 hover:border-zinc-600'
            }`}
          >
            --all
          </button>
          {SKILLS.map(skill => (
            <button
              key={skill.id}
              onClick={() => onSkillChange(skill.id)}
              className={`px-4 py-2 rounded border text-sm font-mono transition-all duration-200 ${
                activeSkill === skill.id
                  ? `${skill.color} ${skill.border} bg-zinc-800/80 shadow-[0_0_10px_rgba(52,211,153,0.1)]`
                  : 'bg-zinc-800/50 text-zinc-400 border-zinc-700/50 hover:border-zinc-600'
              }`}
            >
              [{skill.label}]
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}