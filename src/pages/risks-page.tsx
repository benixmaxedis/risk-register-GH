import { Link } from 'react-router'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RiskDataTable } from '@/components/risks/risk-data-table'
import { useAuthStore } from '@/stores/auth-store'

export function RisksPage() {
  const canCreate = useAuthStore((s) => s.canCreate)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Risk Register</h1>
          <p className="text-muted-foreground">
            Manage and monitor strategic risks
          </p>
        </div>
        {canCreate() && (
          <Button asChild>
            <Link to="/risks/new">
              <Plus className="mr-2 h-4 w-4" />
              New Risk
            </Link>
          </Button>
        )}
      </div>
      <RiskDataTable />
    </div>
  )
}
