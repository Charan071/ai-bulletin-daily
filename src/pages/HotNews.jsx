import { useArticles } from '../context/ArticlesContext.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import { Loader2, TrendingUp } from 'lucide-react'

export default function HotNews() {
  const { hotNews, articles, loading } = useArticles()

  // Calculate trending score: (likes + comments) / days_since_published
  const getTrendingScore = (article) => {
    const engagement = article.likes + article.comments
    const daysSince = Math.max(1, Math.floor(
      (Date.now() - new Date(article.date).getTime()) / (1000 * 60 * 60 * 24)
    ))
    return engagement / daysSince
  }

  // Get trending articles (high engagement relative to recency)
  const trendingArticles = [...articles]
    .sort((a, b) => getTrendingScore(b) - getTrendingScore(a))
    .slice(0, 9)

  return (
    <div className="space-y-8">
      {/* Hot News Section */}
      <div>
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-semibold mb-2">🔥 Hot News</h1>
          <p className="text-muted">
            Featured and breaking stories marked as hot by our editorial team
          </p>
        </div>
        
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="animate-spin text-accent" size={32} />
          </div>
        ) : hotNews.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-white/5 rounded-lg border border-gray-300 dark:border-white/10">
            <p className="text-gray-400 italic">
              No hot news available yet. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {hotNews.map(a => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        )}
      </div>

      {/* Trending Section */}
      <div className="border-t border-gray-300 dark:border-white/10 pt-8">
        <div className="mb-6 flex items-center gap-2">
          <TrendingUp className="text-accent" size={24} />
          <div>
            <h2 className="text-xl md:text-2xl font-semibold">Trending Now</h2>
            <p className="text-sm text-muted">
              Most engaging articles based on recent activity
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="animate-spin text-accent" size={32} />
          </div>
        ) : trendingArticles.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-white/5 rounded-lg border border-gray-300 dark:border-white/10">
            <p className="text-gray-400 italic">
              No trending articles yet.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {trendingArticles.map(a => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
