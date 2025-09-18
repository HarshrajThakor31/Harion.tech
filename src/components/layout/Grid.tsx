import { ReactNode } from 'react'
import clsx from 'clsx'

interface GridProps {
  children: ReactNode
  className?: string
  cols?: 1|2|3|4|5|6
  md?: 1|2|3|4|5|6
  lg?: 1|2|3|4|5|6
  gap?: 2|4|6|8|10
  as?: keyof JSX.IntrinsicElements
}

export function Grid({ children, className, cols=1, md, lg, gap=6, as: Tag = 'div' }: GridProps) {
  return (
    <Tag
      className={clsx(
        'grid',
        `grid-cols-${cols}`,
        md && `md:grid-cols-${md}`,
        lg && `lg:grid-cols-${lg}`,
        gap && `gap-${gap}`,
        className
      )}
    >
      {children}
    </Tag>
  )
}
