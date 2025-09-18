import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { fetchProject } from '@/lib/apiClient'
import type { Metadata } from 'next'

// Extended project interface with case study content
interface Project {
  id: string
  title: string
  slug: string
  description?: string | null
  status: 'future' | 'ongoing' | 'completed' | 'archived'
  progress?: number | null
  tech_stack?: string[] | null
  demo_url?: string | null
  github_url?: string | null
  // Case study specific fields
  hero_image?: string
  problem?: string
  solution?: string
  timeline?: Array<{
    date: string
    milestone: string
    description: string
  }>
  gallery?: string[]
  features?: string[]
  challenges?: string[]
  outcomes?: string[]
}

interface ProjectPageProps {
  params: {
    slug: string
  }
}

async function getProject(slug: string): Promise<Project | null> {
  try {
  const project = await fetchProject(slug)
    
    // Add mock case study data for demonstration
    const enhancedProject: Project = {
      ...project,
  hero_image: '/api/placeholder/800/400',
      problem: 'This project addresses the challenge of creating efficient and scalable solutions for modern web applications.',
      solution: 'By leveraging cutting-edge technologies and best practices, we developed a comprehensive solution that meets all requirements.',
      timeline: [
        {
          date: '2024-01-01',
          milestone: 'Project Kickoff',
          description: 'Initial planning and requirements gathering'
        },
        {
          date: '2024-02-15',
          milestone: 'Development Start',
          description: 'Core development phase begins'
        },
        {
          date: '2024-04-30',
          milestone: 'Beta Release',
          description: 'First working version for testing'
        }
      ],
  gallery: ['/api/placeholder/400/300', '/api/placeholder/400/300', '/api/placeholder/400/300'],
      features: ['Feature 1', 'Feature 2', 'Feature 3'],
      challenges: ['Challenge 1', 'Challenge 2'],
      outcomes: ['Successful delivery', 'Improved efficiency', 'User satisfaction']
    }
    
    return enhancedProject
  } catch (error) {
    console.error('Error fetching project:', error)
    return null
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params.slug)
  
  if (!project) {
    notFound()
  }

  const getStatusColor = (status: 'future' | 'ongoing' | 'completed' | 'archived') => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'ongoing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'future':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'archived':
        return 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500'
    if (progress >= 50) return 'bg-yellow-500'
    return 'bg-blue-500'
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <Link 
            href="/projects" 
            className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Projects
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-white dark:bg-gray-800">
        {project.hero_image && (
          <div className="relative h-96 w-full">
            <Image
              src={project.hero_image}
              alt={`${project.title} hero image`}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black bg-opacity-40" />
          </div>
        )}
        
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex-1">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  {project.title}
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 mb-8">
                  {project.demo_url && (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
                    >
                      View Live Demo
                    </a>
                  )}
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
                    >
                      View Source
                    </a>
                  )}
                </div>
              </div>
              
              {/* Project Meta */}
              <div className="lg:w-80 bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progress</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(project.progress || 0)}`}
                        style={{ width: `${project.progress || 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="bg-gray-50 dark:bg-gray-800 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Technology Stack</h2>
            <div className="flex flex-wrap gap-3">
              {(project.tech_stack || []).map((tech: string, index: number) => (
                <span
                  key={index}
                  className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      {(project.problem || project.solution) && (
        <section className="bg-white dark:bg-gray-900 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {project.problem && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">The Problem</h2>
                    <div className="prose prose-lg dark:prose-invert">
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>
                  </div>
                )}
                
                {project.solution && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">The Solution</h2>
                    <div className="prose prose-lg dark:prose-invert">
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      {project.features && project.features.length > 0 && (
        <section className="bg-gray-50 dark:bg-gray-800 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Timeline */}
      {project.timeline && project.timeline.length > 0 && (
        <section className="bg-white dark:bg-gray-900 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Development Timeline</h2>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
                <div className="space-y-8">
                  {project.timeline.map((item, index) => (
                    <div key={index} className="relative flex items-start space-x-6">
                      <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center relative z-10">
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {item.milestone}
                          </h3>
                          <span className="text-sm text-gray-500 dark:text-gray-400 mt-1 sm:mt-0">
                            {item.date}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 mt-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="bg-gray-50 dark:bg-gray-800 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Project Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.gallery.map((image, index) => (
                  <div key={index} className="relative aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                    <Image
                      src={image}
                      alt={`${project.title} screenshot ${index + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Challenges & Outcomes */}
      {(project.challenges && project.challenges.length > 0) || (project.outcomes && project.outcomes.length > 0) && (
        <section className="bg-white dark:bg-gray-900 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {project.challenges && project.challenges.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Challenges</h2>
                    <ul className="space-y-3">
                      {project.challenges.map((challenge, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="flex-shrink-0 w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                          <p className="text-gray-600 dark:text-gray-300">{challenge}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {project.outcomes && project.outcomes.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Outcomes</h2>
                    <ul className="space-y-3">
                      {project.outcomes.map((outcome, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                          <p className="text-gray-600 dark:text-gray-300">{outcome}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  try {
    const project = await fetchProject(params.slug)
    return {
      title: `${project.title} – Harion Labs Project`,
      description: project.description?.slice(0, 200) || 'Project case study at Harion Labs',
      openGraph: {
        title: `${project.title} – Harion Labs`,
        description: project.description?.slice(0, 200) || 'Project case study at Harion Labs',
        type: 'article',
        url: `https://harionlabs.dev/projects/${project.slug}`,
      },
      twitter: {
        card: 'summary_large_image',
        title: `${project.title} – Harion Labs`,
        description: project.description?.slice(0, 200) || 'Project case study at Harion Labs'
      }
    }
  } catch {
    return {
      title: 'Project – Harion Labs',
      description: 'Engineering project at Harion Labs'
    }
  }
}