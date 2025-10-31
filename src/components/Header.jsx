import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useArticles } from '../context/ArticlesContext.jsx'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import SubscribeModal from './SubscribeModal.jsx'

export default function Header() {
  const { query, setQuery, setSelectedTag } = useArticles()
  const [localQuery, setLocalQuery] = useState(query)
  const navigate = useNavigate()
  const location = useLocation()
  const [subscribeOpen, setSubscribeOpen] = useState(false)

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
    <>
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-gray-300 dark:border-white/10 bg-white dark:bg-black/70 shadow-sm dark:shadow-none glass">
      <div className="container-responsive flex items-center justify-between py-4 gap-4">
        <Link to="/" className="font-semibold text-lg tracking-tight">
          <span className="text-accent">AI</span> Bulletin Daily
        </Link>

        <form onSubmit={onSubmit} className="flex-1 max-w-xl hidden md:block">
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input
              aria-label="Search articles"
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search AI news, topics, tags..."
              className="w-full rounded-full bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 pl-10 pr-24 py-2 outline-none text-neutral-900 dark:text-foreground placeholder-neutral-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-accent/60 focus:border-accent"
            />
            <button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-sm transition-colors duration-200 hover:brightness-110">
              Search
            </button>
          </div>
        </form>

        <nav className="hidden md:flex items-center gap-4 text-sm">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/hot-news">Hot News</NavItem>
          <NavItem to="/learn">Learn</NavItem>
          <button
            id="subscribe-open"
            onClick={() => setSubscribeOpen(true)}
            className="px-3 py-1 rounded-full border border-gray-300 dark:border-white/10 hover:border-accent transition-colors duration-200"
          >
            Subscribe
          </button>
          <ThemeToggle />
        </nav>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>

      <div className="container-responsive md:hidden pb-4">
        <form onSubmit={onSubmit}>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input
              aria-label="Search articles"
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search..."
              className="w-full rounded-full bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 pl-10 pr-4 py-2 outline-none text-neutral-900 dark:text-foreground placeholder-neutral-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-accent/60 focus:border-accent"
            />
          </div>
        </form>
      </div>
    </header>
    <SubscribeModal open={subscribeOpen} onClose={() => setSubscribeOpen(false)} />
    </>
  )
}

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-2 py-1 rounded transition-colors duration-200 hover:text-accent hover:underline underline-offset-4 decoration-accent ${isActive ? 'text-accent' : 'text-neutral-900 dark:text-foreground'}`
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
      className="ml-2 p-1.5 rounded-full border border-gray-300 dark:border-white/10 hover:border-accent transition-colors duration-200"
      title="Toggle theme"
    >
      {isDark ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  )
}

function MobileMenu() {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Open navigation"
        className="p-1.5 rounded border border-gray-300 dark:border-white/10 hover:border-accent transition-colors duration-200"
      >
        {/* Hamburger */}
        <span className="block w-5 h-0.5 bg-current mb-1"></span>
        <span className="block w-5 h-0.5 bg-current mb-1"></span>
        <span className="block w-5 h-0.5 bg-current"></span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-40 rounded-md border border-gray-300 dark:border-white/10 bg-white dark:bg-black/80 shadow-sm p-2">
          <div className="flex flex-col text-sm">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/hot-news">Hot News</NavItem>
            <NavItem to="/learn">Learn</NavItem>
            <button onClick={() => setOpen(false)} className="text-left px-2 py-1 rounded hover:bg-gray-50 dark:hover:bg-white/10 transition-colors" onMouseDown={(e)=>e.preventDefault()}>
              <span onClick={() => document.querySelector('#subscribe-open')?.click()}>Subscribe</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}


