import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import crypto from 'crypto'

export function middleware(request: NextRequest) {
  const nonce = crypto.randomBytes(16).toString('base64')

  const response = NextResponse.next()

  // Set nonce in cookies so it can be accessed in layout.tsx
  response.cookies.set('nonce', nonce, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
  })

  const csp = [
    `default-src 'self'`,
    `script-src 'self' 'nonce-${nonce}' https://gateway.sumup.com`,
    `style-src 'self' 'nonce-${nonce}'`,
    `connect-src 'self' https://api.sumup.com`,
    `img-src 'self' data: https://static.sumup.com`,
    `frame-src 'self' https://gateway.sumup.com`
  ].join('; ')

  response.headers.set('Content-Security-Policy', csp)

  return response
}

// Apply middleware to all pages
export const config = {
  matcher: ['/((?!_next|favicon.ico|images|api).*)'],
}
