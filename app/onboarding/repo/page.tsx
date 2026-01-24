'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, Plus, Search, GitFork, Lock, Globe } from "lucide-react"
import { useOnboardingStore, Repo } from '@/store/onboarding-store'
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export default function RepoPage() {
  const router = useRouter()
  const { setRepo, repo, github } = useOnboardingStore()
  const [repos, setRepos] = useState<Repo[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [isCreating, setIsCreating] = useState(false)

  // Redirect if github not connected
  useEffect(() => {
    if (!github.isConnected) {
        toast.error("Please connect GitHub first")
        router.push('/onboarding/github')
    }
  }, [github.isConnected, router])

  useEffect(() => {
    const fetchRepos = async () => {
        try {
            const res = await fetch('/api/onboarding/github/repos')
            const data = await res.json()
            if (data.success) {
                setRepos(data.repos)
            }
        } catch (e) {
            toast.error("Failed to load repositories")
        } finally {
            setIsLoading(false)
        }
    }

    if (github.isConnected) {
        fetchRepos()
    }
  }, [github.isConnected])

  const handleCreateRepo = async () => {
    setIsCreating(true)
    try {
        const res = await fetch('/api/onboarding/github/repos/create', { method: 'POST' })
        const data = await res.json()
        
        if (data.success && data.repo) {
            setRepo({
                selectedRepoId: data.repo.id,
                selectedRepoName: data.repo.name,
                owner: data.repo.owner,
                createdByWalkandcode: true
            })
            setRepos([data.repo, ...repos])
            toast.success(`Created repo: ${data.repo.name}`)
        } else {
            toast.error("Failed to create repository")
        }
    } catch (e) {
        toast.error("Something went wrong")
    } finally {
        setIsCreating(false)
    }
  }

  const handleSelectRepo = (r: Repo) => {
    setRepo({
        selectedRepoId: r.id,
        selectedRepoName: r.name,
        owner: r.owner,
        createdByWalkandcode: false
    })
  }

  const filteredRepos = repos.filter(r => 
    r.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex-none space-y-2">
        <h1 className="text-2xl font-bold">Choose a repo</h1>
        <p className="text-muted-foreground">Select where you want to commit code.</p>
      </div>

      <div className="flex-none space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search repositories..." 
            className="pl-9" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 min-h-0 border rounded-md overflow-hidden flex flex-col">
        {isLoading ? (
            <div className="flex-1 flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
            </div>
        ) : (
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {filteredRepos.map((r) => (
                    <button
                        key={r.id}
                        onClick={() => handleSelectRepo(r)}
                        className={cn(
                            "w-full flex items-center gap-3 p-3 rounded-md text-left transition-colors",
                            repo.selectedRepoId === r.id 
                                ? "bg-primary/10 text-primary hover:bg-primary/15" 
                                : "hover:bg-muted"
                        )}
                    >
                        <div className="flex items-center justify-center w-8 h-8 rounded bg-background border shrink-0">
                            <GitFork className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{r.name}</div>
                            <div className="text-xs text-muted-foreground truncate">
                                {r.owner} • {r.private ? 'Private' : 'Public'}
                            </div>
                        </div>
                        {r.private ? <Lock className="w-3 h-3 text-muted-foreground" /> : <Globe className="w-3 h-3 text-muted-foreground" />}
                    </button>
                ))}
                {filteredRepos.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground text-sm">
                        No repositories found
                    </div>
                )}
            </div>
        )}
      </div>

      <div className="flex-none pt-2 flex flex-col gap-4">
        <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-muted"></div>
            <span className="flex-shrink-0 mx-4 text-muted-foreground text-xs uppercase">or</span>
            <div className="flex-grow border-t border-muted"></div>
        </div>

        <Button 
            variant="outline" 
            className="w-full justify-between h-auto py-4 px-4 border-dashed"
            onClick={handleCreateRepo}
            disabled={isCreating}
        >
            <div className="flex flex-col items-start gap-1">
                <span className="font-semibold flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Start new repo
                </span>
                <span className="text-xs text-muted-foreground font-normal">
                    We'll create a new GitHub repo and start coding.
                </span>
            </div>
            {isCreating && <Loader2 className="w-4 h-4 animate-spin" />}
        </Button>

        <Button 
          className="w-full" 
          disabled={!repo.selectedRepoId}
          onClick={() => router.push('/onboarding/env')}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
