'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, AlertCircle, Lock, Eye, EyeOff, ArrowLeft, CheckCircle2 } from "lucide-react"
import { useAuthStore } from '@/store/auth-store'
import {
  signin,
  getUserProfile,
  forgotPassword,
  resetPassword,
  ApiRequestError,
} from '@/lib/api'
import { getCookie, isValidRedirectUrl } from '@/lib/cookies'
import Link from 'next/link'

type View = 'login' | 'forgot' | 'reset' | 'reset-success'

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

  const [view, setView] = useState<View>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Forgot / reset password state
  const [resetCode, setResetCode] = useState('')
  const [newPassword, setNewPassword] = useState('')

  // Auto-redirect if user already has a valid access token cookie
  useEffect(() => {
    const existingToken = getCookie('wc_access_token')
    if (existingToken) {
      const redirectUrl = searchParams.get('redirect')
      if (redirectUrl && isValidRedirectUrl(redirectUrl)) {
        window.location.href = redirectUrl
      }
    }
  }, [searchParams])

  /** Resolve where to send the user after successful login. */
  function getPostLoginRedirect(profileSubdomain: string): string {
    const redirectUrl = searchParams.get('redirect')
    if (redirectUrl && isValidRedirectUrl(redirectUrl)) {
      return redirectUrl
    }
    return `https://${profileSubdomain}.walkandcode.com`
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      const res = await signin({ email: email.trim().toLowerCase(), password })

      // Get user profile to find their subdomain
      const profile = await getUserProfile(res.id_token)

      setTokens({
        id_token: res.id_token,
        access_token: res.access_token,
        refresh_token: res.refresh_token,
        expires_in: res.expires_in,
        subdomain: profile.subdomain,
        user_sub: profile.sub,
      })

      // Redirect to the requested URL or the user's machine
      window.location.href = getPostLoginRedirect(profile.subdomain)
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

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      await forgotPassword({ email: email.trim().toLowerCase() })
      setView('reset')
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

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      await resetPassword({
        email: email.trim().toLowerCase(),
        code: resetCode.trim(),
        new_password: newPassword,
      })
      setView('reset-success')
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
        {/* Login view */}
        {view === 'login' && (
          <>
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
              {error && (
                <div className="flex items-center gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 p-3 rounded-md">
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
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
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

              <button
                type="button"
                onClick={() => { setView('forgot'); setError(null) }}
                className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Forgot password?
              </button>
            </form>

            <div className="text-center">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                &larr; Back to home
              </Link>
            </div>
          </>
        )}

        {/* Forgot password view */}
        {view === 'forgot' && (
          <>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-2xl font-bold">Reset your password</h1>
                <p className="text-muted-foreground">
                  Enter your email and we&apos;ll send you a reset code.
                </p>
              </div>
            </div>

            <form onSubmit={handleForgotPassword} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 p-3 rounded-md">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="reset-email">Email</Label>
                <Input
                  id="reset-email"
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(null) }}
                  autoFocus
                  disabled={isLoading}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading || !email}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send reset code'
                )}
              </Button>

              <button
                type="button"
                onClick={() => { setView('login'); setError(null) }}
                className="w-full flex items-center justify-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-3 h-3" />
                Back to sign in
              </button>
            </form>
          </>
        )}

        {/* Reset password (enter code + new password) */}
        {view === 'reset' && (
          <>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-2xl font-bold">Enter reset code</h1>
                <p className="text-muted-foreground">
                  Check your email for a 6-digit code.
                </p>
              </div>
            </div>

            <form onSubmit={handleResetPassword} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 p-3 rounded-md">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="reset-code">Verification code</Label>
                <Input
                  id="reset-code"
                  type="text"
                  inputMode="numeric"
                  placeholder="123456"
                  maxLength={6}
                  value={resetCode}
                  onChange={(e) => {
                    setResetCode(e.target.value.replace(/\D/g, ''))
                    setError(null)
                  }}
                  className="text-center text-lg tracking-[0.5em] font-mono"
                  autoFocus
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password">New password</Label>
                <Input
                  id="new-password"
                  type="password"
                  placeholder="Min 8 chars, upper, lower, number, symbol"
                  value={newPassword}
                  onChange={(e) => { setNewPassword(e.target.value); setError(null) }}
                  disabled={isLoading}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading || resetCode.length !== 6 || !newPassword}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Resetting...
                  </>
                ) : (
                  'Reset password'
                )}
              </Button>

              <button
                type="button"
                onClick={() => { setView('login'); setError(null) }}
                className="w-full flex items-center justify-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-3 h-3" />
                Back to sign in
              </button>
            </form>
          </>
        )}

        {/* Reset success */}
        {view === 'reset-success' && (
          <>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/20">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>
              <div className="space-y-2">
                <h1 className="text-2xl font-bold">Password reset!</h1>
                <p className="text-muted-foreground">
                  You can now sign in with your new password.
                </p>
              </div>
            </div>
            <Button
              className="w-full"
              onClick={() => {
                setPassword('')
                setView('login')
                setError(null)
              }}
            >
              Sign in
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
