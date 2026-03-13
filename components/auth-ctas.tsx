'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'
import { useAuthStore } from '@/store/auth-store'
import { getCookie } from '@/lib/cookies'
import { determineAuthDestination } from '@/lib/auth-routing'

export function AuthRedirect() {
  const { getIdToken } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    const token = getIdToken() ?? getCookie('wc_id_token')
    if (token) {
      // If there's a token, try to find where to redirect them
      determineAuthDestination(token).then((destination) => {
        // If determineAuthDestination returns /login, it means token was invalid/stale
        if (destination !== '/login') {
          window.location.href = destination
        } else {
          useAuthStore.getState().clearTokens()
        }
      }).catch(() => {
        // Ignored
      })
    }
  }, [getIdToken])

  return null
}

export function HeaderCTAs() {
  const { getIdToken, id_token } = useAuthStore()
  const [hasToken, setHasToken] = useState<boolean>(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const token = getIdToken() ?? getCookie('wc_id_token')
    setHasToken(!!token)
  }, [getIdToken, id_token])

  if (!mounted) {
    return (
      <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
        <a href="/about">
          <Button size="sm" variant="ghost" className="px-2 sm:px-3">About</Button>
        </a>
        <a href="/pricing">
          <Button size="sm" variant="ghost" className="px-2 sm:px-3">Pricing</Button>
        </a>
        <Button size="sm" variant="outline" className="opacity-50 px-3 sm:px-4">Login</Button>
        <Button size="sm" className="opacity-50 px-3 sm:px-4">Sign up</Button>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
      <a href="/about">
        <Button size="sm" variant="ghost" className="px-2 sm:px-3">About</Button>
      </a>
      <a href="/pricing">
        <Button size="sm" variant="ghost" className="px-2 sm:px-3">Pricing</Button>
      </a>
      {hasToken ? (
        <a href="/login">
          <Button size="sm" className="px-3 sm:px-4">Open Workspace</Button>
        </a>
      ) : (
        <>
          <a href="/login">
            <Button size="sm" variant="ghost" className="px-2 sm:px-3">Login</Button>
          </a>
          <a href="/onboarding/auth">
            <Button size="sm" className="px-3 sm:px-4">Sign up</Button>
          </a>
        </>
      )}
    </div>
  )
}

export function HeroCTA() {
  const { getIdToken, id_token } = useAuthStore()
  const [hasToken, setHasToken] = useState<boolean>(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const token = getIdToken() ?? getCookie('wc_id_token')
    setHasToken(!!token)
  }, [getIdToken, id_token])

  if (!mounted) {
    return (
      <Button size="lg" className="px-8 opacity-50">
        Start Coding
      </Button>
    )
  }

  return (
    <a href={hasToken ? "/login" : "/onboarding/auth"}>
      <Button size="lg" className="px-8">
        {hasToken ? "Open Workspace" : "Start Coding"}
      </Button>
    </a>
  )
}
