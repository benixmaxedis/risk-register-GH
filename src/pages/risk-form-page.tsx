import { useParams, useNavigate } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRisk } from '@/hooks/use-risks'
import { RiskForm } from '@/components/risks/risk-form'
import { Skeleton } from '@/components/ui/skeleton'

export function RiskFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = !!id
  const { data: risk, isLoading } = useRisk(id)

  if (isEditing && isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-[600px] w-full" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate(isEditing ? `/risks/${id}` : '/risks')}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {isEditing ? 'Edit Risk' : 'New Risk'}
          </h1>
          <p className="text-muted-foreground">
            {isEditing
              ? `Editing: ${risk?.title ?? ''}`
              : 'Create a new risk entry'}
          </p>
        </div>
      </div>
      <RiskForm risk={risk} />
    </div>
  )
}
