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

const HOURS = [
  { day: 'Monday', hours: '12:00 PM – 12:00 AM' },
  { day: 'Tuesday', hours: '12:00 PM – 12:00 AM' },
  { day: 'Wednesday', hours: '12:00 PM – 12:00 AM' },
  { day: 'Thursday', hours: '12:00 PM – 12:00 AM' },
  { day: 'Friday', hours: '12:00 PM – 1:00 AM' },
  { day: 'Saturday', hours: '12:00 PM – 1:00 AM' },
  { day: 'Sunday', hours: '12:00 PM – 12:00 AM' },
]

export default function Location() {
  const [ref, isVisible] = useInView()
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <section
      id="location"
      className="relative py-16 sm:py-20 lg:py-24 bg-espresso overflow-hidden"
    >
      {/* Texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C5993A' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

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
            Find Us
          </span>
          <h2
            className="mt-4 text-cream text-3xl sm:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Visit <span className="text-brass italic">11 East Street</span>
          </h2>
          <div className="ornament-divider mt-6 max-w-xs mx-auto">
            <span className="text-brass text-lg">✦</span>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left — Map and Address */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            {/* Map embed */}
            <div className="vintage-frame rounded-sm overflow-hidden mb-6">
              <iframe
                title="11 East Street Cafe Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.8!2d73.8801956!3d18.5126242!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c11122467bb1%3A0xf7da602ed178337a!2s11%20East%20Street%20Cafe!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>

            {/* Address Card */}
            <div className="bg-charcoal/40 border border-brass/15 rounded-sm p-5 sm:p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-london-red/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-5 h-5 text-london-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3
                    className="text-cream text-lg font-semibold mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    11 East Street Cafe
                  </h3>
                  <p className="text-cream/60 text-sm leading-relaxed">
                    Virwani Plaza, East Street, Camp,<br />
                    Pune, Maharashtra 411001
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-brass/10">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-brass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-cream/60 text-sm">020 2634 ****</span>
                </div>
              </div>

              {/* Google Maps link */}
              <a
                href="https://www.google.com/maps/place/11+East+Street+Cafe/@18.5126324,73.8800417"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-london-red text-cream text-xs tracking-[0.15em] uppercase rounded-sm hover:bg-london-red-dark transition-colors duration-300"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                Get Directions
              </a>
            </div>
          </div>

          {/* Right — Hours */}
          <div
            className={`transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="bg-charcoal/40 border border-brass/15 rounded-sm p-5 sm:p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-brass/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-brass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3
                  className="text-cream text-lg font-semibold"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Opening Hours
                </h3>
              </div>

              <div className="space-y-3">
                {HOURS.map((item) => (
                  <div
                    key={item.day}
                    className={`flex items-center justify-between py-2.5 px-3 rounded-sm transition-colors duration-200 ${
                      today === item.day
                        ? 'bg-london-red/15 border border-london-red/30'
                        : 'border border-transparent hover:bg-charcoal/30'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {today === item.day && (
                        <span className="w-2 h-2 rounded-full bg-london-red animate-pulse" />
                      )}
                      <span
                        className={`text-sm ${
                          today === item.day ? 'text-cream font-semibold' : 'text-cream/70'
                        }`}
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {item.day}
                      </span>
                    </div>
                    <span
                      className={`text-sm ${
                        today === item.day ? 'text-brass font-semibold' : 'text-cream/50'
                      }`}
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>

              {/* Note */}
              <div className="mt-6 pt-4 border-t border-brass/10">
                <p className="text-cream/40 text-xs leading-relaxed">
                  ⏰ Kitchen closes 30 minutes before closing time.
                  Happy Hours: Mon–Thu, 4–7 PM.
                </p>
              </div>
            </div>

            {/* Quick info cards */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-charcoal/40 border border-brass/15 rounded-sm p-4 text-center">
                <span className="text-2xl block mb-2">🍺</span>
                <p className="text-cream/60 text-xs uppercase tracking-wider" style={{ fontFamily: 'var(--font-body)' }}>
                  Full Bar
                </p>
                <p className="text-cream text-sm font-semibold mt-1" style={{ fontFamily: 'var(--font-display)' }}>
                  Available
                </p>
              </div>
              <div className="bg-charcoal/40 border border-brass/15 rounded-sm p-4 text-center">
                <span className="text-2xl block mb-2">📺</span>
                <p className="text-cream/60 text-xs uppercase tracking-wider" style={{ fontFamily: 'var(--font-body)' }}>
                  Live Sports
                </p>
                <p className="text-cream text-sm font-semibold mt-1" style={{ fontFamily: 'var(--font-display)' }}>
                  Big Screen
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
