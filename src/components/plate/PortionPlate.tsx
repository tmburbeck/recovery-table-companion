import { useId, useState } from 'react'
import type { ProtocolId } from '../../data/types'

interface PortionPlateProps {
  activeProtocols: ProtocolId[]
}

interface Segment {
  key: string
  label: string
  shortLabel: string
  fraction: number
  guidance: string
  colorVar: string
}

function segmentsFor(protocols: ProtocolId[]): Segment[] {
  const renal = protocols.includes('renal-low-potassium')
  const sodium = protocols.includes('sodium-2g')
  const fodmap = protocols.includes('low-fodmap')
  const soft = protocols.includes('soft-diet')

  let veg = 0.5
  let protein = 0.25
  let starch = 0.25
  let vegLabel = 'Non-starchy vegetables'
  let vegShort = 'Veg'
  let proteinLabel = 'Lean protein'
  let proteinShort = 'Protein'
  let starchLabel = 'Starchy food'
  let starchShort = 'Starch'
  let vegGuidance = 'Fill half the plate with non-starchy vegetables. Cook soft if chewing is difficult.'
  let proteinGuidance = 'A palm-sized portion of lean protein — fresh meat, fish, or eggs without added salt.'
  let starchGuidance = 'About a cupped-hand portion of starch — white rice, pasta, or potato.'

  if (renal) {
    veg = 0.35; protein = 0.3; starch = 0.35
    vegLabel = 'Low-potassium vegetables'
    vegShort = 'Low-K veg'
    vegGuidance = 'Choose green beans, cauliflower, or leached vegetables. Avoid spinach, potato, and tomato products.'
    starchLabel = 'Low-potassium starch'
    starchShort = 'Low-K starch'
    starchGuidance = 'White rice or pasta are safer than potato or whole grains. Keep portions moderate.'
  }
  if (sodium) {
    proteinLabel = 'Fresh, unsalted protein'
    proteinShort = 'Fresh protein'
    proteinGuidance = 'Fresh or frozen protein with no added salt. Avoid deli meat, bacon, and canned meats.'
  }
  if (fodmap) {
    vegGuidance = 'Low-FODMAP vegetables only (green beans, carrot, zucchini). Keep broccoli to 1/2 cup.'
    starchLabel = 'Low-FODMAP starch'
    starchShort = 'Low-FODMAP starch'
    starchGuidance = 'White rice, plain pasta, or sourdough. Limit wheat bread and large oat portions.'
  }
  if (soft) {
    vegGuidance = 'Cook vegetables until fork-tender. Avoid raw, crunchy, or stringy textures.'
    proteinGuidance = 'Moist, tender protein — braise, poach, or roast covered. Slice thin.'
    starchGuidance = 'Soft starch — well-cooked rice or pasta. Avoid crusty bread and dry crackers.'
  }

  return [
    { key: 'veg', label: vegLabel, shortLabel: vegShort, fraction: veg, guidance: vegGuidance, colorVar: 'var(--plate-veg)' },
    { key: 'protein', label: proteinLabel, shortLabel: proteinShort, fraction: protein, guidance: proteinGuidance, colorVar: 'var(--plate-protein)' },
    { key: 'starch', label: starchLabel, shortLabel: starchShort, fraction: starch, guidance: starchGuidance, colorVar: 'var(--plate-starch)' },
  ]
}

function slicePath(cx: number, cy: number, r: number, start: number, end: number): string {
  const x1 = cx + r * Math.cos(start)
  const y1 = cy + r * Math.sin(start)
  const x2 = cx + r * Math.cos(end)
  const y2 = cy + r * Math.sin(end)
  const largeArc = end - start > Math.PI ? 1 : 0
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`
}

export function PortionPlate({ activeProtocols }: PortionPlateProps) {
  const segments = segmentsFor(activeProtocols)
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const descId = useId()

  let cursor = -Math.PI / 2
  const slices = segments.map((seg) => {
    const start = cursor
    const end = cursor + seg.fraction * Math.PI * 2
    cursor = end
    const mid = (start + end) / 2
    return {
      ...seg,
      start,
      end,
      labelX: 150 + 88 * Math.cos(mid),
      labelY: 150 + 88 * Math.sin(mid),
    }
  })

  const selected = segments.find((s) => s.key === selectedKey) ?? null
  const srDescription = segments
    .map((s) => `${s.label}: about ${Math.round(s.fraction * 100)} percent of the plate. ${s.guidance}`)
    .join(' ')

  return (
    <section aria-label="Portion plate guide">
      <header className="mb-4">
        <h2 className="font-heading text-2xl font-semibold text-ink">Portion Plate</h2>
        <p className="mt-1 font-body text-sm text-ink-secondary">
          {activeProtocols.length === 0
            ? 'Select a diet protocol on the Swaps tab to tailor this plate.'
            : 'Tap a section to see guidance for your active diet.'}
        </p>
      </header>

      <div className="flex flex-col items-center">
        <svg viewBox="0 0 300 300" role="img" aria-labelledby={descId} className="h-auto w-full max-w-[340px]">
          <title id={descId}>Plate composition: {srDescription}</title>
          <defs>
            <radialGradient id="plateShade" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="var(--plate-empty)" />
              <stop offset="100%" stopColor="var(--plate-rim)" />
            </radialGradient>
          </defs>

          {/* Plate outer rim */}
          <circle cx="150" cy="150" r="140" fill="url(#plateShade)" stroke="var(--plate-rim)" strokeWidth="3" />
          <circle cx="150" cy="150" r="134" fill="none" stroke="var(--border-subtle)" strokeWidth="1" />

          {/* Slices */}
          {slices.map((s) => {
            const isSelected = selectedKey === s.key
            return (
              <g key={s.key}>
                <path
                  d={slicePath(150, 150, 124, s.start, s.end)}
                  fill={s.colorVar}
                  fillOpacity={isSelected ? 0.95 : 0.78}
                  stroke="var(--bg-surface)"
                  strokeWidth="5"
                  className="cursor-pointer transition-opacity"
                  tabIndex={0}
                  role="button"
                  aria-label={`${s.label}, ${Math.round(s.fraction * 100)} percent of the plate`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedKey(selectedKey === s.key ? null : s.key)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedKey(selectedKey === s.key ? null : s.key)
                    }
                  }}
                />
                <text
                  x={s.labelX}
                  y={s.labelY}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="11"
                  fontWeight="700"
                  fill="#FFFFFF"
                  className="pointer-events-none font-body"
                  style={{ paintOrder: 'stroke', stroke: 'rgba(0,0,0,0.25)', strokeWidth: 2 }}
                >
                  {s.shortLabel}
                </text>
              </g>
            )
          })}

          {/* Center hub */}
          <circle cx="150" cy="150" r="36" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="2" />
          <text x="150" y="145" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fill="var(--ink-tertiary)" className="font-body">
            DINNER
          </text>
          <text x="150" y="160" textAnchor="middle" dominantBaseline="central" fontSize="13" fontWeight="700" fill="var(--ink-primary)" className="font-body">
            PLATE
          </text>
        </svg>
      </div>

      {selected && (
        <div
          className="mt-4 rounded-[var(--radius-md)] border border-border-subtle bg-surface p-4 shadow-[var(--shadow-sm)]"
          style={{ borderWidth: 'var(--border-width)' }}
          role="status"
        >
          <p className="font-heading text-lg font-semibold text-ink">{selected.label}</p>
          <p className="mt-1 font-body text-sm leading-relaxed text-ink-secondary">{selected.guidance}</p>
        </div>
      )}

      <ul className="mt-5 space-y-3">
        {segments.map((s) => (
          <li key={s.key} className="flex items-center gap-3 rounded-[var(--radius-sm)] bg-surface/60 px-3 py-2">
            <span aria-hidden="true" className="h-5 w-5 shrink-0 rounded-full border border-white/50 shadow-[var(--shadow-sm)]" style={{ backgroundColor: s.colorVar }} />
            <span className="font-body text-sm text-ink">
              <strong className="font-heading text-base">{Math.round(s.fraction * 100)}%</strong>{' '}
              {s.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
