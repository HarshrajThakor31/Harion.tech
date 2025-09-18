import { createClient } from '@supabase/supabase-js'
import type { ProjectStatus } from '../types/project'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable')
}

if (!supabaseAnonKey) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable')
}

// Client-side Supabase client (respects RLS policies)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Project = {
  id: string
  title: string
  slug: string
  description?: string
  tech_stack?: string[] | null
  github_url?: string | null
  demo_url?: string | null
  status: ProjectStatus
  progress?: number | null
  category?: string | null
  created_at: string
  updated_at: string
  featured?: boolean | null
  cover_image_url?: string | null
}

export type Worklog = {
  id: string
  project_id: string
  title: string
  description?: string
  hours_spent?: number
  date: string
  created_at: string
}

export type BlogPost = {
  id: string
  title: string
  slug: string
  content?: string
  excerpt?: string
  published: boolean
  tags?: string[]
  created_at: string
  updated_at: string
}