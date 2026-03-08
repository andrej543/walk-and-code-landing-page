'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AlertCircle, CreditCard, Loader2 } from 'lucide-react'

import { BillingSummary } from '@/components/billing-summary'
import { Button } from '@/components/ui/button'
import { getCookie } from '@/lib/cookies'
import {
  ApiRequestError,
  BillingSnapshot,
  createBillingCheckout,
  createBillingPortal,
  getBillingStatus,
} from '@/lib/api'
import { getCheckoutUrls, getPortalReturnUrl, shouldAutoLaunchCheckout } from '@/lib/billing'
import { useAuthStore } from '@/store/auth-store'

export default function BillingPage() {
  const router = useRouter()
  const { getIdToken } = useAuthStore()
  const [snapshot, setSnapshot] = useState<BillingSnapshot | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busyAction, setBusyAction] = useState<'checkout' | 'portal' | null>(null)
  const autoLaunchAttempted = useRef(false)

  const getIdTokenFromClient = useCallback(() => {
    return getIdToken() ?? getCookie('wc_id_token')
  }, [getIdToken])

  const openPortal = useCallback(async () => {
    const token = getIdTokenFromClient()
    if (!token) {
      router.replace('/login')
      return
    }

    setError(null)
    setBusyAction('portal')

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
  }, [getIdTokenFromClient, router])

  const startCheckout = useCallback(async () => {
    const token = getIdTokenFromClient()
    if (!token) {
      router.replace('/login')
      return
    }

    setError(null)
    setBusyAction('checkout')

    try {
      const { checkout_url } = await createBillingCheckout(token, getCheckoutUrls())
      window.location.href = checkout_url
    } catch (err) {
      if (err instanceof ApiRequestError && err.status === 409) {
        setBusyAction(null)
        await openPortal()
        return
      }

      setBusyAction(null)
      if (err instanceof ApiRequestError) {
        setError(err.message)
      } else {
        setError('Unable to start Stripe Checkout right now.')
      }
    }
  }, [getIdTokenFromClient, openPortal, router])

  const loadBilling = useCallback(async () => {
    const token = getIdTokenFromClient()
    if (!token) {
      router.replace('/login')
      return
    }

    try {
      const billing = await getBillingStatus(token)
      setSnapshot(billing)

      if (billing.billing_status === 'active' || billing.provisioning_requested_at) {
        router.replace('/onboarding/provisioning')
        return
      }

      if (shouldAutoLaunchCheckout(billing) && !autoLaunchAttempted.current) {
        autoLaunchAttempted.current = true
        await startCheckout()
      }
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setError(err.message)
      } else {
        setError('Unable to load billing status right now.')
      }
    }
  }, [getIdTokenFromClient, router, startCheckout])

  useEffect(() => {
    void loadBilling()
  }, [loadBilling])

  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-lg flex-col justify-center space-y-6 animate-in fade-in duration-500">
      <div className="space-y-3 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-foreground">
          <CreditCard className="h-8 w-8 text-background" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Set up billing</h1>
          <p className="text-sm text-muted-foreground">
            Stripe needs to activate billing before we can provision your workspace.
          </p>
        </div>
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
          <p className="text-sm text-muted-foreground">Checking your billing status...</p>
        </div>
      ) : (
        <>
          <BillingSummary
            snapshot={snapshot}
            busyAction={busyAction}
            onStartCheckout={snapshot.billing_status !== 'grace_period' ? startCheckout : undefined}
            onOpenPortal={snapshot.portal_available ? openPortal : undefined}
          />
          <Button variant="ghost" onClick={() => void loadBilling()} disabled={busyAction !== null}>
            Refresh billing status
          </Button>
        </>
      )}
    </div>
  )
}
