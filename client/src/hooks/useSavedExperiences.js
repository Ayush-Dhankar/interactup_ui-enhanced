import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'interactup-saved-experiences'

function readSavedIds() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

/**
 * Shared localStorage hook for saving SwipeDeck highlights across
 * Home Lounge and Event Gallery.
 */
export function useSavedExperiences() {
  const [savedIds, setSavedIds] = useState(readSavedIds)

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setSavedIds(readSavedIds())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const saveId = useCallback((id) => {
    if (!id) return
    setSavedIds((prev) => {
      if (prev.includes(id)) return prev
      const next = [id, ...prev].slice(0, 20)
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage quota / privacy mode errors.
      }
      return next
    })
  }, [])

  const removeId = useCallback((id) => {
    setSavedIds((prev) => {
      const next = prev.filter((item) => item !== id)
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage quota / privacy mode errors.
      }
      return next
    })
  }, [])

  const clearSaved = useCallback(() => {
    setSavedIds([])
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors.
    }
  }, [])

  return { savedIds, saveId, removeId, clearSaved }
}

export default useSavedExperiences
