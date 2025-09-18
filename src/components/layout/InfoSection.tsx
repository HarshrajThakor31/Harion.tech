import { ReactNode } from 'react'
import clsx from 'clsx'

interface InfoSectionProps {
  icon?: ReactNode
  title: string
  children: ReactNode
  className?: string
  compact?: boolean
}

export function InfoSection({ icon, title, children, className, compact = false }: InfoSectionProps) {
  return (
    <section className={clsx('rounded-2xl border border-white/40 dark:border-gray-700/30 bg-white/70 dark:bg-gray-800/60 backdrop-blur-sm', compact ? 'p-5' : 'p-6 md:p-7', className)}>
      <header className="flex items-start mb-4">
        {icon && <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white mr-3 shrink-0">{icon}</div>}
        <h2 className="text-lg md:text-xl font-semibold tracking-tight text-gray-900 dark:text-white">{title}</h2>
      </header>
      <div className="text-sm leading-relaxed text-gray-700 dark:text-gray-300 space-y-3">
        {children}
      </div>
    </section>
  )
}

export function PillList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(it => (
        <li key={it} className="px-3 py-1 text-xs font-medium rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">{it}</li>
      ))}
    </ul>
  )
}
