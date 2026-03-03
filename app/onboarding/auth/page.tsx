'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, CheckCircle2, Loader2, Eye, EyeOff } from "lucide-react"
import { useOnboardingStore } from '@/store/onboarding-store'

const SUBDOMAIN_REGEX = /^[a-z0-9][a-z0-9\-]{1,28}[a-z0-9]$/
const CHECK_SUBDOMAIN_URL = 'https://t6mck18z5h.execute-api.us-east-2.amazonaws.com/prod/auth/check-subdomain'

type SubdomainStatus = 'idle' | 'checking' | 'available' | 'taken' | 'error'
const E164_REGEX = /^\+[1-9]\d{1,14}$/

function normalizePhoneNumber(raw: string): { e164: string | null; hint: string } {
  const trimmed = raw.trim()
  if (!trimmed) return { e164: null, hint: '' }

  const hasPlus = trimmed.startsWith('+')
  const digits = trimmed.replace(/\D/g, '')

  if (hasPlus && digits.length >= 2 && digits.length <= 15) {
    const candidate = `+${digits}`
    if (E164_REGEX.test(candidate)) return { e164: candidate, hint: candidate }
  }

  if (digits.length === 10) {
    return { e164: `+1${digits}`, hint: `+1${digits}` }
  }

  if (digits.length === 11 && digits.startsWith('1')) {
    return { e164: `+${digits}`, hint: `+${digits}` }
  }

  if (digits.length >= 7 && digits.length <= 15 && !hasPlus) {
    return { e164: null, hint: 'Include a country code, e.g. +1 for US' }
  }

  return { e164: null, hint: 'Could not parse phone number' }
}

function validatePassword(pw: string): string | null {
  if (pw.length < 8) return 'At least 8 characters'
  if (!/[A-Z]/.test(pw)) return 'Needs an uppercase letter'
  if (!/[a-z]/.test(pw)) return 'Needs a lowercase letter'
  if (!/[0-9]/.test(pw)) return 'Needs a number'
  if (!/[^A-Za-z0-9]/.test(pw)) return 'Needs a special character'
  return null
}

export default function AuthPage() {
  const router = useRouter()
  const { account, setAccount } = useOnboardingStore()

  const [name, setName] = useState(account.name)
  const [email, setEmail] = useState(account.email)
  const [phone, setPhone] = useState(account.phone_number)
  const [password, setPassword] = useState(account.password)
  const [subdomain, setSubdomain] = useState(account.subdomain)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [subdomainStatus, setSubdomainStatus] = useState<SubdomainStatus>('idle')
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const checkSubdomainAvailability = useCallback(async (value: string) => {
    if (abortRef.current) abortRef.current.abort()

    if (!value || !SUBDOMAIN_REGEX.test(value)) {
      setSubdomainStatus('idle')
      return
    }

    setSubdomainStatus('checking')
    const controller = new AbortController()
    abortRef.current = controller

    try {
      const res = await fetch(CHECK_SUBDOMAIN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subdomain: value }),
        signal: controller.signal,
      })
      const data = await res.json()
      if (!controller.signal.aborted) {
        setSubdomainStatus(data.available ? 'available' : 'taken')
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        setSubdomainStatus('error')
      }
    }
  }, [])

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
      if (abortRef.current) abortRef.current.abort()
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}

    if (!name.trim()) newErrors.name = 'Name is required'
    if (!email.trim()) newErrors.email = 'Email is required'
    const phoneResult = normalizePhoneNumber(phone)
    if (phone.trim() && !phoneResult.e164) {
      newErrors.phone = phoneResult.hint || 'Invalid phone number'
    }

    const pwError = validatePassword(password)
    if (pwError) newErrors.password = pwError
    if (!subdomain.trim()) {
      newErrors.subdomain = 'Subdomain is required'
    } else if (!SUBDOMAIN_REGEX.test(subdomain)) {
      newErrors.subdomain = '3-30 chars, lowercase letters, numbers, and hyphens only'
    } else if (subdomainStatus === 'taken') {
      newErrors.subdomain = 'This subdomain is already taken'
    } else if (subdomainStatus === 'checking') {
      newErrors.subdomain = 'Please wait while we check availability'
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setAccount({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone_number: phoneResult.e164 ?? '',
      password,
      subdomain: subdomain.trim(),
    })

    router.push('/onboarding/agent')
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <p className="text-muted-foreground">Set up your Walk &amp; Code profile.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            placeholder="John Doe"
            value={name}
            onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: '' })) }}
          />
          {errors.name && (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: '' })) }}
          />
          {errors.email && (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.email}
            </p>
          )}
        </div>

        {/* Phone (optional) */}
        <div className="space-y-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="(555) 123-4567"
            value={phone}
            onChange={(e) => { setPhone(e.target.value); setErrors((p) => ({ ...p, phone: '' })) }}
          />
          {errors.phone && (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.phone}
            </p>
          )}
          {!errors.phone && phone.trim() && (() => {
            const { e164, hint } = normalizePhoneNumber(phone)
            if (e164) return (
              <p className="text-xs text-green-500 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> {e164}
              </p>
            )
            if (hint) return (
              <p className="text-xs text-amber-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {hint}
              </p>
            )
            return null
          })()}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Min 8 chars, upper, lower, number, symbol"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: '' })) }}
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
          {errors.password && (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.password}
            </p>
          )}
        </div>

        {/* Subdomain */}
        <div className="space-y-2">
          <Label htmlFor="subdomain">Subdomain</Label>
          <div className="flex items-center gap-2">
            <Input
              id="subdomain"
              placeholder="my-workspace"
              value={subdomain}
              onChange={(e) => {
                const val = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '')
                setSubdomain(val)
                setErrors((p) => ({ ...p, subdomain: '' }))
                setSubdomainStatus('idle')
                if (debounceRef.current) clearTimeout(debounceRef.current)
                debounceRef.current = setTimeout(() => checkSubdomainAvailability(val), 500)
              }}
              className="flex-1"
            />
            <span className="text-sm text-muted-foreground whitespace-nowrap">.walkandcode.com</span>
          </div>
          {errors.subdomain && (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.subdomain}
            </p>
          )}
          {!errors.subdomain && subdomainStatus === 'checking' && (
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Loader2 className="w-3 h-3 animate-spin" /> Checking availability…
            </p>
          )}
          {!errors.subdomain && subdomainStatus === 'available' && (
            <p className="text-xs text-green-500 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Name available
            </p>
          )}
          {!errors.subdomain && subdomainStatus === 'taken' && (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Name taken
            </p>
          )}
          {!errors.subdomain && subdomainStatus === 'error' && (
            <p className="text-xs text-amber-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Could not check availability
            </p>
          )}
          {subdomain && !errors.subdomain && subdomainStatus !== 'taken' && (
            <p className="text-xs text-muted-foreground">
              Your machine will be at <span className="font-mono">{subdomain}.walkandcode.com</span>
            </p>
          )}
        </div>

        <div className="pt-4">
          <Button type="submit" className="w-full">
            Continue
          </Button>
        </div>
      </form>

      <div className="text-center text-xs text-muted-foreground px-4">
        By continuing, you agree to the{' '}
        <a href="#" className="underline hover:text-foreground">Terms &amp; Conditions</a>
        {' '}and{' '}
        <a href="#" className="underline hover:text-foreground">Privacy Policy</a>.
      </div>
    </div>
  )
}
