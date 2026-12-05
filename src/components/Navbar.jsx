import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useWatchlist } from '../context/useWatchlist'

function Navbar({
  brand = 'StreamVibe',
  navLinks = [],
  onResetGenre,
}) {
  const { watchlist } = useWatchlist()
  const watchlistCount = watchlist.length
  const [activeHref, setActiveHref] = useState('#top')
  const location = useLocation()
  const navigate = useNavigate()

  const handleSectionNav = (event, href) => {
    setActiveHref(href)
    onResetGenre?.()

    if (location.pathname !== '/') {
      event.preventDefault()
      navigate(`/${href === '#top' ? '' : href}`)
      setTimeout(() => {
        if (href === '#top') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
        }
      }, 60)
    }
  }

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link
          to="/"
          className="navbar__brand"
          aria-label={`${brand} Home`}
          onClick={() => {
            setActiveHref('#top')
            onResetGenre?.()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <span className="navbar__logo-icon" aria-hidden="true">
            ▶
          </span>
          <span className="navbar__logo-text">{brand}</span>
        </Link>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links">
            {navLinks.map((link, index) => {
              const isActive =
                location.pathname === '/' && activeHref === link.href
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="navbar__link"
                    data-active={isActive}
                    style={{ '--nav-delay': `${index * 0.65}s` }}
                    onClick={(event) => handleSectionNav(event, link.href)}
                  >
                    <span className="navbar__link-ring" aria-hidden="true" />
                    <span className="navbar__link-sheen" aria-hidden="true" />
                    <span className="navbar__link-dot" aria-hidden="true" />
                    <span className="navbar__link-text">{link.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="navbar__actions">
          <Link
            to="/watchlist"
            className="navbar__watchlist"
            data-active={location.pathname === '/watchlist'}
            aria-label={`My Watchlist: ${watchlistCount} ${watchlistCount === 1 ? 'show' : 'shows'}`}
          >
            <span className="navbar__badge-ring" aria-hidden="true" />
            <span className="navbar__badge-sheen" aria-hidden="true" />
            <span className="navbar__watchlist-label">Watchlist</span>
            <span className="navbar__watchlist-count">{watchlistCount}</span>
          </Link>

          <span
            className="navbar__badge"
            title="4K Ultra HD · High Dynamic Range Active"
          >
            <span className="navbar__badge-ring" aria-hidden="true" />
            <span className="navbar__badge-sheen" aria-hidden="true" />
            <span className="navbar__badge-dot" aria-hidden="true" />
            <span className="navbar__badge-text">4K HDR</span>
          </span>

          <div
            className="navbar__avatar"
            title="Member Profile"
            aria-label="Member Profile"
          >
            SV
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
