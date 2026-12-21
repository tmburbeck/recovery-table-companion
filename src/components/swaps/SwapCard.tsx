import { useId, useState } from 'react'
import type { EvaluationResult } from '../../data/types'
import { useReadAloud } from '../../hooks/useReadAloud'

interface SwapCardProps {
  result: EvaluationResult
  onAddSwap?: (swapName: string) => void
}

const STATUS_META = {
  safe: {
    label: 'SAFE SWAP',
    ring: 'border-safe/30',
    rail: 'bg-safe',
    tint: 'bg-safe-bg',
    badge: 'bg-safe text-white',
  },
  caution: {
    label: 'LIMIT / CHECK',
    ring: 'border-caution/30',
    rail: 'bg-caution',
    tint: 'bg-caution-bg',
    badge: 'bg-caution text-white',
  },
  avoid: {
    label: 'AVOID',
    ring: 'border-avoid/30',
    rail: 'bg-avoid',
    tint: 'bg-avoid-bg',
    badge: 'bg-avoid text-white',
  },
} as const

function StatusIcon({ status, knockout }: { status: EvaluationResult['status']; knockout: string }) {
  if (status === 'safe') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="white" />
        <path d="M7 12.5l3.2 3.2L17 8.5" fill="none" stroke={knockout} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (status === 'caution') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path d="M12 2L22 21H2L12 2z" fill="white" />
        <path d="M12 9v5" stroke={knockout} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="12" cy="17.5" r="1.4" fill={knockout} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path d="M8 2h8l6 6v8l-6 6H8l-6-6V8l6-6z" fill="white" />
      <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke={knockout} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

const KNOCKOUT: Record<EvaluationResult['status'], string> = {
  safe: 'var(--status-safe)',
  caution: 'var(--status-caution)',
  avoid: 'var(--status-avoid)',
}

export function SwapCard({ result, onAddSwap }: SwapCardProps) {
  const { ingredient, status, plainReason, clinicalDetail, swaps, hasConflict, conflictNote } = result
  const meta = STATUS_META[status]
  const [expanded, setExpanded] = useState(false)
  const detailId = useId()
  const { supported, speaking, speak, stop } = useReadAloud()

  const readAloudText = `${ingredient.name}. ${meta.label}. ${plainReason}${
    swaps.length > 0 ? ` Recommended swap: ${swaps[0].name}.` : ''
  }`

  return (
    <article
      className={`relative overflow-hidden rounded-[var(--radius-md)] border ${meta.ring} bg-surface shadow-[var(--shadow-sm)]`}
      style={{ borderWidth: 'var(--border-width)' }}
    >
      <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1.5 ${meta.rail}`} />

      <div className="py-4 pl-4 pr-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-heading text-xl font-semibold leading-tight tracking-tight text-ink">
              {ingredient.name}
            </h3>
            {(ingredient.brand || ingredient.servingSize) && (
              <p className="mt-0.5 truncate font-body text-[0.6875rem] font-semibold uppercase tracking-[0.15em] text-ink-tertiary">
                {ingredient.brand ?? ''}
                {ingredient.brand && ingredient.servingSize ? ' · ' : ''}
                {ingredient.servingSize ? `per ${ingredient.servingSize}` : ''}
              </p>
            )}
          </div>
          <span className={`flex shrink-0 items-center gap-1.5 rounded-full ${meta.badge} px-2.5 py-1 font-body text-[0.6875rem] font-bold tracking-wider`}>
            <StatusIcon status={status} knockout={KNOCKOUT[status]} />
            {meta.label}
          </span>
        </div>

        <p className="mt-3 font-body text-base leading-relaxed text-ink">
          {plainReason}
        </p>

        {hasConflict && conflictNote && (
          <p role="note" className="mt-3 flex gap-2 rounded-[var(--radius-sm)] border border-caution/40 bg-caution-bg/60 px-3 py-2 font-body text-sm text-ink">
            <span aria-hidden="true" className="mt-0.5 text-caution">⚠</span>
            <span>{conflictNote}</span>
          </p>
        )}

        {/* Swap panel: for caution/avoid items with a concrete replacement */}
        {swaps.length > 0 && (
          <div className={`mt-4 rounded-[var(--radius-sm)] ${meta.tint} p-3.5`}>
            <p className="font-body text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-accent">
              Safe swap
            </p>
            <p className="mt-1 font-heading text-lg font-medium leading-snug text-ink">
              {swaps[0].name}
            </p>
            <p className="mt-1 font-body text-sm leading-relaxed text-ink-secondary">
              {swaps[0].reason}
            </p>
            {onAddSwap && (
              <button
                type="button"
                onClick={() => onAddSwap(swaps[0].name)}
                className="mt-3 flex min-h-[var(--touch-min)] items-center gap-1.5 rounded-full bg-ink px-4 font-body text-sm font-semibold text-canvas shadow-[var(--shadow-sm)] transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2"
              >
                <span aria-hidden="true">＋</span>
                Add to list
              </button>
            )}
          </div>
        )}

        {/* SAFE item with no swap — add the item itself to the list */}
        {status === 'safe' && swaps.length === 0 && onAddSwap && (
          <div className={`mt-4 flex items-center justify-between gap-3 rounded-[var(--radius-sm)] ${meta.tint} px-3.5 py-3`}>
            <p className="font-body text-sm font-medium text-ink">
              Fits your diet — add it to your list.
            </p>
            <button
              type="button"
              onClick={() => onAddSwap(ingredient.name)}
              className="flex min-h-[var(--touch-min)] shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 font-body text-sm font-semibold text-canvas shadow-[var(--shadow-sm)] transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2"
            >
              <span aria-hidden="true">＋</span>
              Add to list
            </button>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {supported && (
            <button
              type="button"
              onClick={() => (speaking ? stop() : speak(readAloudText))}
              aria-label={speaking ? `Stop reading ${ingredient.name}` : `Read ${ingredient.name} aloud`}
              className="flex min-h-[var(--touch-min)] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 font-body text-sm font-semibold text-ink transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2"
              style={{ borderWidth: 'var(--border-width)' }}
            >
              <span aria-hidden="true">{speaking ? '⏹' : '🔊'}</span>
              {speaking ? 'Stop' : 'Read Aloud'}
            </button>
          )}
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailId}
            onClick={() => setExpanded((v) => !v)}
            className="flex min-h-[var(--touch-min)] items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 font-body text-sm font-semibold text-ink transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2"
            style={{ borderWidth: 'var(--border-width)' }}
          >
            <span aria-hidden="true">{expanded ? '▾' : '▸'}</span>
            {expanded ? 'Hide caregiver detail' : 'For caregivers'}
          </button>
        </div>

        {expanded && (
          <div id={detailId} className="mt-4 rounded-[var(--radius-sm)] border border-border-subtle bg-canvas/60 p-4" style={{ borderWidth: 'var(--border-width)' }}>
            <p className="font-body text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-ink-tertiary">
              For caregivers
            </p>
            <pre className="mt-1.5 whitespace-pre-wrap font-body text-sm leading-relaxed text-ink">
              {clinicalDetail}
            </pre>
            {ingredient.caregiverNote && (
              <p className="mt-3 rounded-md bg-gold-soft px-3 py-2 font-body text-sm text-ink">
                <strong className="text-accent-ink">Tip:</strong> {ingredient.caregiverNote}
              </p>
            )}
            {swaps.length > 1 && (
              <div className="mt-3">
                <p className="font-body text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-ink-tertiary">
                  Other swaps
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-5 font-body text-sm text-ink">
                  {swaps.slice(1).map((s) => (
                    <li key={s.name}>
                      {s.name} — {s.reason}
                      {s.shoppingHint && (
                        <span className="block text-ink-secondary">Hint: {s.shoppingHint}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

