import { useArticles } from '../context/ArticlesContext.jsx'
import { useUserInteractions } from '../context/UserInteractionsContext.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import { BookMarked, Loader2 } from 'lucide-react'

export default function Bookmarks() {
  const { articles, loading } = useArticles()
  const { bookmarks } = useUserInteractions()

  const bookmarkedArticles = articles.filter(article => 
    bookmarks.includes(article.id)
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <BookMarked className="text-accent" size={32} />
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold">Saved Articles</h1>
          <p className="text-muted">
            {bookmarkedArticles.length} {bookmarkedArticles.length === 1 ? 'article' : 'articles'} saved for later
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin text-accent" size={32} />
        </div>
      ) : bookmarkedArticles.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-white/5 rounded-lg border border-gray-300 dark:border-white/10">
          <BookMarked className="mx-auto mb-4 text-gray-400" size={48} />
          <p className="text-gray-400 text-lg mb-2">No saved articles yet</p>
          <p className="text-sm text-muted">
            Click the bookmark icon on any article to save it here
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {bookmarkedArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  )
}
