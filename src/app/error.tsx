"use client"
import { useEffect } from 'react'

export default function RootError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error) }, [error])
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4">Unexpected Error</h1>
        <p className="text-sm text-[color:var(--color-text-secondary)] mb-6">An error occurred while loading this page. Try again.</p>
        <button onClick={() => reset()} className="px-6 py-3 rounded-full bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-accent)]">Retry</button>
      </div>
    </div>
  )
}
