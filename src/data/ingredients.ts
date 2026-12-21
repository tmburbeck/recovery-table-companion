import type { Ingredient, ProtocolId } from './types'
import { INGREDIENTS as BASE, INGREDIENT_CATEGORIES } from './ingredients.base'
import { EXTRA_RULES, LOW_FAT_RULES, toProtocolRule, FULL_LIQUID_SWAPS } from './ingredients.extra'

type RuleSpec = { s: 'safe' | 'caution' | 'avoid'; r: string; d: string }

const MERGED: Ingredient[] = BASE.map((ingredient) => {
  const addedRules: Ingredient['rules'] = []

  // Multi-protocol extras (full-liquid, low-fiber, diabetic-carb, high-fiber)
  const multi = EXTRA_RULES[ingredient.id]
  if (multi) {
    for (const [protocol, spec] of Object.entries(multi) as [ProtocolId, RuleSpec][]) {
      if (ingredient.rules.some((r) => r.protocol === protocol)) continue
      const rule = toProtocolRule(protocol, spec)
      addedRules.push(
        protocol === 'full-liquid' && rule.status === 'avoid'
          ? { ...rule, plainReason: `No solid food — ${rule.plainReason}` }
          : rule,
      )
    }
  }

  // Low Fat / Low Cholesterol — single rule per item
  const lowFat = LOW_FAT_RULES[ingredient.id]
  if (lowFat && !ingredient.rules.some((r) => r.protocol === 'low-fat-cholesterol')) {
    addedRules.push(toProtocolRule('low-fat-cholesterol', lowFat))
  }

  // Full-liquid swaps
  const liquidSwap = FULL_LIQUID_SWAPS[ingredient.id]
  const addedSwaps = liquidSwap
    ? [{
        name: liquidSwap,
        reason: 'Liquidized version — smooth and safe for a full liquid diet.',
        protocols: ['full-liquid' as ProtocolId],
      }].filter((s) => !ingredient.swaps.some((existing) => existing.name === s.name))
    : []

  if (addedRules.length === 0 && addedSwaps.length === 0) return ingredient
  return {
    ...ingredient,
    rules: [...ingredient.rules, ...addedRules],
    swaps: [...addedSwaps, ...ingredient.swaps],
  }
})

export const INGREDIENTS = MERGED
export { INGREDIENT_CATEGORIES }
