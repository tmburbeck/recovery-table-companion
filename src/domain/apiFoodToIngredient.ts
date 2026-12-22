import type { Ingredient, ProtocolId, ProtocolRule } from '../data/types'
import { PROTOCOL_BY_ID, PROTOCOL_IDS } from '../data/protocols'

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
  servingSize?: number
  servingSizeUnit?: string
}

function nutrient(food: UsdaFood, id: number): number | undefined {
  const hit = food.foodNutrients?.find((n) => n.nutrientId === id)
  if (!hit || typeof hit.value !== 'number') return undefined
  return hit.value
}

/** Label serving in g or ml, when USDA provides a usable one. */
function labelServing(food: UsdaFood): { size: number; unit: 'g' | 'ml' } | undefined {
  const size = food.servingSize
  const raw = food.servingSizeUnit?.toLowerCase()
  const unit = raw === 'g' || raw === 'grm' ? 'g' : raw === 'ml' || raw === 'mlt' ? 'ml' : undefined
  return size && size > 0 && unit ? { size, unit } : undefined
}

/** Every protocol must get a rule, so an unchecked food is never shown as safe. */
function fillUnchecked(rules: ProtocolRule[], food: UsdaFood, hasServing: boolean): ProtocolRule[] {
  const needed: Partial<Record<ProtocolId, number[]>> = {
    'sodium-2g': [1093],
    'low-fat-cholesterol': [1258, 1253],
    'high-fiber': [1079],
    'low-fiber': [1079],
    'diabetic-carb': [1005],
  }

  return PROTOCOL_IDS.map((protocol) => {
    const ids = needed[protocol]
    const checked = ids !== undefined && ids.every((id) => nutrient(food, id) !== undefined)
    const rule = rules.find((r) => r.protocol === protocol)
    // A warning from partial data still stands.
    if (rule && rule.status !== 'safe') return rule
    // "Safe" requires complete data measured against a real serving.
    if (checked && hasServing) {
      return rule ?? {
        protocol,
        status: 'safe',
        plainReason: 'Within the limit for this serving.',
        clinicalDetail: 'Checked against USDA FDC nutrient values.',
      }
    }
    return {
      protocol,
      status: 'caution',
      plainReason: `Not fully checked for ${PROTOCOL_BY_ID[protocol].name} - read the label.`,
      clinicalDetail: 'The USDA data cannot confirm this food is safe for this diet.',
    }
  })
}

export function apiFoodToIngredient(food: UsdaFood): Ingredient {
  // Search results are per 100 g/ml; convert to the label serving.
  const serving = labelServing(food)
  const factor = serving ? serving.size / 100 : 1
  const basis = serving ? 'serving' : `100 ${food.servingSizeUnit?.toLowerCase().startsWith('m') ? 'ml' : 'g'}`
  const amount = (id: number) => {
    const value = nutrient(food, id)
    return value === undefined ? undefined : Math.round(value * factor * 10) / 10
  }

  const sodium = amount(1093)
  const potassium = amount(1092)
  const satFat = amount(1258)
  const cholesterol = amount(1253)
  const fiber = amount(1079)
  const carbs = amount(1005)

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
      plainReason: `Very high sodium — about ${Math.round(sodium)} mg per ${basis}.`,
      clinicalDetail: `~${Math.round(sodium)} mg sodium per ${basis} (USDA FDC).`,
    })
  } else if (sodium >= 250) {
    rules.push({
      protocol: 'sodium-2g',
      status: 'caution',
      plainReason: `Moderate sodium — about ${Math.round(sodium)} mg per ${basis}.`,
      clinicalDetail: `~${Math.round(sodium)} mg sodium per ${basis} (USDA FDC).`,
    })
  } else {
    rules.push({
      protocol: 'sodium-2g',
      status: 'safe',
      plainReason: `Low sodium — about ${Math.round(sodium)} mg per ${basis}.`,
      clinicalDetail: `~${Math.round(sodium)} mg sodium per ${basis} (USDA FDC).`,
    })
  }

  // ---- Renal Low-Potassium ----
  if (potassium !== undefined) {
    if (potassium >= 400) {
      rules.push({
        protocol: 'renal-low-potassium',
        status: 'avoid',
        plainReason: `High potassium — about ${Math.round(potassium)} mg per ${basis}.`,
        clinicalDetail: `~${Math.round(potassium)} mg potassium per ${basis} (USDA FDC).`,
      })
    } else if (potassium >= 250) {
      rules.push({
        protocol: 'renal-low-potassium',
        status: 'caution',
        plainReason: `Moderate potassium — about ${Math.round(potassium)} mg per ${basis}.`,
        clinicalDetail: `~${Math.round(potassium)} mg potassium per ${basis} (USDA FDC).`,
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
            .join(', ') + ` per ${basis} (USDA FDC).`,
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
            .join(', ') + ` per ${basis} (USDA FDC).`,
      })
    }
  }

  // ---- High Fiber ----
  if (fiber !== undefined) {
    if (fiber >= 5) {
      rules.push({
        protocol: 'high-fiber',
        status: 'safe',
        plainReason: `Good fiber source — about ${fiber} g per ${basis}.`,
        clinicalDetail: `~${fiber} g fiber per ${basis} (USDA FDC).`,
      })
    } else if (fiber <= 1) {
      rules.push({
        protocol: 'high-fiber',
        status: 'caution',
        plainReason: 'Low in fiber — pair with a high-fiber side.',
        clinicalDetail: `~${fiber} g fiber per ${basis} (USDA FDC).`,
      })
    }
  }

  // ---- Consistent Carbohydrate ----
  if (carbs !== undefined && carbs >= 30) {
    rules.push({
      protocol: 'diabetic-carb',
      status: 'caution',
      plainReason: `High carbohydrate — about ${Math.round(carbs)} g per ${basis}; count toward the meal total.`,
      clinicalDetail: `~${Math.round(carbs)} g carbohydrate per ${basis} (USDA FDC).`,
    })
  }

  // ---- Low-Fiber / Low-Residue ----
  if (fiber !== undefined && fiber >= 4) {
    rules.push({
      protocol: 'low-fiber',
      status: 'avoid',
      plainReason: 'High fiber — avoid during low-residue.',
      clinicalDetail: `~${fiber} g fiber per ${basis} (USDA FDC).`,
    })
  }

  const brand = food.brandOwner || food.brandName
  const name = food.description

  return {
    id: `usda-${food.fdcId}`,
    name,
    category: 'USDA',
    servingSize: serving ? `${Math.round(serving.size)} ${serving.unit}` : `100 g or ml`,
    brand: brand,
    nutrients: {
      sodiumMg: sodium,
      potassiumMg: potassium,
    },
    rules: fillUnchecked(rules, food, serving !== undefined),
    swaps: [],
    caregiverNote: brand
      ? `USDA record · ${brand}${food.gtinUpc ? ` · UPC ${food.gtinUpc}` : ''}`
      : undefined,
  }
}


