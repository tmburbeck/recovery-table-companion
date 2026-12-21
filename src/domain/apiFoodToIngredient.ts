import type { Ingredient, ProtocolRule } from '../data/types'

/* ==========================================================================
   USDA FoodData Central → Ingredient mapper.

   Pure function: no React, no network. Takes a normalized USDA food object
   (as returned by /api/usda-search) and returns an Ingredient whose rules
   are generated from nutrient values against the same thresholds used in
   the curated dataset. Missing nutrients are treated as "no data" (not
   assumed safe) with a caution-level note.

   Nutrient IDs (USDA FDC):
     1004 Total fat (g)        1005 Carbohydrate (g)
     1079 Fiber (g)            1092 Potassium (mg)
     1093 Sodium (mg)          1253 Cholesterol (mg)
     1258 Saturated fat (g)
   ========================================================================== */

export interface UsdaNutrient {
  nutrientId?: number
  nutrientName?: string
  unitName?: string
  value?: number
}

export interface UsdaFood {
  fdcId: number
  description: string
  brandOwner?: string
  brandName?: string
  gtinUpc?: string
  dataType?: string
  foodNutrients?: UsdaNutrient[]
}

function nutrient(food: UsdaFood, id: number): number | undefined {
  const hit = food.foodNutrients?.find((n) => n.nutrientId === id)
  if (!hit || typeof hit.value !== 'number') return undefined
  return hit.value
}

export function apiFoodToIngredient(food: UsdaFood): Ingredient {
  const sodium = nutrient(food, 1093)
  const potassium = nutrient(food, 1092)
  const satFat = nutrient(food, 1258)
  const cholesterol = nutrient(food, 1253)
  const fiber = nutrient(food, 1079)
  const carbs = nutrient(food, 1005)

  const rules: ProtocolRule[] = []

  // ---- 2g Sodium ----
  if (sodium === undefined) {
    rules.push({
      protocol: 'sodium-2g',
      status: 'caution',
      plainReason: 'Sodium value not listed — check the label before buying.',
      clinicalDetail: 'USDA record has no sodium value for this item.',
    })
  } else if (sodium >= 600) {
    rules.push({
      protocol: 'sodium-2g',
      status: 'avoid',
      plainReason: `Very high sodium — about ${Math.round(sodium)} mg per serving.`,
      clinicalDetail: `~${Math.round(sodium)} mg sodium per serving (USDA FDC).`,
    })
  } else if (sodium >= 250) {
    rules.push({
      protocol: 'sodium-2g',
      status: 'caution',
      plainReason: `Moderate sodium — about ${Math.round(sodium)} mg per serving.`,
      clinicalDetail: `~${Math.round(sodium)} mg sodium per serving (USDA FDC).`,
    })
  } else {
    rules.push({
      protocol: 'sodium-2g',
      status: 'safe',
      plainReason: `Low sodium — about ${Math.round(sodium)} mg per serving.`,
      clinicalDetail: `~${Math.round(sodium)} mg sodium per serving (USDA FDC).`,
    })
  }

  // ---- Renal Low-Potassium ----
  if (potassium !== undefined) {
    if (potassium >= 400) {
      rules.push({
        protocol: 'renal-low-potassium',
        status: 'avoid',
        plainReason: `High potassium — about ${Math.round(potassium)} mg per serving.`,
        clinicalDetail: `~${Math.round(potassium)} mg potassium per serving (USDA FDC).`,
      })
    } else if (potassium >= 250) {
      rules.push({
        protocol: 'renal-low-potassium',
        status: 'caution',
        plainReason: `Moderate potassium — about ${Math.round(potassium)} mg per serving.`,
        clinicalDetail: `~${Math.round(potassium)} mg potassium per serving (USDA FDC).`,
      })
    }
  }

  // ---- Low Fat / Low Cholesterol ----
  if (satFat !== undefined || cholesterol !== undefined) {
    const highSat = satFat !== undefined && satFat >= 4
    const highChol = cholesterol !== undefined && cholesterol >= 60
    if (highSat || highChol) {
      rules.push({
        protocol: 'low-fat-cholesterol',
        status: 'avoid',
        plainReason: 'High in saturated fat or cholesterol.',
        clinicalDetail:
          [
            satFat !== undefined ? `~${satFat} g saturated fat` : null,
            cholesterol !== undefined ? `~${Math.round(cholesterol)} mg cholesterol` : null,
          ]
            .filter(Boolean)
            .join(', ') + ' per serving (USDA FDC).',
      })
    } else if (
      (satFat !== undefined && satFat >= 2) ||
      (cholesterol !== undefined && cholesterol >= 30)
    ) {
      rules.push({
        protocol: 'low-fat-cholesterol',
        status: 'caution',
        plainReason: 'Moderate saturated fat or cholesterol — keep portions small.',
        clinicalDetail:
          [
            satFat !== undefined ? `~${satFat} g saturated fat` : null,
            cholesterol !== undefined ? `~${Math.round(cholesterol)} mg cholesterol` : null,
          ]
            .filter(Boolean)
            .join(', ') + ' per serving (USDA FDC).',
      })
    }
  }

  // ---- High Fiber ----
  if (fiber !== undefined) {
    if (fiber >= 5) {
      rules.push({
        protocol: 'high-fiber',
        status: 'safe',
        plainReason: `Good fiber source — about ${fiber} g per serving.`,
        clinicalDetail: `~${fiber} g fiber per serving (USDA FDC).`,
      })
    } else if (fiber <= 1) {
      rules.push({
        protocol: 'high-fiber',
        status: 'caution',
        plainReason: 'Low in fiber — pair with a high-fiber side.',
        clinicalDetail: `~${fiber} g fiber per serving (USDA FDC).`,
      })
    }
  }

  // ---- Consistent Carbohydrate ----
  if (carbs !== undefined && carbs >= 30) {
    rules.push({
      protocol: 'diabetic-carb',
      status: 'caution',
      plainReason: `High carbohydrate — about ${Math.round(carbs)} g per serving; count toward the meal total.`,
      clinicalDetail: `~${Math.round(carbs)} g carbohydrate per serving (USDA FDC).`,
    })
  }

  // ---- Low-Fiber / Low-Residue ----
  if (fiber !== undefined && fiber >= 4) {
    rules.push({
      protocol: 'low-fiber',
      status: 'avoid',
      plainReason: 'High fiber — avoid during low-residue.',
      clinicalDetail: `~${fiber} g fiber per serving (USDA FDC).`,
    })
  }

  const brand = food.brandOwner || food.brandName
  const name = food.description

  return {
    id: `usda-${food.fdcId}`,
    name,
    category: 'USDA',
    servingSize: undefined,
    brand: brand,
    nutrients: {
      sodiumMg: sodium,
      potassiumMg: potassium,
    },
    rules,
    swaps: [],
    caregiverNote: brand
      ? `USDA record · ${brand}${food.gtinUpc ? ` · UPC ${food.gtinUpc}` : ''}`
      : undefined,
  }
}


