import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { SignatureModule } from './components/SignatureModule';

function App() {
  const [isStarted, setIsStarted] = useState(false);

  return (
    <>
      <div className="noise-overlay" />
      <Header />
      
      <main className="min-h-screen flex flex-col">
        {!isStarted ? (
          <Hero onStart={() => setIsStarted(true)} />
        ) : (
          <div className="pt-32 pb-16 px-4 md:px-8 w-full max-w-[1400px] mx-auto flex-grow flex flex-col">
            <SignatureModule onCancel={() => setIsStarted(false)} />
          </div>
        )}
      </main>
      
      <Footer />
    </>
  );
}

export default App;
