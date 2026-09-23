import {
  GetObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3'

type StorageConfig = {
  endpoint: string
  region: string
  bucket: string
  accessKeyId: string
  secretAccessKey: string
}

export type StoredObject = {
  key: string
  lastModified?: Date
  size?: number
}

let client: S3Client | undefined

function getConfig(): StorageConfig {
  const config = {
    endpoint: process.env.OBJECT_STORAGE_ENDPOINT,
    region: process.env.OBJECT_STORAGE_REGION || 'rainyun',
    bucket: process.env.OBJECT_STORAGE_BUCKET,
    accessKeyId: process.env.OBJECT_STORAGE_ACCESS_KEY,
    secretAccessKey: process.env.OBJECT_STORAGE_SECRET_KEY,
  }

  const missing = Object.entries(config)
    .filter(([, value]) => !value)
    .map(([key]) => key)

  if (missing.length > 0) {
    throw new Error(`Object storage is not configured: ${missing.join(', ')}`)
  }

  return config as StorageConfig
}

function getClient() {
  if (client) return client
  const config = getConfig()
  client = new S3Client({
    region: config.region,
    endpoint: config.endpoint,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  })
  return client
}

export async function putObject(key: string, body: string, contentType = 'application/json') {
  const config = getConfig()
  await getClient().send(new PutObjectCommand({
    Bucket: config.bucket,
    Key: key,
    Body: body,
    ContentType: contentType,
    CacheControl: 'no-store, private',
  }))
}

export async function getObjectText(key: string) {
  const config = getConfig()
  const response = await getClient().send(new GetObjectCommand({
    Bucket: config.bucket,
    Key: key,
  }))
  if (!response.Body) throw new Error('Stored object has no body')
  return response.Body.transformToString('utf-8')
}

export async function putJson(key: string, value: unknown) {
  await putObject(key, JSON.stringify(value))
}

export async function getJson<T>(key: string): Promise<T> {
  return JSON.parse(await getObjectText(key)) as T
}

export async function listObjects(prefix: string, limit = 1000): Promise<StoredObject[]> {
  const config = getConfig()
  const objects: StoredObject[] = []
  let continuationToken: string | undefined

  do {
    const response = await getClient().send(new ListObjectsV2Command({
      Bucket: config.bucket,
      Prefix: prefix,
      ContinuationToken: continuationToken,
      MaxKeys: Math.min(1000, limit - objects.length),
    }))

    for (const item of response.Contents ?? []) {
      if (!item.Key) continue
      objects.push({ key: item.Key, lastModified: item.LastModified, size: item.Size })
      if (objects.length >= limit) break
    }

    continuationToken = response.IsTruncated ? response.NextContinuationToken : undefined
  } while (continuationToken && objects.length < limit)

  return objects
}
