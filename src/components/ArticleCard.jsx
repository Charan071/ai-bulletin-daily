import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function ArticleCard({ article }) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(article.likes)
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [comments, setComments] = useState([])

  function toggleLike() {
    setLiked(prev => {
      const next = !prev
      setLikeCount(c => c + (next ? 1 : -1))
      return next
    })
  }

  function addComment() {
    const text = commentText.trim()
    if (!text) return
    setComments(prev => [...prev, { id: String(prev.length + 1), text, likes: 0, liked: false }])
    setCommentText('')
  }

  function toggleCommentLike(id) {
    setComments(prev => prev.map(c => c.id === id ? { ...c, liked: !c.liked, likes: c.likes + (c.liked ? -1 : 1) } : c))
  }

  return (
    <article className="rounded-lg border border-gray-300 dark:border-white/10 p-5 hover:border-accent/40 transition-colors bg-white dark:bg-white/5 shadow-sm">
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

      <div className="mt-4 flex items-center gap-4 text-sm">
        <button onClick={toggleLike} className={`hover:text-accent ${liked ? 'text-accent' : ''}`} title="Like">
          {liked ? '❤️' : '🤍'} {likeCount}
        </button>
        <button onClick={() => setShowComments(s => !s)} className="hover:text-accent" title="Comments">💬 {comments.length || article.comments}</button>
        <button className="hover:text-accent flex items-center gap-1" title="Share">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 rotate-12">
            <path d="M22 10.5 3.8 3.4a.6.6 0 0 0-.8.74l2.53 6.33c.12.29.38.5.7.55l6.28.98c.2.03.2.32 0 .35l-6.27.98c-.32.05-.58.26-.7.55L3 20.86a.6.6 0 0 0 .82.74L22 14.5a1 1 0 0 0 0-1.9Z"/>
          </svg>
          Share
        </button>
      </div>

      {showComments && (
        <div className="mt-4 space-y-3">
          <div className="flex gap-2">
            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 rounded-md bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-accent/60"
            />
            <button onClick={addComment} className="rounded-md bg-accent px-3 py-2 text-sm">Post</button>
          </div>
          <ul className="space-y-2">
            {comments.map(c => (
              <li key={c.id} className="text-sm flex items-center justify-between">
                <span className="opacity-90">{c.text}</span>
                <button onClick={() => toggleCommentLike(c.id)} className={`text-xs hover:text-accent ${c.liked ? 'text-accent' : 'text-muted'}`}>
                  ❤️ {c.likes}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  )
}


