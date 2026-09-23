import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import AdminAppointments from '@/components/admin/admin-appointments'
import { ADMIN_COOKIE_NAME, verifyAdminSession } from '@/lib/server/admin-auth'

export const dynamic = 'force-dynamic'

export default async function AdminAppointmentsPage() {
  const cookieStore = await cookies()
  if (!verifyAdminSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value)) redirect('/admin/login')
  return <AdminAppointments />
}
