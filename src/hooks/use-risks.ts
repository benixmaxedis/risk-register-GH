import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createRisk,
  deleteRisk,
  getRisk,
  getRisks,
  updateRisk,
} from '@/services/risk-service'
import type { Risk } from '@/types/risk'

export function useRisks() {
  return useQuery({
    queryKey: ['risks'],
    queryFn: getRisks,
  })
}

export function useRisk(id: string | undefined) {
  return useQuery({
    queryKey: ['risks', id],
    queryFn: () => getRisk(id!),
    enabled: !!id,
  })
}

export function useCreateRisk() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (risk: Omit<Risk, 'id' | 'createdAt' | 'updatedAt'>) =>
      createRisk(risk),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['risks'] })
    },
  })
}

export function useUpdateRisk() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Risk> }) =>
      updateRisk(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['risks'] })
    },
  })
}

export function useDeleteRisk() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteRisk(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['risks'] })
    },
  })
}
