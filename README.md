# StreamVibe — Interactive Media & Video Streaming Hub

Week 1 milestone for the **StreamVibe** React project: a Netflix-style streaming home page built with **React** and **Vite**, demonstrating reusable component architecture, unidirectional data flow via props, and dynamic list rendering with `.map()` and `.filter()`.

## ✨ Features

- **Sticky Dark-Theme Navbar (`Navbar.jsx`)**: Brand header with quick section links and profile indicator.
- **Featured Hero Player (`Hero.jsx`)**: Showcases a featured title, metadata, synopsis, and a native HTML5 `<video controls>` player streaming a local sample clip (`public/sample-clip.mp4`).
- **Props-Driven Show Cards (`ShowCard.jsx`)**: Displays poster artwork, title, release year, and star rating received strictly via props, plus the **Stretch Goal** hover effect that enlarges the card and reveals its genre badge.
- **Reusable Horizontal Show Rows (`ShowRow.jsx`)**: Uses `display: flex` and `overflow-x: auto` to render sideways-scrolling rows (`Trending`, `Comedy`, and `Sci-Fi & Thrillers`) filtered from `src/data/shows.js`.

## 🗂️ Project Structure

```text
StreamVibe/
├── public/
│   ├── posters/          # Custom SVG show posters & hero backdrop
│   ├── favicon.svg
│   └── sample-clip.mp4   # Compact CC0 sample video clip
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ShowCard.jsx
│   │   └── ShowRow.jsx
│   ├── data/
│   │   └── shows.js      # 12 show objects + featured hero metadata
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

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
