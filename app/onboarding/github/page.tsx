'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useOnboardingStore } from '@/store/onboarding-store'

export default function GithubPage() {
  const router = useRouter()
  const { secrets, setSecrets } = useOnboardingStore()
  const [token, setToken] = useState(secrets.github_token)
  const [showToken, setShowToken] = useState(false)

  const handleContinue = () => {
    setSecrets({ github_token: token.trim() })
    router.push('/onboarding/cursor')
  }

  const handleSkip = () => {
    setSecrets({ github_token: '' })
    router.push('/onboarding/cursor')
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Connect GitHub</h1>
        <p className="text-muted-foreground">We use this to create and update repositories on your machine. You can add this later if you prefer.</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="github-key">GitHub Personal Access Token</Label>
          <div className="relative">
            <Input
              id="github-key"
              type={showToken ? 'text' : 'password'}
              placeholder="ghp_..."
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowToken(!showToken)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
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
                <li>Developer settings &rarr; Personal access tokens &rarr; Tokens (classic)</li>
                <li>Generate a new token (classic)</li>
                <li>Select &apos;repo&apos; scope</li>
                <li>Copy and paste it here</li>
              </ol>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-md text-xs text-yellow-800 dark:text-yellow-200 mt-2">
                Keep this token secret. We store it securely in AWS Secrets Manager.
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="pt-4 space-y-2">
        <Button
          className="w-full"
          onClick={token.trim() ? handleContinue : handleSkip}
        >
          {token.trim() ? 'Continue' : 'Skip'}
        </Button>
        {token.trim() && (
          <Button variant="ghost" className="w-full text-muted-foreground" onClick={handleSkip}>
            Skip instead
          </Button>
        )}
      </div>
    </div>
  )
}
