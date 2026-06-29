import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#location' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-espresso/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="text-brass text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            11
          </span>
          <span className="text-cream text-sm tracking-[0.25em] uppercase" style={{ fontFamily: 'var(--font-display)' }}>
            East Street
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-cream/80 hover:text-brass text-sm tracking-widest uppercase transition-colors duration-300"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://www.google.com/maps/place/11+East+Street+Cafe/@18.5126324,73.8800417"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-5 py-2 bg-london-red text-cream text-sm tracking-widest uppercase rounded-sm hover:bg-london-red-dark transition-colors duration-300"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Reserve
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden relative w-8 h-8 flex items-center justify-center"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`absolute block w-6 h-0.5 bg-cream transition-all duration-300 ${
              mobileOpen ? 'rotate-45 top-[15px]' : 'top-[10px]'
            }`}
          />
          <span
            className={`absolute block w-6 h-0.5 bg-cream transition-all duration-300 top-[15px] ${
              mobileOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`absolute block w-6 h-0.5 bg-cream transition-all duration-300 ${
              mobileOpen ? '-rotate-45 top-[15px]' : 'top-[20px]'
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 top-0 bg-espresso/98 backdrop-blur-lg transition-all duration-500 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ zIndex: -1 }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-cream text-2xl tracking-[0.3em] uppercase hover:text-brass transition-colors duration-300 ${
                mobileOpen ? 'animate-slide-down' : ''
              }`}
              style={{
                fontFamily: 'var(--font-display)',
                animationDelay: `${i * 0.08}s`,
                animationFillMode: 'both',
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://www.google.com/maps/place/11+East+Street+Cafe/@18.5126324,73.8800417"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-4 px-8 py-3 bg-london-red text-cream text-lg tracking-[0.3em] uppercase rounded-sm hover:bg-london-red-dark transition-colors duration-300"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </nav>
  )
}
