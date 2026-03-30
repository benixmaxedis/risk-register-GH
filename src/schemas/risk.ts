import { z } from 'zod/v4'

export const managementActionSchema = z.object({
  action: z.string().min(1, 'Action is required'),
  owner: z.string(),
  originalDueDate: z.string(),
  revisedDueDate: z.string(),
})

export const riskFormSchema = z.object({
  title: z.string().min(1, 'Risk title is required'),
  owner: z.string().min(1, 'Risk owner is required'),
  description: z.string().min(1, 'Risk description is required'),
  causes: z.array(z.string()).min(1, 'At least one cause is required'),
  consequences: z.array(z.string()).min(1, 'At least one consequence is required'),
  consequenceCategory: z.enum([
    'Finance',
    'Work Health & Safety',
    'Information Technology',
    'Legal & Regulatory',
    'LLC Project Delivery',
    'Reputation',
    'Service Disruption',
    'People & Culture',
    'Environment',
  ]),
  inherentConsequenceRating: z.enum([
    'Insignificant',
    'Minor',
    'Moderate',
    'Major',
    'Catastrophic',
  ]),
  inherentLikelihoodRating: z.enum([
    'Rare',
    'Unlikely',
    'Possible',
    'Likely',
    'Almost Certain',
  ]),
  controlsIdentified: z.array(z.string()),
  controlOwner: z.string(),
  controlEffectiveness: z.enum([
    'Effective',
    'Partially Effective',
    'Ineffective',
  ]),
  residualConsequenceRating: z.enum([
    'Insignificant',
    'Minor',
    'Moderate',
    'Major',
    'Catastrophic',
  ]),
  residualLikelihoodRating: z.enum([
    'Rare',
    'Unlikely',
    'Possible',
    'Likely',
    'Almost Certain',
  ]),
  targetRiskLevel: z.enum(['Low', 'Medium', 'High', 'Extreme']),
  riskDecision: z.enum(['Avoid', 'Reduce', 'Transfer', 'Accept']),
  keyManagementActions: z.array(managementActionSchema),
  riskMovement: z.enum(['New', 'Increased', 'Decreased', 'Stable']),
  commentary: z.string(),
  dateAssessed: z.string(),
})

export type RiskFormValues = z.infer<typeof riskFormSchema>
