import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, CheckCircle2, Loader2, AlertCircle } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function Unsubscribe() {
  const [searchParams] = useSearchParams()
  const tokenEmail = searchParams.get('email') // Email from unsubscribe link
  
  const [email, setEmail] = useState(tokenEmail || '')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  // Auto-unsubscribe if email is provided in URL
  useEffect(() => {
    if (tokenEmail) {
      handleUnsubscribe(null, tokenEmail)
    }
  }, [tokenEmail])

  async function handleUnsubscribe(e, emailToUnsubscribe = null) {
    if (e) e.preventDefault()
    
    const targetEmail = emailToUnsubscribe || email.trim()
    
    if (!targetEmail) {
      setError('Please enter a valid email address')
      return
    }
    
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      // Check if subscriber exists and is active
      const { data: existingSubscriber, error: fetchError } = await supabase
        .from('subscribers')
        .select('*')
        .eq('email', targetEmail)
        .single()

      if (fetchError && fetchError.code !== 'PGRST116') {
        // PGRST116 is "no rows returned" error
        throw fetchError
      }

      if (!existingSubscriber) {
        setError('This email address is not in our subscriber list.')
        setLoading(false)
        return
      }

      if (existingSubscriber.is_active === false) {
        setError('This email is already unsubscribed.')
        setLoading(false)
        return
      }

      // Update subscriber to set is_active = false
      const { data, error: updateError } = await supabase
        .from('subscribers')
        .update({ 
          is_active: false,
          unsubscribed_at: new Date().toISOString()
        })
        .eq('email', targetEmail)
        .select()

      if (updateError) {
        throw updateError
      }

      if (!data || data.length === 0) {
        setError('Failed to unsubscribe. Please try again.')
        return
      }

      console.log('Successfully unsubscribed:', targetEmail)
      setSuccess(true)
      setEmail('')
    } catch (err) {
      console.error('Unsubscribe error:', err)
      setError('Something went wrong. Please try again or contact support.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Mail className="text-accent" size={24} />
          <h1 className="text-2xl font-semibold">Unsubscribe</h1>
        </div>
        <p className="text-muted">
          We're sorry to see you go. Enter your email to unsubscribe from our daily AI news.
        </p>
      </div>

      <div className="rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-white/5 shadow-sm p-6">
        {!success ? (
          <form onSubmit={handleUnsubscribe} className="space-y-4">
            <div>
              <label className="block text-sm mb-1 text-neutral-700 dark:text-foreground">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-md bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 px-4 py-2 outline-none focus:ring-2 focus:ring-accent/60 focus:border-accent"
                required
                disabled={loading}
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-md">
                <AlertCircle size={16} />
                <p>{error}</p>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full rounded-md bg-red-600 hover:bg-red-700 px-4 py-2 font-medium text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Processing...
                </>
              ) : (
                'Unsubscribe'
              )}
            </button>

            <p className="text-xs text-neutral-500 dark:text-gray-400">
              You can always resubscribe later if you change your mind.
            </p>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-green-500 bg-green-50 dark:bg-green-900/20 p-4 rounded-md">
              <CheckCircle2 size={20} />
              <div>
                <p className="font-medium">Successfully unsubscribed!</p>
                <p className="text-sm text-neutral-700 dark:text-gray-300 mt-1">
                  You won't receive any more emails from us. We hope to see you again soon!
                </p>
              </div>
            </div>
            
            <button 
              onClick={() => window.location.href = '/'}
              className="w-full rounded-md bg-accent px-4 py-2 text-sm text-white transition-colors hover:brightness-110"
            >
              Return to Home
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
