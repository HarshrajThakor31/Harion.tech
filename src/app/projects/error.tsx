"use client"
import { useEffect } from 'react'

export default function ProjectsError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(()=>{ console.error('Projects error', error)}, [error])
  return (
    <div className="py-24 text-center">
      <h2 className="text-xl font-semibold mb-3">Projects Failed to Load</h2>
      <p className="text-sm text-[color:var(--color-text-secondary)] mb-5">There was a problem fetching project data.</p>
      <button onClick={() => reset()} className="px-5 py-2 rounded-full bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-accent)]">Retry</button>
    </div>
  )
}
