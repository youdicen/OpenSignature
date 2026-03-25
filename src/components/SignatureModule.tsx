import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { QRScanner } from './QRScanner';
import { PhotoCapture } from './PhotoCapture';
import { SignaturePad } from './SignaturePad';
import { CheckCircle2, ShieldCheck, Database, Fingerprint } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export function SignatureModule({ onCancel }: { onCancel: () => void }) {
  const [qrValue, setQrValue] = useState<string | null>(null);
  const [photos, setPhotos] = useState<string[]>([]);
  const [signature, setSignature] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.module-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleComplete = () => {
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center p-8 bg-[#20202A] rounded-[3rem] border border-cryptogreen/20 shadow-[0_0_50px_transparent] hover:shadow-[0_0_50px_rgba(50,205,50,0.1)] transition-shadow duration-1000 module-card">
        <ShieldCheck className="w-24 h-24 text-cryptogreen mb-6" />
        <h2 className="text-4xl font-sans font-bold text-offwhite mb-4 text-center">Protocolo Completado</h2>
        <p className="font-mono text-offwhite/60 mb-8 max-w-lg text-center leading-relaxed">
          Activo {qrValue ? <span className="text-cryptogreen font-bold">[{qrValue}]</span> : '###'} verificado. {photos.length} registros visuales almacenados de forma segura junto con la firma biométrica en la terminal local.
        </p>
        <MagneticButton onClick={onCancel} variant="primary" className="!bg-obsidian !border-white/20">
          CERRAR TERMINAL
        </MagneticButton>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full flex-grow flex flex-col gap-6">
      <div className="flex items-center justify-between mb-2 px-2 module-card">
        <div className="flex items-center gap-3">
          <Database className="text-offwhite/40 w-5 h-5" />
          <h2 className="text-2xl font-sans font-bold text-offwhite tracking-tight">Terminal Activa</h2>
        </div>
        <button onClick={onCancel} className="text-offwhite/40 hover:text-signalred transition-colors font-mono text-xs uppercase tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-signalred animate-pulse"/>
          Cerrar sesion
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-grow">
        <div className="flex flex-col gap-6">
          <div className="module-card min-h-[350px]">
            <QRScanner onScan={setQrValue} />
          </div>
          <div className="module-card flex-grow">
            <PhotoCapture photos={photos} setPhotos={setPhotos} />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="module-card flex-grow">
            <SignaturePad onAccept={setSignature} />
          </div>
          
          {signature && (
            <div className="module-card bg-[#20202A] border border-white/5 rounded-[2rem] p-6 lg:p-8 shadow-lg">
              <h3 className="font-sans font-bold text-lg text-offwhite tracking-tight mb-4 flex items-center gap-2">
                <CheckCircle2 className="text-cryptogreen w-5 h-5"/>
                Expediente Consolidado
              </h3>
              
              <div className="grid grid-cols-4 md:grid-cols-6 gap-2 mb-6">
                {photos.map((src, i) => (
                   <div key={i} className="aspect-square bg-black rounded-lg border border-white/10 overflow-hidden">
                     <img src={src} className="w-full h-full object-cover" alt="Evidencia" />
                   </div>
                ))}
                <div className="aspect-square bg-offwhite rounded-lg border border-white/10 p-1 flex items-center justify-center relative col-span-2">
                  <img src={signature} className="w-full h-full object-contain mix-blend-multiply" alt="Firma" />
                  <span className="absolute bottom-1 right-1 text-[8px] font-mono text-obsidian/50 font-bold flex items-center gap-1"><Fingerprint className="w-3 h-3"/>FIRMA</span>
                </div>
              </div>
              
              <MagneticButton 
                onClick={handleComplete} 
                variant="primary" 
                className="w-full !bg-cryptogreen !border-cryptogreen !text-obsidian"
              >
                FINALIZAR VALIDACIÓN
              </MagneticButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
