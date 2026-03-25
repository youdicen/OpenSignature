import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MagneticButton } from './MagneticButton';
import { Scan } from 'lucide-react';

export function Hero({ onStart }: { onStart: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.hero-element', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.1
      });
      
      gsap.to('.hero-bg-glow', {
        opacity: 0.1,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full min-h-[100dvh] flex flex-col items-center justify-center relative px-6 bg-[#111] overflow-hidden">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-8 z-10 pt-20">
        <h1 className="hero-element text-5xl md:text-7xl lg:text-8xl font-sans font-bold leading-[1.1] text-offwhite text-balance tracking-tight">
          Validación Técnica <br/>
          <span className="font-serif italic font-normal text-white/50">de Precisión</span>
        </h1>
        
        <p className="hero-element font-mono text-offwhite/60 text-sm md:text-base max-w-2xl text-balance mt-4 line-clamp-3">
          Una terminal digital de alta precisión para la validación de activos mediante escaneo inteligente, documentación visual y firma biométrica en un solo flujo.
        </p>
        
        <div className="hero-element mt-12">
          <MagneticButton onClick={onStart} variant="primary" className="text-base px-10 py-5">
            INICIAR TERMINAL <Scan className="w-5 h-5 ml-3" />
          </MagneticButton>
        </div>
      </div>
      
      {/* Decorative background reflections */}
      <div className="hero-bg-glow absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center opacity-5">
        <div className="w-[100vw] h-[100vw] max-w-[1000px] max-h-[1000px] rounded-full bg-cryptogreen blur-[150px]" />
      </div>
      
      {/* Subtle floor grid or base line */}
      <div className="hero-element absolute bottom-10 left-0 w-full flex justify-center opacity-30">
        <div className="h-[1px] w-1/3 bg-gradient-to-r from-transparent via-offwhite to-transparent" />
      </div>
    </section>
  );
}
