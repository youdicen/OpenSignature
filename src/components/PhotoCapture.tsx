import { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, X, Image as ImageIcon } from 'lucide-react';

export function PhotoCapture({ photos, setPhotos }: { photos: string[], setPhotos: (photos: string[]) => void }) {
  const webcamRef = useRef<Webcam>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  const capture = useCallback(() => {
    if (photos.length >= 4) return;
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setPhotos([...photos, imageSrc]);
    }
  }, [webcamRef, photos, setPhotos]);

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-[#20202A] border border-white/5 rounded-[2rem] p-6 lg:p-8 flex flex-col relative overflow-hidden h-full shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Camera className="text-signalred w-6 h-6" />
          <h3 className="font-sans font-bold text-xl text-offwhite tracking-tight">Evidencia Visual</h3>
        </div>
        <span className="font-mono text-xs bg-white/5 px-3 py-1 rounded-full border border-white/10">
          {photos.length} / 4
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow">
        {/* Camera Viewport */}
        <div className="flex flex-col gap-4">
          <div className="aspect-[4/3] bg-black rounded-2xl overflow-hidden relative border border-white/5 flex items-center justify-center">
            {isCameraActive ? (
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                className="object-cover w-full h-full"
                videoConstraints={{ facingMode: "environment" }}
              />
            ) : (
              <button 
                onClick={() => setIsCameraActive(true)}
                className="flex flex-col items-center gap-3 text-white/30 hover:text-white transition-colors"
                disabled={photos.length >= 4}
              >
                <Camera className="w-10 h-10" />
                <span className="font-mono text-xs uppercase tracking-widest">Activar Cámara</span>
              </button>
            )}
            
            {/* Viewfinder crosshairs */}
            {isCameraActive && (
              <div className="absolute inset-0 pointer-events-none p-4 opacity-50">
                <div className="w-4 h-4 border-t-2 border-l-2 border-white absolute top-4 left-4" />
                <div className="w-4 h-4 border-t-2 border-r-2 border-white absolute top-4 right-4" />
                <div className="w-4 h-4 border-b-2 border-l-2 border-white absolute bottom-4 left-4" />
                <div className="w-4 h-4 border-b-2 border-r-2 border-white absolute bottom-4 right-4" />
              </div>
            )}
          </div>
          <button
            onClick={capture}
            disabled={!isCameraActive || photos.length >= 4}
            className="w-full py-3 bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed border border-white/10 rounded-xl font-mono text-sm tracking-wider uppercase transition-colors"
          >
            Capturar Toma
          </button>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-2 gap-3 content-start">
          {photos.map((src, idx) => (
            <div key={idx} className="aspect-square rounded-xl overflow-hidden relative group border border-white/10">
              <img src={src} alt={`evidencia-${idx}`} className="w-full h-full object-cover" />
              <button 
                onClick={() => removePhoto(idx)}
                className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-white hover:text-signalred"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {Array.from({ length: 4 - photos.length }).map((_, idx) => (
            <div key={`empty-${idx}`} className="aspect-square rounded-xl border border-white/5 border-dashed flex flex-col items-center justify-center bg-black/20 gap-2">
              <ImageIcon className="text-white/10 w-6 h-6" />
              <span className="font-mono text-[10px] text-white/20">SLOT {photos.length + idx + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
