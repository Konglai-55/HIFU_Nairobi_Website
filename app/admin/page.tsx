import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import AdminDashboard from '@/components/admin/admin-dashboard'
import { ADMIN_COOKIE_NAME, verifyAdminSession } from '@/lib/server/admin-auth'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const cookieStore = await cookies()
  if (!verifyAdminSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value)) redirect('/admin/login')
  return <AdminDashboard />
}
