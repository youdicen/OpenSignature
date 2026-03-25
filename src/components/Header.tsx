import { useEffect, useState } from 'react';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 rounded-[3rem] px-8 py-4 flex items-center gap-6 ${scrolled ? 'bg-obsidian/70 backdrop-blur-xl border border-white/10 shadow-2xl scale-95' : 'bg-obsidian border border-white/10 scale-100'}`}
    >
      <div className="flex items-center gap-4">
        <div className="w-2.5 h-2.5 rounded-full bg-cryptogreen animate-pulse shadow-[0_0_10px_rgba(50,205,50,0.5)]" />
        <span className="font-mono text-offwhite text-sm tracking-widest font-bold uppercase">OpenSignature</span>
      </div>
      <div className="w-px h-4 bg-white/10" />
      <a href="https://www.SidereAI.com" target="_blank" rel="noreferrer" className="font-sans text-[10px] text-offwhite/40 uppercase tracking-widest hover:text-offwhite transition-colors">
        by SidereAI
      </a>
    </header>
  );
}
