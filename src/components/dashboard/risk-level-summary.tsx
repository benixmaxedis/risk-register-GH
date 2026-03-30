import { Pie, PieChart, Cell, ResponsiveContainer } from 'recharts'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart'
import type { Risk, RiskLevel } from '@/types/risk'

interface RiskLevelSummaryProps {
  risks: Risk[]
}

const LEVEL_COLORS: Record<RiskLevel, string> = {
  Low: '#22c55e',
  Medium: '#f59e0b',
  High: '#f97316',
  Extreme: '#ef4444',
}

export function RiskLevelSummary({ risks }: RiskLevelSummaryProps) {
  const data = (['Low', 'Medium', 'High', 'Extreme'] as RiskLevel[])
    .map((level) => ({
      level,
      count: risks.filter((r) => r.residualRiskLevel === level).length,
      fill: LEVEL_COLORS[level],
    }))
    .filter((d) => d.count > 0)

  const chartConfig = Object.fromEntries(
    data.map((d) => [d.level, { label: d.level, color: d.fill }])
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Residual Risk Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Pie
                data={data}
                dataKey="count"
                nameKey="level"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                strokeWidth={0}
              >
                {data.map((entry) => (
                  <Cell key={entry.level} fill={entry.fill} />
                ))}
              </Pie>
              <ChartLegend content={<ChartLegendContent nameKey="level" />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
