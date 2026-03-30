import React, { useState, useEffect } from 'react';
import useWallpaperStore from '../store/useWallpaperStore';

const Clock = () => {
  const [time, setTime] = useState(new Date());
  const { showClock, clockAlignment } = useWallpaperStore();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!showClock) return null;

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  const getGreeting = (date) => {
    const hour = date.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getAlignmentStyle = () => {
    switch (clockAlignment) {
      case 'top': return { top: '20%', transform: 'translate(-50%, 0)' };
      case 'bottom': return { top: '80%', transform: 'translate(-50%, -100%)' };
      default: return { top: '50%', transform: 'translate(-50%, -50%)' };
    }
  };

  return (
    <div className="hero-content animate-fade" style={{ ...getAlignmentStyle() }}>
      <h1 className="clock">{formatTime(time)}</h1>
      <p className="greeting">{getGreeting(time)}</p>
    </div>
  );
};

export default Clock;
