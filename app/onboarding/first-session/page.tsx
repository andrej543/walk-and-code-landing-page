'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function FirstSessionPage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/onboarding/auth')
  }, [router])

  return null
}
