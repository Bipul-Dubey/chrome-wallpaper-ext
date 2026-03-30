import React, { useEffect } from 'react';
import useWallpaperStore from './store/useWallpaperStore';
import { useChromeStorage } from './hooks/useChromeStorage';
import WallpaperRenderer from './components/Wallpaper';
import Clock from './components/Clock';
import UploadPanel from './components/UploadPanel';
import WallpaperGallery from './components/WallpaperGallery';
import Controls from './components/Controls';
import Tabs from './components/Tabs';

function App() {
  const { 
    showPanel, 
    setShowPanel, 
    setWallpapers, 
    setActiveId, 
    setBlur, 
    setBrightness, 
    setOverlay,
    showFooter,
    setShowFooter,
    showClock,
    setShowClock,
    clockAlignment,
    setClockAlignment
  } = useWallpaperStore();
  
  const { loadAll } = useChromeStorage();

  useEffect(() => {
    // Load persisted state from chrome.storage
    const initializeSettings = async () => {
      const persistedWallpapers = await loadAll('wallpapers');
      const persistedActiveId = await loadAll('activeId');
      const persistedBlur = await loadAll('blur');
      const persistedBrightness = await loadAll('brightness');
      const persistedOverlay = await loadAll('overlay');
      const persistedShowFooter = await loadAll('showFooter');
      const persistedShowClock = await loadAll('showClock');
      const persistedClockAlignment = await loadAll('clockAlignment');

      if (persistedWallpapers) setWallpapers(persistedWallpapers);
      if (persistedActiveId) setActiveId(persistedActiveId);
      if (persistedBlur !== undefined) setBlur(persistedBlur);
      if (persistedBrightness !== undefined) setBrightness(persistedBrightness);
      if (persistedOverlay !== undefined) setOverlay(persistedOverlay);
      if (persistedShowFooter !== undefined) setShowFooter(persistedShowFooter);
      if (persistedShowClock !== undefined) setShowClock(persistedShowClock);
      if (persistedClockAlignment) setClockAlignment(persistedClockAlignment);
    };

    initializeSettings();
  }, [loadAll, setWallpapers, setActiveId, setBlur, setBrightness, setOverlay, setShowFooter, setShowClock, setClockAlignment]);

  const DeveloperInfo = () => (
    <div style={{ fontSize: '13px', color: 'var(--text-muted)', letterSpacing: '0.3px' }}>
      Developed by <a href="https://bipuldubey-portfolio.vercel.app" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600', transition: 'color 0.2s' }}>Bipul Dubey</a>
    </div>
  );

  return (
    <>
      <WallpaperRenderer />
      <Clock />

      <div 
        className="fab" 
        onClick={() => setShowPanel(!showPanel)}
        style={{ transform: showPanel ? 'rotate(135deg)' : 'none' }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </div>

      {showPanel && (
        <div className="side-panel glass-panel animate-slide" style={{ bottom: '90px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '600' }}>Customizer</h2>
              <DeveloperInfo />
            </div>
            <button 
              onClick={() => setShowPanel(false)}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              Close
            </button>
          </div>

          <Tabs />

          <div style={{ flex: 1, overflowY: 'auto', marginBottom: '16px' }}>
            <WallpaperGallery />
          </div>

          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
            <UploadPanel />
          </div>

          <div style={{ borderTop: '1px solid var(--glass-border)', marginTop: '16px', paddingTop: '16px' }}>
            <Controls />
          </div>
        </div>
      )}
    </>
  );
}

export default App;
