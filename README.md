# AI Bulletin Daily (Frontend)

A modern, minimal, dark-themed AI news site built with React + Vite + TailwindCSS. Includes routing, a sticky header with search, tag-based filtering, and modular components ready for real data integration.

## Tech Stack
- React (Vite)
- TailwindCSS
- React Router DOM

## Local Setup

1) Create the project (if starting fresh)

```bash
npm create vite@latest ai-bulletin-daily -- --template react
cd ai-bulletin-daily
```

2) Install dependencies

```bash
npm install
```

3) Run the dev server

```bash
npm run dev
```

Then open the printed local URL in your browser.

## Scripts
- `npm run dev` – Start development server
- `npm run build` – Production build
- `npm run preview` – Preview production build locally

## Directory Tree (key files)

```
ai-bulletin-daily/
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ vite.config.js
├─ src/
│  ├─ index.css
│  ├─ main.jsx
│  ├─ App.jsx
│  ├─ layouts/
│  │  └─ MainLayout.jsx
│  ├─ context/
│  │  └─ ArticlesContext.jsx
│  ├─ data/
│  │  └─ articles.js
│  ├─ components/
│  │  ├─ Header.jsx
│  │  ├─ Footer.jsx
│  │  ├─ ArticleCard.jsx
│  │  ├─ Sidebar.jsx
│  │  └─ Section.jsx
│  └─ pages/
│     ├─ Home.jsx
│     ├─ HotNews.jsx
│     ├─ Learn.jsx
│     └─ Signup.jsx
```

## Notes
- Dark mode is default.
- Search filters by title/summary across mock articles.
- Tag filtering is available in the sidebar.
- Like/comment/share buttons are visible but non-functional (placeholder only).

## Next Steps (Phase 2)
- Connect to a real backend or API.
- Replace mock data with live feeds.
- Implement auth for Sign Up / Sign In.
- Add article detail pages and persistent reactions.
