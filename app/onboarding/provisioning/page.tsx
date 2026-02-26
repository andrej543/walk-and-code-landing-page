'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuthStore } from '@/store/auth-store'
import { getInstanceStatus, ApiRequestError } from '@/lib/api'

type Status = 'polling' | 'dns-wait' | 'healthy' | 'error'

export default function ProvisioningPage() {
  const { getIdToken, subdomain } = useAuthStore()
  const [status, setStatus] = useState<Status>('polling')
  const [instanceState, setInstanceState] = useState<string>('pending')
  const [health, setHealth] = useState<string>('starting')
  const [error, setError] = useState<string | null>(null)
  const [frontendUrl, setFrontendUrl] = useState<string | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const poll = useCallback(async () => {
    // Only poll if we are in 'polling' state
    if (status !== 'polling') return

    const token = getIdToken()
    if (!token) {
      setError('Session expired. Please log in again.')
      setStatus('error')
      return
    }

    try {
      const data = await getInstanceStatus(token)
      setInstanceState(data.state)
      setHealth(data.health)

      if (data.health === 'healthy') {
        setFrontendUrl(data.frontend_url)
        setStatus('dns-wait')

        // Stop instance status polling
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }

        // Start polling the frontend URL directly to check DNS readiness
        intervalRef.current = setInterval(async () => {
          try {
            await fetch(data.frontend_url, {
              method: 'HEAD',
              mode: 'no-cors'
            })
            // If fetch succeeds (network error not thrown), DNS is ready
            setStatus('healthy')
            if (intervalRef.current) {
              clearInterval(intervalRef.current)
              intervalRef.current = null
            }
            // Auto-redirect after a short delay
            setTimeout(() => {
              window.location.href = data.frontend_url
            }, 2000)
          } catch {
            // DNS not ready yet, keep polling
            console.log('DNS not ready yet, retrying...')
          }
        }, 10_000)
      }
    } catch (err) {
      if (err instanceof ApiRequestError && err.status === 404) {
        // Instance not found yet — keep polling
        setInstanceState('pending')
        setHealth('starting')
      } else {
        // Don't stop polling for transient errors
        console.error('Polling error:', err)
      }
    }
  }, [getIdToken, status])

  useEffect(() => {
    if (status === 'polling') {
      // Initial poll
      poll()
      // Poll every 10 seconds
      intervalRef.current = setInterval(poll, 10_000)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [poll, status])

  const statusMessage = () => {
    if (status === 'healthy') return 'Your machine is ready!'
    if (status === 'dns-wait') return 'Connecting domain...'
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
                This usually takes 2-3 minutes. Please don&apos;t close this page.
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
              label="Machine provisioning"
              done={instanceState === 'running'}
              active={instanceState === 'pending'}
            />
            <ProgressStep
              label="Services starting"
              done={health === 'healthy' || status === 'dns-wait'}
              active={instanceState === 'running' && health !== 'healthy'}
            />
            <ProgressStep
              label="Connecting domain"
              done={status === 'healthy'}
              active={status === 'dns-wait'}
            />
            <ProgressStep
              label="Ready"
              done={status === 'healthy'}
              active={false}
            />
          </div>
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
