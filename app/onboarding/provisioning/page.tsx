'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuthStore } from '@/store/auth-store'
import { getBillingStatus, getInstanceStatus, ApiRequestError } from '@/lib/api'
import { getCookie } from '@/lib/cookies'

type Status = 'billing' | 'provisioning' | 'healthy' | 'error'

export default function ProvisioningPage() {
  const { getIdToken, subdomain } = useAuthStore()
  const [status, setStatus] = useState<Status>('billing')
  const [instanceState, setInstanceState] = useState<string>('not_provisioned')
  const [health, setHealth] = useState<string>('not_provisioned')
  const [error, setError] = useState<string | null>(null)
  const [frontendUrl, setFrontendUrl] = useState<string | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const getIdTokenFromClient = useCallback(() => {
    return getIdToken() ?? getCookie('wc_id_token')
  }, [getIdToken])

  const poll = useCallback(async () => {
    const token = getIdTokenFromClient()
    if (!token) {
      setError('Session expired. Please log in again.')
      setStatus('error')
      return
    }

    try {
      const billing = await getBillingStatus(token)

      if (billing.billing_status !== 'active' && !billing.provisioning_requested_at) {
        setStatus('billing')
        setError(null)
        return
      }

      setStatus('provisioning')
      setError(null)

      const data = await getInstanceStatus(token)
      setInstanceState(data.state)
      setHealth(data.health)

      if (data.health === 'healthy' && data.frontend_url) {
        setFrontendUrl(data.frontend_url)
        setStatus('healthy')

        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }

        setTimeout(() => {
          window.location.href = data.frontend_url as string
        }, 1500)
      }
    } catch (err) {
      if (err instanceof ApiRequestError && err.status === 404) {
        setStatus('provisioning')
        setInstanceState('not_provisioned')
        setHealth('not_provisioned')
      } else {
        console.error('Polling error:', err)
      }
    }
  }, [getIdTokenFromClient])

  useEffect(() => {
    if (status === 'healthy' || status === 'error') {
      return
    }

    void poll()

    const delay = status === 'billing' ? 2_500 : 10_000
    intervalRef.current = setInterval(() => {
      void poll()
    }, delay)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [poll, status])

  const statusMessage = () => {
    if (status === 'healthy') return 'Your machine is ready!'
    if (status === 'billing') return 'Waiting for billing activation...'
    if (instanceState === 'not_provisioned') return 'Provisioning has not started yet...'
    if (instanceState === 'pending') return 'Setting up your machine...'
    if (instanceState === 'running' && health === 'starting') return 'Starting services...'
    if (health === 'degraded') return 'Almost there...'
    return 'Setting up your machine...'
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in duration-500">
      {status === 'error' ? (
        <>
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-900/20">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">Something went wrong</h1>
            <p className="text-muted-foreground">{error}</p>
          </div>
          <Button variant="outline" onClick={() => window.location.href = '/login'}>
            Go to login
          </Button>
        </>
      ) : status === 'healthy' ? (
        <>
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/20">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">Your machine is ready!</h1>
            <p className="text-muted-foreground">
              Redirecting to{' '}
              <span className="font-mono text-foreground">{subdomain}.walkandcode.com</span>
            </p>
          </div>
          {frontendUrl && (
            <Button onClick={() => window.location.href = frontendUrl}>
              Go to your machine
            </Button>
          )}
        </>
      ) : (
        <>
          <div className="space-y-6">
            <div className="flex items-center justify-center">
              <Loader2 className="w-12 h-12 animate-spin text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold">{statusMessage()}</h1>
              <p className="text-muted-foreground">
                {status === 'billing'
                  ? 'Stripe webhooks are still syncing your billing state. We will continue automatically.'
                  : 'This usually takes 2-3 minutes. Please don&apos;t close this page.'}
              </p>
            </div>
          </div>

          {/* Progress indicator */}
          <div className="w-full max-w-xs space-y-3">
            <ProgressStep
              label="Account created"
              done={true}
            />
            <ProgressStep
              label="Billing active"
              done={status !== 'billing'}
              active={status === 'billing'}
            />
            <ProgressStep
              label="Machine provisioning"
              done={instanceState === 'running' || health === 'healthy'}
              active={status === 'provisioning' && (instanceState === 'pending' || instanceState === 'not_provisioned')}
            />
            <ProgressStep
              label="Services starting"
              done={health === 'healthy'}
              active={instanceState === 'running' && health !== 'healthy'}
            />
            <ProgressStep
              label="Ready"
              done={false}
              active={false}
            />
          </div>

          {status === 'billing' && (
            <Button variant="outline" onClick={() => window.location.href = '/settings/billing'}>
              Manage billing
            </Button>
          )}
        </>
      )}
    </div>
  )
}

function ProgressStep({ label, done, active }: { label: string; done: boolean; active?: boolean }) {
  return (
    <div className="flex items-center gap-3 text-left">
      <div className="shrink-0">
        {done ? (
          <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4 text-white" />
          </div>
        ) : active ? (
          <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          </div>
        ) : (
          <div className="w-6 h-6 rounded-full border-2 border-border" />
        )}
      </div>
      <span className={done ? 'text-sm text-foreground' : active ? 'text-sm text-foreground' : 'text-sm text-muted-foreground'}>
        {label}
      </span>
    </div>
  )
}
