export const TVMAZE_BASE_URL = 'https://api.tvmaze.com'

export const DEFAULT_GENRES = [
  'All',
  'Drama',
  'Comedy',
  'Science-Fiction',
  'Thriller',
  'Action',
  'Crime',
]

export function stripHtml(html) {
  if (!html || typeof html !== 'string') {
    return 'No summary available for this show yet.'
  }
  const text = html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  return text || 'No summary available for this show yet.'
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function getShowPoster(show, size = 'medium') {
  const image = show?.image
  if (image) {
    if (size === 'original' && image.original) return image.original
    if (image.medium) return image.medium
    if (image.original) return image.original
  }

  const title = escapeXml((show?.name || 'Untitled Show').slice(0, 26))
  const genre = escapeXml(show?.genres?.[0] || 'TV Series')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#111827"/>
        <stop offset="55%" stop-color="#1e1b4b"/>
        <stop offset="100%" stop-color="#3b0764"/>
      </linearGradient>
    </defs>
    <rect width="400" height="600" fill="url(#g)"/>
    <circle cx="200" cy="235" r="72" fill="#e50914" fill-opacity="0.18" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="2"/>
    <polygon points="188,210 188,260 226,235" fill="#f8fafc" fill-opacity="0.85"/>
    <text x="200" y="385" text-anchor="middle" fill="#f8fafc" font-family="system-ui, sans-serif" font-size="22" font-weight="800">${title}</text>
    <text x="200" y="422" text-anchor="middle" fill="#7dd3fc" font-family="system-ui, sans-serif" font-size="14" font-weight="600" letter-spacing="2">${genre.toUpperCase()}</text>
    <text x="200" y="545" text-anchor="middle" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="11" letter-spacing="3">STREAMVIBE ARCHIVE</text>
  </svg>`

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export function getShowRating(show) {
  const avg = show?.rating?.average
  return typeof avg === 'number' ? avg.toFixed(1) : 'N/A'
}

export function getShowYear(show) {
  if (!show?.premiered || typeof show.premiered !== 'string') {
    return '—'
  }
  return show.premiered.slice(0, 4)
}

export function getShowGenres(show) {
  return Array.isArray(show?.genres) && show.genres.length > 0
    ? show.genres
    : ['TV Series']
}

export function getPersonAvatar(person) {
  if (person?.image?.medium) return person.image.medium
  if (person?.image?.original) return person.image.original

  const initials = escapeXml(
    (person?.name || '?')
      .split(' ')
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  )
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200" width="160" height="200">
    <rect width="160" height="200" fill="#161d2f"/>
    <circle cx="80" cy="82" r="36" fill="#24304d"/>
    <text x="80" y="92" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, sans-serif" font-size="24" font-weight="700">${initials}</text>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
