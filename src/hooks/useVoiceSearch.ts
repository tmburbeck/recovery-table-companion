import { useCallback, useEffect, useRef, useState } from 'react'

/* ==========================================================================
   Wraps the Web Speech API SpeechRecognition (input side).
   Chrome/Edge only — the hook exposes `supported` so the UI can hide the mic.
   On result it returns the transcript; the caller fills the search input.
   ========================================================================== */

type SpeechRecognitionResultLike = {
  results: ArrayLike<ArrayLike<{ transcript: string }>>
}

type SpeechRecognitionLike = {
  lang: string
  interimResults: boolean
  continuous: boolean
  start: () => void
  stop: () => void
  onresult: ((e: SpeechRecognitionResultLike) => void) | null
  onerror: ((e: { error?: string }) => void) | null
  onend: (() => void) | null
}

interface SpeechWindow extends Window {
  SpeechRecognition?: new () => SpeechRecognitionLike
  webkitSpeechRecognition?: new () => SpeechRecognitionLike
}

export interface VoiceSearchState {
  supported: boolean
  listening: boolean
  error: string | null
  /** Begin listening; onTranscript fires once with the recognized text. */
  start: (onTranscript: (text: string) => void) => void
  stop: () => void
}

export function useVoiceSearch(): VoiceSearchState {
  const w = typeof window !== 'undefined' ? (window as SpeechWindow) : undefined
  const Ctor = w?.SpeechRecognition ?? w?.webkitSpeechRecognition
  const supported = Boolean(Ctor)

  const [listening, setListening] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop()
    }
  }, [])

  const stop = useCallback(() => {
    recognitionRef.current?.stop()
    setListening(false)
  }, [])

  const start = useCallback(
    (onTranscript: (text: string) => void) => {
      if (!Ctor) {
        setError('Voice search is not supported in this browser.')
        return
      }
      setError(null)
      const recognition = new Ctor()
      recognition.lang = 'en-US'
      recognition.interimResults = false
      recognition.continuous = false

      recognition.onresult = (e) => {
        const transcript = e.results[0]?.[0]?.transcript?.trim()
        if (transcript) onTranscript(transcript)
      }
      recognition.onerror = (e) => {
        // 'aborted' / 'no-speech' are benign
        if (e.error !== 'aborted' && e.error !== 'no-speech') {
          setError('Voice search was interrupted. Try again.')
        }
        setListening(false)
      }
      recognition.onend = () => setListening(false)

      recognitionRef.current = recognition
      setListening(true)
      recognition.start()
    },
    [Ctor],
  )

  return { supported, listening, error, start, stop }
}
