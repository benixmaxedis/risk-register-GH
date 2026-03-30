import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { getRiskLevel } from '@/lib/risk-matrix'
import { CONSEQUENCE_RATINGS, LIKELIHOOD_RATINGS } from '@/lib/risk-constants'
import type { Risk } from '@/types/risk'

interface RiskMatrixChartProps {
  risks: Risk[]
}

const levelColors: Record<string, string> = {
  Low: 'bg-emerald-500/20 border-emerald-500/30 hover:bg-emerald-500/30',
  Medium: 'bg-amber-500/20 border-amber-500/30 hover:bg-amber-500/30',
  High: 'bg-orange-500/20 border-orange-500/30 hover:bg-orange-500/30',
  Extreme: 'bg-red-500/20 border-red-500/30 hover:bg-red-500/30',
}

export function RiskMatrixChart({ risks }: RiskMatrixChartProps) {
  // Build a count map: key = "consequence-likelihood"
  const countMap = new Map<string, { count: number; titles: string[] }>()
  for (const risk of risks) {
    const key = `${risk.residualConsequenceRating}-${risk.residualLikelihoodRating}`
    const existing = countMap.get(key) ?? { count: 0, titles: [] }
    existing.count++
    existing.titles.push(risk.title)
    countMap.set(key, existing)
  }

  const consequenceHeaders = CONSEQUENCE_RATINGS
  const likelihoodHeaders = [...LIKELIHOOD_RATINGS].reverse()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Risk Matrix (Residual)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="min-w-[500px]">
            {/* Header row */}
            <div className="grid grid-cols-6 gap-1 mb-1">
              <div className="text-xs text-muted-foreground flex items-end justify-center pb-1">
                Likelihood / Consequence
              </div>
              {consequenceHeaders.map((c) => (
                <div
                  key={c}
                  className="text-xs font-medium text-center text-muted-foreground pb-1"
                >
                  {c}
                </div>
              ))}
            </div>
            {/* Matrix rows */}
            {likelihoodHeaders.map((likelihood) => (
              <div key={likelihood} className="grid grid-cols-6 gap-1 mb-1">
                <div className="text-xs font-medium text-muted-foreground flex items-center pr-2 justify-end">
                  {likelihood}
                </div>
                {consequenceHeaders.map((consequence) => {
                  const cIdx = CONSEQUENCE_RATINGS.indexOf(consequence) + 1
                  const lIdx = LIKELIHOOD_RATINGS.indexOf(likelihood) + 1
                  const score = cIdx * lIdx
                  const level = getRiskLevel(score)
                  const key = `${consequence}-${likelihood}`
                  const data = countMap.get(key)

                  return (
                    <Tooltip key={key}>
                      <TooltipTrigger asChild>
                        <div
                          className={`flex items-center justify-center rounded-md border p-3 text-sm font-medium transition-colors ${levelColors[level]}`}
                        >
                          {data ? data.count : ''}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <div className="text-xs">
                          <p className="font-medium">
                            {level} ({score})
                          </p>
                          <p>
                            {consequence} × {likelihood}
                          </p>
                          {data && (
                            <ul className="mt-1">
                              {data.titles.map((t, i) => (
                                <li key={i}>• {t}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
