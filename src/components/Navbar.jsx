function Navbar({ brand = 'StreamVibe', navLinks = [] }) {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a href="#top" className="navbar__brand" aria-label={`${brand} Home`}>
          <span className="navbar__logo-icon" aria-hidden="true">
            ▶
          </span>
          <span className="navbar__logo-text">{brand}</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="navbar__link">
                  {link.label}
                </a>
              </li>
            ))}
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
