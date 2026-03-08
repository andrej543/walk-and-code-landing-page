'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AlertCircle, Loader2 } from 'lucide-react'

import { BillingSummary } from '@/components/billing-summary'
import { Button } from '@/components/ui/button'
import {
  ApiRequestError,
  BillingSnapshot,
  createBillingCheckout,
  createBillingPortal,
  getBillingStatus,
  getInstanceStatus,
} from '@/lib/api'
import { getCheckoutUrls, getPortalReturnUrl, shouldShowWorkspaceCta } from '@/lib/billing'
import { getCookie } from '@/lib/cookies'
import { useAuthStore } from '@/store/auth-store'

const MAX_POLL_ATTEMPTS = 8

export function BillingReturnState({
  mode,
}: {
  mode: 'success' | 'cancel'
}) {
  const router = useRouter()
  const { getIdToken } = useAuthStore()
  const [snapshot, setSnapshot] = useState<BillingSnapshot | null>(null)
  const [workspaceUrl, setWorkspaceUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busyAction, setBusyAction] = useState<'checkout' | 'portal' | null>(null)
  const pollAttemptsRef = useRef(0)
  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearPollTimer = useCallback(() => {
    if (pollTimerRef.current) {
      clearTimeout(pollTimerRef.current)
      pollTimerRef.current = null
    }
  }, [])

  const getIdTokenFromClient = useCallback(() => {
    return getIdToken() ?? getCookie('wc_id_token')
  }, [getIdToken])

  const loadWorkspaceUrl = useCallback(async (token: string, billing: BillingSnapshot) => {
    if (!shouldShowWorkspaceCta(billing)) {
      setWorkspaceUrl(null)
      return
    }

    try {
      const instance = await getInstanceStatus(token)
      setWorkspaceUrl(instance.frontend_url)
    } catch {
      setWorkspaceUrl(null)
    }
  }, [])

  const loadBilling = useCallback(
    async (allowPolling: boolean) => {
      const token = getIdTokenFromClient()
      if (!token) {
        setError('Please sign in again to continue.')
        return
      }

      try {
        const billing = await getBillingStatus(token)
        setSnapshot(billing)
        await loadWorkspaceUrl(token, billing)

        if (billing.billing_status === 'active' || billing.provisioning_requested_at) {
          clearPollTimer()
          router.replace('/onboarding/provisioning')
          return
        }

        if (
          allowPolling &&
          pollAttemptsRef.current < MAX_POLL_ATTEMPTS &&
          (billing.billing_status === 'checkout_pending' || mode === 'success')
        ) {
          pollAttemptsRef.current += 1
          clearPollTimer()
          pollTimerRef.current = setTimeout(() => {
            void loadBilling(true)
          }, 2_500)
        } else {
          clearPollTimer()
        }
      } catch (err) {
        clearPollTimer()
        if (err instanceof ApiRequestError) {
          setError(err.message)
        } else {
          setError('Unable to refresh billing right now.')
        }
      }
    },
    [clearPollTimer, getIdTokenFromClient, loadWorkspaceUrl, mode, router]
  )

  useEffect(() => {
    void loadBilling(true)

    return () => {
      clearPollTimer()
    }
  }, [clearPollTimer, loadBilling])

  const startCheckout = useCallback(async () => {
    const token = getIdTokenFromClient()
    if (!token) {
      setError('Please sign in again to restart checkout.')
      return
    }

    setBusyAction('checkout')
    setError(null)

    try {
      const { checkout_url } = await createBillingCheckout(token, getCheckoutUrls())
      window.location.href = checkout_url
    } catch (err) {
      setBusyAction(null)
      if (err instanceof ApiRequestError) {
        setError(err.message)
      } else {
        setError('Unable to start Stripe Checkout right now.')
      }
    }
  }, [getIdTokenFromClient])

  const openPortal = useCallback(async () => {
    const token = getIdTokenFromClient()
    if (!token) {
      setError('Please sign in again to open the billing portal.')
      return
    }

    setBusyAction('portal')
    setError(null)

    try {
      const { portal_url } = await createBillingPortal(token, {
        return_url: getPortalReturnUrl(),
      })
      window.location.href = portal_url
    } catch (err) {
      setBusyAction(null)
      if (err instanceof ApiRequestError) {
        setError(err.message)
      } else {
        setError('Unable to open the billing portal right now.')
      }
    }
  }, [getIdTokenFromClient])

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center gap-6 px-4 py-10">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">
          {mode === 'success' ? 'Finishing your subscription' : 'Checkout not completed'}
        </h1>
        <p className="text-sm text-muted-foreground">
          {mode === 'success'
            ? 'We are waiting for Stripe billing to become active before provisioning starts.'
            : 'You can retry checkout or manage billing after we refresh your latest billing state.'}
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {!snapshot ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-8 text-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Refreshing billing status...</p>
        </div>
      ) : (
        <>
          <BillingSummary
            snapshot={snapshot}
            workspaceUrl={workspaceUrl}
            busyAction={busyAction}
            onStartCheckout={snapshot.billing_status !== 'active' ? startCheckout : undefined}
            onOpenPortal={snapshot.portal_available ? openPortal : undefined}
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" onClick={() => void loadBilling(false)} disabled={busyAction !== null}>
              Refresh billing status
            </Button>
            <Button variant="ghost" onClick={() => router.push('/settings/billing')}>
              Go to billing settings
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
