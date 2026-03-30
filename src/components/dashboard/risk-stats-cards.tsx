import {
  ShieldAlert,
  AlertTriangle,
  AlertOctagon,
  Activity,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Risk } from '@/types/risk'

interface RiskStatsCardsProps {
  risks: Risk[]
}

export function RiskStatsCards({ risks }: RiskStatsCardsProps) {
  const total = risks.length
  const extreme = risks.filter((r) => r.residualRiskLevel === 'Extreme').length
  const high = risks.filter((r) => r.residualRiskLevel === 'High').length
  const avgScore =
    total > 0
      ? Math.round(
          risks.reduce((sum, r) => sum + r.residualRiskScore, 0) / total
        )
      : 0

  const stats = [
    {
      title: 'Total Risks',
      value: total,
      icon: ShieldAlert,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Extreme Risks',
      value: extreme,
      icon: AlertOctagon,
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
    },
    {
      title: 'High Risks',
      value: high,
      icon: AlertTriangle,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      title: 'Avg Residual Score',
      value: avgScore,
      icon: Activity,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`rounded-lg p-2 ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
