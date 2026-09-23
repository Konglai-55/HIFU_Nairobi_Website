const DEFAULT_ASSET_BASE_URL = 'https://yiyuan.cn-nb1.rains3.com/site-assets/v1'

const assetBaseUrl = (
  process.env.NEXT_PUBLIC_ASSET_BASE_URL || DEFAULT_ASSET_BASE_URL
).replace(/\/+$/, '')

/** Resolve a site-owned asset through the configured public object-storage URL. */
export function assetUrl(path: string) {
  if (/^(?:https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path
  }

  return `${assetBaseUrl}/${path.replace(/^\/+/, '')}`
}

