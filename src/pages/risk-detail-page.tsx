import { useParams, useNavigate, Link } from 'react-router'
import { ArrowLeft, Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRisk } from '@/hooks/use-risks'
import { useAuthStore } from '@/stores/auth-store'
import { RiskDetail } from '@/components/risks/risk-detail'
import { Skeleton } from '@/components/ui/skeleton'

export function RiskDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: risk, isLoading } = useRisk(id)
  const canEdit = useAuthStore((s) => s.canEdit)

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    )
  }

  if (!risk) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-muted-foreground">Risk not found</p>
        <Button variant="ghost" className="mt-4" onClick={() => navigate('/risks')}>
          Back to Risk Register
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/risks')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{risk.title}</h1>
            <p className="text-muted-foreground">Risk #{risk.number}</p>
          </div>
        </div>
        {canEdit() && (
          <Button asChild>
            <Link to={`/risks/${risk.id}/edit`}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </Link>
          </Button>
        )}
      </div>
      <RiskDetail risk={risk} />
    </div>
  )
}
