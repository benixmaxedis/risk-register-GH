import type { Risk } from '@/types/risk'
import { SEED_RISKS } from '@/lib/risk-constants'

const STORAGE_KEY = 'gemlife-risks'
const SEEDED_KEY = 'gemlife-risks-seeded'

function getRisksFromStorage(): Risk[] {
  const data = localStorage.getItem(STORAGE_KEY)
  if (!data) return []
  return JSON.parse(data) as Risk[]
}

function saveRisksToStorage(risks: Risk[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(risks))
}

function ensureSeeded(): void {
  if (localStorage.getItem(SEEDED_KEY)) return
  const existing = getRisksFromStorage()
  if (existing.length === 0) {
    saveRisksToStorage(SEED_RISKS)
  }
  localStorage.setItem(SEEDED_KEY, 'true')
}

export async function getRisks(): Promise<Risk[]> {
  ensureSeeded()
  return getRisksFromStorage()
}

export async function getRisk(id: string): Promise<Risk | undefined> {
  const risks = await getRisks()
  return risks.find((r) => r.id === id)
}

export async function createRisk(
  risk: Omit<Risk, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Risk> {
  const risks = await getRisks()
  const now = new Date().toISOString()
  const newRisk: Risk = {
    ...risk,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  }
  risks.push(newRisk)
  saveRisksToStorage(risks)
  return newRisk
}

export async function updateRisk(
  id: string,
  updates: Partial<Risk>
): Promise<Risk> {
  const risks = await getRisks()
  const index = risks.findIndex((r) => r.id === id)
  if (index === -1) throw new Error(`Risk not found: ${id}`)

  const updated: Risk = {
    ...risks[index],
    ...updates,
    id,
    updatedAt: new Date().toISOString(),
  }
  risks[index] = updated
  saveRisksToStorage(risks)
  return updated
}

export async function deleteRisk(id: string): Promise<void> {
  const risks = await getRisks()
  const filtered = risks.filter((r) => r.id !== id)
  saveRisksToStorage(filtered)
}

export function getNextRiskNumber(): number {
  ensureSeeded()
  const risks = getRisksFromStorage()
  if (risks.length === 0) return 1
  return Math.max(...risks.map((r) => r.number)) + 1
}
