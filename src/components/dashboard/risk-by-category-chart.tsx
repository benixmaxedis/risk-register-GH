import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from 'recharts'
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
} from '@/components/ui/chart'
import { CATEGORY_COLORS, CONSEQUENCE_CATEGORIES } from '@/lib/risk-constants'
import type { Risk } from '@/types/risk'

interface RiskByCategoryChartProps {
  risks: Risk[]
}

export function RiskByCategoryChart({ risks }: RiskByCategoryChartProps) {
  const data = CONSEQUENCE_CATEGORIES.map((cat) => ({
    category: cat,
    count: risks.filter((r) => r.consequenceCategory === cat).length,
    fill: CATEGORY_COLORS[cat],
  })).filter((d) => d.count > 0)

  const chartConfig = Object.fromEntries(
    data.map((d) => [
      d.category,
      { label: d.category, color: d.fill },
    ])
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Risks by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" allowDecimals={false} />
              <YAxis
                dataKey="category"
                type="category"
                width={140}
                tick={{ fontSize: 12 }}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {data.map((entry) => (
                  <Cell key={entry.category} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
