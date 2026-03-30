const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

// Category placeholder colors for SVG
const categoryColors: Record<string, string> = {
  plated: '#c8a000',
  carbide: '#555577',
  platinum: '#aaaacc',
  rareearth: '#668866',
  copper: '#c87533',
  iron: '#666677',
  aluminum: '#aabbcc',
  stainless: '#99aabb',
  wire: '#884422',
}

export function resolveImageUrl(path: string): string {
  if (!path) return getPlaceholder('default')

  // Already an absolute URL
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }
  
  // Use BASE_URL for public assets
  if (path.startsWith('/images/')) {
    const base = import.meta.env.BASE_URL || '/'
    return `${base}${path.slice(1)}`
  }

  // In mock mode or dev, use placeholder or static assets
  if (USE_MOCK || !path.startsWith('/api/')) {
    // Try to serve from public folder; fallback to placeholder
    const base = import.meta.env.BASE_URL || '/'
    return path.startsWith('/') ? `${base}${path.slice(1)}` : path
  }

  // Production: API file preview
  return `${BASE_URL}${path}`
}

export function getPlaceholder(category: string): string {
  const color = categoryColors[category] || '#8899aa'
  // Return inline SVG as data URL
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="${color}" opacity="0.2"/>
    <rect width="400" height="300" fill="none" stroke="${color}" stroke-width="2"/>
    <text x="200" y="155" text-anchor="middle" fill="${color}" font-size="16" font-family="sans-serif">画像準備中</text>
  </svg>`
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`
}
