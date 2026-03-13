'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, CheckCircle2, Loader2, Eye, EyeOff, ChevronDown, HelpCircle } from "lucide-react"
import { useOnboardingStore } from '@/store/onboarding-store'

const SUBDOMAIN_REGEX = /^[a-z0-9][a-z0-9\-]{1,28}[a-z0-9]$/
const CHECK_SUBDOMAIN_URL = 'https://t6mck18z5h.execute-api.us-east-2.amazonaws.com/prod/auth/check-subdomain'

type SubdomainStatus = 'idle' | 'checking' | 'available' | 'taken' | 'error'
const E164_REGEX = /^\+[1-9]\d{1,14}$/

// Common country codes with flags
const COUNTRY_CODES = [
  { code: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', dialCode: '+61', flag: '🇦🇺' },
  { code: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪' },
  { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷' },
  { code: 'IT', name: 'Italy', dialCode: '+39', flag: '🇮🇹' },
  { code: 'ES', name: 'Spain', dialCode: '+34', flag: '🇪🇸' },
  { code: 'NL', name: 'Netherlands', dialCode: '+31', flag: '🇳🇱' },
  { code: 'BE', name: 'Belgium', dialCode: '+32', flag: '🇧🇪' },
  { code: 'CH', name: 'Switzerland', dialCode: '+41', flag: '🇨🇭' },
  { code: 'AT', name: 'Austria', dialCode: '+43', flag: '🇦🇹' },
  { code: 'SE', name: 'Sweden', dialCode: '+46', flag: '🇸🇪' },
  { code: 'NO', name: 'Norway', dialCode: '+47', flag: '🇳🇴' },
  { code: 'DK', name: 'Denmark', dialCode: '+45', flag: '🇩🇰' },
  { code: 'FI', name: 'Finland', dialCode: '+358', flag: '🇫🇮' },
  { code: 'PL', name: 'Poland', dialCode: '+48', flag: '🇵🇱' },
  { code: 'IE', name: 'Ireland', dialCode: '+353', flag: '🇮🇪' },
  { code: 'PT', name: 'Portugal', dialCode: '+351', flag: '🇵🇹' },
  { code: 'GR', name: 'Greece', dialCode: '+30', flag: '🇬🇷' },
  { code: 'CZ', name: 'Czech Republic', dialCode: '+420', flag: '🇨🇿' },
  { code: 'HU', name: 'Hungary', dialCode: '+36', flag: '🇭🇺' },
  { code: 'RO', name: 'Romania', dialCode: '+40', flag: '🇷🇴' },
  { code: 'BG', name: 'Bulgaria', dialCode: '+359', flag: '🇧🇬' },
  { code: 'HR', name: 'Croatia', dialCode: '+385', flag: '🇭🇷' },
  { code: 'SI', name: 'Slovenia', dialCode: '+386', flag: '🇸🇮' },
  { code: 'SK', name: 'Slovakia', dialCode: '+421', flag: '🇸🇰' },
  { code: 'LT', name: 'Lithuania', dialCode: '+370', flag: '🇱🇹' },
  { code: 'LV', name: 'Latvia', dialCode: '+371', flag: '🇱🇻' },
  { code: 'EE', name: 'Estonia', dialCode: '+372', flag: '🇪🇪' },
  { code: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳' },
  { code: 'CN', name: 'China', dialCode: '+86', flag: '🇨🇳' },
  { code: 'JP', name: 'Japan', dialCode: '+81', flag: '🇯🇵' },
  { code: 'KR', name: 'South Korea', dialCode: '+82', flag: '🇰🇷' },
  { code: 'SG', name: 'Singapore', dialCode: '+65', flag: '🇸🇬' },
  { code: 'HK', name: 'Hong Kong', dialCode: '+852', flag: '🇭🇰' },
  { code: 'TW', name: 'Taiwan', dialCode: '+886', flag: '🇹🇼' },
  { code: 'MY', name: 'Malaysia', dialCode: '+60', flag: '🇲🇾' },
  { code: 'TH', name: 'Thailand', dialCode: '+66', flag: '🇹🇭' },
  { code: 'VN', name: 'Vietnam', dialCode: '+84', flag: '🇻🇳' },
  { code: 'ID', name: 'Indonesia', dialCode: '+62', flag: '🇮🇩' },
  { code: 'PH', name: 'Philippines', dialCode: '+63', flag: '🇵🇭' },
  { code: 'MX', name: 'Mexico', dialCode: '+52', flag: '🇲🇽' },
  { code: 'BR', name: 'Brazil', dialCode: '+55', flag: '🇧🇷' },
  { code: 'AR', name: 'Argentina', dialCode: '+54', flag: '🇦🇷' },
  { code: 'CL', name: 'Chile', dialCode: '+56', flag: '🇨🇱' },
  { code: 'CO', name: 'Colombia', dialCode: '+57', flag: '🇨🇴' },
  { code: 'PE', name: 'Peru', dialCode: '+51', flag: '🇵🇪' },
  { code: 'VE', name: 'Venezuela', dialCode: '+58', flag: '🇻🇪' },
  { code: 'UY', name: 'Uruguay', dialCode: '+598', flag: '🇺🇾' },
  { code: 'PY', name: 'Paraguay', dialCode: '+595', flag: '🇵🇾' },
  { code: 'BO', name: 'Bolivia', dialCode: '+591', flag: '🇧🇴' },
  { code: 'EC', name: 'Ecuador', dialCode: '+593', flag: '🇪🇨' },
  { code: 'ZA', name: 'South Africa', dialCode: '+27', flag: '🇿🇦' },
  { code: 'EG', name: 'Egypt', dialCode: '+20', flag: '🇪🇬' },
  { code: 'NG', name: 'Nigeria', dialCode: '+234', flag: '🇳🇬' },
  { code: 'KE', name: 'Kenya', dialCode: '+254', flag: '🇰🇪' },
  { code: 'MA', name: 'Morocco', dialCode: '+212', flag: '🇲🇦' },
  { code: 'GH', name: 'Ghana', dialCode: '+233', flag: '🇬🇭' },
  { code: 'ET', name: 'Ethiopia', dialCode: '+251', flag: '🇪🇹' },
  { code: 'UG', name: 'Uganda', dialCode: '+256', flag: '🇺🇬' },
  { code: 'TZ', name: 'Tanzania', dialCode: '+255', flag: '🇹🇿' },
  { code: 'AE', name: 'United Arab Emirates', dialCode: '+971', flag: '🇦🇪' },
  { code: 'SA', name: 'Saudi Arabia', dialCode: '+966', flag: '🇸🇦' },
  { code: 'IL', name: 'Israel', dialCode: '+972', flag: '🇮🇱' },
  { code: 'TR', name: 'Turkey', dialCode: '+90', flag: '🇹🇷' },
  { code: 'RU', name: 'Russia', dialCode: '+7', flag: '🇷🇺' },
  { code: 'UA', name: 'Ukraine', dialCode: '+380', flag: '🇺🇦' },
  { code: 'NZ', name: 'New Zealand', dialCode: '+64', flag: '🇳🇿' },
  { code: 'PK', name: 'Pakistan', dialCode: '+92', flag: '🇵🇰' },
  { code: 'BD', name: 'Bangladesh', dialCode: '+880', flag: '🇧🇩' },
  { code: 'LK', name: 'Sri Lanka', dialCode: '+94', flag: '🇱🇰' },
  { code: 'NP', name: 'Nepal', dialCode: '+977', flag: '🇳🇵' },
  { code: 'MM', name: 'Myanmar', dialCode: '+95', flag: '🇲🇲' },
  { code: 'KH', name: 'Cambodia', dialCode: '+855', flag: '🇰🇭' },
  { code: 'LA', name: 'Laos', dialCode: '+856', flag: '🇱🇦' },
  { code: 'BN', name: 'Brunei', dialCode: '+673', flag: '🇧🇳' },
  { code: 'IS', name: 'Iceland', dialCode: '+354', flag: '🇮🇸' },
  { code: 'MT', name: 'Malta', dialCode: '+356', flag: '🇲🇹' },
  { code: 'CY', name: 'Cyprus', dialCode: '+357', flag: '🇨🇾' },
  { code: 'LU', name: 'Luxembourg', dialCode: '+352', flag: '🇱🇺' },
  { code: 'MC', name: 'Monaco', dialCode: '+377', flag: '🇲🇨' },
  { code: 'LI', name: 'Liechtenstein', dialCode: '+423', flag: '🇱🇮' },
  { code: 'AD', name: 'Andorra', dialCode: '+376', flag: '🇦🇩' },
  { code: 'SM', name: 'San Marino', dialCode: '+378', flag: '🇸🇲' },
  { code: 'VA', name: 'Vatican City', dialCode: '+379', flag: '🇻🇦' },
]

// Sort by country name
COUNTRY_CODES.sort((a, b) => a.name.localeCompare(b.name))

function normalizePhoneNumber(raw: string, countryDialCode: string): { e164: string | null; hint: string } {
  const trimmed = raw.trim()
  if (!trimmed) return { e164: null, hint: '' }

  // Remove all non-digit characters
  const digits = trimmed.replace(/\D/g, '')

  // If user entered a number starting with the country code, use it directly
  if (trimmed.startsWith('+')) {
    const candidate = `+${digits}`
    if (E164_REGEX.test(candidate) && digits.length >= 7 && digits.length <= 15) {
      return { e164: candidate, hint: candidate }
    }
  }

  // Combine country code with phone digits
  const dialCodeDigits = countryDialCode.replace(/\D/g, '')
  const fullNumber = `+${dialCodeDigits}${digits}`

  if (digits.length >= 7 && digits.length <= 12 && E164_REGEX.test(fullNumber)) {
    return { e164: fullNumber, hint: fullNumber }
  }

  if (digits.length < 7) {
    return { e164: null, hint: 'Phone number too short' }
  }

  if (digits.length > 12) {
    return { e164: null, hint: 'Phone number too long' }
  }

  return { e164: null, hint: 'Invalid phone number' }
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
  const [minLengthWarning, setMinLengthWarning] = useState(false)
  const [countryCode, setCountryCode] = useState(account.country_code || 'US')
  const [showCountryDropdown, setShowCountryDropdown] = useState(false)
  const countryDropdownRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const minLengthDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  // Detect country from IP address on mount
  useEffect(() => {
    const detectCountry = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/')
        if (response.ok) {
          const data = await response.json()
          const detectedCountry = data.country_code
          if (detectedCountry && COUNTRY_CODES.find(c => c.code === detectedCountry)) {
            setCountryCode(detectedCountry)
          }
        }
      } catch {
        // Fallback to US if detection fails
        console.log('Could not detect country, defaulting to US')
      }
    }
    detectCountry()
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
        setShowCountryDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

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
      if (minLengthDebounceRef.current) clearTimeout(minLengthDebounceRef.current)
      if (abortRef.current) abortRef.current.abort()
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}

    if (!name.trim()) newErrors.name = 'Name is required'
    if (!email.trim()) newErrors.email = 'Email is required'
    const selectedCountry = COUNTRY_CODES.find(c => c.code === countryCode)
    const phoneResult = normalizePhoneNumber(phone, selectedCountry?.dialCode || '+1')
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
      country_code: countryCode,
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
          <Label htmlFor="name">Full Name</Label>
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
          <div className="flex gap-2">
            {/* Country Code Dropdown */}
            <div className="relative shrink-0" ref={countryDropdownRef}>
              <button
                type="button"
                onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                className="flex items-center gap-2 px-3 py-2 h-10 rounded-md border border-input bg-background text-sm hover:bg-accent hover:text-accent-foreground transition-colors min-w-[120px]"
              >
                {(() => {
                  const country = COUNTRY_CODES.find(c => c.code === countryCode)
                  return country ? (
                    <span className="flex items-center gap-2">
                      <span className="text-base">{country.flag}</span>
                      <span className="text-muted-foreground">{country.dialCode}</span>
                    </span>
                  ) : null
                })()}
                <ChevronDown className="w-4 h-4 ml-auto text-muted-foreground" />
              </button>
              {showCountryDropdown && (
                <div className="absolute top-full left-0 mt-1 w-[280px] max-h-[300px] overflow-y-auto rounded-md border border-input bg-background shadow-lg z-50">
                  {COUNTRY_CODES.map((country) => (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => {
                        setCountryCode(country.code)
                        setShowCountryDropdown(false)
                        setErrors((p) => ({ ...p, phone: '' }))
                      }}
                      className={`flex items-center gap-3 w-full px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors text-left ${
                        countryCode === country.code ? 'bg-accent' : ''
                      }`}
                    >
                      <span className="text-base shrink-0">{country.flag}</span>
                      <span className="flex-1 truncate">{country.name}</span>
                      <span className="text-muted-foreground shrink-0">{country.dialCode}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* Phone Input */}
            <Input
              id="phone"
              type="tel"
              placeholder="(555) 123-4567"
              value={phone}
              onChange={(e) => { setPhone(e.target.value); setErrors((p) => ({ ...p, phone: '' })) }}
              className="flex-1"
            />
          </div>
          {errors.phone && (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.phone}
            </p>
          )}
          {!errors.phone && phone.trim() && (() => {
            const selectedCountry = COUNTRY_CODES.find(c => c.code === countryCode)
            const { e164, hint } = normalizePhoneNumber(phone, selectedCountry?.dialCode || '+1')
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
          <div className="flex items-center gap-2">
            <Label htmlFor="subdomain">Claim your subdomain</Label>
            <div className="group relative">
              <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 text-xs bg-popover text-popover-foreground rounded-md border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <p className="font-medium mb-1">What is this?</p>
                <p className="text-muted-foreground">Your subdomain creates your unique workspace URL (e.g., my-workspace.walkandcode.com). Choose something memorable that represents you or your team.</p>
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-popover" />
              </div>
            </div>
          </div>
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
                setMinLengthWarning(false)
                if (debounceRef.current) clearTimeout(debounceRef.current)
                if (minLengthDebounceRef.current) clearTimeout(minLengthDebounceRef.current)
                debounceRef.current = setTimeout(() => checkSubdomainAvailability(val), 500)
                // Check for minimum length after 4 seconds if only 1-2 characters entered
                if (val.length >= 1 && val.length < 3) {
                  minLengthDebounceRef.current = setTimeout(() => {
                    setMinLengthWarning(true)
                  }, 4000)
                }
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
          {minLengthWarning && !errors.subdomain && subdomain.length < 3 && subdomain.length > 0 && (
            <p className="text-xs text-amber-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Minimum 3 characters required
            </p>
          )}
          {!errors.subdomain && !minLengthWarning && subdomainStatus === 'checking' && (
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Loader2 className="w-3 h-3 animate-spin" /> Checking availability…
            </p>
          )}
          {!errors.subdomain && !minLengthWarning && subdomainStatus === 'available' && (
            <p className="text-xs text-green-500 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Name available
            </p>
          )}
          {!errors.subdomain && !minLengthWarning && subdomainStatus === 'taken' && (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Name taken
            </p>
          )}
          {!errors.subdomain && !minLengthWarning && subdomainStatus === 'error' && (
            <p className="text-xs text-amber-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Could not check availability
            </p>
          )}
          {subdomain && !errors.subdomain && !minLengthWarning && subdomainStatus !== 'taken' && subdomain.length >= 3 && (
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
        <a href="/legal/terms" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Terms &amp; Conditions</a>
        {' '}and{' '}
        <a href="/legal/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Privacy Policy</a>.
      </div>
    </div>
  )
}
