# StreamVibe — Interactive Media & Video Streaming Hub

A responsive, multi-page Netflix-style streaming web application built with **React**, **React Context**, **React Router**, and **Vite**, powered by live TV show data from the **TVMaze API**.

## 📸 Screenshots

### Hero Banner, Liquid-Glass Navbar & ThreeUI Chrome Upload
![StreamVibe Hero Overview](./docs/screenshots/hero-overview.png)

### Live TVMaze Catalogue, Watchlist Sync & Personal Star Ratings
![StreamVibe Catalogue and Star Ratings](./docs/screenshots/home-hero.png)

---

## ✨ Features Across Milestones

### Week 4 — Global Watchlist Context, Star Ratings, Mobile Polish & Deploy Ready
- **React Context Watchlist (`WatchlistContext.jsx` & `useWatchlist.js`)**: Eliminates prop drilling across Home (`/`), Show Details (`/show/:id`), and the dedicated Watchlist page (`/watchlist`). Stores full normalized show objects (`id`, `name`, `image`, `genres`, `premiered`, `rating`, `summary`) and syncs automatically to `localStorage` (`watchlist`).
- **Personal 1–5 Star Ratings (`StarRating.jsx`)**: Reusable interactive 5-star rating control rendered on show cards and `ShowPage`, persisted per show ID in `WatchlistContext` + `localStorage` (`streamvibe-ratings`).
- **Custom `useRef` Hero Video Controls (`Hero.jsx` — Stretch Goal)**: Custom **Play**, **Pause**, and **Mute / Unmute** buttons controlling the `<video>` element directly via `useRef`.
- **Phone-Responsive Layout & SPA Deep-Link Routing**: Mobile-friendly scrollable nav strip, 2-column phone grids, and SPA rewrite configs for both Netlify (`public/_redirects`) and Vercel (`vercel.json`).

### Week 3 — Live TVMaze API, Search & Client-Side Routing
- **Live TVMaze Data (`tvmaze.js`)**: Fetches `https://api.tvmaze.com/shows`, `https://api.tvmaze.com/search/shows?q=<term>`, `https://api.tvmaze.com/shows/<id>`, and `https://api.tvmaze.com/shows/<id>/cast` with loading spinners, actionable error banners, HTML summary stripping, and null-safe poster/rating fallbacks.

### Week 1 & 2 — Liquid-Glass UI, Genre Filtering & Shader Controls
- **Animated Liquid-Glass Navbar (`Navbar.jsx`)**: Frosted liquid-glass navigation pills, live Watchlist badge, and `4K HDR` indicator with rotating prismatic rims.
- **Dynamic Genre Filtering (`GenreFilter.jsx`)**: Instant filtering across `All`, `Drama`, `Comedy`, `Science-Fiction`, `Thriller`, `Action`, and `Crime`.

---

## 🛠️ Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/vishuukj/stream-vibe.git
cd stream-vibe

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev

# 4. Lint & build for production
npm run lint
npm run build
```

## 🚀 Deploy to Netlify or Vercel (Free Plan)

SPA deep-link routing (`/watchlist` and `/show/:id`) is pre-configured out of the box via `public/_redirects` and `vercel.json`:

- **Vercel**: Import `vishuukj/stream-vibe` at [vercel.com/new](https://vercel.com/new) (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`) and click **Deploy**.
- **Netlify**: Import `vishuukj/stream-vibe` at [app.netlify.com/start](https://app.netlify.com/start) (Build Command: `npm run build`, Publish Directory: `dist`) and click **Deploy site**.
