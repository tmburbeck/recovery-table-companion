/* ==========================================================================
   Domain types — Clinical Discharge & Meal-Prep Visual Translator
   Pure data shapes shared by the datasets and the evaluation engine.
   ========================================================================== */

/** The four discharge protocols in the curated dataset. */
export type ProtocolId =
  | 'sodium-2g'
  | 'renal-low-potassium'
  | 'low-fodmap'
  | 'soft-diet'
  | 'full-liquid'
  | 'low-fiber'
  | 'diabetic-carb'
  | 'high-fiber'
  | 'low-fat-cholesterol'

export interface Protocol {
  id: ProtocolId
  /** Short name shown on the protocol pill, e.g. "2g Sodium". */
  name: string
  /** One-line plain-language description for caregivers. */
  summary: string
  /** Condition-focused subheader shown above results when this protocol is active. */
  subheader: string
  /** Longer clinical explanation shown in progressive-disclosure detail. */
  clinicalNote: string
  /** Default status when an item has no specific rule for this protocol. */
  defaultStatus: ItemStatus
}

/** Triple-encoded status: color + icon + text badge always travel together. */
export type ItemStatus = 'safe' | 'caution' | 'avoid'

/** A numeric nutrient threshold, e.g. sodium <= 200mg per serving. */
export interface Threshold {
  nutrient: 'sodium' | 'potassium' | 'fodmap' | 'texture'
  /** Comparison operator for the rule. */
  op: '<=' | '<' | '>=' | '>'
  /** Value in mg for sodium/potassium, or a 0-3 scale for fodmap/texture. */
  value: number
  /** Human-readable unit for display, e.g. "mg", "per serving". */
  unit: string
}

/** A rule that one protocol applies to one ingredient. */
export interface ProtocolRule {
  protocol: ProtocolId
  status: ItemStatus
  /** Plain-language reason shown on the card face. */
  plainReason: string
  /** Clinical detail shown when expanded (exact thresholds, notes). */
  clinicalDetail: string
  /** Optional numeric threshold that justifies the status. */
  threshold?: Threshold
}

/** A concrete safe alternative the user can add to their grocery list. */
export interface SafeSwap {
  /** Name of the swap item, e.g. "No-salt-added canned soup". */
  name: string
  /** Why this swap is safer, in plain language. */
  reason: string
  /** Optional brand-agnostic shopping hint, e.g. "Look for <140mg/serving". */
  shoppingHint?: string
  /** Optional protocol filter — show this swap only when one of these
   *  protocols is active. Absent means broadly applicable. */
  protocols?: ProtocolId[]
}

/** A grocery item in the curated dataset. */
export interface Ingredient {
  id: string
  /** Display name, e.g. "Canned chicken noodle soup". */
  name: string
  /** Category for browsing/grouping, e.g. "Canned goods". */
  category: string
  /** Optional serving size the nutrient figures refer to. */
  servingSize?: string
  /** Optional brand/owner (USDA Branded foods). */
  brand?: string
  /** Approximate nutrient figures per serving (optional, for detail view). */
  nutrients?: {
    sodiumMg?: number
    potassiumMg?: number
    fodmapLevel?: 0 | 1 | 2 | 3
    texture?: 'soft' | 'regular' | 'tough'
  }
  /** Rules contributed by each protocol that has something to say about this item. */
  rules: ProtocolRule[]
  /** Recommended safe swaps, ordered best-first. */
  swaps: SafeSwap[]
  /** Optional caregiver-facing note, e.g. "Rinse to cut sodium ~40%." */
  caregiverNote?: string
}

/** Result of evaluating one ingredient against a set of active protocols. */
export interface EvaluationResult {
  ingredient: Ingredient
  /** Merged (strictest-wins) status across all active protocols. */
  status: ItemStatus
  /** The rules that drove the merged status, one per active protocol that matched. */
  contributingRules: ProtocolRule[]
  /** Plain-language summary combining the active protocols' reasons. */
  plainReason: string
  /** Combined clinical detail for the expanded view. */
  clinicalDetail: string
  /** True if two active protocols disagree in a way the user should know about. */
  hasConflict: boolean
  /** Human-readable conflict note when hasConflict is true. */
  conflictNote?: string
  /** Swaps filtered/annotated for the active protocols (best-first). */
  swaps: SafeSwap[]
}





