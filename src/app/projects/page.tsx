import Link from 'next/link'
import ProjectCard from '../../components/ProjectCard'
import { fetchProjects } from '@/lib/apiClient'

export const revalidate = 60

export default async function ProjectsPage() {
  const projects = await fetchProjects()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-block mb-6">
            <button className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium">
              ← Back to Hub
            </button>
          </Link>
          <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Projects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A collection of engineering experiments, products, and systems I've built
          </p>
        </div>

        {/* Projects Grid */}
  {projects.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📂</div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
              No projects yet
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Check back soon for new projects and experiments.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </div>
        )}

        {/* Summary Stats */}
        {projects.length > 0 && (
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {projects.filter(p => p.status === 'ongoing').length}
              </div>
              <div className="text-gray-600 dark:text-gray-300">Ongoing Projects</div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                {projects.filter(p => p.status === 'completed').length}
              </div>
              <div className="text-gray-600 dark:text-gray-300">Completed</div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-lg">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                {projects.filter(p => p.status === 'future').length}
              </div>
              <div className="text-gray-600 dark:text-gray-300">Future</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}