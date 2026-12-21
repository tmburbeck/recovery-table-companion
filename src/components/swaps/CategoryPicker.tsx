import { INGREDIENTS, INGREDIENT_CATEGORIES } from '../../data/ingredients'

interface CategoryPickerProps {
  onPick: (category: string) => void
}

/* ==========================================================================
   The first thing a user sees on the Swaps tab: pick what aisle you're in.
   Shows 7 category cards with item counts, as 48px+ tap targets.
   ========================================================================== */

const CATEGORY_META: Record<string, { icon: string; hint: string }> = {
  'Canned & Packaged': { icon: '🥫', hint: 'Soups, deli, crackers' },
  Produce: { icon: '🥬', hint: 'Fruit & vegetables' },
  'Grains & Staples': { icon: '🌾', hint: 'Rice, bread, oats' },
  Dairy: { icon: '🥛', hint: 'Milk, cheese, yogurt' },
  'Meat & Protein': { icon: '🍗', hint: 'Chicken, fish, eggs' },
  'Snacks & Sweets': { icon: '🍪', hint: 'Chips, cookies, ice cream' },
  Beverages: { icon: '🥤', hint: 'Juice, coffee, soda' },
}

export function CategoryPicker({ onPick }: CategoryPickerProps) {
  const counts = new Map<string, number>()
  for (const item of INGREDIENTS) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1)
  }

  return (
    <section aria-label="Choose a grocery category">
      <div className="mb-4">
        <p className="font-body text-[0.7rem] font-bold uppercase tracking-[0.22em] text-accent">
          Start here
        </p>
        <h2 className="mt-1.5 font-heading text-2xl font-medium text-ink">
          What aisle are you in?
        </h2>
        <p className="mt-1 font-body text-sm text-ink-secondary">
          Pick a category to browse, or search below to jump straight to an item.
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-3">
        {INGREDIENT_CATEGORIES.map((category) => {
          const meta = CATEGORY_META[category] ?? { icon: '•', hint: '' }
          return (
            <li key={category}>
              <button
                type="button"
                onClick={() => onPick(category)}
                className="flex h-full w-full min-h-[var(--touch-min)] flex-col items-start gap-1.5 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-4 text-left shadow-[var(--shadow-sm)] transition-all hover:border-copper hover:shadow-[var(--shadow-md)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2 active:scale-[0.98]"
                style={{ borderWidth: 'var(--border-width)' }}
              >
                <span aria-hidden="true" className="text-2xl leading-none">
                  {meta.icon}
                </span>
                <span className="font-heading text-base font-semibold leading-tight text-ink">
                  {category}
                </span>
                <span className="font-body text-xs text-ink-tertiary">
                  {meta.hint}
                </span>
                <span className="mt-auto pt-1 font-body text-[0.7rem] font-semibold text-sage-ink">
                  {counts.get(category) ?? 0} items →
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
