import React from 'react';
import useWallpaperStore from '../store/useWallpaperStore';
import { useChromeStorage } from '../hooks/useChromeStorage';

const WallpaperGallery = () => {
  const { wallpapers, activeId, setActiveId, removeWallpaper, activeTab } = useWallpaperStore();
  const { saveAll } = useChromeStorage();

  const handleSelect = async (id) => {
    setActiveId(id);
    await saveAll('activeId', id);
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    const result = removeWallpaper(id);
    await saveAll('wallpapers', result.wallpapers);
    await saveAll('activeId', result.activeId);
  };

  const filteredWallpapers = wallpapers.filter((w) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'image') return w.type.startsWith('image/') && !w.type.includes('gif');
    if (activeTab === 'gif') return w.type.includes('gif');
    if (activeTab === 'video') return w.type.startsWith('video/');
    return true;
  });

  return (
    <div className="gallery-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', overflowY: 'auto' }}>
      {filteredWallpapers.map((w) => (
        <div 
          key={w.id} 
          className={`gallery-item ${activeId === w.id ? 'active' : ''}`}
          onClick={() => handleSelect(w.id)}
          style={{
            position: 'relative',
            aspectRatio: '16/9',
            borderRadius: '8px',
            overflow: 'hidden',
            cursor: 'pointer',
            border: activeId === w.id ? '2px solid var(--primary)' : '2px solid transparent',
            background: '#222'
          }}
        >
          {w.type.startsWith('video/') ? (
            <video src={w.dataUrl} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <img src={w.dataUrl} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={w.name} />
          )}
          
          <button 
            onClick={(e) => handleDelete(e, w.id)}
            style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              background: 'rgba(255,0,0,0.6)',
              border: 'none',
              color: 'white',
              borderRadius: '4px',
              padding: '2px 6px',
              fontSize: '10px',
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
        </div>
      ))}
      {filteredWallpapers.length === 0 && (
        <p style={{ gridColumn: '1/-1', textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)', padding: '20px 0' }}>
          No {activeTab !== 'all' ? activeTab : ''} wallpapers found.
        </p>
      )}
    </div>
  );
};

export default WallpaperGallery;
