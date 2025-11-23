import { useParams, Link, useNavigate } from 'react-router-dom'
import { useArticles } from '../context/ArticlesContext.jsx'
import { useUserInteractions } from '../context/UserInteractionsContext.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import { ArrowLeft, Calendar, Clock, ExternalLink, Tag, ChevronLeft, ChevronRight, Bookmark, BookmarkCheck, Share2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

export default function ArticleDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { articles, latest } = useArticles()
  const { markAsRead, isBookmarked, toggleBookmark } = useUserInteractions()
  const article = articles.find(a => a.id === id)
  const [imageError, setImageError] = useState(false)
  
  const bookmarked = isBookmarked(id)

  // Mark article as read when component mounts
  useEffect(() => {
    if (article) {
      markAsRead(article.id)
    }
  }, [article, markAsRead])

  // Find current article index in the latest array and get previous/next
  const { currentIndex, previousArticle, nextArticle } = useMemo(() => {
    const index = latest.findIndex(a => a.id === id)
    return {
      currentIndex: index,
      previousArticle: index > 0 ? latest[index - 1] : null,
      nextArticle: index < latest.length - 1 ? latest[index + 1] : null
    }
  }, [latest, id])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Left arrow or 'P' for previous
      if ((e.key === 'ArrowLeft' || e.key === 'p' || e.key === 'P') && previousArticle) {
        navigate(`/article/${previousArticle.id}`)
      }
      // Right arrow or 'N' for next
      if ((e.key === 'ArrowRight' || e.key === 'n' || e.key === 'N') && nextArticle) {
        navigate(`/article/${nextArticle.id}`)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [previousArticle, nextArticle, navigate])

  // Scroll to top when article changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setImageError(false) // Reset image error state when article changes
  }, [id])

  const handleBookmark = () => {
    toggleBookmark(id)
  }

  if (!article) {
    return (
      <div className="space-y-4">
        <p className="text-muted">Article not found.</p>
        <Link to="/" className="text-accent flex items-center gap-2 hover:underline">
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    )
  }

  const related = articles
    .filter(a => a.id !== id && a.tags.some(t => article.tags.includes(t)))
    .slice(0, 3)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Article Content */}
      <article className="lg:col-span-2 space-y-6">
        {/* Navigation Header */}
        <div className="flex items-center justify-between gap-4">
          {/* Back Button */}
          <Link 
            to="/" 
            className="text-accent flex items-center gap-2 hover:underline inline-flex"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          {/* Article Counter */}
          <div className="text-sm text-muted hidden sm:block">
            Article {currentIndex + 1} of {latest.length}
          </div>
        </div>

        {/* Previous/Next Navigation Buttons */}
        <div className="flex items-center justify-between gap-4 py-3 border-y border-gray-300 dark:border-white/10">
          {previousArticle ? (
            <Link
              to={`/article/${previousArticle.id}`}
              className="flex items-center gap-2 text-sm hover:text-accent transition-colors group flex-1"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform flex-shrink-0" />
              <div className="flex-1 text-left min-w-0">
                <div className="text-xs text-muted mb-1">Previous</div>
                <div className="line-clamp-1 font-medium">{previousArticle.title}</div>
              </div>
            </Link>
          ) : (
            <div className="flex-1 text-sm text-muted/50 flex items-center gap-2">
              <ChevronLeft size={20} /> <span className="hidden sm:inline">No previous article</span>
            </div>
          )}

          <div className="hidden md:block text-xs text-muted border-l border-r px-4 border-gray-300 dark:border-white/10 flex-shrink-0">
            Use ← → or P/N keys
          </div>

          {nextArticle ? (
            <Link
              to={`/article/${nextArticle.id}`}
              className="flex items-center gap-2 text-sm hover:text-accent transition-colors group flex-1 justify-end"
            >
              <div className="flex-1 text-right min-w-0">
                <div className="text-xs text-muted mb-1">Next</div>
                <div className="line-clamp-1 font-medium">{nextArticle.title}</div>
              </div>
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </Link>
          ) : (
            <div className="flex-1 text-sm text-muted/50 text-right flex items-center gap-2 justify-end">
              <span className="hidden sm:inline">No next article</span> <ChevronRight size={20} />
            </div>
          )}
        </div>

        {/* Article Header */}
        <div className="space-y-4">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            {article.title}
          </h1>

          {/* Metadata Bar with Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-300 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
              {/* Source - Now as a clickable link */}
              {article.source && (
                <div className="flex items-center gap-2">
                  {article.url ? (
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-accent hover:underline flex items-center gap-1.5"
                    >
                      <ExternalLink size={14} />
                      {article.source}
                    </a>
                  ) : (
                    <span className="font-medium text-neutral-700 dark:text-gray-300">
                      {article.source}
                    </span>
                  )}
                </div>
              )}

              {/* Published Date */}
              <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                <span>{new Date(article.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>

              {/* Reading Time */}
              <div className="flex items-center gap-1.5">
                <Clock size={14} />
                <span>{article.readingTime}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleBookmark}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 dark:border-white/10 hover:border-accent hover:bg-accent/5 transition-all"
                title={bookmarked ? 'Remove bookmark' : 'Save for later'}
              >
                {bookmarked ? (
                  <>
                    <BookmarkCheck size={18} className="text-accent" />
                    <span className="text-sm hidden sm:inline">Saved</span>
                  </>
                ) : (
                  <>
                    <Bookmark size={18} />
                    <span className="text-sm hidden sm:inline">Save</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Article Image */}
        {article.photoUrl && !imageError && (
          <div className="w-full rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
            <img 
              src={article.photoUrl} 
              alt={article.title}
              className="w-full h-auto max-h-[500px] object-cover"
              onError={() => setImageError(true)}
            />
          </div>
        )}

        {/* Article Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <div className="text-base leading-relaxed text-neutral-800 dark:text-gray-200 whitespace-pre-wrap">
            {article.content}
          </div>
        </div>

        {/* Tags Section */}
        {article.tags && article.tags.length > 0 && (
          <div className="pt-6 border-t border-gray-300 dark:border-white/10">
            <div className="flex items-center gap-2 mb-3">
              <Tag size={16} className="text-muted" />
              <span className="text-sm font-medium text-muted">Tags</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {article.tags.map(tag => (
                <span 
                  key={tag}
                  className="px-3 py-1.5 rounded-md text-sm bg-gray-50 dark:bg-white/5 border border-gray-300 dark:border-white/10 text-neutral-700 dark:text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between gap-4 pt-6 border-t border-gray-300 dark:border-white/10">
          {previousArticle ? (
            <Link
              to={`/article/${previousArticle.id}`}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-white/10 hover:border-accent hover:bg-accent/5 transition-all group"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Previous Article</span>
            </Link>
          ) : (
            <div className="flex-1" />
          )}

          {nextArticle ? (
            <Link
              to={`/article/${nextArticle.id}`}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-white/10 hover:border-accent hover:bg-accent/5 transition-all group"
            >
              <span className="text-sm font-medium">Next Article</span>
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <div className="flex-1" />
          )}
        </div>
      </article>

      {/* Sidebar - Related Articles */}
      <aside className="lg:col-span-1">
        <div className="sticky top-6 space-y-4">
          <h3 className="text-lg font-semibold">Related Articles</h3>
          {related.length > 0 ? (
            <div className="space-y-4">
              {related.map(r => (
                <ArticleCard key={r.id} article={r} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted italic">
              No related articles found.
            </p>
          )}
        </div>
      </aside>
    </div>
  )
}
