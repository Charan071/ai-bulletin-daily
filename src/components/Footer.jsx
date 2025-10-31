export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-white/10">
      <div className="container-responsive py-6 text-sm text-muted flex items-center justify-between">
        <p>© {year} AI Bulletin Daily. All rights reserved.</p>
        <p className="opacity-80">Built with React + Tailwind</p>
      </div>
    </footer>
  )
}


