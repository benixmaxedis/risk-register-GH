import { Link } from 'react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RiskLevelBadge } from './risk-level-badge'
import { RiskMovementIcon } from './risk-movement-icon'
import { CategoryBadge } from './category-badge'
import type { Risk } from '@/types/risk'

interface RiskCardProps {
  risk: Risk
}

export function RiskCard({ risk }: RiskCardProps) {
  return (
    <Link to={`/risks/${risk.id}`}>
      <Card className="transition-colors hover:border-primary/50">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <CardTitle className="text-base leading-tight">
                {risk.title}
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                #{risk.number} &middot; {risk.owner}
              </p>
            </div>
            <RiskMovementIcon movement={risk.riskMovement} />
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge category={risk.consequenceCategory} />
            <RiskLevelBadge
              level={risk.residualRiskLevel}
              score={risk.residualRiskScore}
            />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
