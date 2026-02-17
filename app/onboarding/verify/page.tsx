'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, AlertCircle, Mail } from "lucide-react"
import { useOnboardingStore } from '@/store/onboarding-store'
import { useAuthStore } from '@/store/auth-store'
import { signup, confirm, signin, ApiRequestError } from '@/lib/api'

export default function VerifyPage() {
  const router = useRouter()
  const { account, secrets, reset: resetOnboarding } = useOnboardingStore()
  const { setTokens } = useAuthStore()

  const [phase, setPhase] = useState<'signing-up' | 'verify' | 'confirming'>('signing-up')
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [userSub, setUserSub] = useState<string | null>(null)
  const signupCalled = useRef(false)

  // Call signup on mount
  useEffect(() => {
    if (signupCalled.current) return
    signupCalled.current = true

    const doSignup = async () => {
      try {
        const secretsPayload: Record<string, string> = {
          phone_number: account.phone_number.replace('+', ''),
          email: account.email,
        }

        if (secrets.cursor_api_key) secretsPayload.cursor_api_key = secrets.cursor_api_key
        if (secrets.github_token) secretsPayload.github_token = secrets.github_token
        if (secrets.aws_access_key_id) secretsPayload.aws_access_key_id = secrets.aws_access_key_id
        if (secrets.aws_secret_access_key) secretsPayload.aws_secret_access_key = secrets.aws_secret_access_key
        if (secrets.aws_default_region) secretsPayload.aws_default_region = secrets.aws_default_region

        const res = await signup({
          name: account.name,
          email: account.email,
          password: account.password,
          subdomain: account.subdomain,
          phone_number: account.phone_number || undefined,
          secrets: secretsPayload,
        })

        setUserSub(res.user_sub)
        setPhase('verify')
      } catch (err) {
        if (err instanceof ApiRequestError) {
          setError(err.message)
        } else {
          setError('Something went wrong. Please try again.')
        }
        setPhase('verify') // Show form so user can see error
      }
    }

    doSignup()
  }, [account, secrets])

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setPhase('confirming')

    try {
      // Confirm email
      const confirmRes = await confirm({
        email: account.email,
        code: code.trim(),
      })

      // Auto sign-in
      const signinRes = await signin({
        email: account.email,
        password: account.password,
      })

      // Store tokens
      setTokens({
        id_token: signinRes.id_token,
        access_token: signinRes.access_token,
        refresh_token: signinRes.refresh_token,
        expires_in: signinRes.expires_in,
        subdomain: account.subdomain,
        user_sub: confirmRes.user_sub,
      })

      // Clean up onboarding data (contains password)
      resetOnboarding()

      router.push('/onboarding/provisioning')
    } catch (err) {
      setPhase('verify')
      if (err instanceof ApiRequestError) {
        setError(err.message)
      } else {
        setError('Verification failed. Please try again.')
      }
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-foreground">
          <Mail className="w-8 h-8 text-background" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Verify your email</h1>
          <p className="text-muted-foreground">
            We sent a 6-digit code to{' '}
            <span className="font-medium text-foreground">{account.email}</span>
          </p>
        </div>
      </div>

      {phase === 'signing-up' && !error && (
        <div className="flex flex-col items-center gap-3 py-8">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Creating your account...</p>
        </div>
      )}

      {(phase === 'verify' || phase === 'confirming') && (
        <form onSubmit={handleVerify} className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 p-3 rounded-md">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="code">Verification code</Label>
            <Input
              id="code"
              type="text"
              inputMode="numeric"
              placeholder="123456"
              maxLength={6}
              value={code}
              onChange={(e) => {
                setCode(e.target.value.replace(/\D/g, ''))
                setError(null)
              }}
              className="text-center text-lg tracking-[0.5em] font-mono"
              autoFocus
              disabled={phase === 'confirming'}
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={code.length !== 6 || phase === 'confirming'}
          >
            {phase === 'confirming' ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Verifying...
              </>
            ) : (
              'Verify & continue'
            )}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Didn&apos;t receive a code? Check your spam folder.
          </p>
        </form>
      )}
    </div>
  )
}
