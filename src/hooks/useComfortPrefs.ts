import { useCallback, useEffect, useState } from 'react'

export type FontScale = 'a' | 'a+' | 'a++'
export type ContrastMode = 'calm' | 'high'

interface ComfortPrefs {
  scale: FontScale
  contrast: ContrastMode
}

const STORAGE_KEY = 'cdt:comfort-prefs'

const DEFAULT_PREFS: ComfortPrefs = { scale: 'a', contrast: 'calm' }

function readPrefs(): ComfortPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PREFS
    const parsed = JSON.parse(raw) as Partial<ComfortPrefs>
    const scale: FontScale =
      parsed.scale === 'a+' || parsed.scale === 'a++' ? parsed.scale : 'a'
    const contrast: ContrastMode =
      parsed.contrast === 'high' ? 'high' : 'calm'
    return { scale, contrast }
  } catch {
    return DEFAULT_PREFS
  }
}

/** Applies prefs to <html> so tokens.css data-selectors take effect. */
function applyToDocument(prefs: ComfortPrefs) {
  const root = document.documentElement
  if (prefs.scale === 'a') {
    root.removeAttribute('data-scale')
  } else {
    root.setAttribute('data-scale', prefs.scale)
  }
  if (prefs.contrast === 'high') {
    root.setAttribute('data-contrast', 'high')
  } else {
    root.removeAttribute('data-contrast')
  }
}

export function useComfortPrefs() {
  const [prefs, setPrefs] = useState<ComfortPrefs>(() => readPrefs())

  // Sync state -> document + localStorage whenever prefs change.
  useEffect(() => {
    applyToDocument(prefs)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
    } catch {
      /* storage unavailable (private mode) — prefs still work in-session */
    }
  }, [prefs])

  const setScale = useCallback((scale: FontScale) => {
    setPrefs((p) => ({ ...p, scale }))
  }, [])

  const toggleContrast = useCallback(() => {
    setPrefs((p) => ({
      ...p,
      contrast: p.contrast === 'high' ? 'calm' : 'high',
    }))
  }, [])

  return {
    scale: prefs.scale,
    contrast: prefs.contrast,
    isHighContrast: prefs.contrast === 'high',
    setScale,
    toggleContrast,
  }
}
