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

const MENU_CATEGORIES = [
  {
    id: 'signatures',
    title: 'Signature Plates',
    icon: '🍽️',
    items: [
      {
        name: 'Bangers and Mash',
        description: 'Classic British pork sausages with creamy mashed potatoes, caramelised onion gravy & garden peas',
        price: '₹495',
        tag: 'British Classic',
      },
      {
        name: 'Fish \'n\' Chips',
        description: 'Beer-battered fish fillet, hand-cut chips, mushy peas, tartare sauce & a wedge of lemon',
        price: '₹545',
        tag: 'House Favourite',
      },
      {
        name: 'Bacardi Chicken',
        description: 'Flame-grilled chicken breast in a rum-infused glaze, served with sautéed veggies & herb rice',
        price: '₹525',
        tag: 'Bestseller',
      },
      {
        name: 'Lahsuni Jhinga Kebab',
        description: 'Jumbo prawns marinated in garlic-chilli spice mix, char-grilled to smoky perfection',
        price: '₹625',
        tag: 'Chef\'s Pick',
      },
    ],
  },
  {
    id: 'sharing',
    title: 'Share & Savour',
    icon: '🧀',
    items: [
      {
        name: 'Cheese Fondue',
        description: 'Melted three-cheese blend served with crusty bread cubes, pickles & crudités for dipping',
        price: '₹575',
        tag: 'Perfect for Two',
      },
      {
        name: 'Loaded Nachos Grande',
        description: 'Mountain of tortilla chips with jalapeños, salsa, sour cream, guac & melted cheddar',
        price: '₹395',
        tag: 'Crowd Pleaser',
      },
    ],
  },
  {
    id: 'drinks',
    title: 'From the Bar',
    icon: '🍸',
    items: [
      {
        name: 'Long Island Iced Tea',
        description: 'The classic five-spirit blend — vodka, gin, rum, tequila, triple sec — with cola & lemon',
        price: '₹495',
        tag: 'Signature Pour',
      },
      {
        name: 'East Street Margarita',
        description: 'House twist on the classic — premium tequila, fresh lime, hint of jalapeño, salted rim',
        price: '₹445',
        tag: 'House Special',
      },
      {
        name: 'Craft Beer Selection',
        description: 'Rotating selection of Indian craft beers on tap — ask your server for today\'s pours',
        price: '₹350+',
        tag: 'On Tap',
      },
    ],
  },
]

export default function Menu() {
  const [ref, isVisible] = useInView()
  const [activeCategory, setActiveCategory] = useState('signatures')

  return (
    <section
      id="menu"
      className="relative py-16 sm:py-20 lg:py-24 bg-espresso overflow-hidden"
    >
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23C5993A' fill-opacity='0.6'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2H0v-2h20V8H0V6h20V4H0V2h20V0h2v20h18v2H22v18h-2V22H2v-2h18z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div ref={ref} className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Food Image Banner */}
        <div className={`mb-10 sm:mb-12 rounded-sm overflow-hidden transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
          <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden rounded-sm">
            <img
              src="/images/cafe-food.jpg"
              alt="Signature dishes at 11 East Street Cafe"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent" />
          </div>
        </div>

        {/* Section Header */}
        <div
          className={`text-center mb-10 sm:mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <span
            className="text-brass text-xs tracking-[0.5em] uppercase"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            The Menu
          </span>
          <h2
            className="mt-4 text-cream text-3xl sm:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Signature <span className="text-brass italic">Offerings</span>
          </h2>
          <div className="ornament-divider mt-6 max-w-xs mx-auto">
            <span className="text-brass text-lg">✦</span>
          </div>
          <p
            className="mt-4 text-cream/60 max-w-xl mx-auto"
            style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic', fontSize: '1.1rem' }}
          >
            Multi-cuisine excellence — from hearty British classics to bold
            Indian flavours, paired with craft cocktails
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className={`flex justify-center gap-2 sm:gap-4 mb-10 sm:mb-12 flex-wrap transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 sm:px-6 py-2.5 text-xs sm:text-sm tracking-[0.15em] uppercase rounded-sm transition-all duration-300 ${activeCategory === cat.id
                  ? 'bg-london-red text-cream shadow-lg'
                  : 'bg-charcoal/50 text-cream/60 hover:text-cream hover:bg-charcoal/80'
                }`}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.title}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        {MENU_CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className={`grid sm:grid-cols-2 gap-4 sm:gap-6 transition-all duration-500 ${activeCategory === cat.id
                ? 'opacity-100 max-h-[2000px]'
                : 'opacity-0 max-h-0 overflow-hidden absolute pointer-events-none'
              }`}
          >
            {cat.items.map((item, i) => (
              <div
                key={item.name}
                className={`group relative bg-charcoal/40 backdrop-blur-sm border border-brass/15 rounded-sm p-5 sm:p-6 hover:border-brass/40 hover:bg-charcoal/60 transition-all duration-300 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'
                  }`}
                style={{ animationDelay: `${0.3 + i * 0.1}s`, animationFillMode: 'both' }}
              >
                {/* Tag */}
                <div className="flex items-start justify-between mb-3">
                  <span className="inline-block px-3 py-1 bg-london-red/20 text-london-red-light text-[10px] tracking-[0.15em] uppercase rounded-full">
                    {item.tag}
                  </span>
                  <span
                    className="text-brass text-lg sm:text-xl font-semibold"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.price}
                  </span>
                </div>

                {/* Name */}
                <h3
                  className="text-cream text-lg sm:text-xl font-semibold mb-2 group-hover:text-brass transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.name}
                </h3>

                {/* Description */}
                <p
                  className="text-cream/50 text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic' }}
                >
                  {item.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute bottom-2 right-2 w-6 h-6 border-b border-r border-brass/20 group-hover:border-brass/40 transition-colors duration-300" />
              </div>
            ))}
          </div>
        ))}

        {/* Footnote */}
        <p className="text-center text-cream/40 text-xs mt-10 tracking-wide">
          Prices are indicative. Tax & service charge applicable. Menu items subject to availability.
        </p>
      </div>
    </section>
  )
}
