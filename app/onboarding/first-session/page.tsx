'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Play, GitBranch, Github } from "lucide-react"
import { useOnboardingStore } from '@/store/onboarding-store'
import { toast } from "sonner"

export default function FirstSessionPage() {
  const router = useRouter()
  const { repo } = useOnboardingStore()
  const [prompt, setPrompt] = useState('Add a simple settings page. Keep style consistent with the repo. Create a PR.')
  const [isStarting, setIsStarting] = useState(false)

  const chips = [
    'Write tests',
    'Run tests',
    'Explain changes'
  ]

  const handleAddChip = (text: string) => {
    setPrompt(prev => {
        const trimmed = prev.trim()
        return trimmed ? `${trimmed} ${text}` : text
    })
  }

  const handleStartSession = async () => {
    if (!prompt.trim()) return
    setIsStarting(true)
    try {
        const res = await fetch('/api/onboarding/session/start', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                repoId: repo.selectedRepoId, 
                prompt 
            })
        })
        const data = await res.json()
        if (data.success) {
            toast.success("Session started!")
            // Redirect to session page (stub)
            router.push(`/session/${data.sessionId}`)
        } else {
            toast.error("Failed to start session")
        }
    } catch (e) {
        toast.error("Something went wrong")
    } finally {
        setIsStarting(false)
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
       <div className="space-y-2 text-center pb-4">
        <h1 className="text-2xl font-bold">Start your first session</h1>
        <p className="text-muted-foreground">Tell the agent what to build.</p>
      </div>

      <div className="bg-muted/50 border rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-background border flex items-center justify-center shrink-0">
              <Github className="w-5 h-5" />
          </div>
          <div className="min-w-0">
              <div className="font-medium truncate">{repo.selectedRepoName || "No repo selected"}</div>
              <div className="text-xs text-muted-foreground truncate">{repo.owner || "Unknown owner"}</div>
          </div>
      </div>

      <div className="space-y-3">
          <div className="relative">
              <Textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px] resize-none text-base p-4"
                  placeholder="Describe what you want to build..."
              />
          </div>
          
          <div className="flex flex-wrap gap-2">
              {chips.map(chip => (
                  <button 
                      key={chip}
                      onClick={() => handleAddChip(chip)}
                      className="px-3 py-1.5 rounded-full bg-secondary hover:bg-secondary/80 text-xs font-medium transition-colors border border-transparent hover:border-border"
                  >
                      + {chip}
                  </button>
              ))}
          </div>
      </div>

      <div className="pt-8">
        <Button 
            size="lg" 
            className="w-full h-12 text-base shadow-lg shadow-primary/20"
            onClick={handleStartSession}
            disabled={isStarting || !repo.selectedRepoId}
        >
            {isStarting ? (
                <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Starting environment...
                </>
            ) : (
                <>
                    <Play className="w-5 h-5 mr-2 fill-current" />
                    Start session
                </>
            )}
        </Button>
      </div>
    </div>
  )
}
