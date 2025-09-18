import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Basic server-side protection: expects a cookie 'hl_admin=1' set after successful admin login.
// Future improvement: integrate Supabase server auth helpers to validate JWT.
export async function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith('/admin')) {
    const isAdminCookie = req.cookies.get('hl_admin')?.value === '1'
    if (!isAdminCookie) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('redirect', req.nextUrl.pathname)
      return NextResponse.redirect(loginUrl)
    }
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*']
}