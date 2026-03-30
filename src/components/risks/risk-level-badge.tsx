import { Badge } from '@/components/ui/badge'
import type { RiskLevel } from '@/types/risk'

const levelStyles: Record<RiskLevel, string> = {
  Low: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/25 hover:bg-emerald-500/20',
  Medium:
    'bg-amber-500/15 text-amber-500 border-amber-500/25 hover:bg-amber-500/20',
  High: 'bg-orange-500/15 text-orange-500 border-orange-500/25 hover:bg-orange-500/20',
  Extreme:
    'bg-red-500/15 text-red-500 border-red-500/25 hover:bg-red-500/20',
}

interface RiskLevelBadgeProps {
  level: RiskLevel
  score?: number
  className?: string
}

export function RiskLevelBadge({ level, score, className }: RiskLevelBadgeProps) {
  return (
    <Badge variant="outline" className={`${levelStyles[level]} ${className ?? ''}`}>
      {level}
      {score != null && ` (${score})`}
    </Badge>
  )
}
