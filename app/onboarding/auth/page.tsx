'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, Eye, EyeOff } from "lucide-react"
import { useOnboardingStore } from '@/store/onboarding-store'

const SUBDOMAIN_REGEX = /^[a-z0-9][a-z0-9\-]{1,28}[a-z0-9]$/
const PHONE_REGEX = /^\+[1-9]\d{1,14}$/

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}

    if (!name.trim()) newErrors.name = 'Name is required'
    if (!email.trim()) newErrors.email = 'Email is required'
    if (phone && !PHONE_REGEX.test(phone)) newErrors.phone = 'Use E.164 format (e.g. +15551234567)'

    const pwError = validatePassword(password)
    if (pwError) newErrors.password = pwError
    if (!subdomain.trim()) {
      newErrors.subdomain = 'Subdomain is required'
    } else if (!SUBDOMAIN_REGEX.test(subdomain)) {
      newErrors.subdomain = '3-30 chars, lowercase letters, numbers, and hyphens only'
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setAccount({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone_number: phone.trim(),
      password,
      subdomain: subdomain.trim(),
    })

    router.push('/onboarding/github')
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
            placeholder="+15551234567"
            value={phone}
            onChange={(e) => { setPhone(e.target.value); setErrors((p) => ({ ...p, phone: '' })) }}
          />
          {errors.phone && (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.phone}
            </p>
          )}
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
                setSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))
                setErrors((p) => ({ ...p, subdomain: '' }))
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
          {subdomain && !errors.subdomain && (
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
