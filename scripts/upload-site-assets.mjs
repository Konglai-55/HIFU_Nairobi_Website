import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3'

// R2 is for public website assets only. Never use the appointment store's credentials.
const dryRun = process.argv.includes('--dry-run')
const types = { '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp' }
const root = path.resolve('public')
const files = (await readdir(root, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && types[path.extname(entry.name).toLowerCase()])
  .map(entry => path.relative(root, path.join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
  .filter(key => /^(?:brand\/|images\/|news\/|partners\/|(?:apple-)?icon[.-])/.test(key))
  .sort()
const requested = process.argv.slice(2).filter(arg => arg !== '--dry-run').map(arg => arg.replace(/^\/+/, ''))
const selected = requested.length ? requested : files
if (!selected.length || selected.some(key => !files.includes(key))) throw new Error('Select public site images only.')

const { R2_ENDPOINT, R2_ASSET_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, NEXT_PUBLIC_ASSET_BASE_URL, NEXT_PUBLIC_ASSET_REVISION } = process.env
let client, base
if (!dryRun) {
  if (!R2_ASSET_BUCKET || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !/^https:\/\/[a-f0-9]{32}(?:\.(eu|fedramp))?\.r2\.cloudflarestorage\.com\/?$/.test(R2_ENDPOINT || '')) {
    throw new Error('A dedicated R2 endpoint, public asset bucket and bucket-scoped credentials are required.')
  }
  base = new URL(NEXT_PUBLIC_ASSET_BASE_URL)
  if (base.protocol !== 'https:' || !base.hostname.endsWith('.nairobihifucentre.com') || !/^[a-f0-9]{7,40}$/.test(NEXT_PUBLIC_ASSET_REVISION || '') || base.pathname !== '/site-assets/' + NEXT_PUBLIC_ASSET_REVISION) {
    throw new Error('Use the HTTPS asset domain and a versioned /site-assets/<public-tree-id> path.')
  }
  client = new S3Client({
    endpoint: R2_ENDPOINT, region: 'auto', requestChecksumCalculation: 'WHEN_REQUIRED',
    credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
  })
}

let total = 0
for (const key of selected) {
  const bytes = await readFile(path.join(root, key))
  total += bytes.length
  if (dryRun) continue
  const type = types[path.extname(key).toLowerCase()]
  await client.send(new PutObjectCommand({
    Bucket: R2_ASSET_BUCKET, Key: base.pathname.slice(1) + '/' + key, Body: bytes, ContentType: type,
    CacheControl: 'public, max-age=31536000, immutable',
  }), { abortSignal: AbortSignal.timeout(45000) })
  const url = base.origin + base.pathname + '/' + key + '?v=' + NEXT_PUBLIC_ASSET_REVISION
  const res = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30000), headers: { Referer: 'https://www.nairobihifucentre.com/' } })
  if (!res.ok || !res.headers.get('content-type')?.startsWith(type) || !bytes.equals(Buffer.from(await res.arrayBuffer()))) {
    throw new Error('Public verification failed for ' + key + ' (HTTP ' + res.status + ')')
  }
  console.log('Verified', key)
}
console.log(dryRun ? 'Dry run, no upload' : 'R2 upload verified', selected.length, 'images,', total, 'bytes')
