'use client'

import { AlertCircle, CheckCircle2, CreditCard, ExternalLink, Loader2 } from 'lucide-react'

import type { BillingSnapshot } from '@/lib/api'
import { formatUnixTimestamp, getBillingCopy } from '@/lib/billing'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Tone = ReturnType<typeof getBillingCopy>['tone']

function toneClasses(tone: Tone) {
  if (tone === 'success') {
    return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100'
  }

  if (tone === 'warning') {
    return 'border-amber-500/30 bg-amber-500/10 text-amber-100'
  }

  if (tone === 'danger') {
    return 'border-red-500/30 bg-red-500/10 text-red-100'
  }

  return 'border-border bg-card text-foreground'
}

function ToneIcon({ tone }: { tone: Tone }) {
  if (tone === 'success') return <CheckCircle2 className="h-5 w-5" />
  if (tone === 'warning' || tone === 'danger') return <AlertCircle className="h-5 w-5" />
  return <CreditCard className="h-5 w-5" />
}

export function BillingSummary({
  snapshot,
  workspaceUrl,
  busyAction,
  onStartCheckout,
  onOpenPortal,
}: {
  snapshot: BillingSnapshot
  workspaceUrl?: string | null
  busyAction?: 'checkout' | 'portal' | null
  onStartCheckout?: () => void
  onOpenPortal?: () => void
}) {
  const copy = getBillingCopy(snapshot.billing_status)

  return (
    <div className="space-y-4">
      <div className={cn('rounded-2xl border p-5', toneClasses(copy.tone))}>
        <div className="flex items-start gap-3">
          <div className="mt-0.5 shrink-0">
            <ToneIcon tone={copy.tone} />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold">{copy.title}</h2>
            <p className="text-sm text-current/80">{copy.description}</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border bg-card p-5">
        <dl className="space-y-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">Billing status</dt>
            <dd className="font-medium">{snapshot.billing_status}</dd>
          </div>
          {snapshot.stripe_subscription_status && (
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Stripe status</dt>
              <dd className="font-medium">{snapshot.stripe_subscription_status}</dd>
            </div>
          )}
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">Access allowed</dt>
            <dd className="font-medium">{snapshot.access_allowed ? 'Yes' : 'No'}</dd>
          </div>
          {snapshot.current_period_end && (
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Current period end</dt>
              <dd className="font-medium">{formatUnixTimestamp(snapshot.current_period_end)}</dd>
            </div>
          )}
          {snapshot.grace_period_end && (
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Grace period end</dt>
              <dd className="font-medium">{formatUnixTimestamp(snapshot.grace_period_end)}</dd>
            </div>
          )}
          {snapshot.last_event_type && (
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Last billing event</dt>
              <dd className="font-medium">{snapshot.last_event_type}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        {onStartCheckout && (
          <Button onClick={onStartCheckout} disabled={busyAction !== null} className="flex-1">
            {busyAction === 'checkout' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Redirecting to Stripe...
              </>
            ) : (
              'Start checkout'
            )}
          </Button>
        )}

        {onOpenPortal && (
          <Button
            variant="outline"
            onClick={onOpenPortal}
            disabled={busyAction !== null}
            className="flex-1"
          >
            {busyAction === 'portal' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Opening portal...
              </>
            ) : (
              'Manage billing'
            )}
          </Button>
        )}

        {workspaceUrl && (
          <Button asChild variant="ghost" className="flex-1">
            <a href={workspaceUrl}>
              Open workspace
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        )}
      </div>
    </div>
  )
}
