import { redirect } from 'next/navigation';
import { getSessionFromCookies } from '@/lib/admin-auth';
import { AdminShell } from '../AdminShell';

export const dynamic = 'force-dynamic';

export default function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  if (!getSessionFromCookies()) {
    redirect('/admin/login');
  }

  return <AdminShell>{children}</AdminShell>;
}
