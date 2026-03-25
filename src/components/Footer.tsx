

export function Footer() {
  return (
    <footer className="w-full bg-[#1A1A22] rounded-t-[3rem] pt-16 pb-8 px-8 border-t border-white/5 mx-auto relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-cryptogreen/20 to-transparent" />
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-cryptogreen animate-pulse shadow-[0_0_10px_rgba(50,205,50,0.5)]" />
          <span className="font-mono text-offwhite/50 text-xs tracking-widest uppercase">
            OS Status: Terminal Online
          </span>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-1">
          <p className="font-sans text-offwhite/40 text-xs text-center md:text-right">
            © {new Date().getFullYear()} OpenSignature. Validación de Precisión.
          </p>
          <p className="font-sans text-offwhite/30 text-[10px] text-center md:text-right uppercase tracking-widest">
            Un producto de <a href="https://www.SidereAI.com" target="_blank" rel="noreferrer" className="text-offwhite/50 hover:text-signalred transition-colors">SidereAI</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
