import { ReactNode } from 'react'
import clsx from 'clsx'

interface StackProps {
  children: ReactNode
  className?: string
  gap?: 1|2|3|4|5|6|7|8|9|10
  as?: keyof JSX.IntrinsicElements
  direction?: 'col' | 'row'
  align?: 'start' | 'center' | 'end'
  justify?: 'start' | 'center' | 'end' | 'between'
}

export function Stack({ children, className, gap = 4, as: Tag = 'div', direction='col', align='start', justify='start' }: StackProps) {
  return (
    <Tag
      className={clsx(
        'flex',
        direction === 'col' ? 'flex-col' : 'flex-row flex-wrap',
        gap && `gap-${gap}`,
        align && {
          start: 'items-start',
          center: 'items-center',
          end: 'items-end'
        }[align],
        justify && {
          start: 'justify-start',
          center: 'justify-center',
          end: 'justify-end',
          between: 'justify-between'
        }[justify],
        className
      )}
    >
      {children}
    </Tag>
  )
}
