import { createReadStream } from 'node:fs'
import { readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3'

const requiredEnv = [
  'OBJECT_STORAGE_ENDPOINT',
  'OBJECT_STORAGE_BUCKET',
  'OBJECT_STORAGE_ACCESS_KEY',
  'OBJECT_STORAGE_SECRET_KEY',
]

const missing = requiredEnv.filter((name) => !process.env[name])
if (missing.length > 0) {
  throw new Error(`Missing object-storage settings: ${missing.join(', ')}`)
}

const endpoint = process.env.OBJECT_STORAGE_ENDPOINT.replace(/\/+$/, '')
const bucket = process.env.OBJECT_STORAGE_BUCKET
const prefix = (process.env.SITE_ASSET_PREFIX || 'site-assets/v1').replace(/^\/+|\/+$/g, '')
const publicBaseUrl = (
  process.env.OBJECT_STORAGE_PUBLIC_URL ||
  `https://${bucket}.${new URL(endpoint).host}`
).replace(/\/+$/, '')
const requestTimeoutMs = Number(process.env.OBJECT_STORAGE_TIMEOUT_MS || 45_000)

const client = new S3Client({
  endpoint,
  region: process.env.OBJECT_STORAGE_REGION || 'rainyun',
  credentials: {
    accessKeyId: process.env.OBJECT_STORAGE_ACCESS_KEY,
    secretAccessKey: process.env.OBJECT_STORAGE_SECRET_KEY,
  },
})

const remoteAssets = {
  'brand/hifu-nairobi-logo.png':
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-QcGqqkHhZxsdLjp7m9ScehayOjnpQZ.png',
  'images/doctors/dr-maina-ngoigo.png':
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%9B%BE%E7%89%87-r5mkW857rrJiVdTTuSdxBienzVNwc6.png',
  'images/doctors/dr-evelyn-ndinda.png':
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%9B%BE%E7%89%87-pg8LfL3Vlywi5wMz7CyFtP67N0tkN2.png',
  'images/doctors/dr-wang-chao.png':
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%9B%BE%E7%89%87-krDvjFH3lGcU4HE8zEzHlSuRHIOg6U.png',
  'images/team/faith-kiio.png':
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%9B%BE%E7%89%87-yB1NXwM0bAgP5zjt1iWtAODHY12sLj.png',
  'images/team/mercy-gakara.png':
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%9B%BE%E7%89%87-UZFBBs7liZ0TVRbBvxDASJwJlv1s9R.png',
  'partners/ga-insurance.png':
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%9B%BE%E7%89%87-eoCRqdYkWslmdxlHDijTyPWolAF03E.png',
  'partners/cigna.png':
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%9B%BE%E7%89%87-KagMj4u8f0Ud65NDpKPoCENCIEpGiq.png',
  'news/family-health-fibroids-hifu.jpg':
    'https://i.ytimg.com/vi/9YJGEDs32iQ/hqdefault.jpg',
  'news/hifu-medical-service-citizen-tv.jpg':
    'https://i.ytimg.com/vi/CHzgzzMkwZI/hqdefault.jpg',
}

const contentTypes = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.webp': 'image/webp',
}

function objectKey(assetPath) {
  return `${prefix}/${assetPath.replaceAll('\\', '/')}`
}

async function upload({ assetPath, body, contentType, contentLength }) {
  await client.send(new PutObjectCommand({
    Bucket: bucket,
    Key: objectKey(assetPath),
    Body: body,
    ContentType: contentType,
    ContentLength: contentLength,
    CacheControl: 'public, max-age=31536000, immutable',
    ACL: 'public-read',
  }), { abortSignal: AbortSignal.timeout(requestTimeoutMs) })
}

async function collectFiles(directory, root = directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      files.push(...await collectFiles(fullPath, root))
      continue
    }

    if (entry.isFile()) {
      files.push({
        assetPath: path.relative(root, fullPath).replaceAll('\\', '/'),
        fullPath,
      })
    }
  }

  return files
}

const requestedPaths = process.argv.slice(2).map((item) => item.replace(/^\/+/, '').replaceAll('\\', '/'))
let localFiles = await collectFiles(path.resolve('public'))

if (requestedPaths.length > 0) {
  localFiles = localFiles.filter((file) => requestedPaths.includes(file.assetPath))
  const foundPaths = new Set(localFiles.map((file) => file.assetPath))
  const notFound = requestedPaths.filter((item) => !foundPaths.has(item))
  if (notFound.length > 0) throw new Error(`Local assets not found: ${notFound.join(', ')}`)
}

for (const file of localFiles) {
  const fileStat = await stat(file.fullPath)
  const extension = path.extname(file.assetPath).toLowerCase()
  await upload({
    assetPath: file.assetPath,
    body: createReadStream(file.fullPath),
    contentType: contentTypes[extension] || 'application/octet-stream',
    contentLength: fileStat.size,
  })
  console.log(`Uploaded ${file.assetPath}`)
}

const remoteEntries = requestedPaths.length > 0 ? [] : Object.entries(remoteAssets)

for (const [assetPath, sourceUrl] of remoteEntries) {
  const response = await fetch(sourceUrl, { signal: AbortSignal.timeout(requestTimeoutMs) })
  if (!response.ok) {
    throw new Error(`Unable to download ${assetPath}: HTTP ${response.status}`)
  }

  const body = Buffer.from(await response.arrayBuffer())
  const extension = path.extname(assetPath).toLowerCase()
  await upload({
    assetPath,
    body,
    contentType: response.headers.get('content-type') || contentTypes[extension] || 'application/octet-stream',
    contentLength: body.byteLength,
  })
  console.log(`Mirrored ${assetPath}`)
}

const verificationAsset = localFiles[0]?.assetPath || remoteEntries[0]?.[0]
if (!verificationAsset) throw new Error('No assets selected for upload')
const verificationUrl = `${publicBaseUrl}/${objectKey(verificationAsset)}`
const verification = await fetch(verificationUrl, {
  cache: 'no-store',
  signal: AbortSignal.timeout(requestTimeoutMs),
})
if (!verification.ok) {
  throw new Error(`Assets uploaded but the public URL returned HTTP ${verification.status}: ${verificationUrl}`)
}

console.log(`\nUploaded ${localFiles.length + remoteEntries.length} assets.`)
console.log(`Public asset base URL: ${publicBaseUrl}/${prefix}`)
