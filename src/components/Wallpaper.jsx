import React from 'react';
import useWallpaperStore from '../store/useWallpaperStore';

const WallpaperRenderer = () => {
  const activeWallpaper = useWallpaperStore((state) => state.getActiveWallpaper());
  const { blur, brightness, overlay } = useWallpaperStore();

  if (!activeWallpaper) {
    return <div className="wallpaper-container" style={{ background: '#111' }} />;
  }

  const isVideo = activeWallpaper.type.startsWith('video/');

  return (
    <div 
      className="wallpaper-container animate-fade"
      style={{ 
        filter: `blur(${blur}px) brightness(${brightness}%)`
      }}
    >
      <div 
        className="wallpaper-overlay" 
        style={{ opacity: overlay }} 
      />
      {isVideo ? (
        <video
          key={activeWallpaper.id}
          className="wallpaper-media"
          src={activeWallpaper.dataUrl}
          autoPlay
          loop
          muted
          playsInline
        />
      ) : (
        <img
          key={activeWallpaper.id}
          className="wallpaper-media"
          src={activeWallpaper.dataUrl}
          alt="Wallpaper"
        />
      )}
    </div>
  );
};

export default WallpaperRenderer;
