import { useComfortPrefs, type FontScale } from '../../hooks/useComfortPrefs'
import { Logo } from './Logo'

const SCALE_OPTIONS: { value: FontScale; label: string; aria: string }[] = [
  { value: 'a', label: 'A', aria: 'Default text size' },
  { value: 'a+', label: 'A+', aria: 'Larger text size' },
  { value: 'a++', label: 'A++', aria: 'Largest text size' },
]

export function ComfortHeader() {
  const { scale, setScale, isHighContrast, toggleContrast } = useComfortPrefs()

  return (
    <header className="sticky top-0 z-40 bg-navy-deep text-on-navy shadow-[var(--shadow-md)]">
      <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-x-2 gap-y-1.5 px-3 py-2">
        <a
          href="#main-content"
          className="flex min-w-0 items-center gap-1.5 rounded-md focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--on-dark-highlight)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--navy-deep)]"
        >
          <Logo size={26} />
          <span className="min-w-0">
            <span className="block truncate font-heading text-sm font-medium italic tracking-tight">
              Recovery Table Companion
            </span>
            <span className="block truncate font-body text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-on-navy-muted">
              eating well after a hospital stay
            </span>
          </span>
        </a>

        <div className="flex flex-wrap items-center gap-1.5">
          <div
            role="group"
            aria-label="Text size"
            className="flex overflow-hidden rounded-full border border-on-navy/30"
          >
            {SCALE_OPTIONS.map((opt) => {
              const active = scale === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  aria-label={opt.aria}
                  onClick={() => setScale(opt.value)}
                  className={[
                    'flex min-h-[var(--touch-min)] min-w-[var(--touch-min)] items-center justify-center px-1.5',
                    'font-body text-sm font-semibold transition-colors',
                    'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--on-dark-highlight)] focus-visible:ring-inset',
                    active ? 'bg-on-navy text-navy-deep' : 'bg-transparent text-on-navy hover:bg-navy-soft',
                  ].join(' ')}
                >
                  {opt.label}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            aria-pressed={isHighContrast}
            onClick={toggleContrast}
            className={[
              'flex min-h-[var(--touch-min)] items-center gap-1 rounded-full border px-2.5',
              'font-body text-sm font-semibold transition-colors',
              'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--on-dark-highlight)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--navy-deep)]',
              isHighContrast
                ? 'border-on-navy bg-on-navy text-navy-deep'
                : 'border-on-navy/30 bg-transparent text-on-navy hover:bg-navy-soft',
            ].join(' ')}
          >
            <span aria-hidden="true" className="text-base leading-none">◐</span>
            <span>Store Mode</span>
          </button>
        </div>
      </div>
    </header>
  )
}
