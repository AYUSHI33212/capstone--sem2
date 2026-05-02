# Wandr — Travel Explorer

A React capstone project that lets users search and explore travel destinations using the Anthropic API and Unsplash images.

## Features

- **Search with Debouncing** — 500ms debounce prevents excessive API calls while typing
- **AI-Powered Data** — Uses Claude (Anthropic API) to generate rich place info
- **Unsplash Images** — Real travel photos with a 4-image swappable gallery per card
- **Pagination** — 4 results per page across 3 pages (12 total results)
- **Dark Mode Toggle** — Smooth theme switching via CSS custom properties
- **Skeleton Loading** — Animated placeholders while data loads
- **Error Handling** — Graceful fallback on API/image failures
- **AbortController** — Cancels stale requests on fast typing

## Tech Stack

- React 18 (Vite)
- React Hooks: `useState`, `useEffect`, `useRef`, `useCallback`
- Custom Hooks: `useDebounce`, `useDarkMode`, `usePlaces`
- Fetch API (no Axios)
- CSS Custom Properties for theming
- Unsplash Source API (no key needed)
- Anthropic Claude API

## Getting Started

### 1. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Set up your API key
\`\`\`bash
cp .env.example .env
\`\`\`
Then edit `.env` and add your Anthropic API key:
\`\`\`
VITE_ANTHROPIC_API_KEY=your_api_key_here
\`\`\`
Get a key at: https://console.anthropic.com

### 3. Run the dev server
\`\`\`bash
npm run dev
\`\`\`

### 4. Build for production
\`\`\`bash
npm run build
\`\`\`

## Folder Structure

\`\`\`
src/
├── components/
│   ├── Header.jsx        # Search bar, logo, dark mode toggle
│   ├── StatusBar.jsx     # Results count and page info
│   ├── PlaceCard.jsx     # Individual destination card with gallery
│   ├── SkeletonCard.jsx  # Loading placeholder
│   ├── Pagination.jsx    # Page navigation buttons
│   ├── EmptyState.jsx    # Initial empty search prompt
│   └── styles.js         # Shared inline style objects
├── hooks/
│   ├── useDebounce.js    # Delays value update by N ms
│   ├── useDarkMode.js    # Toggles data-theme on <html>
│   └── usePlaces.js      # Fetches & paginates place data
├── utils/
│   └── getUnsplashUrl.js # Builds Unsplash image URLs
├── styles/
│   └── global.css        # CSS variables, resets, animations
├── App.jsx               # Root component — composes everything
└── main.jsx              # Vite entry point
\`\`\`

## Deployment

Deploy to Vercel or Netlify. Remember to add `VITE_ANTHROPIC_API_KEY` as an environment variable in the deployment dashboard.
