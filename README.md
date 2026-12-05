# StreamVibe — Interactive Media & Video Streaming Hub

A multi-page Netflix-style streaming web application built with **React**, **React Router**, and **Vite**, powered by real-time TV show data from the **TVMaze API**.

## ✨ Features

### Week 3 — Live TVMaze API, Search & Client-Side Routing
- **Live TVMaze Catalogue (`https://api.tvmaze.com/shows`)**: Fetches real TV shows inside `useEffect` in `App.jsx` with dedicated loading spinners, actionable network error banners, HTML tag stripping (`summary.replace(/<[^>]+>/g, '')`), and SVG fallbacks for missing posters or null ratings.
- **Live Show Search (`SearchBar.jsx`)**: Queries `https://api.tvmaze.com/search/shows?q=<term>` on submit and re-runs a `useEffect` when the search query changes, unwrapping `{ score, show }` items into a horizontal `ShowRow` with empty-result messaging.
- **Multi-Page Routing (`react-router-dom`)**: Client-side routes for `/` and `/show/:id` (`ShowPage.jsx`), reading `:id` via `useParams()`, supporting direct URL refresh and browser Back/Forward navigation without full page reloads.
- **Show Details & Live Cast (`ShowPage.jsx` — Stretch Goal)**: Fetches `https://api.tvmaze.com/shows/<id>` and `https://api.tvmaze.com/shows/<id>/cast` to render high-res posters, genres, ratings, stripped summaries, watchlist toggles, and a **Top Cast** grid.

### Week 2 — Genre Filtering & Lifted Watchlist State
- **Dynamic Genre Filter (`GenreFilter.jsx`)**: Filters TVMaze shows across `All`, `Drama`, `Comedy`, `Science-Fiction`, `Thriller`, `Action`, and `Crime`.
- **Shared Watchlist & Navbar Counter**: Stores unique show IDs in `App.jsx` state, syncs `+ Add to Watchlist` / `✓ Remove` across cards and `ShowPage`, and keeps the **My Watchlist** row synced with the Navbar counter.

### Week 1 — Liquid-Glass Dark UI, Hero Video & Shader Button
- **Animated Liquid-Glass Navbar (`Navbar.jsx`)**: Frosted liquid-glass pills and `4K HDR` badge with rotating prismatic rims and light sheen.
- **Hero Video & ThreeUI Chrome Upload (`Hero.jsx` & `Scene.tsx`)**: Native HTML5 `<video controls>` preview alongside the ThreeUI WebGL `chrome-upload` shader button.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run linter & production build check
npm run lint
npm run build
```
