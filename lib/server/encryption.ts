import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto'

type EncryptedEnvelope = {
  version: 1
  algorithm: 'aes-256-gcm'
  iv: string
  tag: string
  data: string
}

const AAD = Buffer.from('hifu-nairobi-appointments-v1')

function getEncryptionKey() {
  const encoded = process.env.DATA_ENCRYPTION_KEY
  if (!encoded) throw new Error('DATA_ENCRYPTION_KEY is not configured')
  const key = Buffer.from(encoded, 'base64')
  if (key.length !== 32) throw new Error('DATA_ENCRYPTION_KEY must decode to 32 bytes')
  return key
}

export function encryptJson(value: unknown) {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', getEncryptionKey(), iv)
  cipher.setAAD(AAD)
  const data = Buffer.concat([cipher.update(JSON.stringify(value), 'utf8'), cipher.final()])

  const envelope: EncryptedEnvelope = {
    version: 1,
    algorithm: 'aes-256-gcm',
    iv: iv.toString('base64'),
    tag: cipher.getAuthTag().toString('base64'),
    data: data.toString('base64'),
  }
  return JSON.stringify(envelope)
}

export function decryptJson<T>(encoded: string): T {
  const envelope = JSON.parse(encoded) as EncryptedEnvelope
  if (envelope.version !== 1 || envelope.algorithm !== 'aes-256-gcm') {
    throw new Error('Unsupported encrypted object')
  }

  const decipher = createDecipheriv(
    'aes-256-gcm',
    getEncryptionKey(),
    Buffer.from(envelope.iv, 'base64'),
  )
  decipher.setAAD(AAD)
  decipher.setAuthTag(Buffer.from(envelope.tag, 'base64'))
  const plaintext = Buffer.concat([
    decipher.update(Buffer.from(envelope.data, 'base64')),
    decipher.final(),
  ])
  return JSON.parse(plaintext.toString('utf8')) as T
}
