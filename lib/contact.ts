export const CONTACT_EMAIL = 'info@nairobihifucentre.com'
export const HOURS = [
  { label: 'Mon – Fri', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
  { label: 'Saturday', dayOfWeek: ['Saturday'], opens: '09:00', closes: '13:00' },
]

export const CONTACT_PHONE_DISPLAY = '+254 778 930 100'
export const CONTACT_PHONE_E164 = '254778930100'

export const WHATSAPP_URL =
  `https://api.whatsapp.com/send/?phone=${CONTACT_PHONE_E164}&text&type=phone_number&app_absent=0`

export const SITE_URL = 'https://www.nairobihifucentre.com'
export const CLINIC_NAME = 'Nairobi HIFU Treatment Centre'
export const BUILDING = 'Landmark Plaza'
export const FLOOR = '1st Floor'
const road = 'Argwings Kodhek Road'
export const STREET_ADDRESS = `${BUILDING}, ${FLOOR}, ${road}`
export const CLINIC_ADDRESS = `${STREET_ADDRESS}, Nairobi, Kenya`
const mapQuery = encodeURIComponent(`${BUILDING}, ${road}, Nairobi, Kenya`)
export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`
export const MAP_EMBED = `https://www.google.com/maps?q=${mapQuery}&hl=en&output=embed`
