import { useMemo } from 'react'
import { useArticles } from '../context/ArticlesContext.jsx'

export default function Sidebar() {
  const { articles, selectedTag, setSelectedTag, setQuery } = useArticles()

  const tags = useMemo(() => {
    const counter = new Map()
    for (const a of articles) {
      for (const t of a.tags) {
        counter.set(t, (counter.get(t) || 0) + 1)
      }
    }
    return [...counter.entries()].sort((a,b) => b[1] - a[1])
  }, [articles])

  function toggleTag(tag) {
    setQuery('')
    setSelectedTag(prev => (prev === tag ? null : tag))
  }

  return (
    <aside className="space-y-6">
      <section className="rounded-lg border border-gray-300 dark:border-white/10 p-4 bg-white dark:bg-white/5 shadow-sm">
        <h4 className="font-semibold mb-3">Popular Tags</h4>
        <div className="flex flex-wrap gap-2">
          {tags.map(([tag, count]) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={
                `text-xs px-2 py-1 rounded border ${selectedTag === tag ? 'bg-accent text-white border-accent' : 'bg-gray-50 dark:bg-white/5 border-gray-300 dark:border-white/10 hover:border-accent/50'}`
              }
            >
              {tag} <span className="opacity-70">({count})</span>
            </button>
          ))}
        </div>
        {selectedTag && (
          <button
            className="mt-3 text-xs text-accent hover:underline"
            onClick={() => setSelectedTag(null)}
          >
            Clear tag filter
          </button>
        )}
      </section>
    </aside>
  )
}


