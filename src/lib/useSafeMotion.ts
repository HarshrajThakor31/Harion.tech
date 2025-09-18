"use client"
import { useEffect, useState } from 'react'
import { Variants } from 'framer-motion'

export function useReducedMotionPref(): boolean {
  const [prefers, setPrefers] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setPrefers(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return prefers
}

export function useSafeMotionVariants(variants: Variants): Variants {
  const reduced = useReducedMotionPref()
  if (reduced) {
    return { hidden: { opacity: 0 }, show: { opacity: 1 } }
  }
  return variants
}
