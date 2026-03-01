'use client'

import { useState, useRef, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, AlertCircle, ArrowLeft, CheckCircle2 } from "lucide-react"
import { forgotPassword, ApiRequestError } from '@/lib/api'
import Link from 'next/link'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function mapApiError(error: string): string {
  if (error === 'email is required') return 'Please enter your email address.'
  if (error.toLowerCase().includes('limitexceeded') || error.toLowerCase().includes('too many'))
    return 'Too many reset attempts. Please wait a few minutes before trying again.'
  return 'Something went wrong. Please try again later.'
}

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    }>
      <ForgotPasswordContent />
    </Suspense>
  )
}

function ForgotPasswordContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectParam = searchParams.get('redirect')

  const [email, setEmail] = useState('')
  const [emailTouched, setEmailTouched] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const emailInputRef = useRef<HTMLInputElement>(null)

  const isEmailValid = EMAIL_REGEX.test(email.trim())
  const showEmailError = emailTouched && email.trim() !== '' && !isEmailValid

  function buildUrl(path: string, params: Record<string, string> = {}) {
    const sp = new URLSearchParams()
    if (redirectParam) sp.set('redirect', redirectParam)
    for (const [k, v] of Object.entries(params)) sp.set(k, v)
    const qs = sp.toString()
    return qs ? `${path}?${qs}` : path
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      await forgotPassword({ email: email.trim().toLowerCase() })
      setSuccess(true)
      setTimeout(() => {
        router.push(buildUrl('/reset-password', { email: email.trim().toLowerCase() }))
      }, 2000)
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setError(mapApiError(err.message))
      } else {
        setError('Unable to connect. Please check your internet connection and try again.')
      }
      emailInputRef.current?.focus()
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-xs space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight">Forgot your password?</h1>
            <p className="text-sm text-muted-foreground">
              Enter the email address associated with your account and we&apos;ll send you a code to reset your password.
            </p>
          </div>
        </div>

        {success ? (
          <div className="space-y-4">
            <div className="flex items-start gap-2 text-sm text-emerald-700 bg-emerald-50 dark:bg-emerald-900/10 dark:text-emerald-400 p-3 rounded-md" role="status" aria-live="polite">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>We&apos;ve sent a 6-digit code to your email. Check your inbox (and spam folder).</span>
            </div>
            <Button
              className="w-full"
              onClick={() => router.push(buildUrl('/reset-password', { email: email.trim().toLowerCase() }))}
            >
              Continue
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-start gap-2 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 p-3 rounded-md" role="alert" aria-live="polite">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="forgot-email">Email address</Label>
              <Input
                ref={emailInputRef}
                id="forgot-email"
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(null) }}
                onBlur={() => setEmailTouched(true)}
                autoFocus
                disabled={isLoading}
                aria-invalid={showEmailError || undefined}
                aria-describedby={showEmailError ? 'email-error' : undefined}
              />
              {showEmailError && (
                <p id="email-error" className="text-xs text-red-500">Please enter a valid email address.</p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full font-semibold"
              disabled={isLoading || !email.trim() || !isEmailValid}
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
          </form>
        )}

        <div className="text-center">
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
