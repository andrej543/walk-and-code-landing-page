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

export default function CursorPage() {
  const router = useRouter()
  const { secrets, setSecrets } = useOnboardingStore()
  const [apiKey, setApiKey] = useState(secrets.cursor_api_key)
  const [showKey, setShowKey] = useState(false)

  const handleContinue = () => {
    setSecrets({ cursor_api_key: apiKey.trim() })
    router.push('/onboarding/env')
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Connect Cursor</h1>
        <p className="text-muted-foreground">This allows the agent to control the IDE on your machine.</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="cursor-key">Cursor API Key</Label>
          <div className="relative">
            <Input
              id="cursor-key"
              type={showKey ? 'text' : 'password'}
              placeholder="key_..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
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
                <DialogTitle>Find your Cursor API key</DialogTitle>
              </DialogHeader>
              <ol className="list-decimal list-inside space-y-2 pt-2 text-sm text-muted-foreground">
                <li>Open Cursor IDE</li>
                <li>Go to Settings (Cmd/Ctrl + ,)</li>
                <li>Find API / Integrations section</li>
                <li>Copy the key and paste it here</li>
              </ol>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="pt-4">
        <Button
          className="w-full"
          disabled={!apiKey.trim()}
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
