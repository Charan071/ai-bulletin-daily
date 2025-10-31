import { useEffect, useState } from 'react'
import { Mail, X, CheckCircle2 } from 'lucide-react'

export default function SubscribeModal({ open, onClose }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  function onSubmit(e) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) return
    setSubmitted(true)
    // Placeholder: would call backend to subscribe email
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md mx-4 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-white/5 shadow-lg ring-1 ring-black/5 dark:ring-white/5">
        <div className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-accent/15 text-accent"><Mail size={18} /></div>
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-foreground">Subscribe to daily AI news</h2>
            </div>
            <button onClick={onClose} aria-label="Close" className="p-1 rounded-md text-neutral-500 dark:text-gray-400 hover:text-accent hover:bg-gray-50 dark:hover:bg-white/10 transition-colors">
              <X size={18} />
            </button>
          </div>
          {!submitted ? (
            <form onSubmit={onSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-sm mb-1 text-neutral-700 dark:text-foreground">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-md bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 px-4 py-2 outline-none focus:ring-2 focus:ring-accent/60 focus:border-accent"
                  required
                />
              </div>
              <button type="submit" className="w-full rounded-md bg-accent px-4 py-2 font-medium text-white transition-colors hover:brightness-110">Subscribe</button>
              <p className="text-xs text-neutral-500 dark:text-gray-400">We’ll send a daily digest. Unsubscribe anytime.</p>
            </form>
          ) : (
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2 text-accent">
                <CheckCircle2 size={18} />
                <p className="font-medium">You’re subscribed!</p>
              </div>
              <p className="text-sm text-neutral-700 dark:text-gray-300">Daily articles will be sent to <span className="font-medium">{email}</span>.</p>
              <button onClick={onClose} className="w-full rounded-md bg-accent px-4 py-2 text-sm text-white transition-colors hover:brightness-110">Close</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


