import { Badge } from '@/components/ui/badge'
import { CATEGORY_COLORS } from '@/lib/risk-constants'
import type { ConsequenceCategory } from '@/types/risk'

interface CategoryBadgeProps {
  category: ConsequenceCategory
  className?: string
}

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  const color = CATEGORY_COLORS[category]

  return (
    <Badge
      variant="outline"
      className={className}
      style={{
        backgroundColor: `${color}15`,
        color: color,
        borderColor: `${color}40`,
      }}
    >
      {category}
    </Badge>
  )
}
