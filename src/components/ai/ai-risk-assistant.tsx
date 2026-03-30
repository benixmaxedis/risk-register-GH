import { useState } from 'react'
import { Sparkles, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useAiRiskSuggestions } from '@/hooks/use-ai'
import { getApiKey } from '@/lib/openai'
import type { ConsequenceCategory, ConsequenceRating, LikelihoodRating } from '@/types/risk'

interface AiRiskAssistantProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onApply: (data: {
    title?: string
    description?: string
    causes?: string[]
    consequences?: string[]
    consequenceCategory?: ConsequenceCategory
    inherentConsequenceRating?: ConsequenceRating
    inherentLikelihoodRating?: LikelihoodRating
  }) => void
}

export function AiRiskAssistant({
  open,
  onOpenChange,
  onApply,
}: AiRiskAssistantProps) {
  const [prompt, setPrompt] = useState('')
  const mutation = useAiRiskSuggestions()
  const hasApiKey = !!getApiKey()

  function handleGenerate() {
    mutation.mutate(prompt, {
      onSuccess: (data) => {
        if (data) {
          onApply(data as Parameters<typeof onApply>[0])
        }
      },
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Risk Assistant
          </DialogTitle>
          <DialogDescription>
            Describe a risk scenario and AI will generate structured risk
            register fields.
          </DialogDescription>
        </DialogHeader>

        {!hasApiKey ? (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm">
            <p className="font-medium text-amber-500">API Key Required</p>
            <p className="mt-1 text-muted-foreground">
              Please configure your OpenAI API key in Settings to use AI
              features.
            </p>
          </div>
        ) : (
          <>
            <Textarea
              placeholder="e.g., What if there's a major supply chain disruption affecting building materials for our retirement village developments?"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />

            {mutation.data && (
              <div className="max-h-60 overflow-y-auto rounded-lg border bg-muted/30 p-3 text-sm space-y-2">
                <p>
                  <span className="font-medium">Title:</span>{' '}
                  {mutation.data.title}
                </p>
                <p>
                  <span className="font-medium">Category:</span>{' '}
                  {mutation.data.consequenceCategory}
                </p>
                <p>
                  <span className="font-medium">Rating:</span>{' '}
                  {mutation.data.inherentConsequenceRating} /{' '}
                  {mutation.data.inherentLikelihoodRating}
                </p>
                <p>
                  <span className="font-medium">Causes:</span>{' '}
                  {mutation.data.causes.length} identified
                </p>
              </div>
            )}

            {mutation.error && (
              <p className="text-sm text-destructive">
                Error: {mutation.error.message}
              </p>
            )}
          </>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {hasApiKey && (
            <>
              <Button
                onClick={handleGenerate}
                disabled={!prompt.trim() || mutation.isPending}
              >
                {mutation.isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate
              </Button>
              {mutation.data && (
                <Button
                  onClick={() =>
                    onApply(mutation.data as Parameters<typeof onApply>[0])
                  }
                >
                  Apply to Form
                </Button>
              )}
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
