import { useCallback, useEffect, useRef, useState } from 'react'

/* ==========================================================================
   Wraps window.speechSynthesis with play/stop and a clean error fallback.
   - Cancels any in-flight utterance before starting a new one (so tapping
     Read Aloud on two cards doesn't stack speech).
   - Exposes `supported` so the UI can hide/disable the button where the
     Web Speech API is unavailable.
   ========================================================================== */

export interface ReadAloudState {
  /** True if the browser exposes speechSynthesis. */
  supported: boolean
  /** True while this hook's utterance is speaking. */
  speaking: boolean
  /** Speak the given text. Cancels anything already speaking. */
  speak: (text: string) => void
  /** Stop speaking immediately. */
  stop: () => void
  /** Last error message, if speech failed. */
  error: string | null
}

export function useReadAloud(): ReadAloudState {
  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window

  const [speaking, setSpeaking] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  // Stop speech if the component unmounts mid-utterance.
  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel()
    }
  }, [supported])

  const stop = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [supported])

  const speak = useCallback(
    (text: string) => {
      if (!supported) {
        setError('Read Aloud is not supported in this browser.')
        return
      }
      setError(null)
      // Cancel any in-flight speech so cards don't talk over each other.
      window.speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      // Slightly slower than default helps older adults follow along.
      utterance.rate = 0.95
      utterance.pitch = 1

      utterance.onstart = () => setSpeaking(true)
      utterance.onend = () => setSpeaking(false)
      utterance.onerror = (e) => {
        setSpeaking(false)
        // "canceled"/"interrupted" fire on normal cancel() — ignore those.
        if (e.error !== 'canceled' && e.error !== 'interrupted') {
          setError('Read Aloud was interrupted. Try again.')
        }
      }

      utteranceRef.current = utterance
      window.speechSynthesis.speak(utterance)
    },
    [supported],
  )

  return { supported, speaking, speak, stop, error }
}
