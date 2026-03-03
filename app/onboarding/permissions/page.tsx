'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useOnboardingStore } from '@/store/onboarding-store'
import { cn } from '@/lib/utils'

interface PermissionOption {
  id: 'yes' | 'no'
  label: string
  description: string
  disabled: boolean
}

const options: PermissionOption[] = [
  { id: 'yes', label: 'Yes', description: 'I trust the agent.', disabled: false },
  { id: 'no', label: 'No', description: 'I approve all steps', disabled: true },
]

export default function PermissionsPage() {
  const router = useRouter()
  const { preferences, setPreferences } = useOnboardingStore()

  const initial = preferences.agent_full_permissions === true
    ? 'yes'
    : preferences.agent_full_permissions === false
      ? 'no'
      : ''

  const [selected, setSelected] = useState<string>(initial)

  const handleContinue = () => {
    setPreferences({ agent_full_permissions: selected === 'yes' })
    router.push('/onboarding/verify')
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold">Do you allow your agent to run with all permissions?</h1>
        <p className="text-muted-foreground">Choose how much control the agent has during sessions.</p>
      </div>

      <div className="grid gap-3">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            disabled={option.disabled}
            onClick={() => setSelected(option.id)}
            className={cn(
              'relative flex items-center gap-4 w-full rounded-lg border p-4 text-left transition-all',
              option.disabled
                ? 'cursor-not-allowed opacity-50 border-border'
                : selected === option.id
                  ? 'border-primary bg-primary/5 ring-1 ring-primary'
                  : 'border-border hover:border-foreground/20 hover:bg-accent/50 cursor-pointer',
            )}
          >
            <div className={cn(
              'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
              selected === option.id ? 'border-primary bg-primary' : 'border-muted-foreground/40',
            )}>
              {selected === option.id && (
                <div className="h-2 w-2 rounded-full bg-white" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium">{option.label}</span>
                {option.disabled && (
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                    Coming soon
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{option.description}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="pt-2">
        <Button
          className="w-full"
          disabled={!selected || selected === 'no'}
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
