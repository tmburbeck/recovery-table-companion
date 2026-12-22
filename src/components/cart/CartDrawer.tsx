import { useId } from 'react'
import type { GroceryItem } from '../../hooks/useGroceryList'
import { useFocusTrap } from '../../hooks/useFocusTrap'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
  items: GroceryItem[]
  onToggle: (id: string) => void
  onRemove: (id: string) => void
  onClear: () => void
}

/* ==========================================================================
   Focus-trapped shopping checklist drawer.
   - Explicit close button + Escape to close (no swipe-only dismiss).
   - Large 48px checkboxes; checked items are not color-only (checkmark +
     strikethrough + aria-checked).
   ========================================================================== */

export function CartDrawer({
  open,
  onClose,
  items,
  onToggle,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const containerRef = useFocusTrap<HTMLDivElement>(open)
  const titleId = useId()

  if (!open) return null

  const uncheckedCount = items.filter((i) => !i.checked).length

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        ref={containerRef}
        tabIndex={-1}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose()
        }}
        className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[var(--radius-lg)] border-t border-border-subtle bg-surface p-4 pb-8 focus:outline-none"
        style={{ borderTopWidth: 'var(--border-width)' }}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 id={titleId} className="font-heading text-xl font-bold text-ink">
            My List
            {items.length > 0 && (
              <span className="ml-2 font-body text-sm font-normal text-ink-secondary">
                {uncheckedCount} to buy · {items.length - uncheckedCount} done
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[var(--touch-min)] items-center rounded-md border border-border-subtle bg-surface px-3 font-body text-sm font-semibold text-ink hover:bg-canvas focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2"
            style={{ borderWidth: 'var(--border-width)' }}
          >
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <p className="rounded-md border border-border-subtle bg-canvas p-4 text-ink-secondary">
            Nothing on your list yet. Tap <strong>Add to list</strong> on a safe
            swap to start your shopping checklist.
          </p>
        ) : (
          <>
            <ul className="space-y-2">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-md border border-border-subtle bg-surface p-2"
                  style={{ borderWidth: 'var(--border-width)' }}
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={item.checked}
                    aria-label={item.name}
                    onClick={() => onToggle(item.id)}
                    className={[
                      'flex h-[var(--touch-min)] w-[var(--touch-min)] shrink-0 items-center justify-center rounded-md border-2',
                      'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2',
                      item.checked
                        ? 'border-ink bg-ink text-canvas'
                        : 'border-border-subtle bg-surface text-transparent',
                    ].join(' ')}
                  >
                    <span aria-hidden="true" className="text-xl leading-none">
                      ✓
                    </span>
                  </button>
                  <span
                    className={[
                      'flex-1 font-body text-base',
                      item.checked
                        ? 'text-ink-secondary line-through'
                        : 'text-ink',
                    ].join(' ')}
                  >
                    {item.name}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => {
                      onRemove(item.id)
                      containerRef.current?.focus()
                    }}
                    className="flex min-h-[var(--touch-min)] min-w-[var(--touch-min)] items-center justify-center rounded-md border border-border-subtle bg-surface font-body text-lg text-ink-secondary hover:text-ink focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2"
                    style={{ borderWidth: 'var(--border-width)' }}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                onClear()
                containerRef.current?.focus()
              }}
              className="mt-4 flex min-h-[var(--touch-min)] items-center rounded-md border border-border-subtle bg-surface px-3 font-body text-sm font-semibold text-ink focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2"
              style={{ borderWidth: 'var(--border-width)' }}
            >
              Clear list
            </button>
          </>
        )}
      </div>
    </div>
  )
}
