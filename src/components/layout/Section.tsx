import { ReactNode } from 'react'
import clsx from 'clsx'

interface SectionProps {
  children: ReactNode
  className?: string
  padded?: boolean
  divider?: boolean
  id?: string
  as?: keyof JSX.IntrinsicElements
}

export function Section({ children, className, padded = true, divider = false, id, as: Tag = 'section' }: SectionProps) {
  return (
    <Tag
      id={id}
      className={clsx(
        'relative',
        padded && 'py-12 sm:py-16 lg:py-24',
        divider && 'border-t border-[var(--color-border)]',
        className
      )}
    >
      {children}
    </Tag>
  )
}
