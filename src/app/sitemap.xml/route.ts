import { NextResponse } from 'next/server'
import { fetchProjects } from '@/lib/apiClient'

export const revalidate = 3600

export async function GET() {
  const base = 'https://harionlabs.dev'
  let projectEntries = ''
  try {
    const projects = await fetchProjects()
    projectEntries = projects.map(p => `  <url><loc>${base}/projects/${p.slug}</loc></url>`).join('\n')
  } catch {
    // ignore errors, leave projectEntries empty
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${base}</loc></url>\n  <url><loc>${base}/projects</loc></url>\n  <url><loc>${base}/about</loc></url>\n${projectEntries}\n</urlset>`
  return new NextResponse(xml, { status: 200, headers: { 'Content-Type': 'application/xml' } })
}
