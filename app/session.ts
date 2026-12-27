'use server';
// DEMO ONLY: the cookie is not signed. Use the portal's real authentication before going live.
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { findStudent } from './students';

export async function login(matric: string, password: string): Promise<string> {
  const student = findStudent(matric.trim());
  if (!student || password !== 'demo1234') return 'That number and password do not match. Check them and try again.';
  const jar = await cookies();
  jar.set('student', student.matric, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 365 });
  redirect('/');
}

// Client-side hint: if the cookie is blocked, tell the user how to fix it.
export const mobileHint = 'On iPhone, if you get bounced back to this page after signing in: open Settings > Safari > turn off "Prevent Cross-Site Tracking" and "Block All Cookies", then reopen the site in Safari (not an in-app browser).'
export async function logout() {
  (await cookies()).delete('student');
  redirect('/login');
}