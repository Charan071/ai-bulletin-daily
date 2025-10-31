import { Link } from 'react-router-dom'
import ActionsBar from './ActionsBar.jsx'

export default function ArticleCard({ article }) {
  return (
    <article className="rounded-lg border border-gray-300 dark:border-white/10 p-5 hover:border-accent/40 transition-colors duration-200 hover:bg-gray-50 dark:hover:bg-white/10 bg-white dark:bg-white/5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold leading-snug">
            <Link to={`/article/${article.id}`} className="hover:text-accent">{article.title}</Link>
          </h3>
          <p className="mt-2 text-sm text-muted">{article.summary}</p>
        </div>
        {article.isHot && (
          <span className="text-xs rounded bg-accent/20 text-accent px-2 py-1">HOT</span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted">
        <span>{new Date(article.date).toLocaleDateString()}</span>
        <span>•</span>
        <span>{article.readingTime} read</span>
        <span>•</span>
        <div className="flex gap-2 flex-wrap">
          {article.tags.map(t => (
            <span key={t} className="px-2 py-0.5 rounded bg-gray-50 dark:bg-white/5 border border-gray-300 dark:border-white/10">{t}</span>
          ))}
        </div>
      </div>

      <ActionsBar initialLikes={article.likes} initialComments={article.comments} />
    </article>
  )
}


