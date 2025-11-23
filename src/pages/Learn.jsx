import { useArticles } from '../context/ArticlesContext.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import { Loader2 } from 'lucide-react'

export default function Learn() {
  const { filtered, loading } = useArticles()
  const educational = filtered.filter(a => a.tags.includes('Research') || a.tags.includes('Best Practices') || a.tags.includes('Case Study'))

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Learn</h1>
      <p className="text-muted">Educational AI articles, best practices, and case studies.</p>
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin text-accent" size={32} />
        </div>
      ) : educational.length === 0 ? (
        <p className="text-gray-400 italic text-center py-6">
          No educational articles available yet.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {educational.map(a => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  )
}


