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
      { threshold: 0.1, ...options }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return [ref, isVisible]
}

const GALLERY_ITEMS = [
  {
    id: 1,
    label: 'The Iconic Red Bus',
    description: 'Our famous double-decker bus entrance — step inside for a unique dining experience',
    image: '/images/cafe-bus-angle.jpg',
    span: 'col-span-2 row-span-2',
  },
  {
    id: 2,
    label: 'British Telephone Booth',
    description: 'The most Instagrammed corner in Camp, Pune',
    image: '/images/cafe-phone-booth.jpg',
    span: 'col-span-1 row-span-2',
  },
  {
    id: 3,
    label: 'Signature Cocktails',
    description: 'Handcrafted cocktails with a British twist',
    image: '/images/cafe-whisky.jpg',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 4,
    label: 'British Cuisine',
    description: 'Fish n Chips, Bangers and Mash, and more classics done right',
    image: '/images/cafe-food.jpg',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 5,
    label: 'Vintage Interior',
    description: 'Dark wood, brass fittings, warm lighting — pure British pub atmosphere',
    image: '/images/cafe-interior-view.jpg',
    span: 'col-span-2 row-span-1 md:row-span-2',
  },
  {
    id: 6,
    label: 'Dine Inside The Bus',
    description: 'Experience our unique dining setting inside an authentic London double-decker',
    image: '/images/london-bus-interior.jpg',
    span: 'col-span-2 row-span-1 md:row-span-2',
  },
]

export default function Gallery() {
  const [ref, isVisible] = useInView()
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <section
      id="gallery"
      className="relative py-16 sm:py-20 lg:py-24 bg-cream-dark overflow-hidden"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-10 sm:mb-14 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span
            className="text-brass text-xs tracking-[0.5em] uppercase"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            The Ambience
          </span>
          <h2
            className="mt-4 text-espresso text-3xl sm:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Step Inside <span className="text-london-red italic">Our World</span>
          </h2>
          <div className="ornament-divider mt-6 max-w-xs mx-auto">
            <span className="text-brass text-lg">✦</span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[160px] sm:auto-rows-[200px] lg:auto-rows-[240px] transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={item.id}
              className={`${item.span} group relative rounded-sm overflow-hidden cursor-pointer`}
              onClick={() => setSelectedImage(item)}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Real Image */}
              <img
                src={item.image}
                alt={item.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-5">
                <div>
                  <h3
                    className="text-cream text-sm sm:text-base font-semibold mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.label}
                  </h3>
                  <p className="text-cream/60 text-xs leading-relaxed hidden sm:block">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Corner accent on hover */}
              <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-brass/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-brass/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-espresso/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-10 right-0 text-cream/60 hover:text-cream text-2xl transition-colors z-10"
              >
                ✕
              </button>
              <div className="rounded-sm overflow-hidden shadow-2xl">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.label}
                  className="w-full h-auto max-h-[75vh] object-contain bg-charcoal"
                />
              </div>
              <div className="mt-4 text-center">
                <h3
                  className="text-cream text-xl font-semibold"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {selectedImage.label}
                </h3>
                <p className="text-cream/60 text-sm mt-1" style={{ fontFamily: 'var(--font-accent)' }}>
                  {selectedImage.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
