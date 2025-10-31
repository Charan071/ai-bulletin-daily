import { useParams, Link } from 'react-router-dom'
import { useArticles } from '../context/ArticlesContext.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import ActionsBar from '../components/ActionsBar.jsx'

export default function ArticleDetail() {
  const { id } = useParams()
  const { articles } = useArticles()
  const article = articles.find(a => a.id === id)

  if (!article) {
    return (
      <div className="space-y-4">
        <p className="text-muted">Article not found.</p>
        <Link to="/" className="text-accent">← Back to Home</Link>
      </div>
    )
  }

  const related = articles.filter(a => a.id !== id && a.tags.some(t => article.tags.includes(t))).slice(0,3)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <article className="lg:col-span-2 space-y-4">
        <Link to="/" className="text-accent">← Back</Link>
        <h1 className="text-3xl font-semibold leading-tight">{article.title}</h1>
        <div className="text-sm text-muted flex items-center gap-3">
          <span>{new Date(article.date).toLocaleDateString()}</span>
          <span>•</span>
          <span>{article.readingTime} read</span>
        </div>
        <div className="prose prose-invert max-w-none">
          <p>{article.content}</p>
        </div>
        <ActionsBar initialLikes={article.likes} initialComments={article.comments} />
      </article>

      <aside className="lg:col-span-1 space-y-4">
        <h3 className="font-semibold">Related</h3>
        <div className="space-y-4">
          {related.map(r => (
            <ArticleCard key={r.id} article={r} />
          ))}
        </div>
      </aside>
    </div>
  )
}


