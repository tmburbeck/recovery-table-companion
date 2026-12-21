import { describe, expect, it } from 'vitest'
import { apiFoodToIngredient, type UsdaFood } from './apiFoodToIngredient'
import { evaluateItem } from './evaluateItem'

const soup: UsdaFood = {
  fdcId: 1,
  description: 'CHICKEN NOODLE SOUP',
  brandOwner: 'Hannaford Bros. Co.',
  foodNutrients: [
    { nutrientId: 1093, value: 278 },   // sodium mg
    { nutrientId: 1004, value: 0.61 },  // fat g
    { nutrientId: 1258, value: 0 },     // sat fat g
    { nutrientId: 1253, value: 8 },     // cholesterol mg
    { nutrientId: 1079, value: 1.2 },   // fiber g
    { nutrientId: 1005, value: 3.27 },  // carbs g
  ],
}

describe('apiFoodToIngredient', () => {
  it('generates a sodium rule from nutrient 1093', () => {
    const ing = apiFoodToIngredient(soup)
    const sodiumRule = ing.rules.find((r) => r.protocol === 'sodium-2g')
    expect(sodiumRule?.status).toBe('caution') // 278 mg → moderate
  })

  it('names the ingredient and attaches the brand', () => {
    const ing = apiFoodToIngredient(soup)
    expect(ing.name).toBe('CHICKEN NOODLE SOUP')
    expect(ing.caregiverNote).toContain('Hannaford')
  })

  it('defaults missing sodium to a caution note', () => {
    const ing = apiFoodToIngredient({ fdcId: 2, description: 'Mystery item', foodNutrients: [] })
    const sodiumRule = ing.rules.find((r) => r.protocol === 'sodium-2g')
    expect(sodiumRule?.status).toBe('caution')
    expect(sodiumRule?.plainReason).toMatch(/not listed/i)
  })

  it('feeds evaluateItem correctly under 2g Sodium', () => {
    const ing = apiFoodToIngredient(soup)
    const result = evaluateItem(ing, ['sodium-2g'])
    expect(result.status).toBe('caution')
    expect(result.ingredient.id).toBe('usda-1')
  })
})
