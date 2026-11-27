import React, { useState } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { BackgroundParticles } from './components/BackgroundParticles';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Terminal } from './components/Terminal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#090b14] text-slate-900 dark:text-slate-100 transition-colors duration-300 selection:bg-blue-500/20 selection:text-blue-700 dark:selection:bg-blue-600/30 dark:selection:text-blue-300">
      {/* Initial cybernetic loading screen */}
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {/* Custom Desktop Cursor */}
      <CustomCursor />

      {/* Floating Canvas Background Constellation */}
      <BackgroundParticles />

      {/* Floating Glass Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Terminal />
        <Contact />
      </main>

      {/* Professional Footer */}
      <Footer />
    </div>
  );
};

export default App;
