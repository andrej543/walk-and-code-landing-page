'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, AlertCircle, Lock, Eye, EyeOff, CheckCircle2 } from "lucide-react"
import { useAuthStore } from '@/store/auth-store'
import {
  getBillingStatus,
  getInstanceStatus,
  signin,
  getUserProfile,
  ApiRequestError,
} from '@/lib/api'
import { getCookie, isValidRedirectUrl } from '@/lib/cookies'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    }>
      <LoginContent />
    </Suspense>
  )
}

function LoginContent() {
  const { setTokens } = useAuthStore()
  const searchParams = useSearchParams()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const passwordResetSuccess = searchParams.get('password_reset') === 'true'
  const [showResetBanner, setShowResetBanner] = useState(passwordResetSuccess)
  const redirectParam = searchParams.get('redirect')

  useEffect(() => {
    const existingToken = getCookie('wc_id_token')
    if (existingToken) {
      const redirectUrl = searchParams.get('redirect')
      if (redirectUrl && isValidRedirectUrl(redirectUrl)) {
        window.location.href = redirectUrl
        return
      }
      window.location.href = '/settings/billing'
    }
  }, [searchParams])

  function getPostLoginRedirect(profileSubdomain: string, frontendUrl?: string | null): string {
    const redirectUrl = searchParams.get('redirect')
    if (redirectUrl && isValidRedirectUrl(redirectUrl)) {
      return redirectUrl
    }
    if (frontendUrl) {
      return frontendUrl
    }
    return `https://${profileSubdomain}.walkandcode.com`
  }

  function buildForgotUrl(): string {
    if (redirectParam) {
      return `/forgot-password?redirect=${encodeURIComponent(redirectParam)}`
    }
    return '/forgot-password'
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setShowResetBanner(false)
    setIsLoading(true)

    try {
      const res = await signin({ email: email.trim().toLowerCase(), password })

      const [profile, billing] = await Promise.all([
        getUserProfile(res.id_token),
        getBillingStatus(res.id_token),
      ])

      setTokens({
        id_token: res.id_token,
        access_token: res.access_token,
        refresh_token: res.refresh_token,
        expires_in: res.expires_in,
        subdomain: profile.subdomain,
        user_sub: profile.sub,
      })

      if (billing.billing_status !== 'active') {
        window.location.href = '/settings/billing'
        return
      }

      try {
        const instance = await getInstanceStatus(res.id_token)

        if (instance.health === 'healthy' && instance.frontend_url) {
          window.location.href = getPostLoginRedirect(profile.subdomain, instance.frontend_url)
          return
        }
      } catch {
        // Fall back to the provisioning flow when the instance is not ready yet.
      }

      window.location.href = '/onboarding/provisioning'
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setError(err.message)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-xs space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-foreground">
            <Lock className="w-8 h-8 text-background" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
            <p className="text-muted-foreground">Sign in to your Walk &amp; Code account.</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {showResetBanner && (
            <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 dark:bg-emerald-900/10 dark:text-emerald-400 p-3 rounded-md" role="status" aria-live="polite">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Your password has been reset. Please sign in with your new password.
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 p-3 rounded-md" role="alert" aria-live="polite">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(null) }}
              autoFocus
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(null) }}
                disabled={isLoading}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <div className="flex justify-end">
              <Link
                href={buildForgotUrl()}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full font-semibold"
            disabled={isLoading || !email || !password}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Signing in...
              </>
            ) : (
              'Sign in'
            )}
          </Button>
        </form>

        <div className="text-center">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            &larr; Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
