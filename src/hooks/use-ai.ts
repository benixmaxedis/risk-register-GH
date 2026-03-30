import { useMutation } from '@tanstack/react-query'
import {
  generateRiskSuggestions,
  generateMitigationSuggestions,
} from '@/lib/openai'

export function useAiRiskSuggestions() {
  return useMutation({
    mutationFn: (prompt: string) => generateRiskSuggestions(prompt),
  })
}

export function useAiMitigationSuggestions() {
  return useMutation({
    mutationFn: ({
      title,
      description,
      existingControls,
    }: {
      title: string
      description: string
      existingControls: string[]
    }) => generateMitigationSuggestions(title, description, existingControls),
  })
}
