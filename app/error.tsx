// src/app/error.tsx  — Runtime error boundary
'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { RefreshCw, Home } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log to your error tracking service (e.g. Sentry)
    console.error('Runtime error:', error)
  }, [error])

  return (
    <div className="pt-16 min-h-screen bg-hero-gradient flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl">⚠️</span>
        </div>

        <h1 className="font-display text-3xl font-bold text-white mb-3">
          Something went wrong
        </h1>
        <p className="text-slate-DEFAULT mb-8">
          An unexpected error occurred. Please try refreshing the page.
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <button onClick={reset} className="btn-primary">
            <RefreshCw size={15} /> Try again
          </button>
          <Link href="/" className="btn-secondary">
            <Home size={15} /> Go home
          </Link>
        </div>

        {process.env.NODE_ENV === 'development' && error.message && (
          <div className="mt-8 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-left">
            <p className="text-xs font-mono text-red-400 break-all">{error.message}</p>
          </div>
        )}
      </div>
    </div>
  )
}
