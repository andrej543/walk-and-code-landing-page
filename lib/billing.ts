import type { BillingSnapshot, BillingStatus } from '@/lib/api'

export function getAppBaseUrl(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin
  }

  return process.env.NEXT_PUBLIC_APP_URL || 'https://walkandcode.com'
}

export function getCheckoutUrls() {
  const baseUrl = getAppBaseUrl()

  return {
    success_url: `${baseUrl}/billing/success`,
    cancel_url: `${baseUrl}/billing/cancel`,
  }
}

export function getPortalReturnUrl() {
  return `${getAppBaseUrl()}/settings/billing`
}

export function formatUnixTimestamp(value: number | null): string | null {
  if (!value) return null

  return new Date(value * 1000).toLocaleString()
}

export function shouldShowWorkspaceCta(snapshot: BillingSnapshot): boolean {
  return snapshot.access_allowed && snapshot.billing_status !== 'blocked'
}

export function shouldAutoLaunchCheckout(snapshot: BillingSnapshot): boolean {
  return (
    snapshot.billing_status === 'no_subscription' ||
    snapshot.billing_status === 'checkout_pending' ||
    snapshot.billing_status === 'blocked'
  )
}

export function getBillingCopy(status: BillingStatus): {
  title: string
  description: string
  tone: 'default' | 'warning' | 'danger' | 'success'
} {
  switch (status) {
    case 'active':
      return {
        title: 'Billing is active',
        description: 'Your subscription is active and provisioning can continue.',
        tone: 'success',
      }
    case 'checkout_pending':
      return {
        title: 'Checkout in progress',
        description: 'Finish Stripe Checkout to activate billing and start provisioning.',
        tone: 'default',
      }
    case 'grace_period':
      return {
        title: 'Payment issue detected',
        description: 'Update your payment method within 3 days to avoid losing access.',
        tone: 'warning',
      }
    case 'canceled':
      return {
        title: 'Subscription canceled',
        description: 'Re-subscribe within 3 days to keep access before billing is blocked.',
        tone: 'warning',
      }
    case 'blocked':
      return {
        title: 'Billing is inactive',
        description: 'Restart your subscription to regain access.',
        tone: 'danger',
      }
    case 'no_subscription':
    default:
      return {
        title: 'Start your subscription',
        description: 'Complete checkout in Stripe before we provision your workspace.',
        tone: 'default',
      }
  }
}
