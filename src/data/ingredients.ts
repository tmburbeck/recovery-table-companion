import type { Ingredient, ProtocolId } from './types'
import { INGREDIENTS as BASE, INGREDIENT_CATEGORIES } from './ingredients.base'
import { EXTRA_RULES, toProtocolRule, FULL_LIQUID_SWAPS } from './ingredients.extra'

/* ==========================================================================
   Public ingredient export: base 40 items + 4 added protocols' rules +
   full-liquid swaps for solid items. No circular imports: base has no
   imports except types; extra has no imports except types; this shim
   imports both.
   ========================================================================== */

const MERGED: Ingredient[] = BASE.map((ingredient) => {
  const extra = EXTRA_RULES[ingredient.id]
  const addedRules = extra
    ? (Object.entries(extra) as [ProtocolId, { s: 'safe' | 'caution' | 'avoid'; r: string; d: string }][])
        .filter(([protocol]) => !ingredient.rules.some((r) => r.protocol === protocol))
        .map(([protocol, spec]) => {
          const rule = toProtocolRule(protocol, spec)
          // Make the "no solid food" texture warning explicit on full-liquid avoids
          if (protocol === 'full-liquid' && rule.status === 'avoid') {
            return { ...rule, plainReason: `No solid food — ${rule.plainReason}` }
          }
          return rule
        })
    : []

  const liquidSwap = FULL_LIQUID_SWAPS[ingredient.id]
  const taggedLiquidSwaps = liquidSwap
    ? [{
        name: liquidSwap,
        reason: 'Liquidized version — smooth and safe for a full liquid diet.',
        protocols: ['full-liquid' as ProtocolId],
      }]
    : []

  const addedSwaps = taggedLiquidSwaps.filter(
    (s) => !ingredient.swaps.some((existing) => existing.name === s.name),
  )

  if (addedRules.length === 0 && addedSwaps.length === 0) return ingredient
  return {
    ...ingredient,
    rules: [...ingredient.rules, ...addedRules],
    swaps: [...addedSwaps, ...ingredient.swaps],
  }
})

export const INGREDIENTS = MERGED
export { INGREDIENT_CATEGORIES }

