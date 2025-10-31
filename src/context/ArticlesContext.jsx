import { createContext, useContext, useMemo, useState } from 'react'
import { articles as initialArticles } from '../data/articles.js'

const ArticlesContext = createContext(null)

export function ArticlesProvider({ children }) {
  const [query, setQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState(null)

  const articles = initialArticles

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return articles.filter(a => {
      const matchesQuery = !normalizedQuery || (
        a.title.toLowerCase().includes(normalizedQuery) ||
        a.summary.toLowerCase().includes(normalizedQuery)
      )
      const matchesTag = !selectedTag || a.tags.includes(selectedTag)
      return matchesQuery && matchesTag
    })
  }, [articles, query, selectedTag])

  const hotNews = useMemo(() => filtered.filter(a => a.isHot), [filtered])
  const latest = useMemo(() => [...filtered].sort((a,b) => new Date(b.date) - new Date(a.date)), [filtered])

  const value = {
    articles,
    filtered,
    hotNews,
    latest,
    query,
    setQuery,
    selectedTag,
    setSelectedTag,
  }

  return (
    <ArticlesContext.Provider value={value}>
      {children}
    </ArticlesContext.Provider>
  )
}

export function useArticles() {
  const ctx = useContext(ArticlesContext)
  if (!ctx) throw new Error('useArticles must be used within ArticlesProvider')
  return ctx
}


