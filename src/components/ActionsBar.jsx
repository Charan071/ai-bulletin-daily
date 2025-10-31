import { useState } from 'react'
import { Heart, MessageCircle, Send } from 'lucide-react'

export default function ActionsBar({ initialLikes = 0, initialComments = 0 }) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(initialLikes)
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

  const totalComments = comments.length || initialComments

  return (
    <div className="pt-4">
      <div className="flex items-center gap-4 text-sm">
        <button onClick={toggleLike} className={`hover:text-accent flex items-center gap-1 ${liked ? 'text-accent' : ''}`} title="Like" aria-label="Like">
          <Heart className="w-4 h-4" strokeWidth={2} fill={liked ? 'currentColor' : 'none'} />
          {likeCount}
        </button>
        <button onClick={() => setShowComments(s => !s)} className="hover:text-accent flex items-center gap-1" title="Comments" aria-label="Comments">
          <MessageCircle className="w-4 h-4" strokeWidth={2} /> {totalComments}
        </button>
        <button className="hover:text-accent flex items-center gap-1" title="Share" aria-label="Share">
          <Send className="w-4 h-4 rotate-12" strokeWidth={2} /> Share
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
                  <Heart className="inline w-3.5 h-3.5 mr-1" strokeWidth={2} fill={c.liked ? 'currentColor' : 'none'} /> {c.likes}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}


