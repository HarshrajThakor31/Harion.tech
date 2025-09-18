'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'
import ProjectForm from '@/components/ProjectForm'
import { getUser, isAdmin } from '@/lib/auth'
import { fetchProjects as getProjects, Project as ApiProject } from '@/lib/apiClient'
import { adminCreateProject, adminUpdateProject, adminDeleteProject } from '@/lib/server/adminProjects'
import { useToast } from '@/components/ToastProvider'

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ApiProject[]>([])
  const [loading, setLoading] = useState(true)
  const [authLoading, setAuthLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingProject, setEditingProject] = useState<ApiProject | null>(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { showToast } = useToast()

  // Check for action=new parameter and open form
  useEffect(() => {
    const action = searchParams.get('action')
    if (action === 'new') {
      setShowForm(true)
      // Remove the query parameter from URL without triggering a reload
      router.replace('/admin/projects', { scroll: false })
    }
  }, [searchParams, router])

  // Authentication check
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await getUser()
        if (!user || !isAdmin(user.email)) {
          router.push('/login')
          return
        }
        setAuthLoading(false)
      } catch {
        router.push('/login')
      }
    }

    checkAuth()
  }, [router])

  // Toast logic now provided by ToastProvider

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true)
      const data = await getProjects()
      setProjects(data)
    } catch (error) {
      showToast('error', 'Failed to fetch projects')
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }, [showToast])

  // Fetch projects
  useEffect(() => {
    if (!authLoading) {
      fetchProjects()
    }
  }, [authLoading, fetchProjects])

  const handleCreateProject = () => {
    setEditingProject(null)
    setShowForm(true)
  }

  const handleEditProject = (project: ApiProject) => {
    setEditingProject(project)
    setShowForm(true)
  }

  const handleDeleteProject = async (projectId: string) => {
    if (!confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      return
    }

    // Store original state for potential revert
    const originalProjects = [...projects]

    try {
      // Optimistic update
      setProjects(projects.filter(p => p.id !== projectId))

      await adminDeleteProject(projectId)

      showToast('success', 'Project deleted successfully')
    } catch (error) {
      // Revert optimistic update
      setProjects(originalProjects)
      showToast('error', 'Failed to delete project')
      console.error('Error deleting project:', error)
    }
  }

  const handleFormSubmit = async (projectData: Partial<ApiProject>) => {
    try {
      if (editingProject) {
        // Update existing project
        const updatedProject = { ...editingProject, ...projectData, updated_at: new Date().toISOString() }
        
        // Optimistic update
        setProjects(projects.map(p => p.id === editingProject.id ? updatedProject : p))
        
  await adminUpdateProject(editingProject.id, projectData)

        showToast('success', 'Project updated successfully')
      } else {
        // Create new project
        const newProject = {
          id: Date.now().toString(),
          ...projectData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        } as ApiProject
        
        // Optimistic update
        setProjects([newProject, ...projects])
        
  await adminCreateProject(projectData)

        showToast('success', 'Project created successfully')
      }
      
      setShowForm(false)
      setEditingProject(null)
    } catch (error) {
      if (editingProject) {
        // Revert optimistic update for edit
        setProjects(projects.map(p => p.id === editingProject.id ? editingProject : p))
      } else {
        // Revert optimistic update for create - remove the temporary project
        setProjects(projects.slice(1))
      }
      showToast('error', editingProject ? 'Failed to update project' : 'Failed to create project')
      console.error('Error saving project:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'ongoing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'future':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600 dark:text-gray-300">Checking permissions...</div>
      </div>
    )
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-12">
          <div className="text-xl text-gray-600 dark:text-gray-300">Loading projects...</div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="px-4 py-6 sm:px-0">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Projects Management</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage all your organization&apos;s projects ({projects.length} total)
            </p>
          </div>
          <button
            onClick={handleCreateProject}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Project</span>
          </button>
        </div>

        {/* Projects Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Progress
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Last Updated
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {projects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-start">
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {project.title}
                          </div>
                          {project.description && (
                            <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-md mt-1">
                              {project.description}
                            </div>
                          )}
                          {project.tech_stack && project.tech_stack.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {project.tech_stack.slice(0, 3).map((tech, index) => (
                                <span
                                  key={index}
                                  className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 text-xs rounded-md"
                                >
                                  {tech}
                                </span>
                              ))}
                              {project.tech_stack.length > 3 && (
                                <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-md">
                                  +{project.tech_stack.length - 3}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-3">
                          <div
                            className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                          {project.progress}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {formatDate(project.updated_at || project.created_at)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-3">
                        <button
                          onClick={() => handleEditProject(project)}
                          className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProject(project.id)}
                          className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {projects.length === 0 && (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">No projects</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Get started by creating your first project.</p>
              <div className="mt-6">
                <button
                  onClick={handleCreateProject}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  New Project
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Project Form Modal */}
        {showForm && (
          <ProjectForm
            project={editingProject}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setShowForm(false)
              setEditingProject(null)
            }}
          />
        )}

        {/* Toasts now rendered globally by ToastProvider */}
      </div>
    </AdminLayout>
  )
}