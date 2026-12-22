import { useState } from 'react'
import { ComfortHeader } from './components/layout/ComfortHeader'
import { BottomNav, type TabId } from './components/layout/BottomNav'
import { ProtocolBar } from './components/swaps/ProtocolBar'
import { BrowseView } from './components/swaps/BrowseView'
import { CartDrawer } from './components/cart/CartDrawer'
import { PortionPlate } from './components/plate/PortionPlate'
import { FridgeSheet } from './components/print/FridgeSheet'
import { useGroceryList } from './hooks/useGroceryList'
import type { ProtocolId } from './data/types'

export default function App() {
  const [activeProtocols, setActiveProtocols] = useState<ProtocolId[]>([])
  const [tab, setTab] = useState<TabId>('swaps')
  const [cartOpen, setCartOpen] = useState(false)
  const grocery = useGroceryList()
  const [announcement, setAnnouncement] = useState('')

  const addToList = (name: string) => {
    grocery.add(name)
    setAnnouncement(`${name} is on your list.`)
  }

  const toggleProtocol = (id: ProtocolId) =>
    setActiveProtocols((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    )

  return (
    <div className="min-h-screen bg-canvas font-body text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-on-navy focus:px-3 focus:py-2 focus:font-body focus:text-sm focus:font-semibold focus:text-navy-deep"
      >
        Skip to main content
      </a>
      <p role="status" className="sr-only">{announcement}</p>
      <ComfortHeader />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-2xl pb-28">
        {tab === 'swaps' && (
          <>
            <section className="bg-navy px-5 pb-6 pt-7 text-on-navy">
              <p className="font-body text-[0.75rem] font-bold uppercase tracking-[0.22em] text-[color:var(--on-dark-highlight)]">
                Discharge guidance, translated
              </p>
              <h1 className="mt-2.5 break-words font-heading text-3xl font-normal leading-tight tracking-tight">
                Know what to buy,{' '}
                <span className="font-light italic text-on-navy-muted">and what to skip.</span>
              </h1>
              <div className="mt-4 h-1 w-12 rounded-full bg-copper" aria-hidden="true" />
              <p className="mt-3 max-w-md font-body text-sm leading-relaxed text-on-navy-muted">
                Pick a category or search an item to see whether it fits your
                discharge diet — and a concrete swap if it doesn&apos;t.
              </p>
            </section>
            <ProtocolBar active={activeProtocols} onToggle={toggleProtocol} />
            <div className="px-4 pt-5">
              <BrowseView activeProtocols={activeProtocols} onAddSwap={addToList} />
            </div>
          </>
        )}
        {tab === 'plate' && (
          <div className="px-4 py-6">
            <PortionPlate activeProtocols={activeProtocols} />
          </div>
        )}
        {tab === 'cart' && (
          <section aria-label="My list" className="px-4 py-6">
            <header className="mb-4">
              <p className="font-body text-[0.75rem] font-bold uppercase tracking-[0.22em] text-accent">
                Shopping checklist
              </p>
              <h2 className="mt-2 font-heading text-3xl font-medium text-ink">My List</h2>
              <div className="mt-3 h-1 w-12 rounded-full bg-gold" aria-hidden="true" />
            </header>
            <p className="mt-4 font-body text-base text-ink-secondary">
              {grocery.items.length === 0
                ? 'Your list is empty. Add a safe swap from the Swaps tab.'
                : `${grocery.items.length} item${grocery.items.length === 1 ? '' : 's'} on your list.`}
            </p>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="mt-4 flex min-h-[var(--touch-min)] items-center gap-2 rounded-full bg-navy px-5 font-body text-base font-semibold text-on-navy shadow-[var(--shadow-sm)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--focus-ring)] focus-visible:ring-offset-2"
            >
              <span aria-hidden="true">🛒</span>
              Open list
            </button>
          </section>
        )}
        {tab === 'fridge' && (
          <div className="px-4 py-6">
            <FridgeSheet activeProtocols={activeProtocols} groceryItems={grocery.items} />
          </div>
        )}
      </main>
      <BottomNav active={tab} onChange={setTab} cartCount={grocery.items.length} />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={grocery.items}
        onToggle={grocery.toggle}
        onRemove={grocery.remove}
        onClear={grocery.clear}
      />
    </div>
  )
}
