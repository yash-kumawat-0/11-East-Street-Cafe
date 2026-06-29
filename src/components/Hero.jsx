import { useState, useEffect } from 'react'

const HERO_IMAGES = [
  '/images/cafe-bus-angle.jpg',
  '/images/cafe-interior-view.jpg',
  '/images/cafe-cigar-shop.jpg',
]

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length)
    }, 6000)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearInterval(interval)
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative h-[100svh] min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-espresso"
    >
      {/* Slideshow Background Images with Parallax & Slow Zoom */}
      {HERO_IMAGES.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out"
          style={{
            opacity: currentImage === i ? 1 : 0,
            transform: `translateY(${scrollY * 0.3}px)`, // Parallax effect
          }}
        >
          <img
            src={src}
            alt="11 East Street Cafe"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              transform: currentImage === i ? 'scale(1.1)' : 'scale(1)',
              transitionProperty: 'transform',
              transitionTimingFunction: 'linear',
              transitionDuration: currentImage === i ? '15s' : '0s',
              transitionDelay: currentImage === i ? '0s' : '2s', // Wait for 2s fade-out before resetting scale
            }}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      {/* Cinematic Gradient Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(to bottom, 
              rgba(10, 5, 5, 0.85) 0%, 
              rgba(10, 5, 5, 0.7) 25%, 
              rgba(10, 5, 5, 0.75) 50%, 
              rgba(10, 5, 5, 0.9) 75%, 
              rgba(10, 5, 5, 1) 100%
            )
          `,
          transform: `translateY(${scrollY * 0.15}px)`, // Slight parallax on gradient
        }}
      />

      {/* Vignette effect for depth */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-multiply"
        style={{
          background: 'radial-gradient(circle at center, transparent 30%, rgba(10, 5, 0, 0.8) 100%)',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 w-full px-4 sm:px-6 flex flex-col items-center justify-center text-center max-w-5xl mx-auto h-full pt-16 sm:pt-24 pb-12 sm:pb-16"
        style={{
          transform: `translateY(${scrollY * -0.15}px)`, // Reverse parallax for content depth
          opacity: Math.max(1 - scrollY / 600, 0) // Fade out on scroll
        }}
      >
        {/* Main Content Container - adjusted to fit */}
        <div className="flex-1 flex flex-col items-center justify-center w-full">
          {/* Decorative top line */}
          <div className="animate-fade-in mb-4 sm:mb-6 mt-auto">
            <div className="flex items-center justify-center gap-3 sm:gap-6">
              <span className="block w-12 sm:w-24 h-px bg-gradient-to-r from-transparent to-brass/70" />
              <span
                className="text-brass text-[9px] sm:text-xs tracking-[0.4em] sm:tracking-[0.5em] uppercase font-light whitespace-nowrap"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                London-Themed Cafe · Camp, Pune
              </span>
              <span className="block w-12 sm:w-24 h-px bg-gradient-to-l from-transparent to-brass/70" />
            </div>
          </div>

          {/* Main Heading */}
          <h1
            className="animate-fade-in-up flex flex-col items-center justify-center"
            style={{
              fontFamily: 'var(--font-display)',
              animationDelay: '0.3s',
              animationFillMode: 'both',
            }}
          >
            <span
              className="block text-brass leading-[0.8] drop-shadow-2xl"
              style={{
                fontSize: 'clamp(5rem, 12vw, 9.5rem)',
                textShadow: '0 10px 50px rgba(0,0,0,1), 0 0 80px rgba(197,153,58,0.5)',
                fontWeight: 700,
              }}
            >
              11
            </span>
            <span
              className="block text-cream font-bold uppercase tracking-[0.15em] leading-tight mt-1 sm:mt-2"
              style={{
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                textShadow: '0 5px 40px rgba(0,0,0,1), 0 0 30px rgba(0,0,0,0.8)',
              }}
            >
              East Street
            </span>
            <span
              className="block text-london-red-light tracking-[0.08em] mt-0.5 sm:mt-1"
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: 'clamp(1.5rem, 3.5vw, 2.75rem)',
                fontStyle: 'italic',
                fontWeight: 300,
              }}
            >
              cafe & bar
            </span>
          </h1>

          {/* Tagline */}
          <p
            className="mt-5 sm:mt-7 text-cream/90 max-w-lg mx-auto animate-fade-in-up drop-shadow-xl"
            style={{
              fontFamily: 'var(--font-body)',
              animationDelay: '0.6s',
              animationFillMode: 'both',
              fontSize: 'clamp(0.85rem, 1.3vw, 1rem)',
              letterSpacing: '0.04em',
              lineHeight: 1.6,
              fontWeight: 400,
              textShadow: '0 2px 10px rgba(0,0,0,1)',
            }}
          >
            Where London's vintage charm meets Pune's vibrant soul —
            dine inside an iconic red double-decker bus, sip handcrafted
            cocktails, and feel the buzz of Camp's most legendary cafe.
          </p>

          {/* Rating + Feature badges */}
          <div
            className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-3 animate-fade-in-up"
            style={{ animationDelay: '0.8s', animationFillMode: 'both' }}
          >
            <div className="flex items-center gap-2 bg-cream/10 backdrop-blur-md border border-brass/30 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 shadow-lg">
              <div className="flex gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <svg key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-brass drop-shadow-md" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-brass/30" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <span className="text-cream text-xs font-medium" style={{ fontFamily: 'var(--font-body)' }}>4.0</span>
            </div>
            <span className="text-cream/20">|</span>
            <span className="text-cream/70 text-[10px] sm:text-xs tracking-wider uppercase font-medium drop-shadow-md" style={{ fontFamily: 'var(--font-body)' }}>
              🚌 Bus Dining
            </span>
            <span className="text-cream/20">|</span>
            <span className="text-cream/70 text-[10px] sm:text-xs tracking-wider uppercase font-medium drop-shadow-md" style={{ fontFamily: 'var(--font-body)' }}>
              🍸 Full Bar
            </span>
            <span className="text-cream/20 hidden min-[400px]:inline">|</span>
            <span className="text-cream/70 text-[10px] sm:text-xs tracking-wider uppercase font-medium drop-shadow-md hidden min-[400px]:inline" style={{ fontFamily: 'var(--font-body)' }}>
              📺 Sports
            </span>
          </div>

          {/* CTA Buttons */}
          <div
            className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto animate-fade-in-up mb-auto"
            style={{ animationDelay: '1s', animationFillMode: 'both' }}
          >
            <a
              href="#menu"
              className="group relative w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-3.5 bg-london-red text-cream text-[10px] sm:text-xs tracking-[0.2em] uppercase hover:bg-london-red-dark transition-all duration-500 overflow-hidden shadow-[0_0_20px_rgba(178,34,52,0.4)] hover:shadow-[0_0_30px_rgba(178,34,52,0.6)]"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
            >
              <span className="relative z-10">Explore Menu</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
            </a>
            <a
              href="#about"
              className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-3.5 border border-cream/30 text-cream text-[10px] sm:text-xs tracking-[0.2em] uppercase hover:bg-cream/10 hover:border-cream/60 transition-all duration-500 backdrop-blur-md"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
            >
              Our Story
            </a>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-10 sm:h-16 bg-gradient-to-t from-cream/70 to-transparent z-10 pointer-events-none" />

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 sm:gap-2 transition-opacity duration-300"
        style={{ opacity: Math.max(1 - scrollY / 200, 0) }}
      >
        <span className="text-cream/50 text-[8px] sm:text-[9px] tracking-[0.3em] uppercase font-medium drop-shadow-md" style={{ fontFamily: 'var(--font-body)' }}>
          Scroll
        </span>
        <div className="w-5 h-8 border-2 border-brass/50 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-brass rounded-full animate-bounce" />
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-6 sm:bottom-8 right-4 sm:right-6 z-20 flex gap-2">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentImage(i)}
            className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 ${currentImage === i ? 'bg-brass w-6 sm:w-8 shadow-[0_0_10px_rgba(197,153,58,0.8)]' : 'bg-cream/30 hover:bg-cream/50 w-1.5 sm:w-2'
              }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
