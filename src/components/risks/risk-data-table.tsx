import { useState, useMemo } from 'react'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/react-table'
import { Search, SlidersHorizontal } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Skeleton } from '@/components/ui/skeleton'
import { useRisks, useDeleteRisk } from '@/hooks/use-risks'
import { useAuthStore } from '@/stores/auth-store'
import { createRiskColumns } from './risk-columns'
import { RiskCard } from './risk-card'
import { useIsMobile } from '@/hooks/use-mobile'
import { toast } from 'sonner'
import { CONSEQUENCE_CATEGORIES, RISK_LEVELS } from '@/lib/risk-constants'

export function RiskDataTable() {
  const { data: risks = [], isLoading } = useRisks()
  const deleteMutation = useDeleteRisk()
  const canEdit = useAuthStore((s) => s.canEdit)
  const canDelete = useAuthStore((s) => s.canDelete)
  const isMobile = useIsMobile()

  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')

  const columns = useMemo(
    () =>
      createRiskColumns({
        canEdit: canEdit(),
        canDelete: canDelete(),
        onDelete: (id) => {
          deleteMutation.mutate(id, {
            onSuccess: () => toast.success('Risk deleted'),
          })
        },
      }),
    [canEdit, canDelete, deleteMutation]
  )

  const table = useReactTable({
    data: risks,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    state: { sorting, columnFilters, globalFilter },
    initialState: { pagination: { pageSize: 10 } },
  })

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search risks..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="pl-9"
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Category</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {CONSEQUENCE_CATEGORIES.map((cat) => {
              const filterValue =
                (table
                  .getColumn('consequenceCategory')
                  ?.getFilterValue() as string[]) ?? []
              return (
                <DropdownMenuCheckboxItem
                  key={cat}
                  checked={filterValue.includes(cat)}
                  onCheckedChange={(checked) => {
                    const newValue = checked
                      ? [...filterValue, cat]
                      : filterValue.filter((v) => v !== cat)
                    table
                      .getColumn('consequenceCategory')
                      ?.setFilterValue(newValue.length ? newValue : undefined)
                  }}
                >
                  {cat}
                </DropdownMenuCheckboxItem>
              )
            })}
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Residual Risk Level</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {RISK_LEVELS.map((level) => {
              const filterValue =
                (table
                  .getColumn('residualRiskLevel')
                  ?.getFilterValue() as string[]) ?? []
              return (
                <DropdownMenuCheckboxItem
                  key={level}
                  checked={filterValue.includes(level)}
                  onCheckedChange={(checked) => {
                    const newValue = checked
                      ? [...filterValue, level]
                      : filterValue.filter((v) => v !== level)
                    table
                      .getColumn('residualRiskLevel')
                      ?.setFilterValue(newValue.length ? newValue : undefined)
                  }}
                >
                  {level}
                </DropdownMenuCheckboxItem>
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Mobile: Cards / Desktop: Table */}
      {isMobile ? (
        <div className="space-y-3">
          {table.getRowModel().rows.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">
              No risks found.
            </p>
          ) : (
            table
              .getRowModel()
              .rows.map((row) => (
                <RiskCard key={row.original.id} risk={row.original} />
              ))
          )}
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No risks found.
                  </TableCell>
                </TableRow>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {table.getFilteredRowModel().rows.length} risk(s) total
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {table.getState().pagination.pageIndex + 1} of{' '}
            {table.getPageCount()}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
