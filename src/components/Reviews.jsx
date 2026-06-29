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

const REVIEWS = [
  {
    id: 1,
    name: 'Aarav M.',
    rating: 5,
    date: 'March 2026',
    text: 'The ambience is absolutely incredible — the red double-decker bus and telephone booth give you London vibes right here in Pune! Bangers and Mash was perfectly done. Great spot for a date night or a gathering with friends.',
    avatar: 'AM',
  },
  {
    id: 2,
    name: 'Priya S.',
    rating: 4,
    date: 'February 2026',
    text: 'Such a vibe! The outdoor seating under palm trees is dreamy. Tried the Cheese Fondue and Fish n Chips — both were amazing. Cocktails are well-crafted too. A bit pricey but worth the experience.',
    avatar: 'PS',
  },
  {
    id: 3,
    name: 'Rohan K.',
    rating: 5,
    date: 'January 2026',
    text: 'Best place in Camp to catch a football match! The live sports atmosphere here is unmatched. Ordered the Bacardi Chicken and a Long Island — didn\'t disappoint. Staff was super friendly and attentive.',
    avatar: 'RK',
  },
  {
    id: 4,
    name: 'Sneha D.',
    rating: 4,
    date: 'April 2026',
    text: 'Came here for a birthday party and the team went above and beyond. The London-themed decor made for amazing photos. The Loaded Nachos and Margarita were highlights. Will definitely be back!',
    avatar: 'SD',
  },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-brass' : 'text-charcoal/30'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  const [ref, isVisible] = useInView()

  return (
    <section
      id="reviews"
      className="relative py-16 sm:py-20 lg:py-24 bg-cream overflow-hidden"
    >
      {/* Subtle background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 40px,
              rgba(197, 153, 58, 0.3) 40px,
              rgba(197, 153, 58, 0.3) 41px
            )`,
          }}
        />
      </div>

      <div ref={ref} className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span
            className="text-brass text-xs tracking-[0.5em] uppercase"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Guest Words
          </span>
          <h2
            className="mt-4 text-espresso text-3xl sm:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            What Our <span className="text-london-red italic">Guests Say</span>
          </h2>
          <div className="ornament-divider mt-6 max-w-xs mx-auto">
            <span className="text-brass text-lg">✦</span>
          </div>

          {/* Overall rating */}
          <div className="mt-6 inline-flex items-center gap-3 bg-parchment/60 border border-brass/20 rounded-full px-6 py-3">
            <span
              className="text-espresso text-2xl font-bold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              4.0
            </span>
            <StarRating rating={4} />
            <span className="text-charcoal/60 text-sm">on Google</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
          {REVIEWS.map((review, i) => (
            <div
              key={review.id}
              className={`group bg-cream-light border border-brass/15 rounded-sm p-5 sm:p-6 hover:border-brass/30 hover:shadow-lg transition-all duration-300 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${0.2 + i * 0.15}s`, animationFillMode: 'both' }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-london-red/10 border border-london-red/30 flex items-center justify-center">
                  <span
                    className="text-london-red text-sm font-semibold"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {review.avatar}
                  </span>
                </div>
                <div className="flex-1">
                  <h4
                    className="text-espresso text-sm font-semibold"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {review.name}
                  </h4>
                  <p className="text-charcoal/40 text-xs">{review.date}</p>
                </div>
                <StarRating rating={review.rating} />
              </div>

              {/* Quote */}
              <div className="relative">
                <span
                  className="absolute -top-2 -left-1 text-brass/20 text-4xl leading-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  "
                </span>
                <p
                  className="text-charcoal/70 text-sm leading-relaxed pl-4"
                  style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}
                >
                  {review.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-10 sm:mt-12 transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <a
            href="https://www.google.com/maps/place/11+East+Street+Cafe/@18.5126324,73.8800417"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-london-red hover:text-london-red-dark text-sm tracking-widest uppercase transition-colors duration-300"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Read More Reviews on Google
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
