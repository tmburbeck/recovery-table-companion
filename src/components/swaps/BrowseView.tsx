import { useMemo, useState } from 'react'
import { INGREDIENTS, INGREDIENT_CATEGORIES } from '../../data/ingredients'
import { PROTOCOLS } from '../../data/protocols'
import { evaluateItem } from '../../domain/evaluateItem'
import type { ProtocolId } from '../../data/types'
import { SwapCard } from './SwapCard'
import { CategoryPicker } from './CategoryPicker'
import { useFoodSearch } from '../../hooks/useFoodSearch'
import { useVoiceSearch } from '../../hooks/useVoiceSearch'

interface BrowseViewProps {
  activeProtocols: ProtocolId[]
  onAddSwap: (name: string) => void
}

export function BrowseView({ activeProtocols, onAddSwap }: BrowseViewProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)
  const [entered, setEntered] = useState(false)

  const hasQuery = query.trim().length > 0

  // Curated local filter (used when there's no search query)
  const filtered = useMemo(() => {
    return INGREDIENTS.filter((item) => {
      if (!hasQuery && category !== null && item.category !== category) return false
      return true
    })
  }, [category, hasQuery])

  const localResults = useMemo(
    () => filtered.map((item) => evaluateItem(item, activeProtocols)),
    [filtered, activeProtocols],
  )

  // USDA search (used when there IS a query)
  const { results: usdaIngredients, loading, error } = useFoodSearch(query)
  const voice = useVoiceSearch()

  const usdaResults = useMemo(
    () => usdaIngredients.map((item) => evaluateItem(item, activeProtocols)),
    [usdaIngredients, activeProtocols],
  )

  const showPicker = !hasQuery && !entered
  const shownResults = hasQuery ? usdaResults : localResults

  return (
    <section aria-label="Grocery aisle lookup">
      {/* Search — typing triggers USDA search */}
      <div className="mb-4">
        <label
          htmlFor="grocery-search"
          className="mb-1 block font-body text-[0.75rem] font-bold uppercase tracking-[0.22em] text-ink-tertiary"
        >
          Search groceries
        </label>
        <div className="flex items-center gap-2">
          <input
            id="grocery-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. chicken noodle soup, bananas"
            className="min-h-[var(--touch-min)] w-full rounded-[var(--radius-md)] border border-border-subtle bg-surface px-4 font-body text-base text-ink shadow-[var(--shadow-sm)] placeholder:text-ink-tertiary focus-visible:border-copper focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)]"
            style={{ borderWidth: 'var(--border-width)' }}
          />
          {voice.supported && (
            <button
              type="button"
              aria-label={voice.listening ? 'Stop voice search' : 'Search by voice'}
              aria-pressed={voice.listening}
              onClick={() =>
                voice.listening
                  ? voice.stop()
                  : voice.start((text) => setQuery(text))
              }
              className={[
                'flex min-h-[var(--touch-min)] min-w-[var(--touch-min)] shrink-0 items-center justify-center rounded-[var(--radius-md)] border shadow-[var(--shadow-sm)] transition-colors',
                'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2',
                voice.listening
                  ? 'border-accent bg-accent text-white'
                  : 'border-border-subtle bg-surface text-ink hover:border-copper',
              ].join(' ')}
              style={{ borderWidth: 'var(--border-width)' }}
            >
              <span aria-hidden="true" className="text-lg leading-none">
                {voice.listening ? '⏹' : '🎤'}
              </span>
            </button>
          )}
        </div>
        {voice.error && (
          <p role="alert" className="mt-1.5 font-body text-xs text-avoid">{voice.error}</p>
        )}
        {voice.listening && (
          <p className="mt-1.5 font-body text-xs text-ink-secondary">
            Listening — say a food name, then tap the mic to stop.
          </p>
        )}
      </div>

      {showPicker ? (
        <CategoryPicker onPick={(c) => { setCategory(c); setEntered(true) }} />
      ) : (
        <>
          {!hasQuery && (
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
          )}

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

          {/* Status line */}
          <p className="mb-3 font-body text-sm text-ink-tertiary" aria-live="polite">
            {hasQuery
              ? loading
                ? `Searching USDA for “${query}”…`
                : error
                  ? error
                  : `${shownResults.length} ${shownResults.length === 1 ? 'result' : 'results'} from USDA for “${query}”`
              : `${shownResults.length} ${shownResults.length === 1 ? 'item' : 'items'}${category !== null ? ` in ${category}` : ''}`}
          </p>

          {activeProtocols.length === 0 ? (
            <p className="rounded-[var(--radius-md)] border border-border-subtle bg-surface p-4 text-ink-secondary">
              Select a diet protocol above to see guidance for each grocery item.
            </p>
          ) : shownResults.length === 0 && !loading ? (
            <p className="rounded-[var(--radius-md)] border border-border-subtle bg-surface p-4 text-ink-secondary">
              {hasQuery ? 'No foods match that search. Try a different term.' : 'No items match. Try a different search or category.'}
            </p>
          ) : (
            <div className="space-y-4">
              {shownResults.map((result) => (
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

