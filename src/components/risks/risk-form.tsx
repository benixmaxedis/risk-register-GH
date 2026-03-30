import { useNavigate } from 'react-router'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Trash2, Sparkles } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { RiskLevelBadge } from './risk-level-badge'
import { AiRiskAssistant } from '@/components/ai/ai-risk-assistant'

import { riskFormSchema, type RiskFormValues } from '@/schemas/risk'
import { useCreateRisk, useUpdateRisk } from '@/hooks/use-risks'
import { getNextRiskNumber } from '@/services/risk-service'
import { calculateRisk } from '@/lib/risk-matrix'
import {
  CONSEQUENCE_CATEGORIES,
  CONSEQUENCE_RATINGS,
  LIKELIHOOD_RATINGS,
  RISK_LEVELS,
  RISK_DECISIONS,
  CONTROL_EFFECTIVENESS_OPTIONS,
  RISK_MOVEMENTS,
} from '@/lib/risk-constants'
import type { Risk } from '@/types/risk'
import { useState } from 'react'

interface RiskFormProps {
  risk?: Risk
}

export function RiskForm({ risk }: RiskFormProps) {
  const navigate = useNavigate()
  const createMutation = useCreateRisk()
  const updateMutation = useUpdateRisk()
  const isEditing = !!risk
  const [showAiAssistant, setShowAiAssistant] = useState(false)

  const form = useForm<RiskFormValues>({
    resolver: zodResolver(riskFormSchema),
    defaultValues: risk
      ? {
          title: risk.title,
          owner: risk.owner,
          description: risk.description,
          causes: risk.causes,
          consequences: risk.consequences,
          consequenceCategory: risk.consequenceCategory,
          inherentConsequenceRating: risk.inherentConsequenceRating,
          inherentLikelihoodRating: risk.inherentLikelihoodRating,
          controlsIdentified: risk.controlsIdentified,
          controlOwner: risk.controlOwner,
          controlEffectiveness: risk.controlEffectiveness,
          residualConsequenceRating: risk.residualConsequenceRating,
          residualLikelihoodRating: risk.residualLikelihoodRating,
          targetRiskLevel: risk.targetRiskLevel,
          riskDecision: risk.riskDecision,
          keyManagementActions: risk.keyManagementActions,
          riskMovement: risk.riskMovement,
          commentary: risk.commentary,
          dateAssessed: risk.dateAssessed,
        }
      : {
          title: '',
          owner: '',
          description: '',
          causes: [''],
          consequences: [''],
          consequenceCategory: 'Finance',
          inherentConsequenceRating: 'Moderate',
          inherentLikelihoodRating: 'Possible',
          controlsIdentified: [''],
          controlOwner: '',
          controlEffectiveness: 'Effective',
          residualConsequenceRating: 'Minor',
          residualLikelihoodRating: 'Unlikely',
          targetRiskLevel: 'Low',
          riskDecision: 'Reduce',
          keyManagementActions: [
            { action: '', owner: '', originalDueDate: '', revisedDueDate: '' },
          ],
          riskMovement: 'New',
          commentary: '',
          dateAssessed: new Date().toISOString().split('T')[0],
        },
  })

  const causesField = useFieldArray({ control: form.control, name: 'causes' as never })
  const consequencesField = useFieldArray({
    control: form.control,
    name: 'consequences' as never,
  })
  const controlsField = useFieldArray({
    control: form.control,
    name: 'controlsIdentified' as never,
  })
  const actionsField = useFieldArray({
    control: form.control,
    name: 'keyManagementActions',
  })

  const inherentConsequence = form.watch('inherentConsequenceRating')
  const inherentLikelihood = form.watch('inherentLikelihoodRating')
  const residualConsequence = form.watch('residualConsequenceRating')
  const residualLikelihood = form.watch('residualLikelihoodRating')

  const inherentRisk = calculateRisk(inherentConsequence, inherentLikelihood)
  const residualRisk = calculateRisk(residualConsequence, residualLikelihood)

  function onSubmit(values: RiskFormValues) {
    const riskData = {
      ...values,
      number: risk?.number ?? getNextRiskNumber(),
      inherentRiskLevel: inherentRisk.level,
      inherentRiskScore: inherentRisk.score,
      residualRiskLevel: residualRisk.level,
      residualRiskScore: residualRisk.score,
      previousResidualRiskLevel: risk?.previousResidualRiskLevel ?? null,
      previousTargetRiskRating: risk?.previousTargetRiskRating ?? null,
      targetRiskDueDate: risk?.targetRiskDueDate ?? '',
    }

    if (isEditing) {
      updateMutation.mutate(
        { id: risk.id, updates: riskData },
        {
          onSuccess: () => {
            toast.success('Risk updated successfully')
            navigate(`/risks/${risk.id}`)
          },
        }
      )
    } else {
      createMutation.mutate(riskData, {
        onSuccess: (newRisk) => {
          toast.success('Risk created successfully')
          navigate(`/risks/${newRisk.id}`)
        },
      })
    }
  }

  return (
    <>
      <div className="flex justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowAiAssistant(true)}
        >
          <Sparkles className="mr-2 h-4 w-4" />
          AI Assist
        </Button>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Risk Identification */}
          <Card>
            <CardHeader>
              <CardTitle>Risk Identification</CardTitle>
              <CardDescription>
                Define the risk event and its context
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Risk Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Brief risk title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="owner"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Risk Owner</FormLabel>
                      <FormControl>
                        <Input placeholder="Accountable person/role" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Risk Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe the risk event..."
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="consequenceCategory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Consequence Category</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CONSEQUENCE_CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Dynamic causes list */}
              <div className="space-y-2">
                <FormLabel>Causes</FormLabel>
                {causesField.fields.map((field, index) => (
                  <div key={field.id} className="flex gap-2">
                    <Input
                      {...form.register(`causes.${index}` as const)}
                      placeholder={`Cause ${index + 1}`}
                    />
                    {causesField.fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => causesField.remove(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => causesField.append('' as never)}
                >
                  <Plus className="mr-1 h-3 w-3" />
                  Add Cause
                </Button>
              </div>

              {/* Dynamic consequences list */}
              <div className="space-y-2">
                <FormLabel>Consequences</FormLabel>
                {consequencesField.fields.map((field, index) => (
                  <div key={field.id} className="flex gap-2">
                    <Input
                      {...form.register(`consequences.${index}` as const)}
                      placeholder={`Consequence ${index + 1}`}
                    />
                    {consequencesField.fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => consequencesField.remove(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => consequencesField.append('' as never)}
                >
                  <Plus className="mr-1 h-3 w-3" />
                  Add Consequence
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Risk Analysis */}
          <Card>
            <CardHeader>
              <CardTitle>Inherent Risk Analysis</CardTitle>
              <CardDescription>
                Assess risk before any controls are applied
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="inherentConsequenceRating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Consequence Rating</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {CONSEQUENCE_RATINGS.map((r) => (
                            <SelectItem key={r} value={r}>
                              {r}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="inherentLikelihoodRating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Likelihood Rating</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {LIKELIHOOD_RATINGS.map((r) => (
                            <SelectItem key={r} value={r}>
                              {r}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex items-center gap-3 rounded-lg border bg-muted/30 p-3">
                <span className="text-sm text-muted-foreground">
                  Inherent Risk:
                </span>
                <RiskLevelBadge
                  level={inherentRisk.level}
                  score={inherentRisk.score}
                />
              </div>
            </CardContent>
          </Card>

          {/* Mitigating Controls */}
          <Card>
            <CardHeader>
              <CardTitle>Mitigating Controls</CardTitle>
              <CardDescription>
                Document controls in place to reduce the risk
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <FormLabel>Controls Identified</FormLabel>
                {controlsField.fields.map((field, index) => (
                  <div key={field.id} className="flex gap-2">
                    <Input
                      {...form.register(
                        `controlsIdentified.${index}` as const
                      )}
                      placeholder={`Control ${index + 1}`}
                    />
                    {controlsField.fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => controlsField.remove(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => controlsField.append('' as never)}
                >
                  <Plus className="mr-1 h-3 w-3" />
                  Add Control
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="controlOwner"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Control Owner</FormLabel>
                      <FormControl>
                        <Input placeholder="Control owner" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="controlEffectiveness"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Control Effectiveness</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {CONTROL_EFFECTIVENESS_OPTIONS.map((e) => (
                            <SelectItem key={e} value={e}>
                              {e}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Separator />

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="residualConsequenceRating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Residual Consequence Rating</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {CONSEQUENCE_RATINGS.map((r) => (
                            <SelectItem key={r} value={r}>
                              {r}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="residualLikelihoodRating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Residual Likelihood Rating</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {LIKELIHOOD_RATINGS.map((r) => (
                            <SelectItem key={r} value={r}>
                              {r}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex items-center gap-3 rounded-lg border bg-muted/30 p-3">
                <span className="text-sm text-muted-foreground">
                  Residual Risk:
                </span>
                <RiskLevelBadge
                  level={residualRisk.level}
                  score={residualRisk.score}
                />
              </div>
            </CardContent>
          </Card>

          {/* Risk Treatment */}
          <Card>
            <CardHeader>
              <CardTitle>Risk Treatment</CardTitle>
              <CardDescription>
                Define actions to further reduce the risk
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <FormField
                  control={form.control}
                  name="targetRiskLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Risk Level</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {RISK_LEVELS.map((l) => (
                            <SelectItem key={l} value={l}>
                              {l}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="riskDecision"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Risk Decision</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {RISK_DECISIONS.map((d) => (
                            <SelectItem key={d} value={d}>
                              {d}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="riskMovement"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Risk Movement</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {RISK_MOVEMENTS.map((m) => (
                            <SelectItem key={m} value={m}>
                              {m}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Management Actions */}
              <div className="space-y-3">
                <FormLabel>Key Management Actions</FormLabel>
                {actionsField.fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="rounded-lg border bg-muted/20 p-3 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Action {index + 1}
                      </span>
                      {actionsField.fields.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => actionsField.remove(index)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                    <Input
                      {...form.register(
                        `keyManagementActions.${index}.action` as const
                      )}
                      placeholder="Describe the action"
                    />
                    <div className="grid gap-3 sm:grid-cols-3">
                      <Input
                        {...form.register(
                          `keyManagementActions.${index}.owner` as const
                        )}
                        placeholder="Action owner"
                      />
                      <Input
                        type="date"
                        {...form.register(
                          `keyManagementActions.${index}.originalDueDate` as const
                        )}
                      />
                      <Input
                        type="date"
                        {...form.register(
                          `keyManagementActions.${index}.revisedDueDate` as const
                        )}
                      />
                    </div>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    actionsField.append({
                      action: '',
                      owner: '',
                      originalDueDate: '',
                      revisedDueDate: '',
                    })
                  }
                >
                  <Plus className="mr-1 h-3 w-3" />
                  Add Action
                </Button>
              </div>

              <FormField
                control={form.control}
                name="commentary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Commentary</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Additional notes, action updates, risk movement commentary..."
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dateAssessed"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date Assessed</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                navigate(isEditing ? `/risks/${risk.id}` : '/risks')
              }
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createMutation.isPending || updateMutation.isPending}
            >
              {isEditing ? 'Save Changes' : 'Create Risk'}
            </Button>
          </div>
        </form>
      </Form>

      <AiRiskAssistant
        open={showAiAssistant}
        onOpenChange={setShowAiAssistant}
        onApply={(data) => {
          if (data.title) form.setValue('title', data.title)
          if (data.description) form.setValue('description', data.description)
          if (data.causes) form.setValue('causes', data.causes)
          if (data.consequences) form.setValue('consequences', data.consequences)
          if (data.consequenceCategory)
            form.setValue('consequenceCategory', data.consequenceCategory)
          if (data.inherentConsequenceRating)
            form.setValue(
              'inherentConsequenceRating',
              data.inherentConsequenceRating
            )
          if (data.inherentLikelihoodRating)
            form.setValue(
              'inherentLikelihoodRating',
              data.inherentLikelihoodRating
            )
          setShowAiAssistant(false)
          toast.success('AI suggestions applied to form')
        }}
      />
    </>
  )
}
