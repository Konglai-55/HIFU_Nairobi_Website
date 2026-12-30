import { randomBytes, randomUUID } from 'node:crypto'
import { decryptJson, encryptJson } from './encryption'
import { getObjectText, listObjects, putObject } from './storage'

export const APPOINTMENT_STATUSES = ['new', 'contacted', 'scheduled', 'completed', 'closed'] as const
export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number]

export const APPOINTMENT_SERVICES = [
  'HIFU Treatment for Fibroids',
  'HIFU Treatment for Adenomyosis',
  'CZF Treatment Consultation',
  'Initial Consultation',
  'MRI Evaluation',
  'Post-Treatment Follow-up',
] as const

export type AppointmentRecord = {
  id: string
  reference: string
  createdAt: string
  updatedAt: string
  status: AppointmentStatus
  consentAt?: string
  firstName: string
  lastName: string
  phone: string
  email: string
  service: string
  message: string
  adminNote: string
  history: Array<{ status: AppointmentStatus; at: string }>
}

export type AdminAppointment = AppointmentRecord & { storageKey: string }

type AppointmentInput = {
  firstName?: unknown
  lastName?: unknown
  phone?: unknown
  email?: unknown
  service?: unknown
  message?: unknown
  consent?: unknown
  website?: unknown
}

function cleanText(value: unknown, maximum: number) {
  if (typeof value !== 'string') return ''
  return value.trim().replace(/\s+/g, ' ').slice(0, maximum)
}

function validateInput(input: AppointmentInput) {
  if (cleanText(input.website, 100)) throw new Error('Invalid submission')

  const firstName = cleanText(input.firstName, 80)
  const lastName = cleanText(input.lastName, 80)
  const phone = cleanText(input.phone, 40)
  const email = cleanText(input.email, 160).toLowerCase()
  const service = cleanText(input.service, 100)
  const message = cleanText(input.message, 1600)

  if (!firstName || !lastName || !phone || !email || !service) {
    throw new Error('Please complete all required fields')
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Please enter a valid email address')
  if (!/^[+\d][\d\s().-]{6,38}$/.test(phone)) throw new Error('Please enter a valid phone number')
  if (!APPOINTMENT_SERVICES.includes(service as (typeof APPOINTMENT_SERVICES)[number])) {
    throw new Error('Please select a valid service')
  }
  if (input.consent !== true) throw new Error('Please agree to the privacy notice')

  return { firstName, lastName, phone, email, service, message }
}

export async function createAppointment(input: AppointmentInput) {
  const values = validateInput(input)
  const now = new Date()
  const id = randomUUID()
  const reference = `HIFU-${now.getUTCFullYear()}-${randomBytes(3).toString('hex').toUpperCase()}`
  const record: AppointmentRecord = {
    id,
    reference,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    status: 'new',
    consentAt: now.toISOString(),
    ...values,
    adminNote: '',
    history: [{ status: 'new', at: now.toISOString() }],
  }
  const datePath = now.toISOString().slice(0, 10).replaceAll('-', '/')
  const key = `appointments/${datePath}/${now.getTime()}-${id}.json.enc`
  await putObject(key, encryptJson(record), 'application/octet-stream')
  return { reference }
}

export async function listAppointments(limit = 500): Promise<AdminAppointment[]> {
  const objects = await listObjects('appointments/', limit)
  const records = await Promise.all(objects.map(async ({ key }) => {
    try {
      const record = decryptJson<AppointmentRecord>(await getObjectText(key))
      return { ...record, storageKey: key }
    } catch (error) {
      console.error(`Unable to read appointment object ${key}`, error)
      return null
    }
  }))
  return records
    .filter((record): record is AdminAppointment => record !== null)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
}

export async function updateAppointment(input: {
  storageKey: unknown
  status: unknown
  adminNote: unknown
}) {
  const storageKey = cleanText(input.storageKey, 500)
  const status = cleanText(input.status, 20) as AppointmentStatus
  const adminNote = cleanText(input.adminNote, 2000)
  if (!/^appointments\/\d{4}\/\d{2}\/\d{2}\/\d+-[a-f0-9-]+\.json\.enc$/.test(storageKey)) {
    throw new Error('Invalid appointment key')
  }
  if (!APPOINTMENT_STATUSES.includes(status)) throw new Error('Invalid appointment status')

  const record = decryptJson<AppointmentRecord>(await getObjectText(storageKey))
  const now = new Date().toISOString()
  if (record.status !== status) record.history.push({ status, at: now })
  const updated: AppointmentRecord = { ...record, status, adminNote, updatedAt: now }
  await putObject(storageKey, encryptJson(updated), 'application/octet-stream')
  return { ...updated, storageKey }
}
