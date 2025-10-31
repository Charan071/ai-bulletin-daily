export default function Signup() {
  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Sign Up</h1>
      <p className="text-muted mb-6">Create your account to personalize your AI news feed.</p>

      <div className="rounded-lg border border-gray-300 dark:border-white/10 bg-white dark:bg-white/5 shadow-sm p-6">
        <form className="space-y-4">
          <div>
            <label className="block text-sm mb-1 text-gray-800 dark:text-foreground">Email</label>
            <input type="email" className="w-full rounded-md bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 px-4 py-2 outline-none focus:ring-2 focus:ring-accent/60" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm mb-1 text-gray-800 dark:text-foreground">Password</label>
            <input type="password" className="w-full rounded-md bg-white dark:bg_white/5 border border-gray-300 dark:border-white/10 px-4 py-2 outline-none focus:ring-2 focus:ring-accent/60" placeholder="••••••••" />
          </div>
          <button type="button" className="w-full rounded-md bg-accent px-4 py-2 font-medium">Create account</button>
        </form>
      </div>
    </div>
  )
}


