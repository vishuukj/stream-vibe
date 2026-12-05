# StreamVibe — Interactive Media & Video Streaming Hub

A Netflix-style streaming web app built with **React** and **Vite**, demonstrating reusable components, props, lifted state (`useState`), conditional rendering, and interactive media controls.

## ✨ Features

### Week 2 — Genre Filters, Details Modal & Watchlist with State
- **Interactive Genre Filtering (`GenreFilter.jsx`)**: Filter the show catalogue dynamically across `All`, `Drama`, `Comedy`, `Sci-Fi`, and `Thriller` using lifted `selectedGenre` state in `App.jsx`.
- **Show Details Modal (`ShowModal.jsx`)**: Clicking any `ShowCard` opens an accessible details modal with full synopsis, cast, maturity rating, seasons/episodes, and watchlist controls. Closes via the **Close** button, clicking the dark backdrop (`event.stopPropagation()` inside dialog), or pressing the **Escape** key (**Stretch Goal**).
- **Lifted Watchlist State & Live Navbar Counter**: Stores unique show IDs in `watchlist` state in `App.jsx` (preventing duplicates), toggles between `+ Add to Watchlist` and `✓ Remove` on both cards and modal, renders a dedicated **My Watchlist** row at the top of the catalogue (with a friendly empty-state message), and syncs the live count badge in `Navbar.jsx`.

### Week 1 — Show Catalogue, Liquid-Glass UI & Shader Controls
- **Animated Liquid-Glass Navbar (`Navbar.jsx`)**: Frosted liquid-glass navigation pills and `4K HDR` indicator with rotating prismatic borders and light sheen.
- **Featured Hero Video & ThreeUI Shader Button (`Hero.jsx` & `Scene.tsx`)**: Cinematic sci-fi hero section with a native HTML5 `<video controls>` player (`public/sample-clip.mp4`) and ThreeUI WebGL `ShaderButtons` (`chrome-upload`).
- **Reusable Horizontal Show Rows (`ShowRow.jsx` & `ShowCard.jsx`)**: Sideways-scrolling rows with hover card enlargement and genre badge reveal.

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
