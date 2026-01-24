'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Footprints, Lock } from "lucide-react"
import Link from 'next/link'

const CORRECT_PASSWORD = 'KingAdam543!'

export default function PasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    // Simulate a small delay for better UX
    await new Promise(resolve => setTimeout(resolve, 300))

    if (password === CORRECT_PASSWORD) {
      router.push('/onboarding/welcome')
    } else {
      setError('Incorrect password')
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-foreground mb-4">
        <Lock className="w-8 h-8 text-background" />
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Private Beta Access</h1>
        <p className="text-muted-foreground">
          Enter the password to continue
        </p>
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div className="p-4 rounded-lg border border-border bg-card text-left">
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            Private beta is friends-only for now, but we can add you to the waitlist and let you know as soon as we can onboard more people.
          </p>
          <Link href="/#waitlist">
            <Button variant="outline" className="w-full">
              Join Waitlist
            </Button>
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError(null)
              }}
              className="bg-input border-border"
              autoFocus
              disabled={isSubmitting}
            />
          </div>

          {error && (
            <p className="text-sm text-destructive font-medium text-left">{error}</p>
          )}

          <Button 
            type="submit" 
            size="lg" 
            className="w-full font-semibold" 
            disabled={isSubmitting || !password}
          >
            {isSubmitting ? 'Verifying...' : 'Continue'}
          </Button>
        </form>
      </div>
    </div>
  )
}
