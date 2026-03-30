import { useState } from 'react'
import { Eye, EyeOff, Moon, Sun, Info } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useUIStore } from '@/stores/ui-store'
import { useAuthStore } from '@/stores/auth-store'
import { getApiKey, setApiKey } from '@/lib/openai'
import type { UserRole } from '@/types/risk'

export function SettingsContent() {
  const { theme, setTheme } = useUIStore()
  const { user, setRole } = useAuthStore()
  const [apiKey, setApiKeyState] = useState(getApiKey())
  const [showKey, setShowKey] = useState(false)

  function handleSaveApiKey() {
    setApiKey(apiKey)
    toast.success('API key saved')
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Customize the look and feel</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Theme</Label>
              <p className="text-sm text-muted-foreground">
                Switch between light and dark mode
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={theme === 'light' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTheme('light')}
              >
                <Sun className="mr-1.5 h-4 w-4" />
                Light
              </Button>
              <Button
                variant={theme === 'dark' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTheme('dark')}
              >
                <Moon className="mr-1.5 h-4 w-4" />
                Dark
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* User & Permissions */}
      <Card>
        <CardHeader>
          <CardTitle>User & Permissions</CardTitle>
          <CardDescription>
            Manage your role (temporary — SSO coming soon)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Display Name</Label>
              <Input value={user.name} readOnly className="mt-1.5" />
            </div>
            <div>
              <Label>Role</Label>
              <Select
                value={user.role}
                onValueChange={(v) => setRole(v as UserRole)}
              >
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="rounded-lg border bg-muted/30 p-3 text-sm">
            <p className="font-medium mb-1">Role Permissions</p>
            <ul className="space-y-1 text-muted-foreground">
              <li>
                <Badge variant="outline" className="mr-2 bg-purple-500/10 text-purple-400 border-purple-500/30">
                  Admin
                </Badge>
                Full access — create, edit, delete risks
              </li>
              <li>
                <Badge variant="outline" className="mr-2 bg-blue-500/10 text-blue-400 border-blue-500/30">
                  Editor
                </Badge>
                Create and edit risks
              </li>
              <li>
                <Badge variant="outline" className="mr-2 bg-gray-500/10 text-gray-400 border-gray-500/30">
                  Viewer
                </Badge>
                Read-only access
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* AI Integration */}
      <Card>
        <CardHeader>
          <CardTitle>AI Integration</CardTitle>
          <CardDescription>
            Configure OpenAI for AI-assisted risk management
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>OpenAI API Key</Label>
            <div className="flex gap-2 mt-1.5">
              <div className="relative flex-1">
                <Input
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKeyState(e.target.value)}
                  placeholder="sk-..."
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                  onClick={() => setShowKey(!showKey)}
                >
                  {showKey ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </Button>
              </div>
              <Button onClick={handleSaveApiKey}>Save</Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Your API key is stored locally in your browser.
            </p>
          </div>
          <Separator />
          <div className="flex items-start gap-3 rounded-lg border bg-muted/20 p-3">
            <Info className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
            <div className="text-sm text-muted-foreground">
              <p className="font-medium text-foreground">Future Plans</p>
              <ul className="mt-1 space-y-0.5">
                <li>• Azure Copilot integration (coming soon)</li>
                <li>• Single Sign-On (SSO) authentication</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
