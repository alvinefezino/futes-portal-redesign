'use server';
// DEMO ONLY: the cookie is not signed. Use the portal's real authentication before going live.
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { findStudent } from './students';

export async function login(matric: string, password: string): Promise<string> {
  const student = findStudent(matric.trim());
  if (!student || password !== 'demo1234') return 'That number and password do not match. Check them and try again.';
  (await cookies()).set('student', student.matric, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/' });
  redirect('/');
}
export async function logout() {
  (await cookies()).delete('student');
  redirect('/login');
}
