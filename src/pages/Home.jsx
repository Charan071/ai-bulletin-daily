import { useArticles } from '../context/ArticlesContext.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import Sidebar from '../components/Sidebar.jsx'
import Section from '../components/Section.jsx'
import { Loader2 } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'

export default function Home() {
  const { latest, loading } = useArticles()
  const [displayCount, setDisplayCount] = useState(10)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const observerTarget = useRef(null)

  // Infinite scroll effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !loading && displayCount < latest.length) {
          setIsLoadingMore(true)
          // Simulate loading delay for better UX
          setTimeout(() => {
            setDisplayCount(prev => Math.min(prev + 10, latest.length))
            setIsLoadingMore(false)
          }, 500)
        }
      },
      { threshold: 0.1 }
    )

    if (observerTarget.current) {
      observer.observe(observerTarget.current)
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current)
      }
    }
  }, [loading, displayCount, latest.length])

  // Reset display count when articles change (e.g., after search)
  useEffect(() => {
    setDisplayCount(10)
  }, [latest])

  const displayedArticles = latest.slice(0, displayCount)
  const hasMore = displayCount < latest.length

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-10">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="animate-spin text-accent" size={32} />
          </div>
        ) : latest.length === 0 ? (
          <p className="text-gray-400 italic text-center py-6">
            No articles available yet. Check back soon!
          </p>
        ) : (
          <Section 
            title="Latest AI News" 
            description={`Fresh updates from the AI world, sorted by publish date (${latest.length} articles)`}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              {displayedArticles.map(a => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>

            {/* Infinite scroll trigger */}
            {hasMore && (
              <div ref={observerTarget} className="flex justify-center py-8">
                {isLoadingMore && (
                  <Loader2 className="animate-spin text-accent" size={24} />
                )}
              </div>
            )}

            {/* End message */}
            {!hasMore && latest.length > 10 && (
              <div className="text-center py-6 text-muted text-sm">
                You've reached the end! 🎉
              </div>
            )}
          </Section>
        )}
      </div>

      <div className="lg:col-span-1">
        <Sidebar />
      </div>
    </div>
  )
}
