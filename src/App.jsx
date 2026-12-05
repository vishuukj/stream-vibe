import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import GenreFilter from './components/GenreFilter'
import ShowRow from './components/ShowRow'
import ShowModal from './components/ShowModal'
import shows, { featuredShow, GENRES } from './data/shows'
import './App.css'

const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Trending', href: '#trending' },
  { label: 'Comedy', href: '#comedy' },
  { label: 'Sci-Fi & Thrillers', href: '#scifi-thrillers' },
]

function App() {
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [selectedShow, setSelectedShow] = useState(null)
  const [watchlist, setWatchlist] = useState([])

  const handleToggleWatchlist = (showId) => {
    setWatchlist((prev) =>
      prev.includes(showId)
        ? prev.filter((id) => id !== showId)
        : [...prev, showId]
    )
  }

  const watchlistShows = watchlist
    .map((id) => shows.find((show) => show.id === id))
    .filter(Boolean)

  const filteredShows =
    selectedGenre === 'All'
      ? shows
      : shows.filter((show) => show.genre === selectedGenre)

  const trendingShows = shows.filter((show) => show.rating >= 8.6)
  const dramaShows = shows.filter((show) => show.genre === 'Drama')
  const comedyShows = shows.filter((show) => show.genre === 'Comedy')
  const sciFiAndThrillerShows = shows.filter(
    (show) => show.genre === 'Sci-Fi' || show.genre === 'Thriller'
  )

  return (
    <div className="app">
      <Navbar
        brand="StreamVibe"
        navLinks={navLinks}
        watchlistCount={watchlist.length}
        onResetGenre={() => setSelectedGenre('All')}
      />

      <main className="main-content">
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
            shows={watchlistShows}
            watchlist={watchlist}
            onSelectShow={setSelectedShow}
            onToggleWatchlist={handleToggleWatchlist}
            emptyMessage="Your watchlist is currently empty — click '+ Add to Watchlist' on any show card or inside its details modal to save titles here."
          />

          <GenreFilter
            genres={GENRES}
            selectedGenre={selectedGenre}
            onSelectGenre={setSelectedGenre}
            matchCount={filteredShows.length}
          />

          {selectedGenre === 'All' ? (
            <>
              <ShowRow
                id="trending"
                title="Trending"
                shows={trendingShows}
                watchlist={watchlist}
                onSelectShow={setSelectedShow}
                onToggleWatchlist={handleToggleWatchlist}
              />
              <ShowRow
                id="drama"
                title="Drama"
                shows={dramaShows}
                watchlist={watchlist}
                onSelectShow={setSelectedShow}
                onToggleWatchlist={handleToggleWatchlist}
              />
              <ShowRow
                id="comedy"
                title="Comedy"
                shows={comedyShows}
                watchlist={watchlist}
                onSelectShow={setSelectedShow}
                onToggleWatchlist={handleToggleWatchlist}
              />
              <ShowRow
                id="scifi-thrillers"
                title="Sci-Fi & Thrillers"
                shows={sciFiAndThrillerShows}
                watchlist={watchlist}
                onSelectShow={setSelectedShow}
                onToggleWatchlist={handleToggleWatchlist}
              />
            </>
          ) : (
            <ShowRow
              id="genre-results"
              title={`${selectedGenre} Shows`}
              shows={filteredShows}
              watchlist={watchlist}
              onSelectShow={setSelectedShow}
              onToggleWatchlist={handleToggleWatchlist}
            />
          )}
        </div>
      </main>

      {selectedShow && (
        <ShowModal
          show={selectedShow}
          isInWatchlist={watchlist.includes(selectedShow.id)}
          onClose={() => setSelectedShow(null)}
          onToggleWatchlist={handleToggleWatchlist}
        />
      )}

      <footer className="footer">
        <p>
          <strong>StreamVibe</strong> · Interactive Media &amp; Video Streaming Hub
        </p>
        <p className="footer__sub">
          Built with React &amp; Vite · Week 2 Milestone (Genre Filters, Details Modal &amp; Watchlist)
        </p>
      </footer>
    </div>
  )
}

export default App
