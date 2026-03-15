import { useState, useEffect, useMemo } from 'react'
import MenuCard from '../components/MenuCard'
import FoodCategory from '../components/FoodCategory'
import { menuService } from '../services/api'

const FALLBACK_MENU = [
  // Starters
  { _id: 's1', name: 'Aloo Tikki', price: 60, category: 'Starters', description: 'Crispy spiced potato patties served with green chutney and sweet tamarind sauce.', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80', available: true },
  { _id: 's2', name: 'Chicken Tikka', price: 160, category: 'Starters', description: 'Tender chicken marinated in yogurt and spices, grilled to smoky perfection in a tandoor.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', available: true },
  { _id: 's3', name: 'Paneer Tikka', price: 140, category: 'Starters', description: 'Marinated cottage cheese cubes grilled with peppers and onions, served with mint chutney.', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', available: true },
  { _id: 's4', name: 'Samosa (2 pcs)', price: 30, category: 'Starters', description: 'Flaky, golden pastry filled with spiced potatoes and peas. A classic Indian street food favourite.', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80', available: true },
  // Main Course
  { _id: 'm1', name: 'Dal Makhani', price: 130, category: 'Main Course', description: 'Slow-cooked black lentils in a rich, buttery tomato sauce garnished with fresh cream.', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80', available: true },
  { _id: 'm2', name: 'Butter Chicken', price: 190, category: 'Main Course', description: 'Tender chicken pieces in a velvety, mildly spiced tomato-cream gravy — the classic murgh makhani.', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80', available: true },
  { _id: 'm3', name: 'Mutton Rogan Josh', price: 220, category: 'Main Course', description: 'Kashmiri-style slow-cooked mutton in an intensely flavored whole spice gravy.', image: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=400&q=80', available: true },
  { _id: 'm4', name: 'Chana Masala', price: 110, category: 'Main Course', description: 'Hearty chickpeas simmered in a tangy onion-tomato masala with cumin and dried mango powder.', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80', available: true },
  // Paneer
  { _id: 'p1', name: 'Paneer Butter Masala', price: 160, category: 'Paneer', description: 'Silky tomato-cashew gravy enveloping fresh cottage cheese cubes, kissed with cream and spices.', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80', available: true },
  { _id: 'p2', name: 'Shahi Paneer', price: 170, category: 'Paneer', description: 'Royal Mughlai preparation with paneer in a fragrant cashew-cream sauce with aromatic spices.', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', available: true },
  { _id: 'p3', name: 'Palak Paneer', price: 150, category: 'Paneer', description: 'Fresh cottage cheese cubes in a vibrant, spiced spinach puree — nutritious and delicious.', image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&q=80', available: true },
  { _id: 'p4', name: 'Kadai Paneer', price: 155, category: 'Paneer', description: 'Paneer cooked in a robust kadai masala with capsicum and fresh tomatoes, bursting with flavor.', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80', available: true },
  // Biryani
  { _id: 'b1', name: 'Chicken Biryani', price: 180, category: 'Biryani', description: 'Aromatic basmati rice layered with tender chicken, whole spices, caramelized onions and saffron.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', available: true },
  { _id: 'b2', name: 'Mutton Biryani', price: 220, category: 'Biryani', description: 'Slow-cooked mutton on the bone with fragrant basmati rice, kewra and star anise.', image: 'https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=400&q=80', available: true },
  { _id: 'b3', name: 'Veg Biryani', price: 140, category: 'Biryani', description: 'A celebration of seasonal vegetables and aromatic spices in long-grain basmati rice.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=80', available: true },
  { _id: 'b4', name: 'Egg Biryani', price: 160, category: 'Biryani', description: 'Fluffy basmati rice with spiced boiled eggs, crispy fried onions and a touch of saffron.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', available: true },
  // Chinese
  { _id: 'c1', name: 'Veg Manchurian', price: 120, category: 'Chinese', description: 'Crispy vegetable dumplings tossed in a tangy, spicy Indo-Chinese sauce with spring onions.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80', available: true },
  { _id: 'c2', name: 'Chicken Fried Rice', price: 140, category: 'Chinese', description: 'Wok-tossed rice with tender chicken, vegetables, soy sauce and a smoky wok hei finish.', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80', available: true },
  { _id: 'c3', name: 'Hakka Noodles', price: 110, category: 'Chinese', description: 'Stir-fried noodles with crunchy vegetables, soy sauce and the addictive Indo-Chinese flavors.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80', available: true },
  { _id: 'c4', name: 'Chilli Paneer', price: 150, category: 'Chinese', description: 'Crispy-fried paneer tossed with bell peppers in a spicy, garlicky Indo-Chinese sauce.', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', available: true },
  // Beverages
  { _id: 'bv1', name: 'Mango Lassi', price: 60, category: 'Beverages', description: 'Thick, creamy yogurt blended with sweet Alphonso mangoes and a hint of cardamom.', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80', available: true },
  { _id: 'bv2', name: 'Masala Chai', price: 25, category: 'Beverages', description: 'Spiced milk tea brewed with ginger, cardamom, cinnamon and freshly ground spices.', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80', available: true },
  { _id: 'bv3', name: 'Fresh Lime Soda', price: 40, category: 'Beverages', description: 'Refreshing soda with freshly squeezed lime juice, black salt and mint leaves.', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80', available: true },
  { _id: 'bv4', name: 'Rose Sharbat', price: 50, category: 'Beverages', description: 'Chilled rose-flavored drink with basil seeds, a traditional Indian summer cooler.', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80', available: true },
]

export default function Menu() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeCategory, setActiveCategory] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    menuService.getAll()
      .then(({ data }) => {
        const fetched = data.data || data
        setItems(fetched.length > 0 ? fetched : FALLBACK_MENU)
      })
      .catch(() => {
        setItems(FALLBACK_MENU)
        setError('Showing demo menu — backend offline')
      })
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchCat = !activeCategory || item.category === activeCategory
      const matchSearch = !searchQuery || item.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchCat && matchSearch
    })
  }, [items, activeCategory, searchQuery])

  const categories = useMemo(() => [...new Set(items.map((i) => i.category))], [items])

  return (
    <>
      {/* Page Header */}
      <section className="relative bg-charcoal-800 pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=60')", backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/80 to-charcoal-800/90" />
        <div className="absolute inset-0 bg-spice-pattern opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-accent italic text-saffron-400 text-xl mb-3">What We Serve</p>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-4">Our Menu</h1>
          <p className="font-body text-white/60 max-w-xl mx-auto">
            From time-honoured Indian classics to Indo-Chinese favourites — something for every palate.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <FoodCategory onSelect={setActiveCategory} activeCategory={activeCategory} />

      {/* Search & Filter Bar */}
      <section className="bg-white border-b border-cream-100 py-4 sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <svg className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-800/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-cream-200 rounded-xl font-body text-sm focus:outline-none focus:border-saffron-400 focus:ring-1 focus:ring-saffron-200 bg-cream-50"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-800/40 hover:text-charcoal-800">
                ✕
              </button>
            )}
          </div>

          {/* Category pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <button
              onClick={() => setActiveCategory('')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-body font-semibold transition-colors ${!activeCategory ? 'bg-saffron-500 text-white' : 'bg-cream-100 text-charcoal-800 hover:bg-cream-200'}`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat === activeCategory ? '' : cat)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-body font-semibold transition-colors ${activeCategory === cat ? 'bg-saffron-500 text-white' : 'bg-cream-100 text-charcoal-800 hover:bg-cream-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Result count */}
          <p className="font-body text-sm text-charcoal-800/50 flex-shrink-0">
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
          </p>
        </div>
      </section>

      {/* Error Banner */}
      {error && (
        <div className="bg-amber-50 border-b border-amber-200 py-2 px-4 text-center">
          <p className="font-body text-xs text-amber-700">ℹ️ {error}</p>
        </div>
      )}

      {/* Menu Grid */}
      <section className="py-12 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-card animate-pulse">
                  <div className="h-52 bg-cream-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-cream-200 rounded w-3/4" />
                    <div className="h-3 bg-cream-200 rounded w-full" />
                    <div className="h-10 bg-cream-200 rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-6xl mb-4 block">🍽️</span>
              <h3 className="font-display font-semibold text-charcoal-800 text-xl mb-2">No dishes found</h3>
              <p className="font-body text-charcoal-800/50 mb-6">Try adjusting your search or category filter</p>
              <button
                onClick={() => { setSearchQuery(''); setActiveCategory('') }}
                className="btn-primary"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              {/* If a category is active, show header */}
              {activeCategory && (
                <div className="mb-8 flex items-center justify-between">
                  <h2 className="font-display font-bold text-2xl text-charcoal-800">
                    {activeCategory}
                    <span className="ml-3 font-body text-sm font-normal text-saffron-500 bg-saffron-50 px-3 py-1 rounded-full">
                      {filtered.length} items
                    </span>
                  </h2>
                  <button onClick={() => setActiveCategory('')} className="font-body text-sm text-charcoal-800/50 hover:text-saffron-500">
                    Clear ✕
                  </button>
                </div>
              )}

              {/* Grouped by category if no filter */}
              {!activeCategory && !searchQuery ? (
                categories.map((cat) => {
                  const catItems = filtered.filter((i) => i.category === cat)
                  if (catItems.length === 0) return null
                  return (
                    <div key={cat} className="mb-12">
                      <div className="flex items-center gap-4 mb-6">
                        <h2 className="font-display font-bold text-2xl text-charcoal-800">{cat}</h2>
                        <div className="flex-1 h-px bg-gradient-to-r from-saffron-200 to-transparent" />
                        <span className="font-body text-xs text-saffron-500 bg-saffron-50 px-3 py-1 rounded-full">{catItems.length} items</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {catItems.map((item) => <MenuCard key={item._id} item={item} />)}
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filtered.map((item) => <MenuCard key={item._id} item={item} />)}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}
