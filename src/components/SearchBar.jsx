import { useState } from 'react'

function SearchBar({ activeQuery, onSearch, onClear, isSearching }) {
  const [term, setTerm] = useState(activeQuery || '')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = term.trim()
    if (!trimmed) {
      onClear()
      return
    }
    onSearch(trimmed)
  }

  const handleClear = () => {
    setTerm('')
    onClear()
  }

  return (
    <section className="search-section" aria-label="Search TV shows">
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-input-wrap">
          <span className="search-icon" aria-hidden="true">
            ⌕
          </span>
          <input
            type="search"
            className="search-input"
            placeholder="Search live TVMaze shows (e.g., Breaking Bad, Stranger Things, Arcane)…"
            aria-label="Search TV shows by title"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
          />
        </div>

        <div className="search-actions">
          <button
            type="submit"
            className="search-submit-btn"
            disabled={isSearching}
          >
            {isSearching ? 'Searching…' : 'Search'}
          </button>

          {(activeQuery || term) && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={handleClear}
            >
              Clear
            </button>
          )}
        </div>
      </form>
    </section>
  )
}

export default SearchBar
