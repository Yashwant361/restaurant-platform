const categories = [
  {
    name: 'Starters',
    icon: '🥗',
    description: 'Light bites to begin',
    color: 'from-orange-400 to-red-500',
    bg: 'bg-orange-50',
    border: 'border-orange-100',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80',
  },
  {
    name: 'Main Course',
    icon: '🍛',
    description: 'Rich curries & gravies',
    color: 'from-amber-400 to-orange-600',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=80',
  },
  {
    name: 'Paneer',
    icon: '🧀',
    description: 'Cottage cheese delights',
    color: 'from-yellow-400 to-amber-500',
    bg: 'bg-yellow-50',
    border: 'border-yellow-100',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&q=80',
  },
  {
    name: 'Biryani',
    icon: '🍚',
    description: 'Aromatic rice dishes',
    color: 'from-lime-500 to-green-600',
    bg: 'bg-lime-50',
    border: 'border-lime-100',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80',
  },
  {
    name: 'Chinese',
    icon: '🥡',
    description: 'Indo-Chinese classics',
    color: 'from-red-400 to-rose-600',
    bg: 'bg-red-50',
    border: 'border-red-100',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80',
  },
  {
    name: 'Beverages',
    icon: '🥤',
    description: 'Cool & refreshing drinks',
    color: 'from-blue-400 to-cyan-500',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80',
  },
]

export default function FoodCategory({ onSelect, activeCategory }) {
  return (
    <section className="py-16 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-subtitle mb-3">Explore Our</p>
          <h2 className="section-title mb-4">Menu Categories</h2>
          <p className="font-body text-charcoal-800/60 max-w-xl mx-auto">
            From crispy starters to indulgent biryanis — every category is crafted to satisfy every craving.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => onSelect && onSelect(cat.name === activeCategory ? '' : cat.name)}
              className={`group relative rounded-2xl overflow-hidden border-2 transition-all duration-300 text-left ${
                activeCategory === cat.name
                  ? 'border-saffron-500 shadow-warm ring-2 ring-saffron-200 scale-105'
                  : `${cat.border} hover:border-saffron-300 hover:shadow-warm hover:-translate-y-1`
              } ${cat.bg}`}
            >
              {/* Image */}
              <div className="h-24 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80"
                />
                <div className={`absolute inset-0 h-24 bg-gradient-to-b ${cat.color} opacity-30`} />
              </div>
              {/* Content */}
              <div className="p-3">
                <span className="text-2xl block mb-1">{cat.icon}</span>
                <p className="font-display font-semibold text-charcoal-800 text-sm">{cat.name}</p>
                <p className="font-body text-xs text-charcoal-800/50 mt-0.5 hidden sm:block">{cat.description}</p>
              </div>
              {activeCategory === cat.name && (
                <div className="absolute top-2 right-2 w-5 h-5 bg-saffron-500 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
