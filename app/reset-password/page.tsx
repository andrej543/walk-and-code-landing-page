'use client'

import { useState, useEffect, useCallback, useRef, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Loader2, AlertCircle, ArrowLeft, CheckCircle2, Eye, EyeOff, Circle, Check,
} from "lucide-react"
import { forgotPassword, resetPassword, ApiRequestError } from '@/lib/api'
import Link from 'next/link'

function mapApiError(error: string): string {
  if (error === 'email, code, and new_password are required') return 'Please fill in all fields.'
  if (error === 'Invalid reset code') return 'The code you entered is incorrect. Please check and try again.'
  if (error === 'Reset code has expired') return 'EXPIRED'
  if (error.startsWith('Invalid password')) return 'Your password doesn\'t meet the requirements. Please check the rules above.'
  if (error.toLowerCase().includes('limitexceeded') || error.toLowerCase().includes('too many'))
    return 'Too many reset attempts. Please wait a few minutes before trying again.'
  return 'Something went wrong. Please try again later.'
}

const PASSWORD_RULES = [
  { key: 'length', label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
  { key: 'upper', label: 'One uppercase letter', test: (p: string) => /[A-Z]/.test(p) },
  { key: 'lower', label: 'One lowercase letter', test: (p: string) => /[a-z]/.test(p) },
  { key: 'number', label: 'One number', test: (p: string) => /\d/.test(p) },
  { key: 'symbol', label: 'One special character', test: (p: string) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(p) },
] as const

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    }>
      <ResetPasswordContent />
    </Suspense>
  )
}

function ResetPasswordContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectParam = searchParams.get('redirect')
  const emailParam = searchParams.get('email')

  const [email, setEmail] = useState(emailParam ?? '')
  const [code, setCode] = useState('')
  const [newPass, setNewPass] = useState('')
  const [confirmPass, setConfirmPass] = useState('')
  const [showNewPass, setShowNewPass] = useState(false)
  const [showConfirmPass, setShowConfirmPass] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showExpiredResend, setShowExpiredResend] = useState(false)
  const [success, setSuccess] = useState(false)

  const [resendCooldown, setResendCooldown] = useState(0)
  const [isResending, setIsResending] = useState(false)
  const cooldownRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const codeInputRef = useRef<HTMLInputElement>(null)
  const errorRef = useRef<HTMLDivElement>(null)

  const passwordChecks = PASSWORD_RULES.map(r => ({ ...r, pass: r.test(newPass) }))
  const allPasswordRulesPass = passwordChecks.every(c => c.pass)
  const passwordsMatch = newPass === confirmPass && confirmPass.length > 0
  const codeValid = /^\d{6}$/.test(code)
  const canSubmit = email.trim() !== '' && codeValid && allPasswordRulesPass && passwordsMatch

  function buildUrl(path: string, params: Record<string, string> = {}) {
    const sp = new URLSearchParams()
    if (redirectParam) sp.set('redirect', redirectParam)
    for (const [k, v] of Object.entries(params)) sp.set(k, v)
    const qs = sp.toString()
    return qs ? `${path}?${qs}` : path
  }

  const startCooldown = useCallback(() => {
    setResendCooldown(60)
    if (cooldownRef.current) clearInterval(cooldownRef.current)
    cooldownRef.current = setInterval(() => {
      setResendCooldown(prev => {
        if (prev <= 1) {
          if (cooldownRef.current) clearInterval(cooldownRef.current)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }, [])

  useEffect(() => {
    return () => { if (cooldownRef.current) clearInterval(cooldownRef.current) }
  }, [])

  const handleResendCode = async () => {
    if (resendCooldown > 0 || isResending || !email.trim()) return
    setIsResending(true)
    setError(null)
    setShowExpiredResend(false)

    try {
      await forgotPassword({ email: email.trim().toLowerCase() })
      startCooldown()
    } catch (err) {
      if (err instanceof ApiRequestError) {
        if (err.message.toLowerCase().includes('limitexceeded') || err.message.toLowerCase().includes('too many')) {
          setError('Too many reset attempts. Please wait a few minutes before trying again.')
        } else {
          setError('Failed to resend code. Please try again.')
        }
      } else {
        setError('Unable to connect. Please check your internet connection and try again.')
      }
    } finally {
      setIsResending(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setShowExpiredResend(false)
    setIsLoading(true)

    try {
      await resetPassword({
        email: email.trim().toLowerCase(),
        code: code.trim(),
        new_password: newPass,
      })
      setSuccess(true)
      setTimeout(() => {
        const params: Record<string, string> = { password_reset: 'true' }
        router.push(buildUrl('/login', params))
      }, 3000)
    } catch (err) {
      if (err instanceof ApiRequestError) {
        const mapped = mapApiError(err.message)
        if (mapped === 'EXPIRED') {
          setError('Your reset code has expired. Please request a new one.')
          setShowExpiredResend(true)
        } else {
          setError(mapped)
        }
      } else {
        setError('Unable to connect. Please check your internet connection and try again.')
      }
      requestAnimationFrame(() => errorRef.current?.focus())
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-xs space-y-8 animate-in fade-in duration-500">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/20">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold">Password reset!</h1>
              <p className="text-sm text-muted-foreground">
                Your password has been reset successfully. Redirecting to login...
              </p>
            </div>
          </div>
          <Link
            href={buildUrl('/login', { password_reset: 'true' })}
            className="block"
          >
            <Button className="w-full">Go to login</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-xs space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight">Reset your password</h1>
            <p className="text-sm text-muted-foreground">
              Enter the 6-digit code sent to{' '}
              {email ? <strong className="text-foreground">{email}</strong> : 'your email'}{' '}
              and choose a new password.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div ref={errorRef} tabIndex={-1} className="flex items-start gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 p-3 rounded-md outline-none" role="alert" aria-live="polite">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span>{error}</span>
                {showExpiredResend && (
                  <button
                    type="button"
                    onClick={handleResendCode}
                    disabled={isResending || resendCooldown > 0}
                    className="block text-sm font-medium underline hover:no-underline disabled:opacity-50"
                  >
                    {isResending ? 'Resending...' : 'Resend code'}
                  </button>
                )}
              </div>
            </div>
          )}

          {!emailParam && (
            <div className="space-y-2">
              <Label htmlFor="reset-email">Email address</Label>
              <Input
                id="reset-email"
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(null) }}
                disabled={isLoading}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="reset-code">Verification code</Label>
            <Input
              ref={codeInputRef}
              id="reset-code"
              type="text"
              inputMode="numeric"
              placeholder="123456"
              maxLength={6}
              pattern="[0-9]{6}"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.replace(/\D/g, ''))
                setError(null)
              }}
              className="text-center text-lg tracking-[0.5em] font-mono"
              autoFocus
              disabled={isLoading}
              aria-describedby="code-hint"
            />
            <p id="code-hint" className="text-xs text-muted-foreground">Enter the 6-digit code from your email.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="new-password">New password</Label>
            <div className="relative">
              <Input
                id="new-password"
                type={showNewPass ? 'text' : 'password'}
                placeholder="New password"
                value={newPass}
                onChange={(e) => { setNewPass(e.target.value); setError(null) }}
                disabled={isLoading}
                className="pr-10"
                aria-describedby="password-requirements"
              />
              <button
                type="button"
                onClick={() => setShowNewPass(!showNewPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showNewPass ? 'Hide password' : 'Show password'}
              >
                {showNewPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <ul id="password-requirements" className="space-y-1 pt-1" aria-label="Password requirements">
              {passwordChecks.map(rule => (
                <li key={rule.key} className="flex items-center gap-2 text-xs">
                  {rule.pass ? (
                    <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                  ) : (
                    <Circle className="w-3 h-3 text-muted-foreground shrink-0" />
                  )}
                  <span className={rule.pass ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'}>
                    {rule.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirm new password</Label>
            <div className="relative">
              <Input
                id="confirm-password"
                type={showConfirmPass ? 'text' : 'password'}
                placeholder="Confirm new password"
                value={confirmPass}
                onChange={(e) => { setConfirmPass(e.target.value); setError(null) }}
                disabled={isLoading}
                className="pr-10"
                aria-invalid={confirmPass.length > 0 && !passwordsMatch ? true : undefined}
                aria-describedby={confirmPass.length > 0 && !passwordsMatch ? 'confirm-error' : undefined}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPass(!showConfirmPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showConfirmPass ? 'Hide password' : 'Show password'}
              >
                {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {confirmPass.length > 0 && !passwordsMatch && (
              <p id="confirm-error" className="text-xs text-red-500">Passwords do not match.</p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full font-semibold"
            disabled={isLoading || !canSubmit}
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
        </form>

        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            Didn&apos;t receive a code?{' '}
            <button
              type="button"
              onClick={handleResendCode}
              disabled={isResending || resendCooldown > 0}
              className="font-medium text-foreground underline hover:no-underline disabled:opacity-50 disabled:no-underline"
            >
              {isResending
                ? 'Sending...'
                : resendCooldown > 0
                  ? `Resend (${resendCooldown}s)`
                  : 'Resend'}
            </button>
          </p>
          <Link
            href={buildUrl('/login')}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            Back to login
          </Link>
        </div>
      </div>
    </div>
  )
}
