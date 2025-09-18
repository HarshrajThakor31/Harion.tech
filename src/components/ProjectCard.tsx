import Link from 'next/link'
import clsx from 'clsx'

interface Project {
  id: string
  title: string
  slug: string
  description?: string | null
  tech_stack?: string[] | null
  status: 'future' | 'ongoing' | 'completed' | 'archived'
  progress?: number | null
  demo_url?: string | null
  github_url?: string | null
}

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const {
    title,
    slug,
  description = '',
  tech_stack = [],
    status,
  progress = 0,
    demo_url,
    github_url
  } = project
  const statusStyles: Record<string,string> = {
    completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    ongoing: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    future: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    archived: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500'
    if (progress >= 50) return 'bg-yellow-500'
    return 'bg-blue-500'
  }

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength).trim() + '...'
  }

  return (
    <article className="group relative flex flex-col h-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200">
      <div className="relative h-32 bg-[var(--grad-primary)]">
        <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ background: 'var(--grad-accent)' }} />
        <span className={clsx('absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-medium capitalize backdrop-blur-sm', statusStyles[status])}>{status}</span>
        <span className="absolute top-3 right-3 text-[11px] font-medium bg-[var(--color-surface-alt)]/70 text-[color:var(--color-text-secondary)] px-2 py-1 rounded-full">{progress}%</span>
      </div>
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-lg font-semibold mb-2 text-[color:var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
          <Link href={`/projects/${slug}`}>{title}</Link>
        </h3>
        <p className="text-sm text-[color:var(--color-text-secondary)] mb-4 line-clamp-3 flex-1">
          {truncateText(description || '', 140)}
        </p>
        {tech_stack && tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {tech_stack.slice(0,4).map((tech,i)=>(
              <span key={i} className="px-2 py-1 rounded-md text-[10px] font-medium bg-[var(--color-surface-alt)] text-[color:var(--color-text-secondary)]">{tech}</span>
            ))}
            {tech_stack.length > 4 && (
              <span className="px-2 py-1 rounded-md text-[10px] font-medium bg-[var(--color-surface-alt)] text-[color:var(--color-text-secondary)]">+{tech_stack.length - 4}</span>
            )}
          </div>
        )}
        <div className="mb-4">
          <div className="h-2 w-full rounded-full bg-[var(--color-surface-alt)] overflow-hidden">
            <div className={clsx('h-full rounded-full transition-all duration-500', getProgressColor(progress || 0))} style={{ width: `${progress || 0}%` }} />
          </div>
        </div>
        <div className="mt-auto flex justify-between items-center text-xs font-medium pt-2 border-t border-[var(--color-border)]">
          <div className="flex gap-3">
            {demo_url && (
              <a href={demo_url} target="_blank" rel="noopener noreferrer" className="text-[color:var(--color-primary)] hover:underline">Demo</a>
            )}
            {github_url && (
              <a href={github_url} target="_blank" rel="noopener noreferrer" className="text-[color:var(--color-text-secondary)] hover:text-[color:var(--color-text)]">GitHub</a>
            )}
          </div>
          <Link href={`/projects/${slug}`} className="text-[color:var(--color-primary)] hover:underline">Details →</Link>
        </div>
      </div>
    </article>
  )
}