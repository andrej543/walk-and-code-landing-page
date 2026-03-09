import { getBillingStatus, getInstanceStatus, getUserProfile } from '@/lib/api'
import { isValidRedirectUrl } from '@/lib/cookies'

/**
 * Determines where an authenticated user should be redirected
 * based on their billing status and instance health.
 */
export async function determineAuthDestination(idToken: string, redirectParam?: string | null): Promise<string> {
  try {
    const [profile, billing] = await Promise.all([
      getUserProfile(idToken),
      getBillingStatus(idToken),
    ])

    if (billing.billing_status !== 'active') {
      return '/settings/billing'
    }

    try {
      const instance = await getInstanceStatus(idToken)

      if (instance.health === 'healthy') {
        if (redirectParam && isValidRedirectUrl(redirectParam)) {
          return redirectParam
        }
        return instance.frontend_url || `https://${profile.subdomain}.walkandcode.com`
      }
    } catch {
      // Instance not ready yet, fall back to provisioning
    }

    return '/onboarding/provisioning'
  } catch (err) {
    console.error('Error determining auth destination:', err)
    return '/login'
  }
}
