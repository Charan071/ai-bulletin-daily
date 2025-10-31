import { useArticles } from '../context/ArticlesContext.jsx'
import ArticleCard from '../components/ArticleCard.jsx'

export default function Learn() {
  const { filtered } = useArticles()
  const educational = filtered.filter(a => a.tags.includes('Research') || a.tags.includes('Best Practices') || a.tags.includes('Case Study'))

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Learn</h1>
      <p className="text-muted">Educational AI articles, best practices, and case studies.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {educational.map(a => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </div>
  )
}


