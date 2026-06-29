import { useEffect, useRef, useState } from 'react'

function useInView(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, ...options }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return [ref, isVisible]
}

export default function About() {
  const [ref, isVisible] = useInView()

  const vibeWords = [
    'British Charm',
    'Live Sports',
    'Craft Cocktails',
    'Vibrant Energy',
    'Nostalgia',
    'Good Times',
  ]

  return (
    <section
      id="about"
      className="relative py-16 sm:py-20 lg:py-24 bg-cream overflow-hidden"
    >
      {/* Decorative corner ornaments */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-brass/30 hidden lg:block" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-brass/30 hidden lg:block" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-brass/30 hidden lg:block" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-brass/30 hidden lg:block" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <span
            className="text-brass text-xs tracking-[0.5em] uppercase"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Our Story
          </span>
          <h2
            className="mt-4 text-espresso text-3xl sm:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            A Slice of London,
            <span className="text-london-red"> Right Here in Pune</span>
          </h2>
          <div className="ornament-divider mt-6 max-w-xs mx-auto">
            <span className="text-brass text-lg">✦</span>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Image placeholder */}
          <div
            className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
          >
            <div className="vintage-frame rounded-sm overflow-hidden">
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src="/images/cafe-bus-angle.jpg"
                  alt="Iconic Red Double-Decker Bus at 11 East Street Cafe entrance"
                  className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            {/* Floating accent badge */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-london-red text-cream px-4 py-3 rounded-sm shadow-xl">
              <p className="text-xs tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-body)' }}>
                Camp, Pune
              </p>
              <p className="text-lg font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                Iconic Since Day One
              </p>
            </div>
          </div>

          {/* Right — Story text */}
          <div
            className={`transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
          >
            <p
              className="text-charcoal/80 text-lg sm:text-xl leading-relaxed mb-6"
              style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}
            >
              Nestled in the bustling lanes of Camp, Pune, 11 East Street Cafe
              is a love letter to London — its red telephone booths, its
              double-decker buses, its warm pub culture.
            </p>
            <p className="text-charcoal/70 text-base leading-relaxed mb-6">
              Step through our doors and leave Pune behind. You'll find yourself
              surrounded by the charm of a classic British cafe — from the
              iconic red double-decker bus at our entrance (yes, you can sit in
              it!) to the vintage telephone booth that's become our most
              Instagrammed spot.
            </p>
            <p className="text-charcoal/70 text-base leading-relaxed mb-8">
              We serve up multi-cuisine magic — think hearty Bangers and Mash
              alongside spicy Lahsuni Jhinga Kebabs, washed down with
              handcrafted cocktails or a perfectly chilled beer. Whether you're
              here for the live sports, the buzzing weekend energy, or a quiet
              corner with a book, 11 East Street has a seat for you.
            </p>

            {/* Vibe tags */}
            <div className="flex flex-wrap gap-3">
              {vibeWords.map((word) => (
                <span
                  key={word}
                  className="px-4 py-1.5 border border-brass/40 text-brass-dark text-xs tracking-[0.15em] uppercase rounded-full hover:bg-brass/10 transition-colors duration-300 cursor-default"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
