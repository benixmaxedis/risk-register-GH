import type {
  ConsequenceCategory,
  ConsequenceRating,
  ControlEffectiveness,
  LikelihoodRating,
  Risk,
  RiskDecision,
  RiskLevel,
  RiskMovement,
} from '@/types/risk'

export const CONSEQUENCE_CATEGORIES: ConsequenceCategory[] = [
  'Finance',
  'Work Health & Safety',
  'Information Technology',
  'Legal & Regulatory',
  'LLC Project Delivery',
  'Reputation',
  'Service Disruption',
  'People & Culture',
  'Environment',
]

export const CONSEQUENCE_RATINGS: ConsequenceRating[] = [
  'Insignificant',
  'Minor',
  'Moderate',
  'Major',
  'Catastrophic',
]

export const LIKELIHOOD_RATINGS: LikelihoodRating[] = [
  'Rare',
  'Unlikely',
  'Possible',
  'Likely',
  'Almost Certain',
]

export const RISK_LEVELS: RiskLevel[] = ['Low', 'Medium', 'High', 'Extreme']

export const RISK_DECISIONS: RiskDecision[] = [
  'Avoid',
  'Reduce',
  'Transfer',
  'Accept',
]

export const CONTROL_EFFECTIVENESS_OPTIONS: ControlEffectiveness[] = [
  'Effective',
  'Partially Effective',
  'Ineffective',
]

export const RISK_MOVEMENTS: RiskMovement[] = [
  'New',
  'Increased',
  'Decreased',
  'Stable',
]

export const RISK_LEVEL_COLORS: Record<RiskLevel, string> = {
  Low: 'var(--risk-low)',
  Medium: 'var(--risk-medium)',
  High: 'var(--risk-high)',
  Extreme: 'var(--risk-extreme)',
}

export const CATEGORY_COLORS: Record<ConsequenceCategory, string> = {
  Finance: '#6366f1',
  'Work Health & Safety': '#ef4444',
  'Information Technology': '#3b82f6',
  'Legal & Regulatory': '#8b5cf6',
  'LLC Project Delivery': '#f59e0b',
  Reputation: '#ec4899',
  'Service Disruption': '#f97316',
  'People & Culture': '#14b8a6',
  Environment: '#22c55e',
}

export const SEED_RISKS: Risk[] = [
  {
    id: 'seed-1',
    number: 4,
    title: 'Cybersecurity attack occurs',
    owner: 'General Manager Technology',
    description:
      'Cybersecurity attack occurs resulting in system downtime and operational disruption.',
    causes: [
      'Compromise of invoicing and payment workflows through fraudulent redirection or data exposure',
      'Human error resulting in successful phishing attacks',
      'Evolving attacker tactics and diverse system landscape',
      'Reliance on legacy / outdated core systems (DataBuild and Companion) which lacks capabilities to maintain infrastructure required for upcoming growth',
      'Business Continuity / Disaster Recovery (DR) limitations',
      'Increase in number of IT systems as a result of growth',
      'Use of shadow IT applications without IT oversight',
      'Resistance to switching applications due to reliance on current systems',
      "Inadequate scalability and resilience of GemLife's technology environment",
      'Limited change-management capability',
    ],
    consequences: [
      'Successful phishing attempt resulting in incorrect payments being made',
      'Operational disruption and cost required to remediate incidents',
      'Inability to process payments or issue invoices',
      'Reputational damage and erosion of trust',
      'Legal implications',
      'Financial loss',
      'Breach of stakeholder private information',
      'Impaired delivery of growth objectives',
    ],
    consequenceCategory: 'Information Technology',
    inherentConsequenceRating: 'Major',
    inherentLikelihoodRating: 'Likely',
    inherentRiskLevel: 'High',
    inherentRiskScore: 16,
    controlsIdentified: [
      'TechOne financial controls',
      'Use of trusted and tested platforms including Salesforce with annual penetration testing',
      'Periodic staff cyber training and awareness campaigns (monthly and bi-monthly phishing emails)',
      'Strong processes in place to validate bank transfers, including verbal verification of bank detail changes prior to processing - Daily reconciliation processes',
      'Linked workflows between systems to maintain operational continuity',
      'Cost accuracy measures supporting real time project cost estimates',
      'Firewalls',
      'Vendor selection process which includes due diligence on security controls',
      'Audit process for new software',
      'Segregation of Duties',
      'Audit trails for account and Masterfile changes',
      'Cyber and shadow IT internal audits',
      '24/7 SOC team with user rights and security controls',
      'Insurance',
    ],
    controlOwner: '',
    controlEffectiveness: 'Effective',
    residualConsequenceRating: 'Major',
    residualLikelihoodRating: 'Unlikely',
    residualRiskLevel: 'Medium',
    residualRiskScore: 8,
    targetRiskLevel: 'Medium',
    riskDecision: 'Avoid',
    keyManagementActions: [
      {
        action: 'Application upgrade program',
        owner: '',
        originalDueDate: '',
        revisedDueDate: '',
      },
      {
        action: 'Group-wide penetration testing',
        owner: '',
        originalDueDate: '',
        revisedDueDate: '',
      },
    ],
    previousResidualRiskLevel: null,
    riskMovement: 'New',
    previousTargetRiskRating: null,
    targetRiskDueDate: '',
    commentary: '',
    dateAssessed: '2026-02-20',
    createdAt: '2026-02-20T00:00:00.000Z',
    updatedAt: '2026-02-20T00:00:00.000Z',
  },
  {
    id: 'seed-2',
    number: 8,
    title: 'Workplace Health & Safety (WHS) incident occurs',
    owner: 'General Manager Safety & Risk',
    description:
      'Workplace Health and Safety incident occurs resulting in serious injury.',
    causes: [
      'Human error and unpredictability of behaviour',
      'Inherently hazardous work environments (e.g. machinery and equipment, electrical, environmental and site conditions, chemical or bio, fire & explosion)',
      "Legacy sites where the proper design and risk management processes weren't undertaken e.g. unsafe design detailing leading to a safety event",
      'Growth in construction volumes increasing exposure',
      'Unauthorised non-resident access during active construction phases',
      'Delayed or ineffective emergency response and management and contractor oversight within community facilities',
      'Travel to and from work (burnt out / dawn / dusk travel)',
      'Inability to account for all persons and contractors onsite during emergency events',
      "Inadequate maintenance of GemLife's equipment, facilities and supporting infrastructure",
      'Retrospective legislations that are rolled-out',
    ],
    consequences: [
      'Single or multiple serious injury impacting employees, contractors, visitors and home owners, with the potential for fatalities',
      'Operational disruption due to site incidents or investigations',
      'Potential regulatory consequences, including fines or enforcement action',
      'Increased regulatory spotlight and focus',
      'Reputational damage',
      'Increase in insurance premiums',
      'Loss of equipment from damage',
      'Assets devaluation',
      'Financial loss and derating equity value',
    ],
    consequenceCategory: 'Work Health & Safety',
    inherentConsequenceRating: 'Catastrophic',
    inherentLikelihoodRating: 'Likely',
    inherentRiskLevel: 'Extreme',
    inherentRiskScore: 20,
    controlsIdentified: [
      'Weekly safety checks and performance scoring',
      'Weekly reporting of WHS metrics to management',
      'Introduction of robotics and automation to reduce human exposure to hazards environments',
      'Emergency infrastructure in place, including sensors, detectors, extinguishers, and indicators',
      'Kitchen fire suppression systems installed where required',
      'Annual evacuation training conducted, with voluntary homeowner participation',
      'Signage and community announcements to support emergency awareness',
      'Monitoring of changes in legislative requirements',
      'Maintenance and equipment servicing register',
      'External audit review on project performance',
      'Region-specific health & safety advisors',
      'Internal compliance auditing and logs',
      'Project management system (PLEXA)',
      'Tool-box talks and lessons learned',
      'Hiring and onboarding training on QBCC licence requirements',
      'Suite of Health and safety procedures (SOWs)',
      'Health and safety strategy',
    ],
    controlOwner: '',
    controlEffectiveness: 'Effective',
    residualConsequenceRating: 'Catastrophic',
    residualLikelihoodRating: 'Unlikely',
    residualRiskLevel: 'High',
    residualRiskScore: 10,
    targetRiskLevel: 'High',
    riskDecision: 'Avoid',
    keyManagementActions: [
      {
        action:
          'Strengthen the handover of assets, operations and critical infrastructure',
        owner: '',
        originalDueDate: '',
        revisedDueDate: '',
      },
      {
        action:
          'Develop and maintain comprehensive operations and maintenance manuals covering critical assets and hazards',
        owner: '',
        originalDueDate: '',
        revisedDueDate: '',
      },
      {
        action:
          'Roll out and embed maintenance and safety-in-design principles across projects and operations',
        owner: '',
        originalDueDate: '',
        revisedDueDate: '',
      },
      {
        action:
          'Implement and embed the suite of 22 hazard-specific WHS procedures (e.g. electrical, working at heights) consistently across all projects and sites',
        owner: '',
        originalDueDate: '',
        revisedDueDate: '',
      },
      {
        action:
          'Complete external audit of WHS procedure implementation, including project-by-project audits to confirm controls are operating as intended',
        owner: '',
        originalDueDate: '',
        revisedDueDate: '',
      },
    ],
    previousResidualRiskLevel: null,
    riskMovement: 'New',
    previousTargetRiskRating: null,
    targetRiskDueDate: '',
    commentary: '',
    dateAssessed: '2026-02-20',
    createdAt: '2026-02-20T00:00:00.000Z',
    updatedAt: '2026-02-20T00:00:00.000Z',
  },
]
