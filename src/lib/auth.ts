import { supabase } from './supabaseClient'

// Get admin emails from environment variable
const getAdminEmails = (): string[] => {
  if (typeof window !== 'undefined') {
    // Client-side: use NEXT_PUBLIC_ environment variable
    const adminEmailsEnv = process.env.NEXT_PUBLIC_ADMIN_EMAILS
    return adminEmailsEnv ? adminEmailsEnv.split(',').map((email: string) => email.trim()) : []
  } else {
    // Server-side: use regular environment variable
    const adminEmailsEnv = process.env.ADMIN_EMAILS
    return adminEmailsEnv ? adminEmailsEnv.split(',').map((email: string) => email.trim()) : []
  }
}

export const isAdmin = (email: string | undefined): boolean => {
  if (!email) return false
  const adminEmails = getAdminEmails()
  return adminEmails.includes(email)
}

export const getUser = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export const requireAdmin = async () => {
  const user = await getUser()
  if (!user || !isAdmin(user.email)) {
    throw new Error('Admin access required')
  }
  return user
}