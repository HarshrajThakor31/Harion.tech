/**
 * API Client Module
 * 
 * Provides a unified interface for project and worklog operations using Supabase.
 * Simplified architecture with only Supabase backend support.
 */

import { supabase } from './supabaseClient'
import { cache } from 'react'
import type { Project } from '../types/project'

// Helper function to get admin client for server-side operations
const getSupabaseAdmin = async () => {
  const { supabaseAdmin } = await import('./supabaseAdmin')
  return supabaseAdmin
}

// Type definitions (worklog kept local for now)
export interface WorkLog {
  id: string
  project_id: string
  date: string
  hours: number
  note: string
  created_at: string
  updated_at: string
}

// Project create/update inputs now validated in server actions (removed here)

export interface WorkLogCreateInput {
  project_id: string
  date: string
  hours: number
  note: string
}

export interface WorkLogUpdateInput {
  project_id?: string
  date?: string
  hours?: number
  note?: string
}

// ============================================================================
// SUPABASE IMPLEMENTATION
// ============================================================================

// Read operations (client-side safe)
async function supabaseFetchProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(`Failed to fetch projects: ${error.message}`)
  }

  return data || []
}

async function supabaseFetchProject(slug: string): Promise<Project> {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error) {
    throw new Error(`Failed to fetch project: ${error.message}`)
  }

  return data
}

async function supabaseFetchWorkLogs(): Promise<WorkLog[]> {
  const { data, error } = await supabase
    .from('worklogs')
    .select(`
      id,
      project_id,
      date,
      hours,
      note,
      created_at,
      updated_at,
      projects (
        title,
        slug
      )
    `)
    .order('date', { ascending: false })

  if (error) {
    throw new Error(`Failed to fetch worklogs: ${error.message}`)
  }

  return data || []
}

// Write operations removed from public client (moved to server-only module)

// ============================================================================
// PUBLIC API EXPORTS
// ============================================================================

// Project functions
// Cached variants (server components will leverage React cache)
export const fetchProjects = cache((): Promise<Project[]> => supabaseFetchProjects())
export const fetchProject = cache((slug: string): Promise<Project> => supabaseFetchProject(slug))

// Tag helpers (actual revalidateTag usage would be in server actions post-mutation)
export const PROJECTS_TAG = 'projects'
export const projectTag = (slug: string) => `project:${slug}`

// WorkLog functions (read only here)
export const fetchWorkLogs = (): Promise<WorkLog[]> => {
  return supabaseFetchWorkLogs()
}

// Health check function
export const healthCheck = async (): Promise<{ backend: string; status: string }> => {
  try {
    // Test Supabase connection
    const { error } = await supabase.from('projects').select('count', { count: 'exact', head: true })
    if (error) throw error
    return { backend: 'supabase', status: 'healthy' }
  } catch (error) {
    return { 
      backend: 'supabase', 
      status: `error: ${error instanceof Error ? error.message : 'Unknown error'}` 
    }
  }
}

// Backend type (now always Supabase)
export const getBackendType = (): 'supabase' => {
  return 'supabase'
}