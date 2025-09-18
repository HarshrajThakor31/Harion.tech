'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import AdminLayout from '@/components/AdminLayout'
import { getUser, isAdmin } from '@/lib/auth'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Validation schema for work log
const workLogSchema = z.object({
  project_id: z.string().min(1, 'Please select a project'),
  date: z.string().min(1, 'Date is required'),
  hours: z.number().min(0.25, 'Minimum 0.25 hours').max(24, 'Maximum 24 hours'),
  note: z.string().min(1, 'Note is required').max(500, 'Note must be less than 500 characters')
})

type WorkLogFormData = z.infer<typeof workLogSchema>

interface Project {
  id: string
  title: string
  slug: string
  status: 'future' | 'ongoing' | 'completed'
}

interface WorkLog {
  id: string
  project_id: string
  project_title: string
  date: string
  hours: number
  note: string
  created_at: string
}

interface Toast {
  id: string
  type: 'success' | 'error'
  message: string
}

interface ProjectHours {
  project_id: string
  project_title: string
  total_hours: number
  logs: WorkLog[]
}

interface WeeklyData {
  week: string
  hours: number
  weekStart: Date
}

export default function WorkLogsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [workLogs, setWorkLogs] = useState<WorkLog[]>([])
  const [loading, setLoading] = useState(true)
  const [authLoading, setAuthLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const router = useRouter()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<WorkLogFormData>({
    resolver: zodResolver(workLogSchema),
    defaultValues: {
      project_id: '',
      date: new Date().toISOString().split('T')[0],
      hours: 1,
      note: ''
    }
  })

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

  const showToast = useCallback((type: 'success' | 'error', message: string) => {
    const id = Date.now().toString()
    const newToast = { id, type, message }
    setToasts(prev => [...prev, newToast])
    
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id))
    }, 5000)
  }, [])

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      
      // Fetch projects
      const projectsResponse = await fetch('/api/projects')
      if (projectsResponse.ok) {
        const projectsData = await projectsResponse.json()
        setProjects(projectsData.filter((p: Project) => p.status !== 'future'))
      }
      
      // Fetch work logs
      const logsResponse = await fetch('/api/worklogs')
      if (logsResponse.ok) {
        const logsData = await logsResponse.json()
        setWorkLogs(logsData)
      }
    } catch (error) {
      showToast('error', 'Failed to fetch data')
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }, [showToast])

  // Fetch data
  useEffect(() => {
    if (!authLoading) {
      fetchData()
    }
  }, [authLoading, fetchData])

  const onSubmit = async (data: WorkLogFormData) => {
    try {
      setSubmitting(true)
      
      const response = await fetch('/api/worklogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      if (!response.ok) {
        throw new Error('Failed to create work log')
      }

      const newLog = await response.json()
      
      // Find project title
      const project = projects.find(p => p.id === data.project_id)
      const logWithTitle = {
        ...newLog,
        project_title: project?.title || 'Unknown Project'
      }
      
      setWorkLogs(prev => [logWithTitle, ...prev])
      reset()
      showToast('success', 'Work log added successfully')
    } catch (error) {
      showToast('error', 'Failed to add work log')
      console.error('Error creating work log:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const deleteWorkLog = async (logId: string) => {
    if (!confirm('Are you sure you want to delete this work log?')) {
      return
    }

    try {
      const response = await fetch(`/api/worklogs/${logId}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete work log')
      }

      setWorkLogs(prev => prev.filter(log => log.id !== logId))
      showToast('success', 'Work log deleted successfully')
    } catch (error) {
      showToast('error', 'Failed to delete work log')
      console.error('Error deleting work log:', error)
    }
  }

  // Group logs by project
  const projectHours = useMemo((): ProjectHours[] => {
    const grouped = workLogs.reduce((acc, log) => {
      if (!acc[log.project_id]) {
        acc[log.project_id] = {
          project_id: log.project_id,
          project_title: log.project_title,
          total_hours: 0,
          logs: []
        }
      }
      acc[log.project_id].total_hours += log.hours
      acc[log.project_id].logs.push(log)
      return acc
    }, {} as Record<string, ProjectHours>)

    return Object.values(grouped).sort((a, b) => b.total_hours - a.total_hours)
  }, [workLogs])

  // Calculate weekly data for chart
  const weeklyData = useMemo((): WeeklyData[] => {
    const weeks: Record<string, WeeklyData> = {}
    const now = new Date()
    
    // Initialize last 8 weeks
    for (let i = 7; i >= 0; i--) {
      const weekStart = new Date(now)
      weekStart.setDate(now.getDate() - (now.getDay() + 7 * i))
      weekStart.setHours(0, 0, 0, 0)
      
      const weekEnd = new Date(weekStart)
      weekEnd.setDate(weekStart.getDate() + 6)
      weekEnd.setHours(23, 59, 59, 999)
      
      const weekKey = weekStart.toISOString().split('T')[0]
      const weekLabel = `${weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
      
      weeks[weekKey] = {
        week: weekLabel,
        hours: 0,
        weekStart
      }
    }
    
    // Add hours from work logs
    workLogs.forEach(log => {
      const logDate = new Date(log.date)
      const logWeekStart = new Date(logDate)
      logWeekStart.setDate(logDate.getDate() - logDate.getDay())
      logWeekStart.setHours(0, 0, 0, 0)
      
      const weekKey = logWeekStart.toISOString().split('T')[0]
      if (weeks[weekKey]) {
        weeks[weekKey].hours += log.hours
      }
    })
    
    return Object.values(weeks).sort((a, b) => a.weekStart.getTime() - b.weekStart.getTime())
  }, [workLogs])

  const totalHours = useMemo(() => {
    return workLogs.reduce((sum, log) => sum + log.hours, 0)
  }, [workLogs])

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
          <div className="text-xl text-gray-600 dark:text-gray-300">Loading work logs...</div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="px-4 py-6 sm:px-0">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Work Logs</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Track time spent on projects ({totalHours.toFixed(1)} total hours logged)
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Work Log Form */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Add Work Log
              </h2>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Project *
                  </label>
                  <select
                    {...register('project_id')}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="">Select a project</option>
                    {projects.map(project => (
                      <option key={project.id} value={project.id}>
                        {project.title}
                      </option>
                    ))}
                  </select>
                  {errors.project_id && (
                    <p className="text-red-500 text-sm mt-1">{errors.project_id.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Date *
                  </label>
                  <input
                    {...register('date')}
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  {errors.date && (
                    <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Hours *
                  </label>
                  <input
                    {...register('hours', { valueAsNumber: true })}
                    type="number"
                    step="0.25"
                    min="0.25"
                    max="24"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  {errors.hours && (
                    <p className="text-red-500 text-sm mt-1">{errors.hours.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Note *
                  </label>
                  <textarea
                    {...register('note')}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="What did you work on?"
                  />
                  {errors.note && (
                    <p className="text-red-500 text-sm mt-1">{errors.note.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {submitting ? 'Adding...' : 'Add Work Log'}
                </button>
              </form>
            </div>
          </div>

          {/* Charts and Summary */}
          <div className="lg:col-span-2 space-y-8">
            {/* Weekly Hours Chart */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Hours per Week (Last 8 Weeks)
              </h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="week" 
                      stroke="#6B7280"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="#6B7280"
                      fontSize={12}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '6px',
                        color: '#F9FAFB'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="hours" 
                      stroke="#6366F1" 
                      strokeWidth={2}
                      dot={{ fill: '#6366F1', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Project Hours Summary */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Hours by Project
              </h2>
              
              {projectHours.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                  No work logs yet. Add your first log!
                </p>
              ) : (
                <div className="space-y-6">
                  {projectHours.map(project => (
                    <div key={project.project_id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                          {project.project_title}
                        </h3>
                        <span className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">
                          {project.total_hours.toFixed(1)}h
                        </span>
                      </div>
                      
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {project.logs
                          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                          .map(log => (
                          <div key={log.id} className="flex justify-between items-start text-sm bg-gray-50 dark:bg-gray-700 rounded p-3">
                            <div className="flex-1">
                              <div className="flex justify-between items-center mb-1">
                                <span className="font-medium text-gray-900 dark:text-white">
                                  {new Date(log.date).toLocaleDateString()}
                                </span>
                                <div className="flex items-center space-x-2">
                                  <span className="text-gray-600 dark:text-gray-400">
                                    {log.hours}h
                                  </span>
                                  <button
                                    onClick={() => deleteWorkLog(log.id)}
                                    className="text-red-500 hover:text-red-700 transition-colors"
                                    title="Delete log"
                                  >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                  </button>
                                </div>
                              </div>
                              <p className="text-gray-600 dark:text-gray-400">
                                {log.note}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Toast Notifications */}
        <div className="fixed top-4 right-4 z-50 space-y-2">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`max-w-sm w-full shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden transform transition-all duration-300 ease-in-out ${
                toast.type === 'success'
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}
            >
              <div className="p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    {toast.type === 'success' ? (
                      <svg className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </div>
                  <div className="ml-3 w-0 flex-1 pt-0.5">
                    <p className={`text-sm font-medium ${
                      toast.type === 'success' ? 'text-green-900' : 'text-red-900'
                    }`}>
                      {toast.message}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}