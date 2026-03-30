import { Link } from 'react-router'
import { format } from 'date-fns'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { RiskLevelBadge } from '@/components/risks/risk-level-badge'
import { RiskMovementIcon } from '@/components/risks/risk-movement-icon'
import type { Risk } from '@/types/risk'

interface RecentRisksProps {
  risks: Risk[]
}

export function RecentRisks({ risks }: RecentRisksProps) {
  const sorted = [...risks]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .slice(0, 5)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recently Updated</CardTitle>
      </CardHeader>
      <CardContent>
        {sorted.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4 text-center">
            No risks yet
          </p>
        ) : (
          <div className="space-y-3">
            {sorted.map((risk) => (
              <Link
                key={risk.id}
                to={`/risks/${risk.id}`}
                className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <RiskMovementIcon movement={risk.riskMovement} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {risk.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      #{risk.number} &middot;{' '}
                      {format(new Date(risk.updatedAt), 'PP')}
                    </p>
                  </div>
                </div>
                <RiskLevelBadge
                  level={risk.residualRiskLevel}
                  score={risk.residualRiskScore}
                />
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
