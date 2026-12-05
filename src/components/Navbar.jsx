import { useState } from 'react'

function Navbar({ brand = 'StreamVibe', navLinks = [] }) {
  const [activeHref, setActiveHref] = useState('#top')

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a
          href="#top"
          className="navbar__brand"
          aria-label={`${brand} Home`}
          onClick={() => setActiveHref('#top')}
        >
          <span className="navbar__logo-icon" aria-hidden="true">
            ▶
          </span>
          <span className="navbar__logo-text">{brand}</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links">
            {navLinks.map((link, index) => {
              const isActive = activeHref === link.href
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="navbar__link"
                    data-active={isActive}
                    style={{ '--nav-delay': `${index * 0.65}s` }}
                    onClick={() => setActiveHref(link.href)}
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
          <span className="navbar__badge" title="4K Ultra HD · High Dynamic Range Active">
            <span className="navbar__badge-ring" aria-hidden="true" />
            <span className="navbar__badge-sheen" aria-hidden="true" />
            <span className="navbar__badge-dot" aria-hidden="true" />
            <span className="navbar__badge-text">4K HDR</span>
          </span>
          <div className="navbar__avatar" title="Member Profile" aria-label="Member Profile">
            SV
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
