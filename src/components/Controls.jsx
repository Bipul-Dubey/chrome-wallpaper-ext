import React from 'react';
import useWallpaperStore from '../store/useWallpaperStore';
import { useChromeStorage } from '../hooks/useChromeStorage';

const Controls = () => {
  const { 
    blur, brightness, overlay, showClock, clockAlignment,
    setBlur, setBrightness, setOverlay, setShowClock, setClockAlignment 
  } = useWallpaperStore();
  
  const { saveAll } = useChromeStorage();

  const handleUpdate = async (key, value, setter) => {
    setter(value);
    await saveAll(key, value);
  };

  const ControlGroup = ({ label, value, min, max, step = 1, unit = '', onChange }) => (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <label style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{label}</label>
        <span style={{ fontSize: '12px' }}>{value}{unit}</span>
      </div>
      <input 
        type="range" 
        min={min} 
        max={max} 
        step={step} 
        value={value} 
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ width: '100%', accentColor: 'var(--primary)' }}
      />
    </div>
  );

  return (
    <div className="controls-panel">
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '14px', marginBottom: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Wallpaper</h3>
        <ControlGroup 
          label="Blur" 
          value={blur} 
          min={0} 
          max={20} 
          unit="px" 
          onChange={(v) => handleUpdate('blur', v, setBlur)} 
        />
        <ControlGroup 
          label="Brightness" 
          value={brightness} 
          min={50} 
          max={150} 
          unit="%" 
          onChange={(v) => handleUpdate('brightness', v, setBrightness)} 
        />
        <ControlGroup 
          label="Overlay Opacity" 
          value={overlay} 
          min={0} 
          max={0.8} 
          step={0.05} 
          unit="" 
          onChange={(v) => handleUpdate('overlay', v, setOverlay)} 
        />
      </div>

      <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
        <h3 style={{ fontSize: '14px', marginBottom: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Clock</h3>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <label style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Show Clock</label>
          <input 
            type="checkbox" 
            checked={showClock} 
            onChange={(e) => handleUpdate('showClock', e.target.checked, setShowClock)}
            style={{ width: '16px', height: '16px', accentColor: 'var(--primary)' }}
          />
        </div>

        {showClock && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Alignment</label>
            <div style={{ display: 'flex', gap: '4px', background: 'rgba(0,0,0,0.2)', padding: '4px', borderRadius: '8px' }}>
              {['top', 'center', 'bottom'].map((align) => (
                <button
                  key={align}
                  onClick={() => handleUpdate('clockAlignment', align, setClockAlignment)}
                  style={{
                    flex: 1,
                    padding: '6px 0',
                    fontSize: '11px',
                    borderRadius: '6px',
                    border: 'none',
                    background: clockAlignment === align ? 'var(--primary)' : 'transparent',
                    color: 'white',
                    cursor: 'pointer',
                    textTransform: 'capitalize'
                  }}
                >
                  {align}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Controls;
