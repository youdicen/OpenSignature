import { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { QrCode, CheckCircle2 } from 'lucide-react';

export function QRScanner({ onScan }: { onScan: (text: string) => void }) {
  const [scannedText, setScannedText] = useState<string | null>(null);

  useEffect(() => {
    if (scannedText) return;

    // A fast configuration suited for "terminal" feel
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      { fps: 15, qrbox: { width: 250, height: 250 }, aspectRatio: 1.0 },
      false
    );

    scanner.render(
      (text) => {
        setScannedText(text);
        onScan(text);
        scanner.clear();
      },
      (_error) => {
        // Ignore continuous stream of "not found" errors
      }
    );

    return () => {
      scanner.clear().catch(e => console.error("Failed to clear scanner", e));
    };
  }, [scannedText, onScan]);

  return (
    <div className="bg-[#20202A] border border-white/5 rounded-[2rem] p-6 lg:p-8 flex flex-col relative overflow-hidden h-full shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <QrCode className="text-signalred w-6 h-6" />
        <h3 className="font-sans font-bold text-xl text-offwhite tracking-tight">Escáner QR</h3>
      </div>
      
      {!scannedText ? (
        <div id="qr-reader" className="w-full flex-grow rounded-2xl overflow-hidden [&_video]:rounded-2xl border-none outline-none [&_#qr-reader__dashboard_section_csr_span]:text-white [&_#qr-reader__dashboard_section_swaplink]:text-signalred [&_button]:bg-white/10 [&_button]:text-white [&_button]:border-none [&_button]:px-4 [&_button]:py-2 [&_button]:rounded-lg [&_button]:font-mono [&_select]:bg-obsidian [&_select]:text-white [&_select]:border-white/20 [&_select]:rounded-lg" />
      ) : (
        <div className="flex-grow flex flex-col items-center justify-center gap-4 bg-cryptogreen/5 rounded-2xl border border-cryptogreen/20 p-6 min-h-[250px]">
          <CheckCircle2 className="text-cryptogreen w-16 h-16" />
          <p className="font-mono text-offwhite/50 text-xs tracking-widest uppercase">Valor Obtenido</p>
          <div className="px-4 py-3 bg-[#1A1A22] border border-white/10 rounded-xl font-mono text-cryptogreen font-semibold tracking-wider text-center break-all w-full max-w-sm">
            {scannedText}
          </div>
        </div>
      )}
    </div>
  );
}
