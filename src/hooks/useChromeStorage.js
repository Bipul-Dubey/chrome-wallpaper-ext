import { useCallback } from 'react'

// Safely access chrome.storage.local; falls back to a no-op in dev mode
const storage = typeof chrome !== 'undefined' && chrome.storage
  ? chrome.storage.local
  : null

export function useChromeStorage() {
  const saveAll = useCallback((key, value) => {
    return new Promise((resolve) => {
      if (storage) {
        storage.set({ [key]: value }, resolve)
      } else {
        try { localStorage.setItem(key, JSON.stringify(value)) } catch (_) {}
        resolve()
      }
    })
  }, [])

  const loadAll = useCallback((key) => {
    return new Promise((resolve) => {
      if (storage) {
        storage.get([key], (result) => resolve(result[key]))
      } else {
        try {
          const val = localStorage.getItem(key)
          resolve(val ? JSON.parse(val) : undefined)
        } catch (_) {
          resolve(undefined)
        }
      }
    })
  }, [])

  return { saveAll, loadAll }
}
