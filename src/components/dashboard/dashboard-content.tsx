import { useRisks } from '@/hooks/use-risks'
import { Skeleton } from '@/components/ui/skeleton'
import { RiskStatsCards } from './risk-stats-cards'
import { RiskMatrixChart } from './risk-matrix-chart'
import { RiskByCategoryChart } from './risk-by-category-chart'
import { RiskLevelSummary } from './risk-level-summary'
import { RecentRisks } from './recent-risks'

export function DashboardContent() {
  const { data: risks = [], isLoading } = useRisks()

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-[400px]" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <RiskStatsCards risks={risks} />
      <div className="grid gap-6 lg:grid-cols-2">
        <RiskMatrixChart risks={risks} />
        <RiskLevelSummary risks={risks} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <RiskByCategoryChart risks={risks} />
        <RecentRisks risks={risks} />
      </div>
    </div>
  )
}
