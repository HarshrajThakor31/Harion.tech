import { ReactNode } from 'react'
import clsx from 'clsx'

interface CardProps {
  children: ReactNode
  className?: string
  interactive?: boolean
  as?: keyof JSX.IntrinsicElements
}

export function Card({ children, className, interactive = false, as: Tag = 'div' }: CardProps) {
  return (
    <Tag
      className={clsx(
        'relative bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6 shadow-sm',
        'transition-all duration-[var(--dur-base)] ease-[var(--ease-standard)]',
        interactive && 'hover:shadow-lg hover:-translate-y-1',
        className
      )}
    >
      {children}
    </Tag>
  )
}
