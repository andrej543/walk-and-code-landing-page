'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useOnboardingStore } from '@/store/onboarding-store'
import { toast } from "sonner"

export default function GithubPage() {
  const router = useRouter()
  const { setGithub, github } = useOnboardingStore()
  const [apiKey, setApiKey] = useState('')
  const [isTesting, setIsTesting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleTest = async () => {
    setError(null)
    setIsTesting(true)

    try {
      const response = await fetch('/api/onboarding/github/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey }),
      })

      const data = await response.json()

      if (data.success) {
        setGithub({ 
            apiKeyMasked: apiKey.substring(0, 4) + '...' + apiKey.substring(apiKey.length - 4), 
            isConnected: true 
        })
        toast.success("GitHub connected successfully")
      } else {
        setError(data.error || 'Connection failed')
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsTesting(false)
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Connect GitHub</h1>
        <p className="text-muted-foreground">We need this to create and update repositories.</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="github-key">GitHub Personal Access Token</Label>
          <div className="flex gap-2">
            <Input
              id="github-key"
              type="password"
              placeholder="ghp_..."
              value={apiKey}
              onChange={(e) => {
                  setApiKey(e.target.value)
                  setError(null)
              }}
              disabled={github.isConnected || isTesting}
            />
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <button className="text-xs text-primary hover:underline">
                Where do I find this?
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create a GitHub token</DialogTitle>
              </DialogHeader>
              <ol className="list-decimal list-inside space-y-2 pt-2 text-sm text-muted-foreground">
                <li>Open GitHub Settings</li>
                <li>Developer settings → Personal access tokens → Tokens (classic)</li>
                <li>Generate a new token (classic)</li>
                <li>Select 'repo' scope</li>
                <li>Copy and paste it here</li>
              </ol>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-md text-xs text-yellow-800 dark:text-yellow-200 mt-2">
                Keep this token secret. We only store it securely.
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 p-3 rounded-md">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        {github.isConnected ? (
          <div className="flex items-center gap-2 text-sm text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10 p-3 rounded-md">
            <CheckCircle2 className="w-4 h-4" />
            GitHub connected
          </div>
        ) : (
          <Button 
            onClick={handleTest} 
            disabled={!apiKey || isTesting}
            className="w-full"
          >
            {isTesting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Test Connection
          </Button>
        )}
      </div>

      <div className="pt-4">
        <Button 
          className="w-full" 
          disabled={!github.isConnected}
          onClick={() => router.push('/onboarding/cursor')}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
