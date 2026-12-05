import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ShowRow from './components/ShowRow'
import shows, { featuredShow } from './data/shows'
import './App.css'

const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Trending', href: '#trending' },
  { label: 'Comedy', href: '#comedy' },
  { label: 'Sci-Fi & Thrillers', href: '#scifi-thrillers' },
]

function App() {
  const trendingShows = shows.filter((show) => show.rating >= 8.5)
  const comedyShows = shows.filter((show) => show.genre === 'Comedy')
  const sciFiAndThrillerShows = shows.filter(
    (show) => show.genre === 'Sci-Fi' || show.genre === 'Thriller'
  )

  return (
    <div className="app">
      <Navbar brand="StreamVibe" navLinks={navLinks} />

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
          <ShowRow id="trending" title="Trending" shows={trendingShows} />
          <ShowRow id="comedy" title="Comedy" shows={comedyShows} />
          <ShowRow
            id="scifi-thrillers"
            title="Sci-Fi &amp; Thrillers"
            shows={sciFiAndThrillerShows}
          />
        </div>
      </main>

      <footer className="footer">
        <p>
          <strong>StreamVibe</strong> · Interactive Media &amp; Video Streaming Hub
        </p>
        <p className="footer__sub">Built with React &amp; Vite · Week 1 Milestone</p>
      </footer>
    </div>
  )
}

export default App
