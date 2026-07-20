import { Link } from 'react-router-dom';
import { LayoutDashboard, Calendar, Github, Linkedin, Twitter, Facebook } from 'lucide-react';
import { SOCIAL_LINKS } from '../lib/social';

function SocialIcon({ platform, link }) {
  const icons = { github: Github, linkedin: Linkedin, twitter: Twitter, facebook: Facebook };
  const Icon = icons[platform];
  return (
    <a href={link.url} target="_blank" rel="noopener noreferrer" title={link.label} className="group relative">
      <div className="w-9 h-9 rounded-xl bg-zinc-800/50 border border-zinc-700/50 flex items-center justify-center hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all duration-300 hover:scale-110">
        <Icon className="w-4 h-4 text-zinc-400 group-hover:text-emerald-400 transition-colors duration-300" />
      </div>
    </a>
  );
}

export default function NavBar() {
  return (
    <div className="fixed top-6 left-6 right-6 z-50 flex items-center justify-between">
      <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md border border-zinc-800/50 rounded-2xl px-3 py-2 shadow-lg">
        <Link to="/"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg hover:bg-emerald-500/30 transition-all font-mono text-xs">
          <LayoutDashboard className="w-3.5 h-3.5" />
          Home
        </Link>
        <Link to="/dashboard"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800/50 text-zinc-300 border border-zinc-700/50 rounded-lg hover:bg-zinc-700/50 hover:text-gray-100 transition-all font-mono text-xs">
          <LayoutDashboard className="w-3.5 h-3.5" />
          Dashboard
        </Link>
        <Link to="/book"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800/50 text-zinc-300 border border-zinc-700/50 rounded-lg hover:bg-zinc-700/50 hover:text-gray-100 transition-all font-mono text-xs">
          <Calendar className="w-3.5 h-3.5" />
          Book
        </Link>
      </div>

      <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md border border-zinc-800/50 rounded-2xl px-3 py-2 shadow-lg">
        {Object.entries(SOCIAL_LINKS).map(([platform, link]) => (
          <SocialIcon key={platform} platform={platform} link={link} />
        ))}
      </div>
    </div>
  );
}