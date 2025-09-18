"use client"
import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { Variants } from 'framer-motion'

interface MotionWrapperProps {
  children: ReactNode
  className?: string
  variants?: Variants
  initial?: string
  whileInView?: string
  viewport?: { once?: boolean; amount?: number }
}

export function MotionDiv({ children, className, variants, initial, whileInView, viewport }: MotionWrapperProps) {
  return (
    <motion.div 
      className={className}
      variants={variants}
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
    >
      {children}
    </motion.div>
  )
}