import { describe, expect, it } from 'vitest'
import { evaluateItem } from './evaluateItem'
import { INGREDIENTS } from '../data/ingredients'
import type { Ingredient, ProtocolId } from '../data/types'

const byId = (id: string): Ingredient => {
  const found = INGREDIENTS.find((i) => i.id === id)
  if (!found) throw new Error(`Missing fixture ingredient: ${id}`)
  return found
}

describe('evaluateItem — single protocol', () => {
  it('returns safe for a sodium-free item under 2g Sodium', () => {
    const result = evaluateItem(byId('white-rice'), ['sodium-2g'])
    expect(result.status).toBe('safe')
  })

  it('returns avoid for canned soup under 2g Sodium', () => {
    const result = evaluateItem(byId('canned-chicken-noodle-soup'), ['sodium-2g'])
    expect(result.status).toBe('avoid')
  })

  it('returns avoid for banana under Renal Low-Potassium', () => {
    const result = evaluateItem(byId('banana'), ['renal-low-potassium'])
    expect(result.status).toBe('avoid')
  })

  it('returns safe for an item with no explicit rule (default safe)', () => {
    // White rice has a sodium rule, but let's confirm blueberry under 2g sodium
    // (blueberries has no sodium-2g rule → default safe)
    const result = evaluateItem(byId('blueberries'), ['sodium-2g'])
    expect(result.status).toBe('safe')
    expect(result.contributingRules).toHaveLength(1)
  })
})

describe('evaluateItem — strictest-wins merging', () => {
  it('merges 2g Sodium (avoid) + Renal (caution) on deli turkey to avoid', () => {
    const result = evaluateItem(byId('deli-turkey'), [
      'sodium-2g',
      'renal-low-potassium',
    ])
    expect(result.status).toBe('avoid')
  })

  it('merges 2g Sodium (caution) + Low-FODMAP (caution) on whole wheat bread to caution', () => {
    const result = evaluateItem(byId('whole-wheat-bread'), [
      'sodium-2g',
      'low-fodmap',
    ])
    expect(result.status).toBe('caution')
  })

  it('merges safe + avoid to avoid (canned soup + soft diet)', () => {
    const result = evaluateItem(byId('canned-chicken-noodle-soup'), [
      'sodium-2g',
      'soft-diet',
    ])
    expect(result.status).toBe('avoid')
  })
})

describe('evaluateItem — conflict detection', () => {
  it('flags a conflict when one protocol says safe and another says avoid', () => {
    // Canned soup is safe for soft-diet but avoid for sodium-2g
    const result = evaluateItem(byId('canned-chicken-noodle-soup'), [
      'soft-diet',
      'sodium-2g',
    ])
    expect(result.hasConflict).toBe(true)
    expect(result.conflictNote).toBeDefined()
  })

  it('does not flag a conflict when all contributing rules agree', () => {
    const result = evaluateItem(byId('white-rice'), [
      'sodium-2g',
      'renal-low-potassium',
      'low-fodmap',
      'soft-diet',
    ])
    expect(result.status).toBe('safe')
    expect(result.hasConflict).toBe(false)
  })

  it('flags a conflict between caution and avoid', () => {
    // Deli turkey: sodium-2g=avoid, renal=caution, soft-diet=safe
    const result = evaluateItem(byId('deli-turkey'), [
      'renal-low-potassium',
      'sodium-2g',
    ])
    expect(result.hasConflict).toBe(true)
  })
})

describe('evaluateItem — no active protocols', () => {
  it('returns safe and a prompt to select a protocol', () => {
    const result = evaluateItem(byId('banana'), [])
    expect(result.status).toBe('safe')
    expect(result.plainReason).toMatch(/select a diet protocol/i)
    expect(result.swaps).toHaveLength(0)
  })
})

describe('evaluateItem — swaps', () => {
  it('surfaces swaps when the item is non-safe under an active protocol', () => {
    const result = evaluateItem(byId('banana'), ['renal-low-potassium'])
    expect(result.status).toBe('avoid')
    expect(result.swaps.length).toBeGreaterThan(0)
  })

  it('omits swaps when the item is safe under all active protocols', () => {
    const result = evaluateItem(byId('white-rice'), ['low-fodmap'])
    expect(result.status).toBe('safe')
    expect(result.swaps).toHaveLength(0)
  })
})

describe('evaluateItem — protocol selection order does not matter', () => {
  it('produces the same merged status regardless of protocol order', () => {
    const id = byId('whole-wheat-bread')
    const protocols: ProtocolId[] = ['sodium-2g', 'low-fodmap', 'soft-diet']
    const forward = evaluateItem(id, protocols)
    const reverse = evaluateItem(id, [...protocols].reverse())
    expect(forward.status).toBe(reverse.status)
    expect(forward.hasConflict).toBe(reverse.hasConflict)
  })
})
