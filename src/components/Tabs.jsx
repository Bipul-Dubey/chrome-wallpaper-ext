import React from 'react';
import useWallpaperStore from '../store/useWallpaperStore';

const Tabs = () => {
  const { activeTab, setActiveTab } = useWallpaperStore();

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'image', label: 'Images' },
    { id: 'gif', label: 'GIFs' },
    { id: 'video', label: 'Videos' },
  ];

  return (
    <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '4px', marginBottom: '16px' }}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          style={{
            flex: 1,
            background: activeTab === tab.id ? 'var(--glass)' : 'transparent',
            border: 'none',
            color: activeTab === tab.id ? 'white' : 'var(--text-muted)',
            padding: '6px 0',
            borderRadius: '6px',
            fontSize: '12px',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
