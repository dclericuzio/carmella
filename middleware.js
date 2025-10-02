import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Check if the request is for admin routes
  if (pathname.startsWith('/admin')) {
    // For development, let client-side handle authentication
    // In production, you would verify the Firebase token here
    return NextResponse.next();
  }
  
  // If trying to access login page, allow it
  if (pathname === '/login') {
    return NextResponse.next();
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/login',
  ],
};
