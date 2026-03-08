'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { AlertCircle, CreditCard, Loader2 } from 'lucide-react'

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

export default function SettingsBillingPage() {
  const { getIdToken, clearTokens } = useAuthStore()
  const [snapshot, setSnapshot] = useState<BillingSnapshot | null>(null)
  const [workspaceUrl, setWorkspaceUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busyAction, setBusyAction] = useState<'checkout' | 'portal' | null>(null)

  const getIdTokenFromClient = useCallback(() => {
    return getIdToken() ?? getCookie('wc_id_token')
  }, [getIdToken])

  const loadBilling = useCallback(async () => {
    const token = getIdTokenFromClient()
    if (!token) {
      setError('Please sign in again to manage billing.')
      setSnapshot(null)
      return
    }

    setError(null)

    try {
      const billing = await getBillingStatus(token)
      setSnapshot(billing)

      if (shouldShowWorkspaceCta(billing)) {
        try {
          const instance = await getInstanceStatus(token)
          setWorkspaceUrl(instance.frontend_url)
        } catch {
          setWorkspaceUrl(null)
        }
      } else {
        setWorkspaceUrl(null)
      }
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setError(err.message)
      } else {
        setError('Unable to load billing status right now.')
      }
    }
  }, [getIdTokenFromClient])

  useEffect(() => {
    void loadBilling()
  }, [loadBilling])

  const startCheckout = useCallback(async () => {
    const token = getIdTokenFromClient()
    if (!token) {
      setError('Please sign in again to restart your subscription.')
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
      setError('Please sign in again to manage billing.')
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
    <div className="min-h-screen bg-background px-4 py-10">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-foreground">
              <CreditCard className="h-6 w-6 text-background" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Billing</h1>
              <p className="text-sm text-muted-foreground">
                Manage your Stripe subscription, payment method, and access state.
              </p>
            </div>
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
            <p className="text-sm text-muted-foreground">Loading your billing status...</p>
          </div>
        ) : (
          <BillingSummary
            snapshot={snapshot}
            workspaceUrl={workspaceUrl}
            busyAction={busyAction}
            onStartCheckout={snapshot.billing_status !== 'active' ? startCheckout : undefined}
            onOpenPortal={snapshot.portal_available ? openPortal : undefined}
          />
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="outline" onClick={() => void loadBilling()} disabled={busyAction !== null}>
            Refresh billing status
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              clearTokens()
              window.location.href = '/login'
            }}
          >
            Sign out
          </Button>
          <Button asChild variant="ghost">
            <Link href="/">Back home</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
