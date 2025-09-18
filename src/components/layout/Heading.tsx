import { ReactNode } from 'react'
import clsx from 'clsx'

interface HeadingProps {
  level?: 1 | 2 | 3 | 4 | 5 | 6
  children: ReactNode
  className?: string
  subtle?: boolean
  align?: 'left' | 'center' | 'right'
}

export function Heading({ level = 2, children, className, subtle = false, align = 'left' }: HeadingProps) {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements
  const base = {
    1: 'text-[length:var(--font-size-h1)] font-bold tracking-tight',
    2: 'text-[length:var(--font-size-h2)] font-semibold tracking-tight',
    3: 'text-[length:var(--font-size-h3)] font-semibold',
    4: 'text-xl font-semibold',
    5: 'text-lg font-medium',
    6: 'text-base font-medium'
  }[level]
  return (
    <Tag
      className={clsx(
        base,
        subtle ? 'text-[color:var(--color-text-secondary)]' : 'text-[color:var(--color-text)]',
        align === 'center' && 'text-center mx-auto',
        align === 'right' && 'text-right ml-auto',
        'leading-tight',
        className
      )}
    >
      {children}
    </Tag>
  )
}
