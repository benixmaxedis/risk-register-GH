import { SettingsContent } from '@/components/settings/settings-content'

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Configure application preferences
        </p>
      </div>
      <SettingsContent />
    </div>
  )
}
