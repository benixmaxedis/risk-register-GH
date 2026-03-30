export type ConsequenceCategory =
  | 'Finance'
  | 'Work Health & Safety'
  | 'Information Technology'
  | 'Legal & Regulatory'
  | 'LLC Project Delivery'
  | 'Reputation'
  | 'Service Disruption'
  | 'People & Culture'
  | 'Environment'

export type ConsequenceRating =
  | 'Insignificant'
  | 'Minor'
  | 'Moderate'
  | 'Major'
  | 'Catastrophic'

export type LikelihoodRating =
  | 'Rare'
  | 'Unlikely'
  | 'Possible'
  | 'Likely'
  | 'Almost Certain'

export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Extreme'

export type RiskDecision = 'Avoid' | 'Reduce' | 'Transfer' | 'Accept'

export type ControlEffectiveness =
  | 'Effective'
  | 'Partially Effective'
  | 'Ineffective'

export type RiskMovement = 'New' | 'Increased' | 'Decreased' | 'Stable'

export type UserRole = 'admin' | 'editor' | 'viewer'

export interface ManagementAction {
  action: string
  owner: string
  originalDueDate: string
  revisedDueDate: string
}

export interface Risk {
  id: string
  number: number
  title: string
  owner: string
  description: string
  causes: string[]
  consequences: string[]
  consequenceCategory: ConsequenceCategory

  // Inherent risk (before controls)
  inherentConsequenceRating: ConsequenceRating
  inherentLikelihoodRating: LikelihoodRating
  inherentRiskLevel: RiskLevel
  inherentRiskScore: number

  // Controls
  controlsIdentified: string[]
  controlOwner: string
  controlEffectiveness: ControlEffectiveness

  // Residual risk (after controls)
  residualConsequenceRating: ConsequenceRating
  residualLikelihoodRating: LikelihoodRating
  residualRiskLevel: RiskLevel
  residualRiskScore: number

  // Treatment
  targetRiskLevel: RiskLevel
  riskDecision: RiskDecision
  keyManagementActions: ManagementAction[]

  // Historical
  previousResidualRiskLevel: RiskLevel | null
  riskMovement: RiskMovement
  previousTargetRiskRating: RiskLevel | null
  targetRiskDueDate: string
  commentary: string

  // Metadata
  dateAssessed: string
  createdAt: string
  updatedAt: string
}

export interface User {
  name: string
  role: UserRole
}
