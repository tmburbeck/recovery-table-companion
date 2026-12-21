import type {
  EvaluationResult,
  Ingredient,
  ItemStatus,
  ProtocolId,
  ProtocolRule,
  SafeSwap,
} from '../data/types'
import { PROTOCOL_BY_ID } from '../data/protocols'

/* ==========================================================================
   Pure clinical evaluation engine.
   No React, no DOM — testable in isolation and easy to explain in interviews.

   Merge rule: strictest status wins. avoid > caution > safe.
   A protocol with no explicit rule for an item contributes its
   `defaultStatus` (currently 'safe' for all four protocols).
   ========================================================================== */

const STATUS_RANK: Record<ItemStatus, number> = {
  safe: 0,
  caution: 1,
  avoid: 2,
}

export function strictest(a: ItemStatus, b: ItemStatus): ItemStatus {
  return STATUS_RANK[a] >= STATUS_RANK[b] ? a : b
}

/** Resolve the effective rule for one protocol on one item. */
function ruleForProtocol(
  ingredient: Ingredient,
  protocolId: ProtocolId,
): ProtocolRule {
  const explicit = ingredient.rules.find((r) => r.protocol === protocolId)
  if (explicit) return explicit

  // No explicit rule — fall back to the protocol default with a neutral reason.
  const protocol = PROTOCOL_BY_ID[protocolId]
  return {
    protocol: protocolId,
    status: protocol.defaultStatus,
    plainReason: `No specific concern for ${protocol.name}.`,
    clinicalDetail: `No specific ${protocol.name} rule applies to this item in the curated dataset.`,
  }
}

/** Detect whether two active protocols point in genuinely different directions. */
function findConflict(contributing: ProtocolRule[]): {
  hasConflict: boolean
  conflictNote?: string
} {
  if (contributing.length < 2) return { hasConflict: false }

  const statuses = new Set(contributing.map((r) => r.status))
  // A conflict is meaningful when one protocol says safe and another says
  // avoid/caution, OR caution and avoid coexist. All-same statuses aren't a conflict.
  if (statuses.size <= 1) return { hasConflict: false }

  const safeRule = contributing.find((r) => r.status === 'safe')
  const avoidRule = contributing.find((r) => r.status === 'avoid')
  const cautionRule = contributing.find((r) => r.status === 'caution')

  if (safeRule && avoidRule) {
    return {
      hasConflict: true,
      conflictNote: `${PROTOCOL_BY_ID[safeRule.protocol].name} allows this, but ${PROTOCOL_BY_ID[avoidRule.protocol].name} says avoid — follow the stricter guidance.`,
    }
  }
  if (safeRule && cautionRule) {
    return {
      hasConflict: true,
      conflictNote: `${PROTOCOL_BY_ID[safeRule.protocol].name} allows this, but ${PROTOCOL_BY_ID[cautionRule.protocol].name} says limit it — follow the stricter guidance.`,
    }
  }
  if (cautionRule && avoidRule) {
    return {
      hasConflict: true,
      conflictNote: `${PROTOCOL_BY_ID[cautionRule.protocol].name} says limit this, but ${PROTOCOL_BY_ID[avoidRule.protocol].name} says avoid — treat it as avoid.`,
    }
  }
  return { hasConflict: false }
}

/** Combine plain-language reasons from the rules that drove the merged status. */
function combineReasons(
  contributing: ProtocolRule[],
  mergedStatus: ItemStatus,
): string {
  // Prefer reasons from rules that match the merged (strictest) status.
  const drivers = contributing.filter((r) => r.status === mergedStatus)
  if (drivers.length === 0) {
    // Shouldn't happen, but fall back to all reasons.
    return contributing.map((r) => r.plainReason).join(' ')
  }
  // De-duplicate identical reasons while preserving order.
  const seen = new Set<string>()
  const parts: string[] = []
  for (const r of drivers) {
    if (!seen.has(r.plainReason)) {
      seen.add(r.plainReason)
      parts.push(r.plainReason)
    }
  }
  return parts.join(' ')
}

/** Combine clinical detail from all contributing rules (caregiver view). */
function combineClinicalDetail(contributing: ProtocolRule[]): string {
  return contributing
    .map(
      (r) =>
        `${PROTOCOL_BY_ID[r.protocol].name}: ${r.clinicalDetail}`,
    )
    .join('\n')
}

/** Filter swaps to those relevant to the active protocols, preserving order. */
function relevantSwaps(
  ingredient: Ingredient,
  activeProtocols: ProtocolId[],
): SafeSwap[] {
  // Show a swap if:
  //  - it is untagged (broadly applicable), OR
  //  - it names at least one active protocol, AND
  //  - the item itself is non-safe under some active protocol.
  const activeNonSafe = activeProtocols.some((p) => {
    const rule = ingredient.rules.find((r) => r.protocol === p)
    return rule && rule.status !== 'safe'
  })
  if (!activeNonSafe) return []
  return ingredient.swaps.filter(
    (s) => !s.protocols || s.protocols.some((p) => activeProtocols.includes(p)),
  )
}

export function evaluateItem(
  ingredient: Ingredient,
  activeProtocols: ProtocolId[],
): EvaluationResult {
  // No active protocols: everything is safe with no detail.
  if (activeProtocols.length === 0) {
    return {
      ingredient,
      status: 'safe',
      contributingRules: [],
      plainReason: 'Select a diet protocol to see guidance for this item.',
      clinicalDetail: '',
      hasConflict: false,
      swaps: [],
    }
  }

  const contributing = activeProtocols.map((p) =>
    ruleForProtocol(ingredient, p),
  )

  const status = contributing.reduce<ItemStatus>(
    (acc, r) => strictest(acc, r.status),
    'safe',
  )

  const { hasConflict, conflictNote } = findConflict(contributing)
  const plainReason = combineReasons(contributing, status)
  const clinicalDetail = combineClinicalDetail(contributing)
  const swaps = relevantSwaps(ingredient, activeProtocols)

  return {
    ingredient,
    status,
    contributingRules: contributing,
    plainReason,
    clinicalDetail,
    hasConflict,
    conflictNote,
    swaps,
  }
}

