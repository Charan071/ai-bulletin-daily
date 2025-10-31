import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useArticles } from '../context/ArticlesContext.jsx'
import { useEffect, useState } from 'react'

export default function Header() {
  const { query, setQuery, setSelectedTag } = useArticles()
  const [localQuery, setLocalQuery] = useState(query)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    setLocalQuery(query)
  }, [query])

  function onSubmit(e) {
    e.preventDefault()
    setSelectedTag(null)
    setQuery(localQuery)
    if (location.pathname !== '/') navigate('/')
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-gray-300 dark:border-white/10 bg-white dark:bg-black/70 shadow-sm dark:shadow-none glass">
      <div className="container-responsive flex items-center justify-between py-4 gap-4">
        <Link to="/" className="font-semibold text-lg tracking-tight">
          <span className="text-accent">AI</span> Bulletin Daily
        </Link>

        <form onSubmit={onSubmit} className="flex-1 max-w-xl hidden md:block">
          <div className="relative">
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search AI news, topics, tags..."
              className="w-full rounded-full bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 pl-5 pr-24 py-2 outline-none focus:ring-2 focus:ring-accent/60"
            />
            <button type="submit" className="absolute right-1.5 top-1.5 px-3 py-1.5 rounded-full bg-accent text-sm">
              Search
            </button>
          </div>
        </form>

        <nav className="flex items-center gap-4 text-sm">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/hot-news">Hot News</NavItem>
          <NavItem to="/learn">Learn</NavItem>
          <NavItem to="/signup">Sign Up</NavItem>
          <ThemeToggle />
        </nav>
      </div>

      <div className="container-responsive md:hidden pb-4">
        <form onSubmit={onSubmit}>
          <input
            type="text"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-full bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 px-4 py-2 outline-none focus:ring-2 focus:ring-accent/60"
          />
        </form>
      </div>
    </header>
  )
}

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-2 py-1 rounded hover:text-accent ${isActive ? 'text-accent' : 'text-gray-900 dark:text-foreground'}`
      }
      end
    >
      {children}
    </NavLink>
  )
}

function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDark])
  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setIsDark(v => !v)}
      className="ml-2 px-2 py-1 rounded border border-white/10 hover:border-accent/60"
      title="Toggle theme"
    >
      {isDark ? '🌙' : '☀️'}
    </button>
  )
}


