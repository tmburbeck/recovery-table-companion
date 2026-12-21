import { useId, useState } from 'react'
import { PROTOCOLS } from '../../data/protocols'
import type { ProtocolId } from '../../data/types'

interface ProtocolBarProps {
  active: ProtocolId[]
  onToggle: (id: ProtocolId) => void
}

/* ==========================================================================
   Multi-select clinical protocol pills, collapsed into a disclosure button.
   Follows the W3C Disclosure (Show/Hide) pattern: native button,
   aria-expanded + aria-controls, no menu role, no focus trap.
   ========================================================================== */

export function ProtocolBar({ active, onToggle }: ProtocolBarProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  const activeNames = PROTOCOLS.filter((p) => active.includes(p.id)).map((p) => p.name)
  const summary =
    active.length === 0
      ? 'Choose your discharge diet'
      : active.length === 1
        ? `Diet: ${activeNames[0]}`
        : `Diets: ${activeNames[0]} +${active.length - 1}`

  return (
    <nav
      aria-label="Discharge diet protocols"
      className="border-b border-border-subtle bg-canvas px-4 py-3"
      style={{ borderBottomWidth: 'var(--border-width)' }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full min-h-[var(--touch-min)] items-center justify-between gap-2 rounded-[var(--radius-md)] border border-border-subtle bg-surface px-4 text-left shadow-[var(--shadow-sm)] transition-colors hover:border-copper focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2"
        style={{ borderWidth: 'var(--border-width)' }}
      >
        <span className="flex min-w-0 items-center gap-2">
          <span aria-hidden="true" className="text-base">⚕</span>
          <span className="truncate font-body text-sm font-semibold text-ink">
            {summary}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={`shrink-0 font-body text-xs text-ink-tertiary transition-transform ${open ? 'rotate-180' : ''}`}
        >
          ▾
        </span>
      </button>

      {/* Active-diet summary (shown when collapsed and something is selected) */}
      {!open && active.length > 0 && (
        <p className="mt-2 flex flex-wrap items-center gap-1.5 px-1 font-body text-xs text-ink-secondary">
          {activeNames.map((name) => (
            <span
              key={name}
              className="rounded-full bg-navy px-2 py-0.5 font-semibold text-on-navy"
            >
              {name}
            </span>
          ))}
          {active.length > 1 && (
            <span className="text-ink-tertiary">— strictest rule wins</span>
          )}
        </p>
      )}

      {open && (
        <div id={panelId} className="mt-3">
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
                        : 'border-border-subtle bg-surface text-ink hover:border-copper',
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
        </div>
      )}
    </nav>
  )
}
