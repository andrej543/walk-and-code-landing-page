'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useOnboardingStore, type CodingAgent } from '@/store/onboarding-store'
import { cn } from '@/lib/utils'

interface AgentOption {
  id: CodingAgent | 'antigravity' | 'codex'
  label: string
  description: string
  disabled: boolean
}

const agents: AgentOption[] = [
  { id: 'cursor', label: 'Cursor', description: 'AI-powered code editor', disabled: false },
  { id: 'claude_code', label: 'Claude Code', description: 'Anthropic coding agent', disabled: false },
  { id: 'antigravity', label: 'Antigravity', description: 'Coming soon', disabled: true },
  { id: 'codex', label: 'Codex', description: 'Coming soon', disabled: true },
]

export default function AgentPage() {
  const router = useRouter()
  const { preferences, setPreferences } = useOnboardingStore()
  const [selected, setSelected] = useState<string>(preferences.coding_agent)

  const handleContinue = () => {
    setPreferences({ coding_agent: selected as CodingAgent })
    router.push('/onboarding/permissions')
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold">What coding agent do you use?</h1>
        <p className="text-muted-foreground">Select the agent that will power your sessions.</p>
      </div>

      <div className="grid gap-3">
        {agents.map((agent) => (
          <button
            key={agent.id}
            type="button"
            disabled={agent.disabled}
            onClick={() => setSelected(agent.id)}
            className={cn(
              'relative flex items-center gap-4 w-full rounded-lg border p-4 text-left transition-all',
              agent.disabled
                ? 'cursor-not-allowed opacity-50 border-border'
                : selected === agent.id
                  ? 'border-primary bg-primary/5 ring-1 ring-primary'
                  : 'border-border hover:border-foreground/20 hover:bg-accent/50 cursor-pointer',
            )}
          >
            <div className={cn(
              'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
              selected === agent.id ? 'border-primary bg-primary' : 'border-muted-foreground/40',
            )}>
              {selected === agent.id && (
                <div className="h-2 w-2 rounded-full bg-white" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium">{agent.label}</span>
                {agent.disabled && (
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                    Coming soon
                  </span>
                )}
              </div>
              {!agent.disabled && (
                <p className="text-sm text-muted-foreground">{agent.description}</p>
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="pt-2">
        <Button
          className="w-full"
          disabled={!selected || selected === 'antigravity' || selected === 'codex'}
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
