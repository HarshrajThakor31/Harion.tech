import { NextResponse } from 'next/server'

export const runtime = 'edge'

export function GET() {
  const body = `User-agent: *\nAllow: /\nSitemap: https://harionlabs.dev/sitemap.xml`;
  return new NextResponse(body, { status: 200, headers: { 'Content-Type': 'text/plain' } })
}
