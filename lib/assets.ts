const assetBaseUrl = (process.env.NEXT_PUBLIC_ASSET_BASE_URL || '').replace(/\/+$/, '')
// The release builder uses the public/ tree ID, so unchanged images stay cached.
const revision = process.env.NEXT_PUBLIC_ASSET_REVISION || '20261230'

export function assetUrl(path: string) {
  if (/^(?:https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path
  }

  return `${assetBaseUrl}/${path.replace(/^\/+/, '')}?v=${revision}`
}
