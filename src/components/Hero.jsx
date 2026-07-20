import { useEffect, useState } from 'react';
import { Terminal, ChevronDown } from 'lucide-react';
import NavBar from './NavBar';

const TYPING_TEXT = "Full-Stack Developer | PHP · Java · .NET · React";

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= TYPING_TEXT.length) {
        setDisplayText(TYPING_TEXT.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center relative px-4 sm:px-8 lg:px-16 overflow-hidden">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Navigation Bar with Dashboard button */}
      <NavBar />

      <div className="max-w-4xl mx-auto w-full relative z-10">
        {/* PHPScientist - Main Title */}
        <div className="text-center mb-12 page-enter">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-4"
              style={{
                fontFamily: "'Orbitron', monospace",
                background: 'linear-gradient(135deg, #34d399 0%, #10b981 30%, #6ee7b7 60%, #34d399 100%)',
                backgroundSize: '200% 200%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                animation: 'gradientShift 4s ease-in-out infinite',
              }}>
            PHPScientist
          </h1>

          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="text-emerald-400 text-lg">{'>'}</span>
            <p className="text-zinc-400 text-base sm:text-lg">
              {displayText}
              {showCursor && <span className="text-emerald-400 animate-cursor-blink">_</span>}
            </p>
          </div>
        </div>

        {/* Accent image under the headline and above the profile card */}
        <div className="mx-auto mb-12 max-w-5xl overflow-hidden rounded-[2rem] h-80 sm:h-96 lg:h-[28rem] relative">
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/90 via-zinc-950/60 to-zinc-900/95" />
          <img
            src="/hero-bg.jpg"
            alt="Portrait accent image"
            className="relative w-full h-full object-cover object-top opacity-90 scale-[1.08]"
            style={{ objectPosition: '50% 15%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        </div>

        {/* Terminal Card */}
        <div className="bg-zinc-800/15 rounded-xl p-6 backdrop-blur-sm transition-all duration-500">
          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-4">
            <Terminal className="w-4 h-4" />
            <span>/home/phpscientist/profile.sh</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <span className="text-emerald-400 shrink-0 font-mono">$</span>
              <span className="text-zinc-400 font-mono">whoami</span>
            </div>

            <div className="ml-6 space-y-2 text-sm">
              <p className="code-line text-zinc-300">
                <span className="text-emerald-400">●</span> 25+ years of enterprise architecture
              </p>
              <p className="code-line text-zinc-300">
                <span className="text-emerald-400">●</span> Full-Stack Engineer | PHP · Java · .NET · React
              </p>
              <p className="code-line text-zinc-300">
                <span className="text-emerald-400">●</span> Building systems that power businesses worldwide
              </p>
              <p className="code-line text-zinc-300">
                <span className="text-emerald-400">●</span> Mentoring the next generation of developers
              </p>
            </div>

            <div className="flex items-start gap-2 pt-2">
              <span className="text-emerald-400 shrink-0 font-mono">$</span>
              <span className="text-zinc-500 font-mono">echo</span>
              <span className="text-yellow-400/80 font-mono">"Code isn't just what I write. It's who I am."</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-emerald-400/50" />
      </div>
    </section>
  );
}