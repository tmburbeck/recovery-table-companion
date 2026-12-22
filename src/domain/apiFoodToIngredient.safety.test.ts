import { describe, expect, it } from 'vitest'
import { apiFoodToIngredient } from './apiFoodToIngredient'
import { evaluateItem } from './evaluateItem'

const food = (extra: object) => ({ fdcId: 9, description: 'Test food', ...extra })

describe('USDA safety rules', () => {
  it.each(['soft-diet', 'full-liquid', 'low-fodmap', 'renal-low-potassium'] as const)(
    'never marks an unchecked food safe for %s',
    (protocol) => {
      const result = evaluateItem(apiFoodToIngredient(food({})), [protocol])
      expect(result.status).toBe('caution')
    },
  )

  it('scales per-100 g values to the label serving', () => {
    const item = food({ servingSize: 200, servingSizeUnit: 'g', foodNutrients: [{ nutrientId: 1093, value: 400 }] })
    expect(evaluateItem(apiFoodToIngredient(item), ['sodium-2g']).status).toBe('avoid')
  })

  it('does not mark safe without a serving size', () => {
    const item = food({ foodNutrients: [{ nutrientId: 1093, value: 5 }] })
    expect(evaluateItem(apiFoodToIngredient(item), ['sodium-2g']).status).toBe('caution')
  })
})
