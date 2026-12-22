export type TabId = 'swaps' | 'plate' | 'cart' | 'fridge'

interface BottomNavProps {
  active: TabId
  onChange: (tab: TabId) => void
  cartCount: number
}

function Icon({ tab }: { tab: TabId }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (tab === 'swaps') return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" {...common}>
      <path d="M4 7h13l-3-3M20 17H7l3 3" />
    </svg>
  )
  if (tab === 'plate') return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v9l6.5 4" />
    </svg>
  )
  if (tab === 'cart') return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" {...common}>
      <path d="M3 4h2l2.4 11.2a2 2 0 002 1.6h7.9a2 2 0 002-1.6L21 8H6" />
      <circle cx="10" cy="20" r="1.2" />
      <circle cx="17" cy="20" r="1.2" />
    </svg>
  )
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" {...common}>
      <path d="M6 9V4h12v5M6 18h12v2H6zM6 14h12v4H6z" />
    </svg>
  )
}

const TABS: { id: TabId; label: string }[] = [
  { id: 'swaps', label: 'Swaps' },
  { id: 'plate', label: 'Plate' },
  { id: 'cart', label: 'List' },
  { id: 'fridge', label: 'Fridge' },
]

export function BottomNav({ active, onChange, cartCount }: BottomNavProps) {
  return (
    <nav
      aria-label="Main sections"
      className="fixed inset-x-0 bottom-0 z-40 bg-navy-deep text-on-navy shadow-[0_-6px_24px_rgba(20,35,58,0.25)]"
      style={{ borderTopWidth: 'var(--border-width)' }}
    >
      <ul className="mx-auto flex max-w-2xl">
        {TABS.map((tab) => {
          const isActive = active === tab.id
          return (
            <li key={tab.id} className="flex-1">
              <button
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onChange(tab.id)}
                className={[
                  'relative flex min-h-[var(--touch-min)] w-full flex-col items-center justify-center gap-0.5 py-2',
                  'font-body text-[0.75rem] font-semibold uppercase tracking-wide transition-colors',
                  'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--on-dark-highlight)] focus-visible:ring-inset',
                  isActive ? 'text-on-navy' : 'text-on-navy-muted hover:text-on-navy',
                ].join(' ')}
              >
                <Icon tab={tab.id} />
                <span>{tab.label}</span>
                {tab.id === 'cart' && cartCount > 0 && (
                  <span
                    aria-label={`${cartCount} items on list`}
                    className="absolute right-[calc(50%-1.5rem)] top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[color:var(--on-dark-highlight)] px-1 font-body text-[0.75rem] font-bold text-navy-deep"
                  >
                    {cartCount}
                  </span>
                )}
                {isActive && (
                  <span aria-hidden="true" className="absolute inset-x-6 top-0 h-0.5 rounded-full bg-[color:var(--on-dark-highlight)]" />
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}


