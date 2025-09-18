import { ReactNode } from 'react'
import clsx from 'clsx'

interface ContainerProps {
  children: ReactNode
  className?: string
  width?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  as?: keyof JSX.IntrinsicElements
}

const widthMap = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-5xl',
  xl: 'max-w-7xl',
  full: 'w-full'
}

export function Container({ children, className, width = 'xl', as: Tag = 'div' }: ContainerProps) {
  return (
    <Tag className={clsx('mx-auto px-4 sm:px-6 lg:px-8', widthMap[width], className)}>
      {children}
    </Tag>
  )
}
