import { useCallback, useEffect, useMemo, useState } from 'react'
import { WatchlistContext } from './useWatchlist'

const WATCHLIST_STORAGE_KEY = 'watchlist'
const RATINGS_STORAGE_KEY = 'streamvibe-ratings'

function normalizeShow(show) {
  if (!show || show.id == null) return null
  return {
    id: Number(show.id),
    name: show.name || show.title || 'Untitled Show',
    image: show.image
      ? {
          medium: show.image.medium || show.image.original || null,
          original: show.image.original || show.image.medium || null,
        }
      : show.poster
        ? { medium: show.poster, original: show.poster }
        : null,
    genres: Array.isArray(show.genres)
      ? show.genres
      : show.genre
        ? [show.genre]
        : [],
    premiered: show.premiered || (show.year ? `${show.year}-01-01` : null),
    rating:
      typeof show.rating === 'object' && show.rating !== null
        ? { average: show.rating.average ?? null }
        : typeof show.rating === 'number'
          ? { average: show.rating }
          : { average: null },
    summary: show.summary || show.description || '',
  }
}

function loadInitialWatchlist() {
  try {
    const parsed = JSON.parse(localStorage.getItem(WATCHLIST_STORAGE_KEY)) || []
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item) => item && typeof item === 'object' && item.id != null)
      .map(normalizeShow)
      .filter(Boolean)
  } catch {
    return []
  }
}

function loadInitialRatings() {
  try {
    const parsed = JSON.parse(localStorage.getItem(RATINGS_STORAGE_KEY)) || {}
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : {}
  } catch {
    return {}
  }
}

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => loadInitialWatchlist())
  const [ratings, setRatings] = useState(() => loadInitialRatings())

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist))
    } catch {
      // Ignore storage quota / privacy errors
    }
  }, [watchlist])

  useEffect(() => {
    try {
      localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(ratings))
    } catch {
      // Ignore storage quota / privacy errors
    }
  }, [ratings])

  const add = useCallback((show) => {
    const normalized = normalizeShow(show)
    if (!normalized) return
    setWatchlist((prev) =>
      prev.some((item) => item.id === normalized.id)
        ? prev
        : [...prev, normalized]
    )
  }, [])

  const remove = useCallback((showId) => {
    const numericId = Number(showId)
    setWatchlist((prev) => prev.filter((item) => item.id !== numericId))
  }, [])

  const isInWatchlist = useCallback(
    (showId) => {
      const numericId = Number(showId)
      return watchlist.some((item) => item.id === numericId)
    },
    [watchlist]
  )

  const toggleWatchlist = useCallback(
    (show) => {
      if (!show || show.id == null) return
      const numericId = Number(show.id)
      setWatchlist((prev) => {
        if (prev.some((item) => item.id === numericId)) {
          return prev.filter((item) => item.id !== numericId)
        }
        const normalized = normalizeShow(show)
        return normalized ? [...prev, normalized] : prev
      })
    },
    []
  )

  const setRating = useCallback((showId, stars) => {
    const numericId = Number(showId)
    const clamped = Math.max(1, Math.min(5, Number(stars)))
    setRatings((prev) => ({
      ...prev,
      [numericId]: clamped,
    }))
  }, [])

  const getRating = useCallback(
    (showId) => ratings[Number(showId)] || 0,
    [ratings]
  )

  const value = useMemo(
    () => ({
      watchlist,
      add,
      remove,
      isInWatchlist,
      toggleWatchlist,
      ratings,
      setRating,
      getRating,
    }),
    [
      watchlist,
      add,
      remove,
      isInWatchlist,
      toggleWatchlist,
      ratings,
      setRating,
      getRating,
    ]
  )

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  )
}
