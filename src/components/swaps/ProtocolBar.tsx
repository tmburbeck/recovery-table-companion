import { PROTOCOLS } from '../../data/protocols'
import type { ProtocolId } from '../../data/types'

interface ProtocolBarProps {
  active: ProtocolId[]
  onToggle: (id: ProtocolId) => void
}

/* ==========================================================================
   Multi-select clinical protocol pills.
   Each pill is a toggle button with aria-pressed. 48px min touch target,
   clear focus ring, and a checkmark glyph so selection is not color-only.
   ========================================================================== */

export function ProtocolBar({ active, onToggle }: ProtocolBarProps) {
  return (
    <nav
      aria-label="Discharge diet protocols"
      className="border-b border-border-subtle bg-canvas px-4 py-3"
      style={{ borderBottomWidth: 'var(--border-width)' }}
    >
      <p className="mb-2 font-body text-sm font-semibold text-ink-secondary">
        Choose your discharge diet{active.length > 1 ? 's' : ''}:
      </p>
      <ul className="flex flex-wrap gap-2">
        {PROTOCOLS.map((protocol) => {
          const pressed = active.includes(protocol.id)
          return (
            <li key={protocol.id} className="max-w-full">
              <button
                type="button"
                aria-pressed={pressed}
                onClick={() => onToggle(protocol.id)}
                className={[
                  'flex min-h-[var(--touch-min)] max-w-full items-center gap-1.5 rounded-full border px-4',
                  'font-body text-sm font-semibold transition-colors',
                  'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2',
                  pressed
                    ? 'border-navy bg-navy text-on-navy shadow-[var(--shadow-sm)]'
                    : 'border-border-subtle bg-surface text-ink hover:border-navy/40',
                ].join(' ')}
                style={{ borderWidth: 'var(--border-width)' }}
              >
                <span aria-hidden="true" className="text-base leading-none">
                  {pressed ? '✓' : '+'}
                </span>
                <span className="truncate">{protocol.name}</span>
              </button>
            </li>
          )
        })}
      </ul>
      {active.length > 1 && (
        <p className="mt-2 font-body text-xs text-ink-secondary">
          Multiple diets active — the strictest rule wins.
        </p>
      )}
    </nav>
  )
}



