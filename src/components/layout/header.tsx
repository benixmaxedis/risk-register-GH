import { Moon, Sun, Menu, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { useUIStore } from '@/stores/ui-store'
import { useAuthStore } from '@/stores/auth-store'
import { Badge } from '@/components/ui/badge'
import type { UserRole } from '@/types/risk'

const roleBadgeVariants: Record<UserRole, string> = {
  admin: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  editor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  viewer: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
}

export function Header() {
  const { theme, toggleTheme, setSidebarOpen, sidebarOpen } = useUIStore()
  const { user, setRole } = useAuthStore()

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 lg:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="flex-1" />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-2">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">{user.name}</span>
            <Badge
              variant="outline"
              className={`text-xs capitalize ${roleBadgeVariants[user.role]}`}
            >
              {user.role}
            </Badge>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Switch Role</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setRole('admin')}>
            <Badge
              variant="outline"
              className={`mr-2 ${roleBadgeVariants.admin}`}
            >
              Admin
            </Badge>
            Full access
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setRole('editor')}>
            <Badge
              variant="outline"
              className={`mr-2 ${roleBadgeVariants.editor}`}
            >
              Editor
            </Badge>
            Create & edit risks
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setRole('viewer')}>
            <Badge
              variant="outline"
              className={`mr-2 ${roleBadgeVariants.viewer}`}
            >
              Viewer
            </Badge>
            Read-only access
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button variant="ghost" size="icon" onClick={toggleTheme}>
        {theme === 'dark' ? (
          <Sun className="h-5 w-5" />
        ) : (
          <Moon className="h-5 w-5" />
        )}
      </Button>
    </header>
  )
}
