import { NextResponse, type NextRequest } from 'next/server';
import { findStudent } from './app/students';
export function proxy(req: NextRequest) {
  if (req.nextUrl.pathname === '/login' || req.nextUrl.pathname.startsWith('/login')) return;
  if (!findStudent(req.cookies.get('student')?.value)) return NextResponse.redirect(new URL('/login', req.url));
}
export const config = { matcher: ['/((?!_next|students/|favicon.ico).*)'] };