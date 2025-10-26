import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/request';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  const isAuthPage = ['/login', '/signup', '/reset-password'].includes(request.nextUrl.pathname);
  const isApiAuth = request.nextUrl.pathname.startsWith('/api/auth');
  
  // Allow API auth routes and static files
  if (isApiAuth || request.nextUrl.pathname.startsWith('/_next')) {
    return NextResponse.next();
  }

  // Redirect to login if not authenticated and not on auth page
  if (!token && !isAuthPage && request.nextUrl.pathname !== '/') {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Redirect to dashboard if authenticated and on auth page
  if (token && isAuthPage) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};