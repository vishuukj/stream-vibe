import { useCallback, useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SearchBar from './components/SearchBar'
import GenreFilter from './components/GenreFilter'
import ShowRow from './components/ShowRow'
import ShowPage from './pages/ShowPage'
import WatchlistPage from './pages/WatchlistPage'
import { useWatchlist } from './context/useWatchlist'
import { featuredShow } from './data/shows'
import { DEFAULT_GENRES, TVMAZE_BASE_URL } from './utils/tvmaze'
import './App.css'

const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Trending', href: '#trending' },
  { label: 'Comedy', href: '#comedy' },
  { label: 'Sci-Fi & Thrillers', href: '#scifi-thrillers' },
]

function App() {
  const { watchlist } = useWatchlist()

  const [shows, setShows] = useState([])
  const [isLoadingShows, setIsLoadingShows] = useState(true)
  const [showsError, setShowsError] = useState(null)
  const [reloadShowsTick, setReloadShowsTick] = useState(0)

  const [selectedGenre, setSelectedGenre] = useState('All')

  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const [searchError, setSearchError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchShows() {
      setIsLoadingShows(true)
      setShowsError(null)

      try {
        const response = await fetch(`${TVMAZE_BASE_URL}/shows`, {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`TVMaze returned HTTP ${response.status}.`)
        }
        const data = await response.json()
        setShows(Array.isArray(data) ? data : [])
      } catch (err) {
        if (err.name === 'AbortError') return
        setShowsError(
          err.message ||
            'Unable to connect to the TVMaze API. Please check your internet connection and try again.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingShows(false)
        }
      }
    }

    fetchShows()
    return () => controller.abort()
  }, [reloadShowsTick])

  const handleClearSearch = useCallback(() => {
    setSearchQuery('')
    setSearchResults([])
    setSearchError(null)
    setIsSearching(false)
  }, [])

  useEffect(() => {
    if (!searchQuery) {
      return undefined
    }

    const controller = new AbortController()

    async function fetchSearchResults() {
      setIsSearching(true)
      setSearchError(null)

      try {
        const response = await fetch(
          `${TVMAZE_BASE_URL}/search/shows?q=${encodeURIComponent(searchQuery)}`,
          { signal: controller.signal }
        )
        if (!response.ok) {
          throw new Error(`Search failed with HTTP ${response.status}.`)
        }
        const data = await response.json()
        const unwrapped = Array.isArray(data)
          ? data.map((entry) => entry?.show).filter(Boolean)
          : []
        setSearchResults(unwrapped)
      } catch (err) {
        if (err.name === 'AbortError') return
        setSearchError(
          err.message || 'Unable to search TVMaze right now. Please try again.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsSearching(false)
        }
      }
    }

    fetchSearchResults()
    return () => controller.abort()
  }, [searchQuery])

  const filteredShows =
    selectedGenre === 'All'
      ? shows
      : shows.filter((show) => show.genres?.includes(selectedGenre))

  const trendingShows = shows
    .filter((show) => (show.rating?.average ?? 0) >= 8.4)
    .slice(0, 24)
  const dramaShows = shows
    .filter((show) => show.genres?.includes('Drama'))
    .slice(0, 24)
  const comedyShows = shows
    .filter((show) => show.genres?.includes('Comedy'))
    .slice(0, 24)
  const sciFiAndThrillerShows = shows
    .filter(
      (show) =>
        show.genres?.includes('Science-Fiction') ||
        show.genres?.includes('Thriller')
    )
    .slice(0, 24)

  const homeElement = (
    <>
      <Hero
        title={featuredShow.title}
        tagline={featuredShow.tagline}
        year={featuredShow.year}
        rating={featuredShow.rating}
        duration={featuredShow.duration}
        description={featuredShow.description}
        videoSrc={featuredShow.videoSrc}
        posterSrc={featuredShow.posterSrc}
      />

      <div className="catalogue">
        <ShowRow
          id="my-watchlist"
          title="My Watchlist"
          shows={watchlist}
          headerAction={
            watchlist.length > 0 ? (
              <Link to="/watchlist" className="show-row__view-link">
                Open Watchlist Page →
              </Link>
            ) : null
          }
          emptyMessage="Your watchlist is currently empty — click '+ Add to Watchlist' on any show card or show page to save titles here."
        />

        <SearchBar
          activeQuery={searchQuery}
          onSearch={setSearchQuery}
          onClear={handleClearSearch}
          isSearching={isSearching}
        />

        {searchQuery && (
          <>
            {isSearching ? (
              <div className="status-banner status-banner--loading" role="status">
                <span className="status-spinner" aria-hidden="true" />
                <p>Searching TVMaze for “{searchQuery}”…</p>
              </div>
            ) : searchError ? (
              <div className="status-banner status-banner--error" role="alert">
                <h2>Search Failed</h2>
                <p>{searchError}</p>
              </div>
            ) : (
              <ShowRow
                id="search-results"
                title={`Search Results for “${searchQuery}”`}
                shows={searchResults}
                emptyMessage={`No shows found matching “${searchQuery}”. Try searching for another title!`}
              />
            )}
          </>
        )}

        {isLoadingShows ? (
          <div className="status-banner status-banner--loading" role="status">
            <span className="status-spinner" aria-hidden="true" />
            <p>Loading live TV shows from TVMaze…</p>
          </div>
        ) : showsError ? (
          <div className="status-banner status-banner--error" role="alert">
            <h2>Unable to Load Live Catalogue</h2>
            <p>{showsError}</p>
            <div className="status-banner__actions">
              <button
                type="button"
                className="retry-btn"
                onClick={() => setReloadShowsTick((n) => n + 1)}
              >
                Retry Connection
              </button>
            </div>
          </div>
        ) : (
          <>
            <GenreFilter
              genres={DEFAULT_GENRES}
              selectedGenre={selectedGenre}
              onSelectGenre={setSelectedGenre}
              matchCount={filteredShows.length}
            />

            {selectedGenre === 'All' ? (
              <>
                <ShowRow
                  id="trending"
                  title="Trending on TVMaze"
                  shows={trendingShows}
                />
                <ShowRow id="drama" title="Drama" shows={dramaShows} />
                <ShowRow id="comedy" title="Comedy" shows={comedyShows} />
                <ShowRow
                  id="scifi-thrillers"
                  title="Sci-Fi & Thrillers"
                  shows={sciFiAndThrillerShows}
                />
              </>
            ) : (
              <ShowRow
                id="genre-results"
                title={`${selectedGenre} Shows`}
                shows={filteredShows}
                emptyMessage={`No shows found in ${selectedGenre}.`}
              />
            )}
          </>
        )}
      </div>
    </>
  )

  return (
    <div className="app">
      <Navbar
        brand="StreamVibe"
        navLinks={navLinks}
        onResetGenre={() => setSelectedGenre('All')}
      />

      <main className="main-content">
        <Routes>
          <Route path="/" element={homeElement} />
          <Route path="/watchlist" element={<WatchlistPage />} />
          <Route path="/show/:id" element={<ShowPage />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>
          <strong>StreamVibe</strong> · Interactive Media &amp; Video Streaming Hub
        </p>
        <p className="footer__sub">
          Powered by TVMaze · React Context, Star Ratings, Router &amp; Vite
        </p>
      </footer>
    </div>
  )
}

export default App
