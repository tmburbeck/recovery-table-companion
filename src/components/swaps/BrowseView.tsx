import { useMemo, useState } from 'react'
import { INGREDIENTS, INGREDIENT_CATEGORIES } from '../../data/ingredients'
import { PROTOCOLS } from '../../data/protocols'
import { evaluateItem } from '../../domain/evaluateItem'
import type { ProtocolId } from '../../data/types'
import { SwapCard } from './SwapCard'
import { CategoryPicker } from './CategoryPicker'

interface BrowseViewProps {
  activeProtocols: ProtocolId[]
  onAddSwap: (name: string) => void
}

export function BrowseView({ activeProtocols, onAddSwap }: BrowseViewProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [entered, setEntered] = useState(false)

  const hasQuery = query.trim().length > 0

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return INGREDIENTS.filter((item) => {
      if (!hasQuery && category !== null && item.category !== category) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      )
    })
  }, [query, category, hasQuery])

  const results = useMemo(
    () => filtered.map((item) => evaluateItem(item, activeProtocols)),
    [filtered, activeProtocols],
  )

  const showPicker = !hasQuery && !entered

  return (
    <section aria-label="Grocery aisle lookup">
      {/* Search — always available; typing bypasses the category picker */}
      <div className="mb-4">
        <label
          htmlFor="grocery-search"
          className="mb-1 block font-body text-[0.7rem] font-bold uppercase tracking-[0.22em] text-ink-tertiary"
        >
          Search groceries
        </label>
        <input
          id="grocery-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. soup, banana, bread"
          className="min-h-[var(--touch-min)] w-full rounded-[var(--radius-md)] border border-border-subtle bg-surface px-4 font-body text-base text-ink shadow-[var(--shadow-sm)] placeholder:text-ink-tertiary focus-visible:border-copper focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)]"
          style={{ borderWidth: 'var(--border-width)' }}
        />
      </div>

      {/* Show category picker OR category filter chips + results */}
      {showPicker ? (
        <CategoryPicker onPick={(c) => { setCategory(c); setEntered(true) }} />
      ) : (
        <>
          {/* Category filter chips */}
          <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {['All', ...INGREDIENT_CATEGORIES].map((cat) => {
              const pressed = cat === 'All' ? category === null : category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => {
                    setCategory(cat === 'All' ? null : cat)
                    setEntered(true)
                    setQuery('')
                  }}
                  className={[
                    'min-h-[var(--touch-min)] rounded-full border px-3 font-body text-sm font-semibold transition-colors',
                    'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2',
                    pressed
                      ? 'border-navy bg-navy text-on-navy shadow-[var(--shadow-sm)]'
                      : 'border-border-subtle bg-surface text-ink hover:border-copper',
                  ].join(' ')}
                  style={{ borderWidth: 'var(--border-width)' }}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          {/* Active protocol subheaders */}
          {activeProtocols.length > 0 && (
            <div className="mb-4 rounded-[var(--radius-md)] border-l-4 border-sage bg-sage-soft px-4 py-3">
              {activeProtocols.map((id) => {
                const p = PROTOCOLS.find((x) => x.id === id)
                if (!p) return null
                return (
                  <p key={id} className="font-body text-sm leading-relaxed text-sage-ink">
                    <strong className="font-semibold">{p.name}:</strong> {p.subheader}
                  </p>
                )
              })}
            </div>
          )}

          {/* Result count */}
          <p className="mb-3 font-body text-sm text-ink-tertiary" aria-live="polite">
            {results.length} {results.length === 1 ? 'item' : 'items'}
            {category !== null ? ` in ${category}` : ''}
            {hasQuery ? ` matching “${query}”` : ''}
          </p>

          {/* Cards or empty state */}
          {activeProtocols.length === 0 ? (
            <p className="rounded-[var(--radius-md)] border border-border-subtle bg-surface p-4 text-ink-secondary">
              Select a diet protocol above to see guidance for each grocery item.
            </p>
          ) : results.length === 0 ? (
            <p className="rounded-[var(--radius-md)] border border-border-subtle bg-surface p-4 text-ink-secondary">
              No items match. Try a different search or category.
            </p>
          ) : (
            <div className="space-y-4">
              {results.map((result) => (
                <SwapCard
                  key={result.ingredient.id}
                  result={result}
                  onAddSwap={onAddSwap}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}


