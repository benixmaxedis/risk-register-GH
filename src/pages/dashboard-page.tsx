import { DashboardContent } from '@/components/dashboard/dashboard-content'

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Strategic risk overview and analytics
        </p>
      </div>
      <DashboardContent />
    </div>
  )
}
