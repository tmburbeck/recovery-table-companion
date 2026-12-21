import { useEffect, useRef } from 'react'

/* ==========================================================================
   Focus trap for modal surfaces (drawers/dialogs).
   - Moves focus into the container on open.
   - Cycles Tab/Shift+Tab within focusable descendants.
   - Restores focus to the previously focused element on close.
   ========================================================================== */

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

export function useFocusTrap<T extends HTMLElement>(active: boolean) {
  const containerRef = useRef<T | null>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!active) return
    const container = containerRef.current
    if (!container) return

    previouslyFocused.current = document.activeElement as HTMLElement | null

    const focusables = () =>
      Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement)

    // Move focus to the first focusable element (or the container).
    const first = focusables()[0]
    if (first) first.focus()
    else container.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const items = focusables()
      if (items.length === 0) {
        e.preventDefault()
        return
      }
      const firstEl = items[0]
      const lastEl = items[items.length - 1]
      const current = document.activeElement

      if (e.shiftKey) {
        if (current === firstEl || !container.contains(current)) {
          e.preventDefault()
          lastEl.focus()
        }
      } else {
        if (current === lastEl || !container.contains(current)) {
          e.preventDefault()
          firstEl.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused.current?.focus?.()
    }
  }, [active])

  return containerRef
}
