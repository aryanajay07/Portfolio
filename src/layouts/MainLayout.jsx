import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { Menu, X, ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

const navItems = [
  { label: 'Home', to: 'home' },
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact', to: 'contact' },
]

const MainLayout = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const current = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0
      setScrollProgress(current)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.15),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.15),_transparent_35%)] text-slate-100">
      <div className="fixed left-0 top-0 z-[60] h-1 w-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 transition-all" style={{ width: `${scrollProgress}%` }} />
      </div>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button className="text-lg font-semibold tracking-[0.3em] text-cyan-300" onClick={() => setMenuOpen(false)}>
            AJAY
          </button>
          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                smooth
                duration={500}
                spy
                offset={-72}
                className="cursor-pointer text-sm text-slate-400 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <button className="rounded-full border border-cyan-400/30 p-2 text-cyan-300 md:hidden" onClick={() => setMenuOpen((prev) => !prev)}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="border-t border-white/10 bg-slate-950/95 px-4 py-4 md:hidden"
            >
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  smooth
                  duration={500}
                  spy
                  offset={-72}
                  className="block rounded-2xl px-3 py-3 text-sm text-slate-300"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <main>{children}</main>
      <footer className="border-t border-white/10 bg-slate-950/70 px-4 py-8 backdrop-blur-xl sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-slate-400">© 2026 Ajay Kumar Sah. Crafted with care for modern product experiences.</p>
          <button onClick={scrollToTop} className="inline-flex items-center gap-2 self-start rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200 md:self-auto">
            <ArrowUp size={15} /> Scroll to top
          </button>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
