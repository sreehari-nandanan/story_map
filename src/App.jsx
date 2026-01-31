import React, { useState, useEffect } from 'react';
import MapComponent from './components/MapComponent';
import NarrativeSection from './components/NarrativeSection';
import { storyData } from './storyData';
import { Layers, Info, Map as MapIcon, Share2 } from 'lucide-react';

function App() {
  const [currentSection, setCurrentSection] = useState(storyData[0]);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-container">
      {/* Progress Bar */}
      <div className="progress-bar" style={{ width: `${scrollProgress}%` }} />

      {/* Header / Navigation */}
      <header style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        padding: '1.5rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 100,
        background: 'linear-gradient(to bottom, rgba(255,255,255,0.9), transparent)',
        pointerEvents: 'none'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', pointerEvents: 'auto' }}>
          <MapIcon size={24} color="var(--accent-color)" />
          <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em', color: '#0f172a' }}>MAPSTORY</span>
        </div>

        <nav style={{ display: 'flex', gap: '1.5rem', pointerEvents: 'auto' }}>
          <button className="nav-btn"><Layers size={20} /></button>
        </nav>
      </header>

      {/* Background - Video for intro, white for rest */}

      {/* Narrative Overlay */}
      <main className="narrative-container">
        {storyData.map((section) => (
          <NarrativeSection
            key={section.id}
            section={section}
            onInView={(s) => setCurrentSection(s)}
          />
        ))}
      </main>

      {/* Footer / Legend */}
      <footer style={{
        position: 'fixed',
        bottom: '2rem',
        left: '2rem',
        zIndex: 100,
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(12px)',
        padding: '0.75rem 1.25rem',
        borderRadius: '16px',
        border: '1px solid var(--glass-border)',
        fontSize: '0.85rem',
        color: '#475569',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent-color)' }} />
          <span style={{ fontWeight: 500 }}>{currentSection.title}</span>
        </div>
      </footer>

      <style>{`
        .nav-btn {
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: #0f172a;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }
        .nav-btn:hover {
          background: var(--accent-color);
          border-color: var(--accent-color);
        }
      `}</style>
    </div>
  );
}

export default App;
