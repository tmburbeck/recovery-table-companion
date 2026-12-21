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
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 px-4 py-2.5">
        <a
          href="#main-content"
          className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--navy-deep)]"
        >
          <Logo size={30} />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-base font-medium italic tracking-tight">
              Recovery Table Companion
            </span>
            <span className="mt-0.5 font-body text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-on-navy-muted">
              eating well after a hospital stay
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <div
            role="radiogroup"
            aria-label="Text size"
            className="flex overflow-hidden rounded-full border border-on-navy/30"
          >
            {SCALE_OPTIONS.map((opt) => {
              const active = scale === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={opt.aria}
                  onClick={() => setScale(opt.value)}
                  className={[
                    'flex min-h-[var(--touch-min)] min-w-[var(--touch-min)] items-center justify-center px-2',
                    'font-body text-sm font-semibold transition-colors',
                    'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--gold)] focus-visible:ring-inset',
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
              'flex min-h-[var(--touch-min)] items-center gap-1.5 rounded-full border px-3',
              'font-body text-sm font-semibold transition-colors',
              'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--navy-deep)]',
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
