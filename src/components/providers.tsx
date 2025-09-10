'use client'

import { useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { initPostHog } from '@/lib/posthog'

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initPostHog()
  }, [])

  return (
    <>
      {children}
      <Analytics />
    </>
  )
}
