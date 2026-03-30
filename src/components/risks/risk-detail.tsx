import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { RiskLevelBadge } from './risk-level-badge'
import { RiskMovementIcon } from './risk-movement-icon'
import { CategoryBadge } from './category-badge'
import { AiMitigationDialog } from '@/components/ai/ai-mitigation-dialog'
import type { Risk } from '@/types/risk'
import { format } from 'date-fns'

interface RiskDetailProps {
  risk: Risk
}

export function RiskDetail({ risk }: RiskDetailProps) {
  const [showMitigation, setShowMitigation] = useState(false)

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Inherent Risk</CardDescription>
          </CardHeader>
          <CardContent>
            <RiskLevelBadge
              level={risk.inherentRiskLevel}
              score={risk.inherentRiskScore}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              {risk.inherentConsequenceRating} / {risk.inherentLikelihoodRating}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Residual Risk</CardDescription>
          </CardHeader>
          <CardContent>
            <RiskLevelBadge
              level={risk.residualRiskLevel}
              score={risk.residualRiskScore}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              {risk.residualConsequenceRating} / {risk.residualLikelihoodRating}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Status</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <RiskMovementIcon movement={risk.riskMovement} />
            <span className="text-sm">{risk.riskMovement}</span>
            <Badge variant="outline" className="ml-auto capitalize">
              {risk.riskDecision}
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Identification */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Risk Identification</CardTitle>
            <CategoryBadge category={risk.consequenceCategory} />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-muted-foreground">
              Description
            </h4>
            <p className="mt-1">{risk.description}</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-muted-foreground">
              Risk Owner
            </h4>
            <p className="mt-1">{risk.owner}</p>
          </div>
          <Separator />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">
                Causes
              </h4>
              <ul className="space-y-1">
                {risk.causes.map((cause, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-muted-foreground">{i + 1}.</span>
                    {cause}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">
                Consequences
              </h4>
              <ul className="space-y-1">
                {risk.consequences.map((consequence, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-muted-foreground">{i + 1}.</span>
                    {consequence}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Mitigating Controls</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowMitigation(true)}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              AI Suggestions
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-2">
              Controls Identified
            </h4>
            <ul className="space-y-1">
              {risk.controlsIdentified.map((control, i) => (
                <li key={i} className="flex gap-2 text-sm">
                  <span className="text-muted-foreground">{i + 1}.</span>
                  {control}
                </li>
              ))}
            </ul>
          </div>
          {risk.controlOwner && (
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">
                Control Owner
              </h4>
              <p className="mt-1 text-sm">{risk.controlOwner}</p>
            </div>
          )}
          <div>
            <h4 className="text-sm font-medium text-muted-foreground">
              Control Effectiveness
            </h4>
            <Badge variant="outline" className="mt-1">
              {risk.controlEffectiveness}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Treatment */}
      <Card>
        <CardHeader>
          <CardTitle>Risk Treatment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4 flex-wrap">
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">
                Target Risk
              </h4>
              <RiskLevelBadge level={risk.targetRiskLevel} className="mt-1" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">
                Decision
              </h4>
              <Badge variant="outline" className="mt-1 capitalize">
                {risk.riskDecision}
              </Badge>
            </div>
          </div>
          {risk.keyManagementActions.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-2">
                Key Management Actions
              </h4>
              <div className="space-y-2">
                {risk.keyManagementActions.map((action, i) => (
                  <div
                    key={i}
                    className="rounded-lg border bg-muted/20 p-3"
                  >
                    <p className="text-sm">{action.action}</p>
                    {action.owner && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        Owner: {action.owner}
                      </p>
                    )}
                    {action.originalDueDate && (
                      <p className="text-xs text-muted-foreground">
                        Due: {action.originalDueDate}
                        {action.revisedDueDate &&
                          ` (Revised: ${action.revisedDueDate})`}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          {risk.commentary && (
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">
                Commentary
              </h4>
              <p className="mt-1 text-sm whitespace-pre-wrap">
                {risk.commentary}
              </p>
            </div>
          )}
          <div className="text-xs text-muted-foreground">
            Assessed: {risk.dateAssessed}
            {' · '}
            Last updated: {format(new Date(risk.updatedAt), 'PPp')}
          </div>
        </CardContent>
      </Card>

      <AiMitigationDialog
        risk={risk}
        open={showMitigation}
        onOpenChange={setShowMitigation}
      />
    </div>
  )
}
