import { Sparkles, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useAiMitigationSuggestions } from '@/hooks/use-ai'
import { getApiKey } from '@/lib/openai'
import type { Risk } from '@/types/risk'

interface AiMitigationDialogProps {
  risk: Risk
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AiMitigationDialog({
  risk,
  open,
  onOpenChange,
}: AiMitigationDialogProps) {
  const mutation = useAiMitigationSuggestions()
  const hasApiKey = !!getApiKey()

  function handleGenerate() {
    mutation.mutate({
      title: risk.title,
      description: risk.description,
      existingControls: risk.controlsIdentified,
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Mitigation Suggestions
          </DialogTitle>
          <DialogDescription>
            Get AI-powered suggestions for additional controls and management
            actions for "{risk.title}".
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
            {!mutation.data && !mutation.isPending && (
              <p className="text-sm text-muted-foreground">
                Click "Generate" to get AI suggestions based on this risk's
                profile and existing controls.
              </p>
            )}

            {mutation.isPending && (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                <span className="ml-2 text-sm text-muted-foreground">
                  Analyzing risk and generating suggestions...
                </span>
              </div>
            )}

            {mutation.data && (
              <ScrollArea className="max-h-80">
                <div className="space-y-4 pr-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">
                      Suggested Controls
                    </h4>
                    <ul className="space-y-1">
                      {mutation.data.suggestedControls.map((control, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-sm rounded-md bg-emerald-500/10 border border-emerald-500/20 p-2"
                        >
                          <span className="text-emerald-500 font-mono text-xs mt-0.5">
                            {i + 1}
                          </span>
                          {control}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">
                      Suggested Actions
                    </h4>
                    <ul className="space-y-1">
                      {mutation.data.suggestedActions.map((action, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-sm rounded-md bg-blue-500/10 border border-blue-500/20 p-2"
                        >
                          <span className="text-blue-500 font-mono text-xs mt-0.5">
                            {i + 1}
                          </span>
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-1">Rationale</h4>
                    <p className="text-sm text-muted-foreground">
                      {mutation.data.rationale}
                    </p>
                  </div>
                </div>
              </ScrollArea>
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
            Close
          </Button>
          {hasApiKey && (
            <Button
              onClick={handleGenerate}
              disabled={mutation.isPending}
            >
              {mutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              {mutation.data ? 'Regenerate' : 'Generate'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
