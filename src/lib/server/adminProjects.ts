'use server'

import { supabaseAdmin } from '../../lib/supabaseAdmin'
import { projectCreateSchema, projectUpdateSchema, ensureSlug } from '../../lib/validation/projectSchemas'
import { normalizeStatus, type Project } from '../../types/project'
import { slugify } from '../../utils/slugify'
import { actionWrapper, type ActionResult } from './actionWrapper'

async function ensureUniqueSlug(baseSlug: string, idToExclude?: string): Promise<string> {
  let slug = slugify(baseSlug)
  let attempt = 1
  while (true) {
    const { data, error } = await supabaseAdmin
      .from('projects')
      .select('id')
      .eq('slug', slug)
      .limit(1)
      .maybeSingle()
    if (error) throw new Error(`Slug check failed: ${error.message}`)
    if (!data || (idToExclude && data.id === idToExclude)) {
      return slug
    }
    attempt++
    slug = `${slugify(baseSlug)}-${attempt}`
  }
}

export async function adminCreateProject(raw: unknown): Promise<Project> {
  const parsed = projectCreateSchema.parse(raw)
  const slug = await ensureUniqueSlug(ensureSlug(parsed))
  const now = new Date().toISOString()
  const insert = {
    ...parsed,
    slug,
    status: normalizeStatus(parsed.status),
    progress: parsed.progress ?? 0,
    created_at: now,
    updated_at: now,
  }
  const { data, error } = await supabaseAdmin
    .from('projects')
    .insert(insert)
    .select('*')
    .single()
  if (error) throw new Error(error.message)
  return data as Project
}

export async function adminUpdateProject(id: string, raw: unknown): Promise<Project> {
  const parsed = projectUpdateSchema.parse(raw)
  const patch: Record<string, any> = { ...parsed }
  if (parsed.slug || parsed.title) {
    const targetSlug = ensureSlug({ title: parsed.title ?? '', slug: parsed.slug })
    patch.slug = await ensureUniqueSlug(targetSlug, id)
  }
  if (parsed.status) {
    patch.status = normalizeStatus(parsed.status)
  }
  patch.updated_at = new Date().toISOString()
  const { data, error } = await supabaseAdmin
    .from('projects')
    .update(patch)
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw new Error(error.message)
  return data as Project
}

export async function adminDeleteProject(id: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from('projects')
    .delete()
    .eq('id', id)
  if (error) throw new Error(error.message)
}

// Wrapped exports for safer UI consumption
export const safeCreateProject = (raw: unknown): Promise<ActionResult<Project>> => actionWrapper(() => adminCreateProject(raw))
export const safeUpdateProject = (id: string, raw: unknown): Promise<ActionResult<Project>> => actionWrapper(() => adminUpdateProject(id, raw))
export const safeDeleteProject = (id: string): Promise<ActionResult<void>> => actionWrapper(() => adminDeleteProject(id))
