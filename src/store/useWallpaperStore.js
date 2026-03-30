import { create } from 'zustand'

const useWallpaperStore = create((set, get) => ({
  wallpapers: [],      // Array of { id, name, dataUrl, type, category }
  activeId: null,      // Currently displayed wallpaper id
  blur: 0,             // 0-20 px
  brightness: 100,     // 50-130 %
  overlay: 0.2,        // 0-0.7 opacity
  showPanel: false,
  showFooter: true,    // New: toggle for developer attribution
  showClock: true,     // New: toggle for clock visibility
  clockAlignment: 'center', // 'top' | 'center' | 'bottom'
  activeTab: 'all',    // 'all' | 'image' | 'gif' | 'video'

  setWallpapers: (wallpapers) => set({ wallpapers }),
  setActiveId: (id) => set({ activeId: id }),
  setBlur: (blur) => set({ blur }),
  setBrightness: (brightness) => set({ brightness }),
  setOverlay: (overlay) => set({ overlay }),
  setShowPanel: (show) => set({ showPanel: show }),
  setShowFooter: (show) => set({ showFooter: show }),
  setShowClock: (show) => set({ showClock: show }),
  setClockAlignment: (align) => set({ clockAlignment: align }),
  setActiveTab: (tab) => set({ activeTab: tab }),

  addWallpaper: (wallpaper) => {
    const updated = [...get().wallpapers, wallpaper]
    set({ wallpapers: updated, activeId: wallpaper.id })
    return updated
  },

  removeWallpaper: (id) => {
    const updated = get().wallpapers.filter((w) => w.id !== id)
    const currentActive = get().activeId
    const newActive = currentActive === id
      ? (updated.length > 0 ? updated[updated.length - 1].id : null)
      : currentActive
    set({ wallpapers: updated, activeId: newActive })
    return { wallpapers: updated, activeId: newActive }
  },

  getActiveWallpaper: () => {
    const { wallpapers, activeId } = get()
    return wallpapers.find((w) => w.id === activeId) || null
  },
}))

export default useWallpaperStore
