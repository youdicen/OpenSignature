import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function MagneticButton({ children, variant = 'primary', className = '', ...props }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const bgRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!buttonRef.current || !textRef.current || !bgRef.current) return;
    
    let ctx = gsap.context(() => {
      const button = buttonRef.current!;
      
      button.addEventListener('mouseenter', () => {
        gsap.to(button, {
          scale: 1.03,
          duration: 0.4,
          ease: 'power3.out'
        });
        gsap.to(bgRef.current, {
          yPercent: 0,
          duration: 0.4,
          ease: 'power3.out'
        });
      });
      
      button.addEventListener('mouseleave', () => {
        gsap.to(button, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.4,
          ease: 'power3.out'
        });
        gsap.to(bgRef.current, {
          yPercent: 100,
          duration: 0.4,
          ease: 'power3.out'
        });
        gsap.to(textRef.current, {
          x: 0,
          y: 0,
          duration: 0.4,
          ease: 'power3.out'
        });
      });
      
      button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(button, {
          x: x * 0.2,
          y: y * 0.2,
          duration: 0.4,
          ease: 'power3.out'
        });
        
        gsap.to(textRef.current, {
          x: x * 0.1,
          y: y * 0.1,
          duration: 0.4,
          ease: 'power3.out'
        });
      });
    }, buttonRef);
    
    return () => ctx.revert();
  }, []);

  const baseClasses = "relative overflow-hidden rounded-[2rem] py-4 px-8 font-mono tracking-wider text-sm transition-colors duration-300 flex items-center justify-center font-semibold";
  
  return (
    <button 
      ref={buttonRef} 
      className={`${baseClasses} ${variant === 'primary' ? 'bg-signalred text-offwhite border border-signalred' : 'bg-obsidian text-offwhite border border-white/20'} ${className}`}
      {...props}
    >
      <span 
        ref={bgRef} 
        className="absolute inset-0 bg-white/20 translate-y-full"
        style={{ borderRadius: 'inherit' }}
      />
      <span ref={textRef} className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
