import { ArrowUp, ArrowDown, Minus, Sparkles } from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import type { RiskMovement } from '@/types/risk'

const movementConfig: Record<
  RiskMovement,
  { icon: React.ElementType; color: string; label: string }
> = {
  New: { icon: Sparkles, color: 'text-blue-400', label: 'New risk' },
  Increased: {
    icon: ArrowUp,
    color: 'text-red-400',
    label: 'Risk increased',
  },
  Decreased: {
    icon: ArrowDown,
    color: 'text-emerald-400',
    label: 'Risk decreased',
  },
  Stable: { icon: Minus, color: 'text-gray-400', label: 'Risk stable' },
}

interface RiskMovementIconProps {
  movement: RiskMovement
  className?: string
}

export function RiskMovementIcon({ movement, className }: RiskMovementIconProps) {
  const config = movementConfig[movement]
  const Icon = config.icon

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className={`inline-flex ${className ?? ''}`}>
          <Icon className={`h-4 w-4 ${config.color}`} />
        </span>
      </TooltipTrigger>
      <TooltipContent>{config.label}</TooltipContent>
    </Tooltip>
  )
}
