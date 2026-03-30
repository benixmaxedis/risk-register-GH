import type { ColumnDef } from '@tanstack/react-table'
import { ArrowUpDown, MoreHorizontal, Eye, Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { RiskLevelBadge } from './risk-level-badge'
import { RiskMovementIcon } from './risk-movement-icon'
import { CategoryBadge } from './category-badge'
import type { Risk } from '@/types/risk'

export function createRiskColumns(options: {
  canEdit: boolean
  canDelete: boolean
  onDelete: (id: string) => void
}): ColumnDef<Risk>[] {
  return [
    {
      accessorKey: 'number',
      header: ({ column }) => (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          #
          <ArrowUpDown className="ml-1 h-3 w-3" />
        </Button>
      ),
      cell: ({ row }) => (
        <span className="font-mono text-muted-foreground">
          {row.getValue('number')}
        </span>
      ),
      size: 60,
    },
    {
      accessorKey: 'title',
      header: ({ column }) => (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Risk Title
          <ArrowUpDown className="ml-1 h-3 w-3" />
        </Button>
      ),
      cell: ({ row }) => (
        <Link
          to={`/risks/${row.original.id}`}
          className="font-medium hover:text-primary hover:underline"
        >
          {row.getValue('title')}
        </Link>
      ),
      size: 280,
    },
    {
      accessorKey: 'consequenceCategory',
      header: 'Category',
      cell: ({ row }) => (
        <CategoryBadge category={row.getValue('consequenceCategory')} />
      ),
      filterFn: (row, id, value: string[]) => {
        return value.includes(row.getValue(id))
      },
    },
    {
      accessorKey: 'owner',
      header: 'Owner',
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {row.getValue('owner')}
        </span>
      ),
    },
    {
      accessorKey: 'inherentRiskLevel',
      header: 'Inherent',
      cell: ({ row }) => (
        <RiskLevelBadge
          level={row.original.inherentRiskLevel}
          score={row.original.inherentRiskScore}
        />
      ),
      filterFn: (row, _id, value: string[]) => {
        return value.includes(row.original.inherentRiskLevel)
      },
    },
    {
      accessorKey: 'residualRiskLevel',
      header: 'Residual',
      cell: ({ row }) => (
        <RiskLevelBadge
          level={row.original.residualRiskLevel}
          score={row.original.residualRiskScore}
        />
      ),
      filterFn: (row, _id, value: string[]) => {
        return value.includes(row.original.residualRiskLevel)
      },
    },
    {
      accessorKey: 'riskMovement',
      header: 'Trend',
      cell: ({ row }) => (
        <RiskMovementIcon movement={row.getValue('riskMovement')} />
      ),
      size: 70,
    },
    {
      id: 'actions',
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link to={`/risks/${row.original.id}`}>
                <Eye className="mr-2 h-4 w-4" />
                View
              </Link>
            </DropdownMenuItem>
            {options.canEdit && (
              <DropdownMenuItem asChild>
                <Link to={`/risks/${row.original.id}/edit`}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </Link>
              </DropdownMenuItem>
            )}
            {options.canDelete && (
              <DropdownMenuItem
                onClick={() => options.onDelete(row.original.id)}
                className="text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      ),
      size: 50,
    },
  ]
}
