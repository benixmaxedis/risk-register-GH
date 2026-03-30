import { describe, it, expect } from 'vitest'
import {
  calculateRiskScore,
  getRiskLevel,
  calculateRisk,
  getConsequenceValue,
  getLikelihoodValue,
} from '../risk-matrix'

describe('calculateRiskScore', () => {
  it('calculates score as consequence * likelihood', () => {
    expect(calculateRiskScore('Insignificant', 'Rare')).toBe(1)
    expect(calculateRiskScore('Catastrophic', 'Almost Certain')).toBe(25)
    expect(calculateRiskScore('Major', 'Likely')).toBe(16)
    expect(calculateRiskScore('Moderate', 'Possible')).toBe(9)
    expect(calculateRiskScore('Minor', 'Unlikely')).toBe(4)
  })
})

describe('getRiskLevel', () => {
  it('returns Low for scores 1-3', () => {
    expect(getRiskLevel(1)).toBe('Low')
    expect(getRiskLevel(2)).toBe('Low')
    expect(getRiskLevel(3)).toBe('Low')
  })

  it('returns Medium for scores 4-9', () => {
    expect(getRiskLevel(4)).toBe('Medium')
    expect(getRiskLevel(6)).toBe('Medium')
    expect(getRiskLevel(9)).toBe('Medium')
  })

  it('returns High for scores 10-16', () => {
    expect(getRiskLevel(10)).toBe('High')
    expect(getRiskLevel(12)).toBe('High')
    expect(getRiskLevel(16)).toBe('High')
  })

  it('returns Extreme for scores 20-25', () => {
    expect(getRiskLevel(20)).toBe('Extreme')
    expect(getRiskLevel(25)).toBe('Extreme')
  })
})

describe('calculateRisk', () => {
  it('returns both score and level', () => {
    const result = calculateRisk('Major', 'Likely')
    expect(result.score).toBe(16)
    expect(result.level).toBe('High')
  })

  it('matches the GemLife risk matrix examples', () => {
    // Cybersecurity: Major + Likely = High (16)
    expect(calculateRisk('Major', 'Likely')).toEqual({
      score: 16,
      level: 'High',
    })
    // Cybersecurity residual: Major + Unlikely = Medium (8)
    expect(calculateRisk('Major', 'Unlikely')).toEqual({
      score: 8,
      level: 'Medium',
    })
    // WHS: Catastrophic + Likely = Extreme (20)
    expect(calculateRisk('Catastrophic', 'Likely')).toEqual({
      score: 20,
      level: 'Extreme',
    })
    // WHS residual: Catastrophic + Unlikely = High (10)
    expect(calculateRisk('Catastrophic', 'Unlikely')).toEqual({
      score: 10,
      level: 'High',
    })
  })
})

describe('value helpers', () => {
  it('maps consequence ratings to values 1-5', () => {
    expect(getConsequenceValue('Insignificant')).toBe(1)
    expect(getConsequenceValue('Minor')).toBe(2)
    expect(getConsequenceValue('Moderate')).toBe(3)
    expect(getConsequenceValue('Major')).toBe(4)
    expect(getConsequenceValue('Catastrophic')).toBe(5)
  })

  it('maps likelihood ratings to values 1-5', () => {
    expect(getLikelihoodValue('Rare')).toBe(1)
    expect(getLikelihoodValue('Unlikely')).toBe(2)
    expect(getLikelihoodValue('Possible')).toBe(3)
    expect(getLikelihoodValue('Likely')).toBe(4)
    expect(getLikelihoodValue('Almost Certain')).toBe(5)
  })
})
