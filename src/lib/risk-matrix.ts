import type { ConsequenceRating, LikelihoodRating, RiskLevel } from '@/types/risk'

const CONSEQUENCE_VALUES: Record<ConsequenceRating, number> = {
  Insignificant: 1,
  Minor: 2,
  Moderate: 3,
  Major: 4,
  Catastrophic: 5,
}

const LIKELIHOOD_VALUES: Record<LikelihoodRating, number> = {
  Rare: 1,
  Unlikely: 2,
  Possible: 3,
  Likely: 4,
  'Almost Certain': 5,
}

export function calculateRiskScore(
  consequence: ConsequenceRating,
  likelihood: LikelihoodRating
): number {
  return CONSEQUENCE_VALUES[consequence] * LIKELIHOOD_VALUES[likelihood]
}

export function getRiskLevel(score: number): RiskLevel {
  if (score <= 3) return 'Low'
  if (score <= 9) return 'Medium'
  if (score <= 16) return 'High'
  return 'Extreme'
}

export function calculateRisk(
  consequence: ConsequenceRating,
  likelihood: LikelihoodRating
): { score: number; level: RiskLevel } {
  const score = calculateRiskScore(consequence, likelihood)
  return { score, level: getRiskLevel(score) }
}

export function getRiskLevelFromMatrix(
  consequence: ConsequenceRating,
  likelihood: LikelihoodRating
): string {
  const { score, level } = calculateRisk(consequence, likelihood)
  return `${level} (${score})`
}

export function getConsequenceValue(rating: ConsequenceRating): number {
  return CONSEQUENCE_VALUES[rating]
}

export function getLikelihoodValue(rating: LikelihoodRating): number {
  return LIKELIHOOD_VALUES[rating]
}

export function getConsequenceFromValue(value: number): ConsequenceRating {
  const entries = Object.entries(CONSEQUENCE_VALUES) as [ConsequenceRating, number][]
  return entries.find(([, v]) => v === value)?.[0] ?? 'Insignificant'
}

export function getLikelihoodFromValue(value: number): LikelihoodRating {
  const entries = Object.entries(LIKELIHOOD_VALUES) as [LikelihoodRating, number][]
  return entries.find(([, v]) => v === value)?.[0] ?? 'Rare'
}
