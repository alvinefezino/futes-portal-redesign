import '@fontsource-variable/montserrat';
import './globals.css';
import type { ReactNode } from 'react';
import { cookies } from 'next/headers';
import { findStudent } from './students';
import { StudentProvider } from './student';
import Shell from './shell';
export const metadata = { title: 'FUTES UG EduPortal' };
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };
export default async function Layout({ children }: { children: ReactNode }) {
  const student = findStudent((await cookies()).get('student')?.value);
  return <html lang="en"><body><StudentProvider student={student}><Shell>{children}</Shell></StudentProvider></body></html>;
}
