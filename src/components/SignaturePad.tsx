import { useRef, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { PenTool, RotateCcw } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export function SignaturePad({ onAccept }: { onAccept: (signatureDataUrl: string) => void }) {
  const sigCanvas = useRef<SignatureCanvas>(null);
  const [hasSignature, setHasSignature] = useState(false);

  const clear = () => {
    sigCanvas.current?.clear();
    setHasSignature(false);
  };

  const accept = () => {
    if (sigCanvas.current?.isEmpty()) return;
    const dataUrl = sigCanvas.current?.getTrimmedCanvas().toDataURL('image/png');
    if (dataUrl) {
      onAccept(dataUrl);
    }
  };

  return (
    <div className="bg-[#20202A] border border-white/5 rounded-[2rem] p-6 lg:p-8 flex flex-col relative overflow-hidden h-full shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <PenTool className="text-signalred w-6 h-6" />
          <h3 className="font-sans font-bold text-xl text-offwhite tracking-tight">Firma Biométrica</h3>
        </div>
        <button onClick={clear} className="text-white/30 hover:text-white transition-colors" title="Limpiar Lienzo">
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-grow flex flex-col gap-6">
        <div className="w-full relative rounded-2xl overflow-hidden border border-white/10 bg-offwhite min-h-[250px] flex-grow">
          {/* @ts-ignore */}
          <SignatureCanvas 
            ref={sigCanvas}
            canvasProps={{ className: 'absolute inset-0 w-full h-full cursor-crosshair touch-none' }}
            backgroundColor="#F5F3EE"
            penColor="#2A2A35"
            onEnd={() => setHasSignature(true)}
          />
          {!hasSignature && (
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-20">
              <span className="font-mono text-obsidian text-sm tracking-widest uppercase">Firmar Aquí</span>
            </div>
          )}
        </div>
        
        <div className="flex justify-end pt-2">
          <MagneticButton 
            onClick={accept} 
            variant="primary" 
            disabled={!hasSignature}
            className={`w-full md:w-auto px-8 ${!hasSignature ? 'opacity-50 grayscale cursor-not-allowed' : ''}`}
          >
            CONFIRMAR FIRMA
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
