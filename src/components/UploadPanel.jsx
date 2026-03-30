import React, { useRef } from 'react';
import useWallpaperStore from '../store/useWallpaperStore';
import { useChromeStorage } from '../hooks/useChromeStorage';

const UploadPanel = () => {
  const fileInputRef = useRef(null);
  const { addWallpaper } = useWallpaperStore();
  const { saveAll } = useChromeStorage();

  const handleFile = (e) => {
    const files = e.target.files || e.dataTransfer.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();

    reader.onload = async (event) => {
      const base64 = event.target.result;
      const newWallpaper = {
        id: Date.now().toString(),
        name: file.name,
        dataUrl: base64,
        type: file.type,
      };

      const updatedWallpapers = addWallpaper(newWallpaper);
      await saveAll('wallpapers', updatedWallpapers);
      await saveAll('activeId', newWallpaper.id);
    };

    reader.readAsDataURL(file);
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleFile(e);
  };

  return (
    <div 
      className="upload-area"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFile}
        accept="image/*,video/*,image/gif"
        style={{ display: 'none' }}
      />
      <button 
        className="btn btn-primary" 
        onClick={() => fileInputRef.current.click()}
        style={{ width: '100%', justifyContent: 'center' }}
      >
        <span>+</span> Upload Wallpaper
      </button>
      <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '8px' }}>
        Max size 10MB recommended for local storage.
      </p>
    </div>
  );
};

export default UploadPanel;
